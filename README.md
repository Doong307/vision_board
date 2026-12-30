# Manifestopia

Ứng dụng tĩnh tiếng Việt dùng React, TypeScript, Vite, shadcn/ui (Base UI), Tailwind và Canvas 2D. Sáu ảnh JPG trong `placeholder-photos` được dùng làm ảnh mẫu. Great Vibes và Plus Jakarta Sans được đóng gói cùng ứng dụng.

## Chạy cục bộ

Dùng Node 24 và npm. Chạy `npm ci`, sau đó `npm run dev`. Khi Vite đang chạy ở http://localhost:5173, mở terminal khác và chạy `npm test` với Google Chrome đã cài trên máy. Bài test dùng Playwright và tắt Web Share để đọc PNG đã tải bằng Sharp.

Chạy `npm run build` để tạo thư mục tĩnh `dist/`. Phục vụ ở gốc tên miền qua HTTPS để dùng chia sẻ tệp trên thiết bị hỗ trợ.

## Triển khai lên Vercel

Kết nối repository GitHub `Doong307/vision_board` với Vercel. Chọn framework preset **Vite**, root directory `/`, build command `npm run build` và output directory `dist`. Không cần environment variables. `vercel.json` đã cấu hình SPA rewrite để các đường dẫn như `/design-system` vẫn mở được khi truy cập trực tiếp hoặc tải lại trang. Vercel sẽ tự tạo Preview Deployment cho các nhánh khác và Production Deployment cho nhánh production đã chọn trong Project Settings.

## Design System V2.2

Mở [trang mẫu](http://localhost:5173/design-system) khi chạy Vite. Trang này dùng trực tiếp các component của ứng dụng. Khi triển khai lên máy chủ tĩnh, cấu hình đường dẫn `/design-system` trỏ về `index.html`.

- [Styleguide V2.2](manifestopia-styleguide-v2.md) quy định nhận diện. [Theme](src/index.css) khai báo token Tailwind 4 và biến shadcn. Dùng `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `text-destructive` và `text-success` theo vai trò. Các giá trị `--color-*` cũng dùng được trong CSS.
- [Component](src/components/ui) dùng shadcn base-nova và Base UI. Chọn Button mặc định cho thao tác chính, secondary cho thao tác phụ, outline hoặc ghost cho thao tác ít nổi bật. Đặt tên truy cập cho nút chỉ có biểu tượng. Dùng Field, FieldLabel, Input và FieldError cùng `aria-invalid` để thông báo lỗi.
- Dùng Great Vibes 400 cho chữ trang trí ngắn qua các lớp `display`, `script-title` và `quote`. Plus Jakarta Sans dùng cho tiêu đề chức năng, nội dung và điều khiển. [Wordmark](src/components/Wordmark.tsx) dùng chung logo Burgundy Sticker gốc trên cả hai trang. Font nội dung trên ảnh xuất được quản lý riêng trong `src/data/fonts.json`.
- [Trang mẫu](src/DesignSystem.tsx) minh họa cách kết hợp component. [Trình chỉnh sửa](src/Editor.tsx) và [CSS bố cục](src/editor.css) được tải riêng để tránh ảnh hưởng trang mẫu.
- Chạy `node test-design.mjs` khi Vite đang chạy để kiểm tra chiều rộng, font, nhập liệu và hộp thoại bằng bàn phím. Đặt `TEST_ORIGIN` nếu dùng cổng khác. Chạy `npm test` để kiểm tra luồng xuất PNG.

## QA trước khi phát hành

- Chrome cục bộ đã qua kiểm thử chọn 2–6 ảnh WebP, ba bố cục, tám preset, kích thước 720 × 1600, reset, giới hạn sáu ảnh, tệp HEIC giả bị lỗi, chặn tải ảnh mẫu và kiểm tra kích thước PNG. Kiểm tra chiều rộng trang ở 360 và 1280 px.
- Cần thử iOS Safari và Android Chrome trên máy thật với ảnh JPG có EXIF, PNG, HEIC thật, ảnh 48 MP, bộ ảnh ngang dọc hỗn hợp. Kiểm tra bộ nhớ, vùng đồng hồ, dấu tiếng Việt, chia sẻ, lưu và đặt hình nền.
- Trước khi chia sẻ rộng, kiểm tra trang HTTPS ẩn danh và quyền truy cập kênh GitHub Issues trong Hướng dẫn. Xem thêm PRD-Manifestopia.md.
