/**  
 * @file AnswerOverview.tsx  
 * @description Hiển thị bảng thu nhỏ trạng thái trả lời của từng câu hỏi.  
 */

import type { Question } from '../../data/questions'
import { isAnswered, isAnswerCorrect, type AnswerValue } from '../../utils/quiz'

/**  
 * @description Props cho AnswerOverview.  
 */
export interface AnswerOverviewProps {
  /** Danh sách câu hỏi trong đề. */
  questions: Question[]
  /** Bản đồ câu trả lời theo ID câu hỏi. */
  answers: Record<string, AnswerValue>
  /** Chỉ số câu hiện tại (0-based). */
  currentIndex: number
  /** Đã nộp bài hay chưa. */
  isSubmitted: boolean
  /** Callback nhảy đến câu hỏi khác. */
  onJumpToQuestion: (index: number) => void
}

/**  
 * @description Bảng bên phải: hiển thị 30 ô nhỏ tương ứng 30 câu để xem trạng thái nhanh.  
 */
export function AnswerOverview({
  questions,
  answers,
  currentIndex,
  isSubmitted,
  onJumpToQuestion,
}: AnswerOverviewProps) {
  return (
    <aside className="flex h-full flex-col gap-3 rounded-2xl bg-white/90 p-3 shadow-md shadow-sky-100">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
            Bảng câu hỏi
          </p>
          <p className="text-[11px] text-slate-500">
            Chạm vào số câu để chuyển nhanh giữa các câu hỏi.
          </p>
        </div>
      </header>

      <div className="grid flex-1 grid-cols-6 gap-2 text-xs md:grid-cols-5">
        {questions.map((q, index) => {
          const userAnswer = answers[q.id]
          const current = index === currentIndex

          const hasValue = isAnswered(q, userAnswer)
          const isCorrect = isSubmitted && isAnswerCorrect(q, userAnswer)

          let bg = 'bg-slate-50'
          let border = 'border-slate-200'
          let text = 'text-slate-700'

          if (!isSubmitted) {
            if (hasValue) {
              bg = 'bg-sky-50'
              border = 'border-sky-300'
              text = 'text-sky-800'
            } else {
              bg = 'bg-slate-50'
              border = 'border-slate-200'
              text = 'text-slate-500'
            }
          } else {
            if (!hasValue) {
              bg = 'bg-slate-50'
              border = 'border-slate-200'
              text = 'text-slate-400'
            } else if (isCorrect) {
              bg = 'bg-emerald-50'
              border = 'border-emerald-400'
              text = 'text-emerald-800'
            } else {
              bg = 'bg-rose-50'
              border = 'border-rose-400'
              text = 'text-rose-800'
            }
          }

          const ring = current
            ? 'ring-2 ring-sky-400 ring-offset-1 ring-offset-white'
            : ''

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onJumpToQuestion(index)}
              className={`flex aspect-square items-center justify-center rounded-full border text-[11px] font-semibold transition-transform hover:scale-105 ${bg} ${border} ${text} ${ring}`}
            >
              {index + 1}
            </button>
          )
        })}
      </div>

      <footer className="space-y-1 text-[10px] text-slate-500">
        <p className="font-semibold text-slate-600">Chú thích màu sắc:</p>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2 py-0.5">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            Chưa trả lời
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2 py-0.5">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            Đã chọn (trước khi nộp)
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Đúng
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            Sai
          </span>
        </div>
      </footer>
    </aside>
  )
}
