/**
 * @file QuestionManager.tsx
 * @description Trang quản lý ngân hàng câu hỏi (đường dẫn #/quan-ly): thêm, sửa, xóa câu hỏi theo mức,
 * chỉnh đáp án và lời giải thích, nhập / xuất JSON, khôi phục bộ mặc định.
 */

import { useEffect, useMemo, useRef, useState } from 'react'
import type { Question, QuestionDifficulty, QuestionKind, QuestionOption } from '../data/questions'
import {
  DIFFICULTIES,
  OPTION_IDS,
  createQuestionId,
  exportBankJson,
  fetchSheetBank,
  getDefaultBank,
  loadBank,
  normalizeQuestion,
  parseBankJson,
  saveSheetBank,
  validateQuestion,
  type QuestionBank,
} from '../data/questionStore'

/**
 * Mã PIN để vào trang quản lý. Đây chỉ là rào chắn nhẹ để học sinh không vô tình bấm vào,
 * KHÔNG phải bảo mật thật (mã nằm trong mã nguồn phía trình duyệt). Hãy đổi trước khi triển khai.
 */
const ADMIN_PIN = '1234'
const UNLOCK_KEY = 'mkql-admin-unlocked'

const LEVEL_INFO: Record<QuestionDifficulty, { label: string; icon: string; tab: string }> = {
  easy: { label: 'Mức dễ', icon: '🌱', tab: 'border-emerald-500 bg-emerald-50 text-emerald-900' },
  medium: { label: 'Mức vừa', icon: '🧩', tab: 'border-amber-500 bg-amber-50 text-amber-900' },
  hard: { label: 'Mức khó', icon: '🚀', tab: 'border-rose-500 bg-rose-50 text-rose-900' },
}

const KIND_LABEL: Record<QuestionKind, string> = {
  single: 'Chọn 1 đáp án',
  multiple: 'Chọn nhiều đáp án',
  boolean: 'Đúng / Sai',
  shortText: 'Điền đáp án',
}

/** Dữ liệu tạm của biểu mẫu thêm / sửa. */
interface Draft {
  id: string
  isNew: boolean
  difficulty: QuestionDifficulty
  kind: QuestionKind
  text: string
  options: string[]
  correctSingle: QuestionOption['id']
  correctMulti: QuestionOption['id'][]
  correctBool: boolean
  shortAnswersText: string
  explanation: string
  source: string
}

function emptyDraft(difficulty: QuestionDifficulty): Draft {
  return {
    id: createQuestionId(difficulty),
    isNew: true,
    difficulty,
    kind: 'single',
    text: '',
    options: ['', '', '', ''],
    correctSingle: 'A',
    correctMulti: [],
    correctBool: true,
    shortAnswersText: '',
    explanation: '',
    source: '',
  }
}

function toDraft(question: Question): Draft {
  const kind = question.kind ?? 'single'
  const optionTexts = OPTION_IDS.map((id) => question.options.find((item) => item.id === id)?.text ?? '')
  return {
    id: question.id,
    isNew: false,
    difficulty: question.difficulty,
    kind,
    text: question.text,
    options: kind === 'boolean' || kind === 'shortText' ? ['', '', '', ''] : optionTexts,
    correctSingle: question.correctOptionId,
    correctMulti: question.correctOptionIds ?? (kind === 'multiple' ? [question.correctOptionId] : []),
    correctBool: question.correctBoolean ?? true,
    shortAnswersText: (question.shortAnswers ?? []).join('\n'),
    explanation: question.explanation ?? '',
    source: question.source ?? '',
  }
}

function fromDraft(draft: Draft): Question {
  return {
    id: draft.id,
    difficulty: draft.difficulty,
    kind: draft.kind,
    text: draft.text,
    options: OPTION_IDS.map((id, index) => ({ id, text: draft.options[index] })),
    correctOptionId: draft.correctSingle,
    correctOptionIds: draft.correctMulti,
    correctBoolean: draft.correctBool,
    shortAnswers: draft.shortAnswersText.split('\n'),
    explanation: draft.explanation,
    source: draft.source,
  }
}

