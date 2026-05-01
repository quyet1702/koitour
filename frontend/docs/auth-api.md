# Auth API integration (frontend)

## Endpoints (frontend gọi relative)
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login-email`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/token`
- `GET /api/v1/auth/google/redirect`

Frontend SSR server proxy các endpoint trên sang backend (`BACKEND_ORIGIN`) để tránh CORS.

## Register flow
- Validate client-side:
  - Họ tên bắt buộc (UI)
  - Email hoặc số điện thoại (ít nhất 1)
  - Password tối thiểu 8 ký tự + confirm khớp
  - Đồng ý điều khoản
- Call `POST /api/v1/auth/register`
- Handle:
  - `201`: hiển thị success và redirect `/login`
  - `409`: hiển thị message “Email or phone already exists.”
  - `422`: map `errors.email|phone|password` về field message

## Login flow (dual)
- Input 1 field “Email hoặc số điện thoại”
  - Nếu có `@` => flow `login-email`
  - Ngược lại => flow `login`
- Trước khi gọi `login|login-email` (backend dùng `web` middleware), frontend gọi:
  - `GET /sanctum/csrf-cookie` để nhận cookie session + `XSRF-TOKEN`
- Call session login:
  - `POST /api/v1/auth/login-email` hoặc `POST /api/v1/auth/login`
- Sau đó tạo Bearer token để gọi API protected:
  - `POST /api/v1/auth/token` (cùng credentials) -> `data.token`
- Lưu token:
  - `sessionStorage` nếu không tick “Nhớ mật khẩu”
  - `localStorage` nếu tick “Nhớ mật khẩu”
- Redirect sau khi login thành công: `/dashboard`

## Protected page (Dashboard)
- Client check `localStorage/sessionStorage` có token.
- Nếu thiếu token => redirect `/login`.

## Login Google
- User click icon Google trên `/login` => chuyển đến `GET /api/v1/auth/google/redirect?redirect=/dashboard`
- Trong dev (frontend :3000, backend :8000), nút Google đi qua `/oauth/google` để browser chuyển thẳng sang backend nhằm giữ đúng cookie session/state của Socialite.
- Backend redirect qua Google OAuth, sau callback backend tạo Bearer token và redirect về:
  - `/login#token=<token>&redirect=/dashboard`
- Login page đọc `location.hash`, lưu token vào storage rồi redirect.

## HTTP client
- `shared/http.ts`: wrapper cho `fetch`
  - Timeout bằng `AbortController`
  - Auto attach `Authorization: Bearer <token>` nếu có
  - Parse `{ message, errors }` cho lỗi 4xx/5xx

## Env vars
- `BACKEND_ORIGIN` (SSR server): backend origin để proxy (default `http://127.0.0.1:8000`)
- `FRONTEND_ORIGIN` (SSR fetch): origin của SSR server để gọi internal API (default `http://localhost:3000`)
