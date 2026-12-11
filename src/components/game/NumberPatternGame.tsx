/**
 * @file NumberPatternGame.tsx
 * @description Quản lý câu hỏi, đề thi, đồng hồ, chấm điểm và kết quả trò chơi quy luật dãy số.
 */

import { useEffect, useMemo, useState } from 'react'
import type { Question } from '../../data/questions'
import { getQuestions } from '../../data/questionStore'
import { QuestionCard } from './QuestionCard'
import { AnswerOverview } from './AnswerOverview'
import { ResultPanel, type GameResult } from './ResultPanel'
import { isAnswered, isAnswerCorrect, type AnswerValue } from '../../utils/quiz'

/**
 * @description Thời lượng làm bài là 30 phút.
 */
const TOTAL_TIME_SECONDS = 30 * 60

/**
 * @description Lưu lựa chọn của người chơi theo mã câu hỏi.
 */
type AnswerMap = Record<string, AnswerValue>

/**
 * @description Chế độ đề thi đang được chọn.
 */
export type GameMode = 'mixed' | 'easy' | 'medium' | 'hard'

/**
 * @interface Thông tin thí sinh cần hiển thị trên phiếu kết quả.
 */
export interface CandidateInfo {
  fullName: string
  className: string
}

/**
 * @interface Các thuộc tính đầu vào của trò chơi.
 */
export interface NumberPatternGameProps {
  onRestartFromIntro?: () => void
  mode?: GameMode
  candidate: CandidateInfo
}

/**
 * @description Kết quả xây dựng đề thi: danh sách câu hỏi và thông tin đề.
 */
interface BuiltExam {
  questions: Question[]
  examLabel: string
  examIndex: number
}

/**
 * @description Trộn ngẫu nhiên một mảng bằng thuật toán Fisher–Yates và trả về mảng mới.
 * @param items Mảng đầu vào.
 */
function shuffleArray<T>(items: T[]): T[] {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    const temp = result[index]
    result[index] = result[randomIndex]
    result[randomIndex] = temp
  }
  return result
}

/**
 * @description Lấy ngẫu nhiên tối đa count phần tử từ mảng nguồn.
 * Nếu số lượng phần tử nhỏ hơn count thì lấy hết rồi trộn.
 * @param source Mảng nguồn.
 * @param count Số lượng mong muốn.
 */
function pickRandomItems<T>(source: T[], count: number): T[] {
  if (source.length <= count) {
    return shuffleArray(source)
  }
  const shuffled = shuffleArray(source)
  return shuffled.slice(0, count)
}

/**
 * @description Xây dựng đề thi bằng cách trộn ngẫu nhiên câu hỏi:
 * - easy / medium / hard: tối đa 30 câu từ đúng mức độ.
 * - mixed: 10 khó (3 điểm), 10 vừa (2 điểm), 10 dễ (1 điểm), sau đó trộn ngẫu nhiên toàn bộ.
 * Nếu một ngân hàng chưa đủ số câu, dùng tối đa số câu hiện có.
 * @param mode Chế độ đề thi.
 */
function buildExam(mode: GameMode): BuiltExam {
  const easy = getQuestions('easy')
  const medium = getQuestions('medium')
  const hard = getQuestions('hard')

  if (mode === 'mixed') {
    const hardPicked = pickRandomItems(hard, 10)
    const mediumPicked = pickRandomItems(medium, 10)
    const easyPicked = pickRandomItems(easy, 10)

    const questions: Question[] = shuffleArray([
      ...hardPicked,
      ...mediumPicked,
      ...easyPicked,
    ])

    const label = `Đề hỗn hợp ngẫu nhiên (${easyPicked.length} dễ, ${mediumPicked.length} vừa, ${hardPicked.length} khó)`
    return {
      questions,
      examLabel: label,
      examIndex: 1,
    }
  }

  const bank = mode === 'easy' ? easy : mode === 'medium' ? medium : hard
  const picked = pickRandomItems(bank, 30)

  const modeLabel =
    mode === 'easy' ? 'Mức dễ' : mode === 'medium' ? 'Mức vừa' : 'Mức khó'

  const label =
    picked.length === 30
      ? `${modeLabel} · 30 câu ngẫu nhiên`
      : `${modeLabel} · ${picked.length} câu (ngân hàng hiện chưa đủ 30 câu)`

  return {
    questions: picked,
    examLabel: label,
    examIndex: 1,
  }
}

