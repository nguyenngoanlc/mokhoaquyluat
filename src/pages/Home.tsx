
/**
 * @file Home.tsx
 * @description Trang giới thiệu, nhập thông tin thí sinh và khởi chạy trò chơi quy luật số.
 */

import { useState } from 'react'
import { NumberPatternGame } from '../components/game/NumberPatternGame'
import type { GameMode } from '../components/game/NumberPatternGame'

/**
 * @interface Thông tin thí sinh được nhập trước khi làm bài.
 */
interface CandidateInfo {
  fullName: string
  className: string
}

/**
 * @description Trang chính quản lý thông tin thí sinh và lựa chọn chế độ thi.
 */
export default function Home() {
  const [started, setStarted] = useState(false)
  const [gameKey, setGameKey] = useState(0)
  const [selectedMode, setSelectedMode] = useState<GameMode>('mixed')
  const [fullName, setFullName] = useState('')
  const [className, setClassName] = useState('')
  const [formError, setFormError] = useState('')

  /**
   * @description Bắt đầu lượt thi khi họ tên và lớp đã được nhập.
   */
  const handleStart = () => {
    const name = fullName.trim()
    const studentClass = className.trim()

    if (!name || !studentClass) {
      setFormError('Vui lòng nhập đầy đủ họ và tên, lớp trước khi bắt đầu.')
      return
    }

    setFormError('')
    setGameKey((previous) => previous + 1)
    setStarted(true)
  }

  /**
   * @description Quay lại trang giới thiệu mà vẫn giữ thông tin đã nhập.
   */
  const handleBackToIntro = () => {
    setStarted(false)
  }

  /**
   * @description Trả về kiểu dáng của thẻ chế độ đang được chọn.
   */
  const modeCardClass = (mode: GameMode) =>
    `flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition ${
      selectedMode === mode
        ? 'border-sky-500 bg-sky-50 text-sky-950 shadow-md shadow-sky-100'
        : 'border-slate-200 bg-white text-slate-700 hover:border-sky-200 hover:bg-slate-50'
    }`

  const candidate: CandidateInfo = {
    fullName: fullName.trim(),
    className: className.trim(),
  }

  return (
    <div className="min-h-screen bg-[#f4f8fc] text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-600 text-xl font-black text-white shadow-lg shadow-sky-200">
            ∑
          </span>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-slate-900">MỞ KHÓA QUY LUẬT</h1>
            <p className="text-xs text-slate-500">Không gian luyện tập Toán lớp 4</p>
          </div>
          <a href="#/quan-ly" className="ml-auto rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">
            Quản lý câu hỏi
          </a>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-12">
        {!started ? (
          <>
            <section className="space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-800">
                <span>✦</span> THỬ THÁCH TOÁN HỌC LỚP 4
              </div>

              <div>
                <h2 className="max-w-2xl text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-5xl">
                  Mỗi dãy số
                  <span className="block text-sky-600">đều có bí mật.</span>
                  <span className="block">Bạn tìm ra chứ?</span>
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                  Quan sát quy luật, suy luận và chinh phục thử thách theo mức độ phù hợp với bạn.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button type="button" onClick={() => setSelectedMode('mixed')} className={modeCardClass('mixed')} aria-pressed={selectedMode === 'mixed'}>
                  <span className="text-sm font-bold">🌈 Đề hỗn hợp</span>
                  <span className="text-xs leading-5 text-slate-600">10 câu mỗi mức độ · tối đa 60 điểm</span>
                </button>
                <button type="button" onClick={() => setSelectedMode('easy')} className={modeCardClass('easy')} aria-pressed={selectedMode === 'easy'}>
                  <span className="text-sm font-bold">🌱 Mức dễ</span>
                  <span className="text-xs leading-5 text-slate-600">30 câu · tối đa 30 điểm</span>
                </button>
                <button type="button" onClick={() => setSelectedMode('medium')} className={modeCardClass('medium')} aria-pressed={selectedMode === 'medium'}>
                  <span className="text-sm font-bold">🧩 Mức vừa</span>
                  <span className="text-xs leading-5 text-slate-600">30 câu · tối đa 30 điểm</span>
                </button>
                <button type="button" onClick={() => setSelectedMode('hard')} className={modeCardClass('hard')} aria-pressed={selectedMode === 'hard'}>
                  <span className="text-sm font-bold">🚀 Mức khó</span>
                  <span className="text-xs leading-5 text-slate-600">30 câu · tối đa 30 điểm</span>
                </button>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-sky-700">Thông tin thí sinh</p>
                  <p className="mt-1 text-sm text-slate-500">Vui lòng điền trước khi bắt đầu bài thi.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-1.5">
                    <span className="text-sm font-semibold text-slate-700">Họ và tên <span className="text-rose-600">*</span></span>
                    <input
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      autoComplete="name"
                      placeholder="Ví dụ: Nguyễn Minh An"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                    />
                  </label>
                  <label className="space-y-1.5">
                    <span className="text-sm font-semibold text-slate-700">Lớp <span className="text-rose-600">*</span></span>
                    <input
                      value={className}
                      onChange={(event) => setClassName(event.target.value)}
                      placeholder="Ví dụ: 4A"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                    />
                  </label>
                </div>
                {formError && <p role="alert" className="mt-3 text-sm font-medium text-rose-700">{formError}</p>}
                <button
                  type="button"
                  onClick={handleStart}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-200 transition hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-200"
                >
                  Bắt đầu làm bài <span aria-hidden="true">→</span>
                </button>
                <p className="mt-3 text-center text-xs text-slate-500">30 câu hỏi · 30 phút · Có thể xem lại kết quả sau khi nộp</p>
              </div>
            </section>

            <aside className="relative overflow-hidden rounded-[2rem] bg-slate-950 p-7 text-white shadow-2xl shadow-slate-300">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">Luyện tập thông minh</p>
                <h3 className="mt-3 text-2xl font-bold leading-snug">Tập trung quan sát. Tự tin suy luận.</h3>
                <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs text-slate-300">Câu hỏi minh họa</p>
                  <p className="mt-3 text-xl font-bold tracking-wide">2 <span className="text-sky-300">→</span> 4 <span className="text-sky-300">→</span> 6 <span className="text-sky-300">→</span> 8 <span className="text-amber-300">→ ?</span></p>
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {['9', '10', '11', '12'].map((answer, index) => (
                      <div key={answer} className={`rounded-xl border px-3 py-2 text-sm ${index === 1 ? 'border-emerald-300/60 bg-emerald-300/10 text-emerald-200' : 'border-white/10 bg-white/5 text-slate-300'}`}>
                        <span className="mr-2 text-xs text-slate-500">{String.fromCharCode(65 + index)}</span>{answer}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between text-xs text-slate-300">
                  <span>Quan sát quy luật</span><span>+</span><span>Suy luận</span><span>+</span><span className="font-bold text-amber-300">Thành công</span>
                </div>
              </div>
            </aside>
          </>
        ) : (
          <section className="lg:col-span-2">
            <NumberPatternGame
              key={gameKey}
              mode={selectedMode}
              candidate={candidate}
              onRestartFromIntro={handleBackToIntro}
            />
          </section>
        )}
      </main>
    </div>
  )
}
