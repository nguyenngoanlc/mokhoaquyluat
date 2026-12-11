/**
 * @file questionStore.ts
 * @description Kho ngân hàng câu hỏi có thể chỉnh sửa. Lần đầu chạy sẽ sao chép bộ câu hỏi mặc định
 * trong questions.ts vào localStorage; từ đó mọi thao tác thêm / sửa / xóa đều lưu ở trình duyệt.
 * Trò chơi đọc câu hỏi qua getQuestions() thay vì import trực tiếp từ questions.ts.
 */

import { easyQuestions, mediumQuestions, hardQuestions } from './questions'
import type { Question, QuestionDifficulty, QuestionKind, QuestionOption } from './questions'

/** Khóa lưu trong localStorage. Đổi số phiên bản nếu sau này đổi cấu trúc dữ liệu. */
const STORAGE_KEY = 'mkql-question-bank-v1'

/** Ngân hàng câu hỏi chia theo mức độ. */
export type QuestionBank = Record<QuestionDifficulty, Question[]>

export const DIFFICULTIES: QuestionDifficulty[] = ['easy', 'medium', 'hard']

export const OPTION_IDS: QuestionOption['id'][] = ['A', 'B', 'C', 'D']

/** Sao chép sâu để không vô tình sửa dữ liệu mặc định. */
function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

/** Ngân hàng mặc định lấy từ questions.ts. */
export function getDefaultBank(): QuestionBank {
  return clone({ easy: easyQuestions, medium: mediumQuestions, hard: hardQuestions })
}

/** Kiểm tra sơ bộ một giá trị có đúng dạng ngân hàng câu hỏi hay không. */
function isBankShape(value: unknown): value is QuestionBank {
  if (!value || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  return DIFFICULTIES.every((level) => Array.isArray(record[level]))
}

/** Đọc ngân hàng hiện tại (đã chỉnh sửa hoặc mặc định). */
export function loadBank(): QuestionBank {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      if (isBankShape(parsed)) return parsed
    }
  } catch {
    // localStorage bị chặn hoặc dữ liệu hỏng: dùng bộ mặc định.
  }
  return getDefaultBank()
}

/** Lưu ngân hàng. Trả về false nếu trình duyệt không cho lưu. */
export function saveBank(bank: QuestionBank): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bank))
    return true
  } catch {
    return false
  }
}

/** Xóa mọi chỉnh sửa, quay về bộ câu hỏi mặc định. */
export function resetBank(): QuestionBank {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // bỏ qua
  }
  return getDefaultBank()
}

/** Danh sách câu hỏi của một mức độ, dùng cho trò chơi. */
export function getQuestions(difficulty: QuestionDifficulty): Question[] {
  return loadBank()[difficulty]
}

/** Sinh mã câu hỏi mới, không trùng. */
export function createQuestionId(difficulty: QuestionDifficulty): string {
  return `${difficulty}-custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`
}

/**
 * Đồng bộ các trường phụ thuộc vào dạng câu hỏi để trò chơi chấm điểm đúng:
 * - single: cần 4 lựa chọn + correctOptionId.
 * - multiple: cần 4 lựa chọn + correctOptionIds (correctOptionId = phần tử đầu).
 * - boolean: 2 lựa chọn Đúng/Sai + correctBoolean.
 * - shortText: không có lựa chọn, dùng shortAnswers.
 */
export function normalizeQuestion(question: Question): Question {
  const kind: QuestionKind = question.kind ?? 'single'
  const base = {
    id: question.id,
    difficulty: question.difficulty,
    text: question.text.trim(),
    source: question.source?.trim() || undefined,
    explanation: question.explanation?.trim() || undefined,
    kind,
  }

  if (kind === 'boolean') {
    const value = question.correctBoolean === true
    return {
      ...base,
      options: [
        { id: 'A', text: 'Đúng' },
        { id: 'B', text: 'Sai' },
      ],
      correctOptionId: value ? 'A' : 'B',
      correctBoolean: value,
    }
  }

  if (kind === 'shortText') {
    const answers = (question.shortAnswers ?? []).map((item) => item.trim()).filter(Boolean)
    return { ...base, options: [], correctOptionId: 'A', shortAnswers: answers }
  }

  const options = question.options.map((item) => ({ id: item.id, text: item.text.trim() }))

  if (kind === 'multiple') {
    const ids = OPTION_IDS.filter((id) => (question.correctOptionIds ?? []).includes(id))
    return { ...base, options, correctOptionId: ids[0] ?? 'A', correctOptionIds: ids }
  }

  return { ...base, options, correctOptionId: question.correctOptionId }
}

/** Kiểm tra câu hỏi hợp lệ. Trả về thông báo lỗi (tiếng Việt) hoặc null nếu ổn. */
export function validateQuestion(question: Question): string | null {
  const kind = question.kind ?? 'single'
  if (!question.text.trim()) return 'Chưa nhập nội dung câu hỏi.'

  if (kind === 'single' || kind === 'multiple') {
    if (question.options.length !== 4 || question.options.some((item) => !item.text.trim())) {
      return 'Cần nhập đủ 4 lựa chọn A, B, C, D.'
    }
  }
  if (kind === 'single' && !OPTION_IDS.includes(question.correctOptionId)) {
    return 'Chưa chọn đáp án đúng.'
  }
  if (kind === 'multiple' && (question.correctOptionIds ?? []).length === 0) {
    return 'Chưa chọn đáp án đúng (có thể chọn nhiều).'
  }
  if (kind === 'shortText') {
    const answers = (question.shortAnswers ?? []).map((item) => item.trim()).filter(Boolean)
    if (answers.length === 0) return 'Cần nhập ít nhất 1 đáp án được chấp nhận.'
  }
  return null
}

/** Xuất toàn bộ ngân hàng thành chuỗi JSON để sao lưu hoặc chuyển sang máy khác. */
export function exportBankJson(bank: QuestionBank): string {
  return JSON.stringify(bank, null, 2)
}

/** Nhập ngân hàng từ JSON. Mọi câu hỏi được chuẩn hóa và kiểm tra trước khi nhận. */
export function parseBankJson(text: string): { bank?: QuestionBank; error?: string } {
  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch {
    return { error: 'File không phải JSON hợp lệ.' }
  }
  if (!isBankShape(parsed)) {
    return { error: 'File thiếu một trong các nhóm easy / medium / hard.' }
  }

  const result: QuestionBank = { easy: [], medium: [], hard: [] }
  const seen = new Set<string>()

  for (const level of DIFFICULTIES) {
    for (const [index, item] of parsed[level].entries()) {
      const candidate = item as Question
      if (!candidate || typeof candidate.id !== 'string' || typeof candidate.text !== 'string') {
        return { error: `Câu số ${index + 1} của mức "${level}" thiếu id hoặc nội dung.` }
      }
      if (seen.has(candidate.id)) {
        return { error: `Mã câu hỏi bị trùng: ${candidate.id}.` }
      }
      seen.add(candidate.id)

      const fixed: Question = { ...candidate, difficulty: level, options: candidate.options ?? [] }
      const problem = validateQuestion(fixed)
      if (problem) return { error: `Câu ${candidate.id}: ${problem}` }
      result[level].push(normalizeQuestion(fixed))
    }
  }
  return { bank: result }
}