/**
 * @description Trò chơi quy luật số với bộ câu hỏi, đồng hồ đếm ngược và chấm điểm.
 */
export function NumberPatternGame({
  onRestartFromIntro,
  mode = 'mixed',
  candidate,
}: NumberPatternGameProps) {
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerMap>({})
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME_SECONDS)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [result, setResult] = useState<GameResult | null>(null)
  const [examLabel, setExamLabel] = useState<string>('')

  /**
   * @description Khởi tạo câu hỏi và trạng thái đáp án cho lượt thi, theo đề đã chọn.
   */
  useEffect(() => {
    const built = buildExam(mode)
    setQuestions(built.questions)
    const initialAnswers: AnswerMap = {}
    built.questions.forEach((question) => {
      initialAnswers[question.id] = null
    })
    setAnswers(initialAnswers)
    setExamLabel(built.examLabel)
    setCurrentIndex(0)
    setIsSubmitted(false)
    setResult(null)
    setTimeLeft(TOTAL_TIME_SECONDS)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode])

  /**
   * @description Chạy đồng hồ và tự nộp bài khi hết giờ.
   */
  useEffect(() => {
    if (isSubmitted || questions.length === 0) return
    const intervalId = window.setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          window.clearInterval(intervalId)
          handleSubmit()
          return 0
        }
        return previous - 1
      })
    }, 1000)
    return () => window.clearInterval(intervalId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSubmitted, questions.length])

  const answeredCount = useMemo(
    () =>
      questions.filter((question) => {
        const value = answers[question.id]
        return isAnswered(question, value)
      }).length,
    [answers, questions],
  )

  /**
   * @description Trả về điểm của một câu tùy theo chế độ thi.
   * - mixed: easy=1, medium=2, hard=3.
   * - chế độ khác: mỗi câu 1 điểm.
   */
  const getQuestionScore = (question: Question): number => {
    if (mode !== 'mixed') return 1
    if (question.difficulty === 'easy') return 1
    if (question.difficulty === 'medium') return 2
    return 3
  }

  /**
   * @description Cập nhật đáp án câu hỏi hiện tại (mọi dạng câu hỏi).
   */
  const handleChangeAnswer = (questionId: string, value: AnswerValue) => {
    if (isSubmitted) return
    setAnswers((previous) => ({ ...previous, [questionId]: value }))
  }

  /**
   * @description Chuyển sang câu kế tiếp.
   */
  const handleNext = () =>
    setCurrentIndex((previous) => Math.min(previous + 1, questions.length - 1))

  /**
   * @description Chuyển về câu trước.
   */
  const handlePrev = () => setCurrentIndex((previous) => Math.max(previous - 1, 0))

  /**
   * @description Mở một câu hỏi từ bảng tổng quan.
   */
  const handleJumpToQuestion = (index: number) => setCurrentIndex(index)

  /**
   * @description Chấm bài và tổng hợp số câu đúng, sai, bỏ trống cùng điểm số.
   */
  const evaluateResult = (): GameResult => {
    let totalScore = 0
    let easyCorrect = 0
    let mediumCorrect = 0
    let hardCorrect = 0
    let correctCount = 0
    let wrongCount = 0
    let emptyCount = 0
    let maxScore = 0

    questions.forEach((question) => {
      const points = getQuestionScore(question)
      maxScore += points
      const answer = answers[question.id]

      if (!isAnswered(question, answer)) {
        emptyCount += 1
        return
      }

      if (isAnswerCorrect(question, answer)) {
        correctCount += 1
        totalScore += points
        if (question.difficulty === 'easy') easyCorrect += 1
        else if (question.difficulty === 'medium') mediumCorrect += 1
        else hardCorrect += 1
      } else {
        wrongCount += 1
      }
    })

    return {
      totalScore,
      maxScore,
      correctCount,
      wrongCount,
      emptyCount,
      easyCorrect,
      mediumCorrect,
      hardCorrect,
      totalQuestions: questions.length,
    }
  }

  /**
   * @description Chấm bài một lần và hiện phiếu kết quả.
   */
  const handleSubmit = () => {
    if (isSubmitted || questions.length === 0) return
    const nextResult = evaluateResult()
    setResult(nextResult)
    setIsSubmitted(true)
  }

  /**
   * @description Tạo lượt thi mới trên cùng chế độ (trộn lại đề ngẫu nhiên).
   */
  const handleRestart = () => {
    const built = buildExam(mode)
    setQuestions(built.questions)
    const initialAnswers: AnswerMap = {}
    built.questions.forEach((question) => {
      initialAnswers[question.id] = null
    })
    setAnswers(initialAnswers)
    setCurrentIndex(0)
    setIsSubmitted(false)
    setResult(null)
    setTimeLeft(TOTAL_TIME_SECONDS)
    setExamLabel(built.examLabel)
  }

  /**
   * @description Chuyển số giây thành chuỗi mm:ss.
   * @param seconds Số giây còn lại.
   */
  const formatTime = (seconds: number) =>
    `${Math.floor(seconds / 60)
      .toString()
      .padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-6 text-center text-base text-slate-700">
        Đang chuẩn bị đề thi…
      </div>
    )
  }

  const currentQuestion = questions[currentIndex]
  const critical = timeLeft <= 5 * 60
  const warning = timeLeft <= 10 * 60 && timeLeft > 5 * 60
  const progress = `${Math.max(0, Math.min(100, (timeLeft / TOTAL_TIME_SECONDS) * 100))}%`
  const timerColor = critical ? 'bg-rose-500' : warning ? 'bg-amber-400' : 'bg-emerald-500'
  const modeLabel =
    mode === 'mixed'
      ? 'Đề hỗn hợp'
      : mode === 'easy'
        ? 'Mức dễ'
        : mode === 'medium'
          ? 'Mức vừa'
          : 'Mức khó'

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 rounded-2xl bg-gradient-to-r from-sky-50 via-white to-indigo-50 p-4 shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
            Lượt thi của {candidate.fullName}
          </p>
          <p className="mt-1 text-sm md:text-base text-slate-700">
            Lớp{' '}
            <span className="font-bold text-slate-900">
              {candidate.className}
            </span>
            <span className="mx-2 text-slate-300">·</span>
            Câu{' '}
            <span className="font-bold text-sky-700">
              {currentIndex + 1}/{questions.length}
            </span>
            <span className="mx-2 text-slate-300">·</span>
            Đã trả lời{' '}
            <span className="font-bold text-emerald-700">
              {answeredCount}/{questions.length}
            </span>
          </p>
          <p className="mt-1 text-xs md:text-sm font-medium text-slate-600">
            Chế độ: {modeLabel}
            {examLabel && (
              <>
                <span className="mx-1 text-slate-400">·</span>
                <span className="font-semibold text-sky-700">{examLabel}</span>
              </>
            )}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-full border-4 bg-white text-sm md:text-base font-bold tabular-nums ${
              critical
                ? 'border-rose-400 text-rose-700'
                : warning
                  ? 'border-amber-400 text-amber-700'
                  : 'border-emerald-400 text-emerald-700'
            }`}
          >
            {formatTime(timeLeft)}
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-600">Thời gian còn lại</p>
            <div className="mt-1 h-2 w-36 overflow-hidden rounded-full bg-slate-100 md:w-44">
              <div
                className={`h-full rounded-full transition-all ${timerColor}`}
                style={{ width: progress }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(280px,0.8fr)]">
        <div className="space-y-3">
          <QuestionCard
            question={currentQuestion}
            answerValue={answers[currentQuestion.id] ?? null}
            onAnswerChange={handleChangeAnswer}
            isSubmitted={isSubmitted}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm md:text-base font-semibold text-slate-700 disabled:opacity-40"
              >
                ← Câu trước
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={currentIndex === questions.length - 1}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm md:text-base font-semibold text-slate-700 disabled:opacity-40"
              >
                Câu tiếp →
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {!isSubmitted && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="rounded-full bg-emerald-600 px-5 py-2 text-sm md:text-base font-bold text-white shadow hover:bg-emerald-700"
                >
                  Nộp bài
                </button>
              )}
              <button
                type="button"
                onClick={handleRestart}
                className="rounded-full border border-sky-200 bg-white px-4 py-2 text-sm md:text-base font-semibold text-sky-700 hover:bg-sky-50"
              >
                Làm đề mới
              </button>
            </div>
          </div>
        </div>
        <AnswerOverview
          questions={questions}
          answers={answers}
          currentIndex={currentIndex}
          isSubmitted={isSubmitted}
          onJumpToQuestion={handleJumpToQuestion}
        />
      </div>

      {result && (
        <ResultPanel
          result={result}
          candidate={candidate}
          modeLabel={`${modeLabel}${examLabel ? ` · ${examLabel}` : ''}`}
          onRestartGame={handleRestart}
          onBackToIntro={onRestartFromIntro}
        />
      )}
    </div>
  )
}
