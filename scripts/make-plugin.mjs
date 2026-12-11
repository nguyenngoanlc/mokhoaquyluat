// Chép thư mục dist/ vào plugin WordPress sau khi build.
import { cp, rm, mkdir, access } from 'node:fs/promises'

const target = 'wordpress-plugin/mo-khoa-quy-luat/app'
try { await access('dist/index.html') } catch {
  console.error('Chưa có dist/. Hãy chạy "npm run build" trước.')
  process.exit(1)
}
await rm(target, { recursive: true, force: true })
await mkdir(target, { recursive: true })
await cp('dist', target, { recursive: true })
console.log('Đã chép dist/ vào', target)
console.log('Giờ nén thư mục wordpress-plugin/mo-khoa-quy-luat thành .zip rồi tải lên WordPress.')
