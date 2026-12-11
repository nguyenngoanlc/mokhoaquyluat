/**  
 * @file App.tsx  
 * @description Ứng dụng chính: cấu hình router và trang Home cho trò chơi "Mở khóa quy luật số".  
 */

import { useEffect, useState, type ReactNode } from 'react'
import { HashRouter, Route, Routes } from 'react-router'
import { fetchSheetBank } from './data/questionStore'
import HomePage from './pages/Home'
import QuestionManager from './pages/QuestionManager'

/** Chờ tải câu hỏi mới nhất từ Google Sheet; lỗi mạng thì dùng bản đang có trên máy. */
function WithQuestions({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    fetchSheetBank()
      .catch((error) => console.warn(error))
      .finally(() => setReady(true))
  }, [])
  if (!ready) return <p className="p-10 text-center text-sm text-slate-500">Đang tải câu hỏi…</p>
  return <>{children}</>
}

/**  
 * @description Component gốc của ứng dụng, thiết lập định tuyến.  
 */
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<WithQuestions><HomePage /></WithQuestions>} />
        <Route path="/quan-ly" element={<QuestionManager />} />
      </Routes>
    </HashRouter>
  )
}
