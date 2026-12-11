/**  
 * @file QuestionCard.tsx  
 * @description Component hiển thị nội dung 1 câu hỏi và các phương án trả lời.  
 * Hỗ trợ nhiều dạng: 1 đáp án, nhiều đáp án, Đúng/Sai và điền đáp án ngắn.  
 */

import { useState } from 'react'
import type { Question } from '../../data/questions'
import { QuestionIllustration } from './QuestionIllustration'
import type { AnswerValue } from '../../utils/quiz'

/**  
 * @description Props cho QuestionCard.  
 */
export interface QuestionCardProps {
  /** Câu hỏi cần hiển thị. */
  question: Question
  /** Giá trị lựa chọn hiện tại của học sinh. */
  answerValue: AnswerValue
  /** Có đang ở trạng thái đã nộp bài hay chưa. */
  isSubmitted: boolean
  /**  
   * Callback khi người dùng thay đổi câu trả lời.  
   * @param questionId ID câu hỏi.  
   * @param value Giá trị câu trả lời mới.  
   */
  onAnswerChange: (questionId: string, value: AnswerValue) => void
}

/**  
 * @description Hiển thị câu hỏi + các lựa chọn dưới dạng thẻ lớn, thân thiện với học sinh tiểu học.  
 */
export function QuestionCard({
  question,
  answerValue,
  isSubmitted,
  onAnswerChange,
}: QuestionCardProps) {
  const [showExplanation, setShowExplanation] = useState(false)

  /**
   * @description Lấy nhãn màu tương ứng với mức độ khó.
   */
  const difficultyBadge = (() => {
    if (question.difficulty === 'easy') {
      return {
        label: 'DỄ · 1 điểm',
        className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      }
    }
    if (question.difficulty === 'medium') {
      return {
        label: 'VỪA · 2 điểm',
        className: 'bg-amber-50 text-amber-700 border-amber-200',
      }
    }
    return {
      label: 'KHÓ · 3 điểm',
      className: 'bg-rose-50 text-rose-700 border-rose-200',
    }
  })()

  const kind = question.kind ?? 'single'

  /**
   * @description Xử lý khi click vào 1 lựa chọn (cho dạng single và multiple).
   * @param optionId ID lựa chọn.
   */
  const handleClickOption = (optionId: string) => {
    if (isSubmitted) return

    if (kind === 'multiple') {
      const current = Array.isArray(answerValue) ? answerValue : []
      const exists = current.includes(optionId)
      const next = exists ? current.filter((id) => id !== optionId) : [...current, optionId]
      onAnswerChange(question.id, next)
      return
    }

    // Mặc định: câu 1 đáp án đúng.
    onAnswerChange(question.id, optionId)
  }

  /**
   * @description Xử lý thay đổi trường nhập cho dạng điền đáp án.
   * @param value Chuỗi học sinh nhập.
   */
  const handleChangeShortText = (value: string) => {
    if (isSubmitted) return
    onAnswerChange(question.id, value)
  }

  /**
   * @description Xử lý chọn Đúng / Sai cho dạng boolean.
   * @param value Giá trị boolean tương ứng.
   */
  const handleChangeBoolean = (value: boolean) => {
    if (isSubmitted) return
    onAnswerChange(question.id, value)
  }

  const hasExplanation = typeof question.explanation === 'string' && question.explanation.trim().length > 0

  return (
    <article className="flex flex-col gap-3 rounded-2xl bg-white/95 p-4 shadow-md shadow-sky-100">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex w-fit items-center rounded-full border px-3 py-1 text-xs font-semibold ${difficultyBadge.className}`}
            >
              {difficultyBadge.label}
            </span>
            <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-700">
              {kind === 'multiple'
                ? 'CHỌN NHIỀU ĐÁP ÁN'
                : kind === 'boolean'
                  ? 'ĐÚNG / SAI'
                  : kind === 'shortText'
                    ? 'ĐIỀN ĐÁP ÁN'
                    : 'CHỌN MỘT ĐÁP ÁN'}
            </span>
          </div>
          <p className="text-base md:text-lg font-semibold leading-relaxed text-slate-900">
            {question.text}
          </p>
        </div>
        {question.source && (
          <span className="mt-1 rounded-full bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-500">
            {question.source}
          </span>
        )}
      </header>

      <QuestionIllustration question={question} />

      {/* Dạng câu hỏi theo kind */}
      {kind === 'shortText' ? (
        <div className="mt-2">
          <label className="block text-sm md:text-base font-semibold text-slate-700">
            Câu trả lời của em:
          </label>
          <input
            type="text"
            value={typeof answerValue === 'string' ? answerValue : ''}
            onChange={(event) => handleChangeShortText(event.target.value)}
            disabled={isSubmitted}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-base md:text-lg text-slate-900 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 disabled:bg-slate-100"
            placeholder="Ghi số hoặc từ thích hợp..."
          />
        </div>
      ) : kind === 'boolean' ? (
        <div className="mt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => handleChangeBoolean(true)}
            disabled={isSubmitted}
            className={`flex-1 min-w-[120px] rounded-2xl border px-4 py-2.5 text-center text-sm md:text-base font-semibold ${
              answerValue === true
                ? 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm'
                : 'border-slate-300 bg-slate-50 text-slate-800'
            } disabled:opacity-50`}
          >
            Đúng
          </button>
          <button
            type="button"
            onClick={() => handleChangeBoolean(false)}
            disabled={isSubmitted}
            className={`flex-1 min-w-[120px] rounded-2xl border px-4 py-2.5 text-center text-sm md:text-base font-semibold ${
              answerValue === false
                ? 'border-rose-500 bg-rose-50 text-rose-800 shadow-sm'
                : 'border-slate-300 bg-slate-50 text-slate-800'
            } disabled:opacity-50`}
          >
            Sai
          </button>
        </div>
      ) : (
        <div className="mt-1 grid gap-2 md:grid-cols-2">
          {question.options.map((opt) => {
            const isCorrectAnswer = opt.id === question.correctOptionId
            const selectedIds =
              kind === 'multiple' && Array.isArray(answerValue) ? answerValue : []
            const isSelected =
              kind === 'multiple'
                ? selectedIds.includes(opt.id)
                : typeof answerValue === 'string' && answerValue === opt.id

            let borderColor = 'border-slate-200'
            let bgColor = 'bg-slate-50'
            let textColor = 'text-slate-800'
            let badgeBg = 'bg-sky-100 text-sky-700'
            let extraClasses = 'hover:bg-slate-100'

            if (!isSubmitted) {
              if (isSelected) {
                borderColor = 'border-sky-400'
                bgColor = 'bg-sky-50'
                badgeBg = 'bg-sky-500 text-white'
                extraClasses = 'shadow-sm'
              }
            } else {
              // Sau khi nộp bài: hiển thị đáp án đúng (xanh) và chọn sai (đỏ).
              const isUserSelectedWrong = isSelected && !isCorrectAnswer
              if (isCorrectAnswer) {
                borderColor = 'border-emerald-500'
                bgColor = 'bg-emerald-50'
                textColor = 'text-emerald-800'
                badgeBg = 'bg-emerald-500 text-white'
                extraClasses = 'shadow-sm'
              } else if (isUserSelectedWrong) {
                borderColor = 'border-rose-400'
                bgColor = 'bg-rose-50'
                textColor = 'text-rose-800'
                badgeBg = 'bg-rose-500 text-white'
                extraClasses = 'shadow-sm'
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleClickOption(opt.id)}
                className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm md:text-base transition-colors ${borderColor} ${bgColor} ${extraClasses}`}
              >
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-xs md:text-sm font-semibold ${badgeBg}`}
                >
                  {opt.id}
                </span>
                <span className={`${textColor}`}>{opt.text}</span>
              </button>
            )
          })}
        </div>
      )}

      {isSubmitted && (
        <div className="mt-2 flex flex-col gap-2 text-xs md:text-sm text-slate-600">
          <p>
            Ô màu xanh lá là đáp án đúng. Nếu em chọn sai sẽ được tô bằng màu đỏ để dễ nhìn lại.
          </p>
          {hasExplanation && (
            <button
              type="button"
              onClick={() => setShowExplanation((previous) => !previous)}
              className="self-start rounded-full border border-sky-200 bg-sky-50 px-4 py-1.5 text-xs md:text-sm font-semibold text-sky-800 hover:bg-sky-100"
            >
              {showExplanation ? 'Ẩn giải thích' : 'Xem giải thích vì sao đáp án đúng'}
            </button>
          )}
          {showExplanation && hasExplanation && (
            <div className="mt-1 rounded-xl bg-slate-50 px-3 py-2 text-[11px] md:text-sm leading-relaxed text-slate-700">
              {question.explanation}
            </div>
          )}
        </div>
      )}
    </article>
  )
}
