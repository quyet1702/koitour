# Kiến trúc và Luồng xử lý SSR (Server-Side Rendering)

Tài liệu này mô tả chi tiết luồng thực thi (flow) từ khi người dùng gõ URL vào trình duyệt cho đến khi trang web hiển thị và có thể tương tác được. Luồng này đi qua 4 file cốt lõi của hệ thống.

## Sơ đồ luồng tổng quan

```text
[Browser] GET /orders
   │
   ▼
1. server/index.ts (Express App)
   │ Middleware, Static files, gắn Request ID
   ▼
2. server/routes.ts (Router Handler)
   │ Parse Query -> Fetch API -> Lấy InitialData
   ▼
3. server/render.tsx (React SSR)
   │ renderToString -> Tạo HTML -> Inject Script/Data
   ▼
[Browser] Nhận HTML, hiển thị giao diện tĩnh (Non-interactive)
   │ Tải /public/dist/client.js
   ▼
4. src/client.tsx (Client Hydration)
   │ Đọc Data -> Load Page Chunk -> hydrateRoot -> Giao diện tương tác được
```

---

## Chi tiết từng bước thực thi

### Bước 1: Tiếp nhận Request (`server/index.ts`)
- Đây là điểm vào (entry point) của Node.js Server (Express).
- **Nhiệm vụ:**
  - Chạy các middleware cơ bản: `compression` (nén response), tạo `x-request-id` để theo dõi log.
  - Phục vụ các file tĩnh (static files) từ thư mục `/public` với cấu hình Cache phù hợp.
  - Định nghĩa các Mock API (nếu có).
  - Chuyển tiếp request đến bộ định tuyến (Router) thông qua hàm `setupRoutes(app)`.

### Bước 2: Xử lý Logic Route và Fetch Data (`server/routes.ts`)
- File này chứa các định tuyến URL của ứng dụng (VD: `/orders`, `/dashboard`, `/login`).
- **Nhiệm vụ (Chuẩn 3 bước):**
  1. **Parse Query:** Đọc thông tin từ URL (ví dụ `customer_id`, `page`).
  2. **Fetch Data:** Gọi API để lấy dữ liệu cần thiết cho lần hiển thị đầu tiên (Initial Load). Không lấy thừa dữ liệu.
  3. **Render:** Chuyển tên Component (VD: `'OrdersPage'`) và dữ liệu (`initialData`) vào hàm `renderSSR`.

### Bước 3: Render HTML tại Server (`server/render.tsx`)
- Nơi React biến các Component thành chuỗi HTML để gửi về trình duyệt.
- **Nhiệm vụ:**
  - Khớp tên `pageName` với Component tương ứng (qua `pageRegistry`).
  - Dùng hàm `renderToString` của React để tạo ra HTML tĩnh của ứng dụng (bao gồm cả `Layout`, `ErrorBoundary` và Page Component).
  - **Data Injection (Hợp đồng SSR):** Chuyển đổi an toàn (chống XSS) `initialData` bằng thư viện `devalue` và nhúng thẳng vào thẻ `<script>` dưới dạng biến global (`window.__PAGE_NAME__` và `window.__INITIAL_DATA__`).
  - Lắp ráp thành một file HTML hoàn chỉnh và trả về cho trình duyệt. Kèm theo thẻ `<script src="/public/dist/client.js" type="module"></script>` và CSS đã được gán **Cache Busting** qua `process.env.APP_VERSION`.

### Bước 4: Khởi chạy và Hydrate tại Client (`src/client.tsx`)
- Mã nguồn này chạy trên trình duyệt (Browser) sau khi nhận được HTML từ Server.
- **Nhiệm vụ:**
  - Trình duyệt hiển thị ngay lập tức HTML tĩnh (giúp SEO tốt và user thấy nội dung nhanh).
  - Đọc thông tin trang hiện tại và dữ liệu khởi tạo từ `window.__PAGE_NAME__` và `window.__INITIAL_DATA__`.
  - **Code Splitting (Dynamic Import):** Dựa vào `pageName`, nó sẽ gọi `import()` để tải riêng phần code chunk của trang đó (VD: tải `OrdersPage-[hash].js` thay vì tải toàn bộ code các trang).
  - **Hydration:** Sau khi tải xong chunk code của Page, gọi React `hydrateRoot` để "đính kèm" các sự kiện (event listeners) vào HTML tĩnh, biến trang web thành một ứng dụng React sống động (tương tác được).

---

## Các tính năng Bảo mật & Tối ưu đã được tích hợp (Bản Base Hoàn Thiện)

Bản base này được thiết kế theo triết lý "nhẹ nhưng chắc", loại bỏ hoàn toàn các framework dư thừa nhưng vẫn đảm bảo tiêu chuẩn Production:

1. **Hiệu năng & Tối ưu tải trang:**
   - **Code Splitting:** Sử dụng `esbuild` với Dynamic Import để chia nhỏ file `client.js`. Trình duyệt chỉ tải phần JS cần thiết cho trang hiện tại.
   - **Caching & Cache Busting:** Tĩnh hoá các tài nguyên với Cache-Control dài hạn (1 năm) ở Express. CSS được đính kèm version qua `process.env.APP_VERSION` để tự động xoá cache khi có bản cập nhật.
   - **Compression:** Bật nén Gzip/Brotli cho toàn bộ response trả về.

2. **Bảo mật (Zero-dependency):**
   - **Chống XSS:** Dùng `devalue` để serialize dữ liệu initialData, an toàn tuyệt đối với các ký tự nguy hiểm.
   - **Security Headers:** Tự code 6 lớp khiên bảo vệ HTTP Header (thay thế Helmet) để chống Clickjacking (`X-Frame-Options`), MIME-sniffing, và ẩn danh tính Express (`X-Powered-By`).

3. **Vận hành & Độ ổn định Server (Node.js):**
   - **Graceful Shutdown:** Bắt tín hiệu `SIGTERM` / `SIGINT` để từ chối request mới và đợi request cũ xử lý xong trước khi tắt Server (Rất quan trọng khi deploy qua PM2/Docker).
   - **Global Exception Handlers:** Hứng toàn bộ lỗi `unhandledRejection` và `uncaughtException` để Server không bị crash đột ngột vì những lỗi Promise quên catch.
   - **Trust Proxy:** Sẵn sàng đứng sau Nginx/Cloudflare và lấy chính xác IP thật của người dùng.
   - **Observability:** Khởi tạo và truyền `x-request-id` xuyên suốt vòng đời request để dễ dàng trace log.
