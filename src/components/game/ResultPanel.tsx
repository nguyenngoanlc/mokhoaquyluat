
/**
 * @file ResultPanel.tsx
 * @description Phiếu tổng kết kết quả thi và chức năng tải phiếu dưới dạng ảnh PNG.
 */

import { useRef, useState } from 'react'
import type { GameResult } from './ResultPanel'

/**
 * @interface Thông tin thí sinh in trên phiếu kết quả.
 */
export interface ResultCandidate {
  fullName: string
  className: string
}

/**
 * @interface Thuộc tính hiển thị và thao tác của phiếu kết quả.
 */
export interface ResultPanelProps {
  result: GameResult
  candidate: ResultCandidate
  modeLabel: string
  onRestartGame: () => void
  onBackToIntro?: () => void
}

/**
 * @description Màn hình kết quả sau khi nộp bài, gồm phiếu có thể tải xuống.
 */
export function ResultPanel({
  result,
  candidate,
  modeLabel,
  onRestartGame,
  onBackToIntro,
}: ResultPanelProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [downloadState, setDownloadState] = useState<'idle' | 'loading' | 'error'>('idle')
  const scorePercent = result.maxScore ? Math.round((result.totalScore / result.maxScore) * 100) : 0

  /**
   * @description Chuyển phiếu kết quả thành ảnh PNG và tải về thiết bị.
   */
  const handleDownload = async () => {
    if (!cardRef.current || downloadState === 'loading') return
    setDownloadState('loading')

    try {
      const html2canvasModule = await import('html2canvas')
      const html2canvas = html2canvasModule.default
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        useCORS: true,
      })
      const link = document.createElement('a')
      const safeName = candidate.fullName.trim().replace(/[^a-zA-Z0-9-_]+/g, '-').replace(/^-|-$/g, '') || 'thi-sinh'
      link.download = `ket-qua-${safeName}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
      setDownloadState('idle')
    } catch {
      setDownloadState('error')
    }
  }

  return (
    <section className="rounded-3xl border border-sky-200 bg-white p-5 shadow-xl shadow-sky-100 md:p-7">
      <div ref={cardRef} className="rounded-2xl bg-white p-5 md:p-7">
        <div className="flex flex-col justify-between gap-5 border-b border-slate-200 pb-5 sm:flex-row sm:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">Phiếu kết quả · Toán lớp 4</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">Mở khóa quy luật số</h2>
            <p className="mt-2 text-sm text-slate-500">{modeLabel}</p>
          </div>
          <div className="rounded-2xl bg-sky-50 px-4 py-3 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">Thí sinh</p>
            <p className="mt-1 font-bold text-slate-900">{candidate.fullName}</p>
            <p className="text-slate-600">Lớp {candidate.className}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-950 p-4 text-white sm:col-span-1">
            <p className="text-xs font-semibold text-slate-300">Tổng điểm</p>
            <p className="mt-2 text-4xl font-black tabular-nums">{result.totalScore}<span className="text-xl text-slate-400">/{result.maxScore}</span></p>
            <p className="mt-2 text-sm font-bold text-sky-300">{scorePercent}%</p>
          </div>
          <StatTile label="Câu đúng" value={`${result.correctCount}/${result.totalQuestions}`} color="emerald" />
          <StatTile label="Câu sai" value={`${result.wrongCount}`} color="rose" />
          <StatTile label="Bỏ trống" value={`${result.emptyCount}`} color="amber" />
          <StatTile label="Mức dễ đúng" value={`${result.easyCorrect}`} color="emerald" />
          <StatTile label="Mức vừa đúng" value={`${result.mediumCorrect}`} color="amber" />
          <StatTile label="Mức khó đúng" value={`${result.hardCorrect}`} color="rose" />
        </div>

        <p className="mt-5 text-center text-sm font-semibold text-slate-500">Tiếp tục luyện tập để mỗi lần đều tiến bộ hơn!</p>
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={handleDownload} disabled={downloadState === 'loading'} className="rounded-full bg-sky-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-sky-200 hover:bg-sky-700 disabled:cursor-wait disabled:opacity-60">
          {downloadState === 'loading' ? 'Đang tạo ảnh…' : 'Tải ảnh kết quả PNG'}
        </button>
        <button type="button" onClick={onRestartGame} className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Làm đề mới</button>
        {onBackToIntro && <button type="button" onClick={onBackToIntro} className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Về trang đầu</button>}
      </div>

      {downloadState === 'error' && <p role="alert" className="mt-3 text-center text-sm font-medium text-rose-700">Không tạo được ảnh. Vui lòng thử lại trên trình duyệt khác.</p>}
    </section>
  )
}

/**
 * @description Ô thống kê đơn lẻ trên phiếu kết quả.
 */
function StatTile({ label, value, color }: { label: string; value: string; color: 'emerald' | 'rose' | 'amber' }) {
  const tone = {
    emerald: 'bg-emerald-50 text-emerald-800',
    rose: 'bg-rose-50 text-rose-800',
    amber: 'bg-amber-50 text-amber-800',
  }[color]

  return (
    <div className={`rounded-2xl p-4 ${tone}`}>
      <p className="text-xs font-semibold opacity-80">{label}</p>
      <p className="mt-2 text-xl font-extrabold tabular-nums">{value}</p>
    </div>
  )
}
