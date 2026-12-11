/**
 * @file quiz.ts
 * @description Các kiểu dữ liệu và hàm tiện ích dùng chung cho hệ thống câu hỏi/trả lời.
 */

import type { Question } from '../data/questions'

/**
 * @description Kiểu dữ liệu biểu diễn một câu trả lời của học sinh.
 * - single / boolean: string (id đáp án) hoặc boolean.
 * - multiple: mảng id đáp án.
 * - shortText: chuỗi học sinh nhập.
 */
export type AnswerValue = string | string[] | boolean | null

/**
 * @description Chuẩn hóa chuỗi để so sánh đáp án văn bản (bỏ khoảng trắng hai đầu, đưa về chữ thường).
 * @param value Chuỗi cần chuẩn hóa.
 */
function normalizeText(value: string): string {
  return value.trim().toLowerCase()
}

/**
 * @description Kiểm tra một câu đã được trả lời hay chưa.
 * @param _question Câu hỏi (tạm chưa dùng nhưng để dễ mở rộng sau này).
 * @param answer Giá trị trả lời.
 */
export function isAnswered(_question: Question, answer: AnswerValue): boolean {
  if (Array.isArray(answer)) return answer.length > 0
  if (typeof answer === 'boolean') return true
  if (typeof answer === 'string') return answer.trim().length > 0
  return false
}

/**
 * @description Kiểm tra câu trả lời có hoàn toàn đúng so với đáp án chuẩn hay không.
 * @param question Câu hỏi cần chấm.
 * @param answer Câu trả lời của học sinh.
 */
export function isAnswerCorrect(question: Question, answer: AnswerValue): boolean {
  // Mặc định: câu trắc nghiệm một đáp án (giữ nguyên tương thích ngược).
  const kind = question.kind ?? 'single'

  if (!isAnswered(question, answer)) return false

  if (kind === 'single') {
    if (typeof answer !== 'string') return false
    return answer === question.correctOptionId
  }

  if (kind === 'multiple') {
    const correctIds =
      question.correctOptionIds && question.correctOptionIds.length > 0
        ? question.correctOptionIds
        : question.correctOptionId
          ? [question.correctOptionId]
          : []

    if (!Array.isArray(answer)) return false
    if (answer.length !== correctIds.length) return false

    const uniqueAnswer = Array.from(new Set(answer))
    if (uniqueAnswer.length !== correctIds.length) return false

    return correctIds.every((id) => uniqueAnswer.includes(id))
  }

  if (kind === 'boolean') {
    if (typeof answer !== 'boolean') return false
    if (typeof question.correctBoolean !== 'boolean') return false
    return answer === question.correctBoolean
  }

  if (kind === 'shortText') {
    if (typeof answer !== 'string') return false
    const normalized = normalizeText(answer)

    const acceptable = question.shortAnswers ?? []
    if (acceptable.length === 0) return false

    return acceptable.some((item) => normalizeText(item) === normalized)
  }

  // Nếu kiểu không xác định, luôn coi là sai để an toàn.
  return false
}