/** Mô tả ngắn đáp án đúng để hiện trong danh sách. */
function describeAnswer(question: Question): string {
  const kind = question.kind ?? 'single'
  if (kind === 'boolean') return question.correctBoolean ? 'Đúng' : 'Sai'
  if (kind === 'shortText') return (question.shortAnswers ?? []).slice(0, 2).join(' | ')
  if (kind === 'multiple') return (question.correctOptionIds ?? []).join(', ')
  return question.correctOptionId
}

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100'

export default function QuestionManager() {
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return window.sessionStorage.getItem(UNLOCK_KEY) === '1'
    } catch {
      return false
    }
  })
  const [pin, setPin] = useState('')
  const [pinError, setPinError] = useState('')

  const [bank, setBank] = useState<QuestionBank>(() => loadBank())
  const [level, setLevel] = useState<QuestionDifficulty>('easy')
  const [kindFilter, setKindFilter] = useState<QuestionKind | 'all'>('all')
  const [search, setSearch] = useState('')
  const [draft, setDraft] = useState<Draft | null>(null)
  const [formError, setFormError] = useState('')
  const [notice, setNotice] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const [password, setPassword] = useState('')
  const [rev, setRev] = useState<string | null>(null)
  const [sheetEmpty, setSheetEmpty] = useState(false)
  const [busy, setBusy] = useState(false)

  const reload = async () => {
    setBusy(true)
    setNotice('Đang tải câu hỏi từ Google Sheet…')
    try {
      const state = await fetchSheetBank()
      setBank(state.bank)
      setRev(state.rev)
      setSheetEmpty(state.empty)
      setNotice(state.empty ? 'Sheet đang trống. Nhập mật khẩu rồi bấm "Đưa lên Sheet".' : 'Đã tải câu hỏi từ Google Sheet.')
    } catch (error) {
      setRev(null)
      setNotice(`${(error as Error).message} Chưa thể lưu thay đổi.`)
    }
    setBusy(false)
  }

  useEffect(() => {
    void reload()
  }, [])

  const visible = useMemo(() => {
    const keyword = search.trim().toLowerCase()
    return bank[level].filter((question) => {
      if (kindFilter !== 'all' && (question.kind ?? 'single') !== kindFilter) return false
      if (!keyword) return true
      return (
        question.text.toLowerCase().includes(keyword) ||
        (question.explanation ?? '').toLowerCase().includes(keyword) ||
        question.id.toLowerCase().includes(keyword)
      )
    })
  }, [bank, level, kindFilter, search])

  /** Lưu ngân hàng mới lên Sheet; chỉ cập nhật giao diện khi lưu thành công. */
  const commit = async (next: QuestionBank, message: string): Promise<boolean> => {
    const fail = (text: string) => {
      setNotice(text)
      setFormError(text)
      return false
    }
    if (busy) return false
    if (rev === null) return fail('Chưa kết nối được Google Sheet. Hãy bấm "Tải lại".')
    if (!password) return fail('Hãy nhập mật khẩu lưu Sheet ở đầu trang.')
    setBusy(true)
    setNotice('Đang lưu lên Google Sheet…')
    try {
      setRev(await saveSheetBank(next, password, rev))
      setBank(next)
      setSheetEmpty(false)
      setNotice(message)
      setFormError('')
      return true
    } catch (error) {
      return fail(`Chưa lưu được: ${(error as Error).message}`)
    } finally {
      setBusy(false)
    }
  }

  const handleUnlock = () => {
    if (pin === ADMIN_PIN) {
      try {
        window.sessionStorage.setItem(UNLOCK_KEY, '1')
      } catch {
        // bỏ qua
      }
      setUnlocked(true)
      setPinError('')
    } else {
      setPinError('Mã PIN chưa đúng.')
    }
  }

  const handleSave = async () => {
    if (!draft) return
    const question = fromDraft(draft)
    const problem = validateQuestion(question)
    if (problem) {
      setFormError(problem)
      return
    }
    const fixed = normalizeQuestion(question)

    // Gỡ câu cũ khỏi mọi mức (để việc đổi mức hoạt động), rồi đặt vào mức mới.
    const next: QuestionBank = { easy: [...bank.easy], medium: [...bank.medium], hard: [...bank.hard] }
    let previousLevel: QuestionDifficulty | null = null
    let previousIndex = -1
    for (const key of DIFFICULTIES) {
      const index = next[key].findIndex((item) => item.id === fixed.id)
      if (index >= 0) {
        previousLevel = key
        previousIndex = index
        next[key].splice(index, 1)
      }
    }
    if (previousLevel === fixed.difficulty && previousIndex >= 0) {
      next[fixed.difficulty].splice(previousIndex, 0, fixed)
    } else {
      next[fixed.difficulty].push(fixed)
    }

    if (!(await commit(next, draft.isNew ? 'Đã thêm câu hỏi mới.' : 'Đã lưu thay đổi.'))) return
    setLevel(fixed.difficulty)
    setDraft(null)
    setFormError('')
  }

  const handleDelete = (question: Question) => {
    if (!window.confirm(`Xóa câu hỏi này?\n\n${question.text.slice(0, 120)}`)) return
    commit({ ...bank, [question.difficulty]: bank[question.difficulty].filter((item) => item.id !== question.id) }, 'Đã xóa câu hỏi.')
  }

  const handleExport = () => {
    const blob = new Blob([exportBankJson(bank)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'ngan-hang-cau-hoi.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = async (file: File | undefined) => {
    if (!file) return
    const { bank: imported, error } = parseBankJson(await file.text())
    if (error || !imported) {
      setNotice(`Không nhập được: ${error}`)
    } else if (window.confirm('Thay toàn bộ ngân hàng hiện tại bằng nội dung file này?')) {
      commit(imported, 'Đã nhập ngân hàng câu hỏi từ file.')
    }
    if (fileRef.current) fileRef.current.value = ''
  }

  const handleReset = () => {
    if (!window.confirm('Thay toàn bộ câu hỏi trên Google Sheet bằng bộ mặc định? Mọi câu đã thêm hoặc sửa sẽ mất.')) return
    void commit(getDefaultBank(), 'Đã khôi phục bộ câu hỏi mặc định trên Sheet.')
  }

  const patch = (changes: Partial<Draft>) => setDraft((previous) => (previous ? { ...previous, ...changes } : previous))

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-[#f4f8fc] px-5 py-16">
        <div className="mx-auto max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-lg font-extrabold text-slate-900">Quản lý ngân hàng câu hỏi</h1>
          <p className="mt-1 text-sm text-slate-500">Nhập mã PIN dành cho giáo viên.</p>
          <input
            type="password"
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && handleUnlock()}
            className={`${inputClass} mt-4`}
            placeholder="Mã PIN"
            autoFocus
          />
          {pinError && <p className="mt-2 text-sm font-medium text-rose-700">{pinError}</p>}
          <button type="button" onClick={handleUnlock} className="mt-4 w-full rounded-xl bg-sky-600 px-4 py-3 text-sm font-bold text-white hover:bg-sky-700">
            Vào quản lý
          </button>
          <a href="#/" className="mt-3 block text-center text-sm text-slate-500 hover:text-sky-700">← Về trang chủ</a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f4f8fc] text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <h1 className="text-lg font-extrabold text-slate-900">Quản lý ngân hàng câu hỏi</h1>
            <p className="text-xs text-slate-500">Thay đổi được lưu lên Google Sheet, mọi máy đều thấy.</p>
          </div>
          <div className="flex flex-wrap gap-2 text-sm font-semibold">
            <button type="button" onClick={() => { setDraft(emptyDraft(level)); setFormError('') }} className="rounded-full bg-sky-600 px-4 py-2 text-white hover:bg-sky-700">+ Thêm câu hỏi</button>
            {sheetEmpty && (
              <button type="button" disabled={busy} onClick={() => void commit(bank, 'Đã đưa toàn bộ câu hỏi lên Sheet.')} className="rounded-full bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700">Đưa lên Sheet</button>
            )}
            <button type="button" disabled={busy} onClick={() => void reload()} className="rounded-full border border-slate-300 bg-white px-4 py-2 hover:bg-slate-50">Tải lại</button>
            <button type="button" onClick={handleExport} className="rounded-full border border-slate-300 bg-white px-4 py-2 hover:bg-slate-50">Xuất JSON</button>
            <button type="button" onClick={() => fileRef.current?.click()} className="rounded-full border border-slate-300 bg-white px-4 py-2 hover:bg-slate-50">Nhập JSON</button>
            <button type="button" onClick={handleReset} className="rounded-full border border-rose-200 bg-white px-4 py-2 text-rose-700 hover:bg-rose-50">Khôi phục mặc định</button>
            <a href="#/" className="rounded-full border border-slate-300 bg-white px-4 py-2 hover:bg-slate-50">← Trang chủ</a>
            <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(event) => handleImport(event.target.files?.[0])} />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-4 px-5 py-6">
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Mật khẩu lưu Sheet (MAT_KHAU)"
          aria-label="Mật khẩu lưu Sheet"
          className={`${inputClass} sm:max-w-sm`}
        />

        {notice && (
          <div role="status" className="flex items-center justify-between rounded-xl border border-sky-200 bg-sky-50 px-4 py-2 text-sm text-sky-900">
            <span>{notice}</span>
            <button type="button" onClick={() => setNotice('')} className="text-xs font-bold">Đóng</button>
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-3">
          {DIFFICULTIES.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setLevel(key)}
              className={`rounded-2xl border-2 p-4 text-left transition ${level === key ? LEVEL_INFO[key].tab : 'border-slate-200 bg-white hover:border-slate-300'}`}
            >
              <p className="text-sm font-bold">{LEVEL_INFO[key].icon} {LEVEL_INFO[key].label}</p>
              <p className="mt-1 text-2xl font-black">{bank[key].length} <span className="text-xs font-semibold">câu</span></p>
              {bank[key].length < 10 && <p className="mt-1 text-xs font-semibold text-rose-700">Dưới 10 câu: đề hỗn hợp sẽ thiếu câu.</p>}
              {bank[key].length >= 10 && bank[key].length < 30 && <p className="mt-1 text-xs text-slate-500">Dưới 30 câu: đề riêng mức này sẽ ngắn hơn 30.</p>}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Tìm theo nội dung, lời giải hoặc mã câu…" className={`${inputClass} sm:max-w-sm`} />
          <select value={kindFilter} onChange={(event) => setKindFilter(event.target.value as QuestionKind | 'all')} className={`${inputClass} sm:max-w-[200px]`}>
            <option value="all">Mọi dạng câu hỏi</option>
            {(Object.keys(KIND_LABEL) as QuestionKind[]).map((key) => (
              <option key={key} value={key}>{KIND_LABEL[key]}</option>
            ))}
          </select>
          <p className="self-center text-sm text-slate-500">Hiển thị {visible.length}/{bank[level].length} câu</p>
        </div>

        <ul className="space-y-2">
          {visible.map((question) => (
            <li key={question.id} className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                  <span className="rounded-full bg-sky-50 px-2 py-0.5 text-sky-700">{KIND_LABEL[question.kind ?? 'single']}</span>
                  <span className="text-slate-400">{question.id}</span>
                  {!question.explanation?.trim() && <span className="rounded-full bg-amber-50 px-2 py-0.5 text-amber-700">Chưa có lời giải</span>}
                </div>
                <p className="mt-1 line-clamp-2 whitespace-pre-line text-sm font-semibold text-slate-900">{question.text}</p>
                <p className="mt-1 text-xs text-slate-500">Đáp án: <span className="font-bold text-emerald-700">{describeAnswer(question)}</span></p>
              </div>
              <div className="flex shrink-0 gap-2 text-sm font-semibold">
                <button type="button" onClick={() => { setDraft(toDraft(question)); setFormError('') }} className="rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-sky-800 hover:bg-sky-100">Sửa</button>
                <button type="button" onClick={() => handleDelete(question)} className="rounded-full border border-rose-200 bg-white px-4 py-1.5 text-rose-700 hover:bg-rose-50">Xóa</button>
              </div>
            </li>
          ))}
          {visible.length === 0 && <li className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">Không có câu hỏi nào.</li>}
        </ul>
      </main>

      {draft && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4" role="dialog" aria-modal="true">
          <div className="my-6 w-full max-w-2xl space-y-4 rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="text-lg font-extrabold text-slate-900">{draft.isNew ? 'Thêm câu hỏi mới' : 'Sửa câu hỏi'}</h2>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-sm font-semibold">
                Mức độ
                <select value={draft.difficulty} onChange={(event) => patch({ difficulty: event.target.value as QuestionDifficulty })} className={inputClass}>
                  {DIFFICULTIES.map((key) => <option key={key} value={key}>{LEVEL_INFO[key].label}</option>)}
                </select>
              </label>
              <label className="space-y-1 text-sm font-semibold">
                Dạng câu hỏi
                <select value={draft.kind} onChange={(event) => patch({ kind: event.target.value as QuestionKind })} className={inputClass}>
                  {(Object.keys(KIND_LABEL) as QuestionKind[]).map((key) => <option key={key} value={key}>{KIND_LABEL[key]}</option>)}
                </select>
              </label>
            </div>

            <label className="block space-y-1 text-sm font-semibold">
              Nội dung câu hỏi
              <textarea value={draft.text} onChange={(event) => patch({ text: event.target.value })} rows={4} className={inputClass} placeholder="Ví dụ: Tìm số tiếp theo của dãy: 2, 4, 6, 8, …" />
            </label>

            {(draft.kind === 'single' || draft.kind === 'multiple') && (
              <fieldset className="space-y-2">
                <legend className="text-sm font-semibold">
                  Các lựa chọn · {draft.kind === 'single' ? 'chọn 1 đáp án đúng' : 'tick mọi đáp án đúng'}
                </legend>
                {OPTION_IDS.map((id, index) => (
                  <div key={id} className="flex items-center gap-2">
                    {draft.kind === 'single' ? (
                      <input type="radio" name="correct" checked={draft.correctSingle === id} onChange={() => patch({ correctSingle: id })} aria-label={`Đáp án đúng là ${id}`} />
                    ) : (
                      <input
                        type="checkbox"
                        checked={draft.correctMulti.includes(id)}
                        onChange={() => patch({ correctMulti: draft.correctMulti.includes(id) ? draft.correctMulti.filter((item) => item !== id) : [...draft.correctMulti, id] })}
                        aria-label={`Đáp án ${id} đúng`}
                      />
                    )}
                    <span className="w-5 text-sm font-bold text-slate-500">{id}</span>
                    <input value={draft.options[index]} onChange={(event) => patch({ options: draft.options.map((item, position) => (position === index ? event.target.value : item)) })} className={inputClass} placeholder={`Nội dung lựa chọn ${id}`} />
                  </div>
                ))}
              </fieldset>
            )}

            {draft.kind === 'boolean' && (
              <fieldset className="flex items-center gap-5 text-sm font-semibold">
                <legend className="mb-1">Nhận định trên là:</legend>
                <label className="flex items-center gap-2"><input type="radio" name="bool" checked={draft.correctBool} onChange={() => patch({ correctBool: true })} /> Đúng</label>
                <label className="flex items-center gap-2"><input type="radio" name="bool" checked={!draft.correctBool} onChange={() => patch({ correctBool: false })} /> Sai</label>
              </fieldset>
            )}

            {draft.kind === 'shortText' && (
              <label className="block space-y-1 text-sm font-semibold">
                Các đáp án được chấp nhận (mỗi dòng một đáp án)
                <textarea value={draft.shortAnswersText} onChange={(event) => patch({ shortAnswersText: event.target.value })} rows={3} className={inputClass} placeholder={'10\nmười'} />
                <span className="block text-xs font-normal text-slate-500">Không phân biệt hoa/thường. Nên thêm các cách viết khác nhau (ví dụ “D,S,D,D” và “DSDD”).</span>
              </label>
            )}

            <label className="block space-y-1 text-sm font-semibold">
              Lời giải thích (hiện sau khi nộp bài)
              <textarea value={draft.explanation} onChange={(event) => patch({ explanation: event.target.value })} rows={4} className={inputClass} placeholder="Giải thích vì sao đáp án đúng…" />
            </label>

            <label className="block space-y-1 text-sm font-semibold">
              Ghi chú nguồn (không bắt buộc)
              <input value={draft.source} onChange={(event) => patch({ source: event.target.value })} className={inputClass} placeholder="Ví dụ: Đề kiểm tra tháng 12" />
            </label>

            {formError && <p role="alert" className="text-sm font-medium text-rose-700">{formError}</p>}

            <div className="flex justify-end gap-2 text-sm font-bold">
              <button type="button" onClick={() => setDraft(null)} className="rounded-full border border-slate-300 bg-white px-5 py-2 hover:bg-slate-50">Hủy</button>
              <button type="button" onClick={handleSave} disabled={busy} className="rounded-full bg-sky-600 px-5 py-2 text-white hover:bg-sky-700 disabled:opacity-50">{busy ? 'Đang lưu…' : 'Lưu câu hỏi'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
