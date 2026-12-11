/**  
 * @file App.tsx  
 * @description Ứng dụng chính: cấu hình router và trang Home cho trò chơi "Mở khóa quy luật số".  
 */

import { HashRouter, Route, Routes } from 'react-router'
import HomePage from './pages/Home'
import QuestionManager from './pages/QuestionManager'

/**  
 * @description Component gốc của ứng dụng, thiết lập định tuyến.  
 */
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/quan-ly" element={<QuestionManager />} />
      </Routes>
    </HashRouter>
  )
}
