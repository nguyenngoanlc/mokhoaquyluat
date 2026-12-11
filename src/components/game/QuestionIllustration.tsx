/**
 * @file QuestionIllustration.tsx
 * @description Hiển thị sơ đồ dãy số chỉ khi nội dung câu hỏi phù hợp.
 */

import { ArrowRight, Sparkles } from 'lucide-react'
import type { Question } from '../../data/questions'

/**
 * @interface Dữ liệu dãy số trích xuất để minh họa.
 */
interface SequencePreview {
  values: string[]
  operation: string
}

/**
 * @description Trích xuất dãy số khi câu hỏi rõ ràng yêu cầu tìm số tiếp theo hoặc số còn thiếu.
 */
function getSequencePreview(question: Question): SequencePreview | null {
  const text = question.text
  const asksForNext =
    /số tiếp theo|số hạng tiếp theo|tiếp theo của dãy|điền số tiếp theo/i.test(text)
  const asksForMissing =
    /số còn thiếu|điền vào chỗ|điền vào dấu|điền số thích hợp|dấu hỏi chấm/i.test(text)

  if (!asksForNext && !asksForMissing) return null

  const sequenceMatch = text.match(
    /(?:dãy(?: số| phân số)?|dãy:|dãy số:)\s*([0-9][0-9\s,;./-]*(?:\.\.\.)?)/i,
  )
  if (!sequenceMatch) return null

  const source = sequenceMatch[1]
  const values = (source.match(/\d+(?:\/\d+)?/g) ?? []).slice(0, 5)
  if (values.length < 2) return null

  const numericValues = values
    .map((value) => Number(value.split('/')[0]))
    .filter(Number.isFinite)

  let operation = 'quan sát quy luật'
  if (numericValues.length >= 2) {
    const differences = numericValues.slice(1).map((value, index) => value - numericValues[index])
    const firstDifference = differences[0]

    if (differences.every((difference) => difference === firstDifference)) {
      operation = firstDifference > 0 ? `tăng ${firstDifference}` : `giảm ${Math.abs(firstDifference)}`
    } else if (
      numericValues.every(
        (value, index) => index === 0 || value === numericValues[index - 1] * 2,
      )
    ) {
      operation = 'gấp đôi'
    } else if (
      numericValues.every(
        (value, index) => index === 0 || value === numericValues[index - 1] * 3,
      )
    ) {
      operation = 'gấp ba'
    }
  }

  return { values, operation }
}

/**
 * @description Vẽ sơ đồ số cho câu hỏi tìm số tiếp theo hoặc điền số còn thiếu.
 */
export function QuestionIllustration({ question }: { question: Question }) {
  const preview = getSequencePreview(question)
  if (!preview) return null

  return (
    <div
      aria-label={`Minh họa dãy số: ${preview.values.join(', ')}`}
      className="rounded-2xl border border-sky-100 bg-gradient-to-r from-sky-50 via-white to-indigo-50 px-3 py-3 sm:px-5"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-sky-700">
          <Sparkles aria-hidden="true" size={13} />
          Dãy số trong câu hỏi
        </span>
        <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-500 shadow-sm">
          {preview.operation}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-center gap-1.5 overflow-hidden sm:gap-3">
        {preview.values.map((value, index) => (
          <div key={`${value}-${index}`} className="flex min-w-0 items-center gap-1.5 sm:gap-3">
            <span className="flex h-9 min-w-9 items-center justify-center rounded-xl border border-sky-100 bg-white px-2 text-sm font-extrabold tabular-nums text-slate-800 shadow-sm sm:h-11 sm:min-w-11 sm:text-base">
              {value}
            </span>
            {index < preview.values.length - 1 && (
              <ArrowRight className="shrink-0 text-sky-400" size={14} aria-hidden="true" />
            )}
          </div>
        ))}
        <span className="flex h-9 min-w-9 items-center justify-center rounded-xl border border-dashed border-amber-400 bg-amber-50 px-2 text-sm font-black text-amber-700 sm:h-11 sm:min-w-11 sm:text-base">
          ?
        </span>
      </div>
      <p className="mt-2 text-center text-[11px] text-slate-500">
        Tìm số tiếp theo hoặc số còn thiếu
      </p>
    </div>
  )
}
