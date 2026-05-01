import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import compression from 'compression';
import { v4 as uuidv4 } from 'uuid';
import { setupRoutes } from './routes';

function parseEnvLine(line: string) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) return null;

  const eqIndex = trimmed.indexOf('=');
  if (eqIndex <= 0) return null;

  const key = trimmed.slice(0, eqIndex).trim();
  let value = trimmed.slice(eqIndex + 1).trim();

  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1);
  }

  return { key, value };
}

function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');

  for (const line of content.split(/\r?\n/)) {
    const parsed = parseEnvLine(line);
    if (!parsed) continue;
    if (process.env[parsed.key] === undefined) process.env[parsed.key] = parsed.value;
  }
}

function loadProcessEnv() {
  const cwd = process.cwd();
  loadEnvFile(path.join(cwd, '.env.local'));
  loadEnvFile(path.join(cwd, '.env'));
}

loadProcessEnv();

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Trust Proxy: Rất quan trọng nếu bạn deploy web sau Nginx, Cloudflare, hoặc HAProxy.
// Giúp req.ip lấy đúng IP thật của user thay vì IP của Nginx.
app.set('trust proxy', 1);

// 0. Tự code Security Headers (Thay thế Helmet): Giữ app siêu nhẹ, loại bỏ dependencies thừa
app.disable('x-powered-by'); // Ẩn thông tin dùng Express/Node.js
app.use((req, res, next) => {
  // Chống Clickjacking (Không cho trang web khác nhúng web mình vào iframe)
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  // Ép trình duyệt tôn trọng Content-Type (Chống MIME-sniffing)
  res.setHeader('X-Content-Type-Options', 'nosniff');
  // Chặn không cho trang web gửi Referer header đi nơi khác (Bảo vệ thông tin URL)
  res.setHeader('Referrer-Policy', 'no-referrer');
  // Chặn các API nguy hiểm của thiết bị (Camera, Mic, Geolocation...)
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

// 1. Tối ưu performance: Bật compression (gzip/brotli)
app.use(compression());

// 2. Observability: Khởi tạo Request ID xuyên suốt
app.use((req, res, next) => {
  const rawReqId = req.headers['x-request-id'] as string;
  // XSS Protection: Chỉ cho phép alphanumeric và dấu gạch ngang (giới hạn độ dài)
  const reqId = (rawReqId && /^[a-zA-Z0-9-]+$/.test(rawReqId)) ? rawReqId : uuidv4();

  req.headers['x-request-id'] = reqId;
  res.setHeader('x-request-id', reqId);
  res.setHeader('Cache-Control', 'public, s-maxage=60');
  next();
});

app.use(express.json({ limit: '1mb' }));

const BACKEND_ORIGIN = process.env.BACKEND_ORIGIN ?? 'http://127.0.0.1:8000';

async function proxyJson(req: express.Request, res: express.Response, targetPath: string) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const xsrfToken =
      (typeof req.headers['x-xsrf-token'] === 'string' ? req.headers['x-xsrf-token'] : undefined) ??
      (typeof req.headers['x-csrf-token'] === 'string' ? req.headers['x-csrf-token'] : undefined);

    const cookieHeader = typeof req.headers.cookie === 'string' ? req.headers.cookie : undefined;
    const authorization = typeof req.headers.authorization === 'string' ? req.headers.authorization : undefined;

    const upstream = await fetch(`${BACKEND_ORIGIN}${targetPath}`, {
      method: req.method,
      headers: {
        'Accept': 'application/json',
        ...(req.method === 'GET' ? {} : { 'Content-Type': 'application/json' }),
        'X-Request-Id': String(req.headers['x-request-id'] ?? ''),
        ...(cookieHeader ? { 'Cookie': cookieHeader } : {}),
        ...(xsrfToken ? { 'X-XSRF-TOKEN': xsrfToken } : {}),
        ...(authorization ? { 'Authorization': authorization } : {}),
      },
      body: req.method === 'GET' ? undefined : JSON.stringify(req.body ?? {}),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const setCookie = upstream.headers.getSetCookie?.() ?? [];
    if (setCookie.length > 0) res.setHeader('set-cookie', setCookie);
    const contentType = upstream.headers.get('content-type');
    if (contentType) res.setHeader('content-type', contentType);

    const location = upstream.headers.get('location');
    if (location && [301, 302, 303, 307, 308].includes(upstream.status)) {
      res.setHeader('location', location);
      res.status(upstream.status).end();
      return;
    }

    const text = await upstream.text();
    res.status(upstream.status).send(text);
  } finally {
    clearTimeout(timeoutId);
  }
}

app.post('/api/v1/auth/register', (req, res, next) => {
  proxyJson(req, res, '/api/v1/auth/register').catch(next);
});
app.post('/api/v1/auth/login', (req, res, next) => {
  proxyJson(req, res, '/api/v1/auth/login').catch(next);
});
app.post('/api/v1/auth/login-email', (req, res, next) => {
  proxyJson(req, res, '/api/v1/auth/login-email').catch(next);
});
app.post('/api/v1/auth/token', (req, res, next) => {
  proxyJson(req, res, '/api/v1/auth/token').catch(next);
});
app.post('/api/v1/auth/forgot-password', (req, res, next) => {
  proxyJson(req, res, '/api/v1/auth/forgot-password').catch(next);
});
app.post('/api/v1/auth/reset-password', (req, res, next) => {
  proxyJson(req, res, '/api/v1/auth/reset-password').catch(next);
});
app.post('/api/v1/auth/logout', (req, res, next) => {
  proxyJson(req, res, '/api/v1/auth/logout').catch(next);
});
app.get('/api/v1/auth/me', (req, res, next) => {
  proxyJson(req, res, '/api/v1/auth/me').catch(next);
});

app.get('/sanctum/csrf-cookie', (req, res, next) => {
  proxyJson(req, res, '/sanctum/csrf-cookie').catch(next);
});

app.get('/api/v1/auth/google/redirect', (req, res, next) => {
  const redirect = typeof req.query.redirect === 'string' ? req.query.redirect : undefined;
  const qs = redirect ? `?redirect=${encodeURIComponent(redirect)}` : '';
  proxyJson(req, res, `/api/v1/auth/google/redirect${qs}`).catch(next);
});

app.get('/oauth/google', (req, res) => {
  const redirect = typeof req.query.redirect === 'string' ? req.query.redirect : undefined;
  const qs = redirect ? `?redirect=${encodeURIComponent(redirect)}` : '';
  res.redirect(`${BACKEND_ORIGIN}/api/v1/auth/google/redirect${qs}`);
});

app.get('/api/v1/tours', (req, res, next) => {
  const qsIndex = req.originalUrl.indexOf('?');
  const qs = qsIndex >= 0 ? req.originalUrl.slice(qsIndex) : '';
  proxyJson(req, res, `/api/v1/tours${qs}`).catch(next);
});

app.use('/public', express.static('public', {
  setHeaders: (res, filePath) => {
    // 1. Chunks JS (Có mã hash từ esbuild) -> Cache vĩnh viễn (1 năm)
    if (filePath.includes('/dist/chunks/')) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      return;
    }

    // 2. Client entry JS -> Không cache cứng (để luôn gọi hỏi Server xem có bản mới ko)
    if (filePath.endsWith('/dist/client.js') || filePath.endsWith('/dist/client.js.map')) {
      res.setHeader('Cache-Control', 'no-cache');
      return;
    }

    // 3. CSS và các file tĩnh khác (Đã có ?v=xxx ở HTML) -> Cache rất lâu (1 năm)
    // if (filePath.endsWith('.css') || filePath.match(/\.(png|jpg|jpeg|gif|svg|ico)$/)) {
    //   res.setHeader('Cache-Control', 'public, max-age=31536000');
    //   return;
    // }

    // Mặc định cho các file tĩnh khác
    res.setHeader('Cache-Control', 'no-cache');
  }
}));

// 4. Khai báo các Routes SSR
setupRoutes(app);

// 5. Global Error Handler (Fallback 500)
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  const reqId = req.headers['x-request-id'];
  console.error(`[${reqId}] SSR Error:`, err);

  // Trả về UI fallback thân thiện thay vì treo request
  res.status(500).send(`
    <h1>500 - Lỗi hệ thống</h1>
    <p>Đã xảy ra lỗi trong quá trình xử lý. Request ID: ${reqId}</p>
  `);
});

const server = app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});

// 6. Graceful Shutdown: Tắt server an toàn khi Deploy/Restart
const shutdown = (signal: string) => {
  console.log(`\nNhận được tín hiệu ${signal}. Đang đóng các kết nối an toàn...`);
  server.close(() => {
    console.log('🛑 Server đã tắt hoàn toàn.');
    process.exit(0);
  });

  // Ép tắt sau 10s nếu có request bị treo quá lâu
  setTimeout(() => {
    console.error('Bị treo quá lâu, ép buộc tắt Server!');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => shutdown('SIGTERM')); // Dành cho Docker/PM2/Kubernetes
process.on('SIGINT', () => shutdown('SIGINT'));   // Dành cho Ctrl+C ở Terminal

// 7. Tấm khiên cuối cùng: Bắt mọi lỗi ngầm (Promise quên catch, lỗi syntax bất ngờ)
process.on('unhandledRejection', (reason, promise) => {
  console.error('\n🔥 [CẢNH BÁO] Unhandled Rejection tại:', promise, 'Lý do:', reason);
  // Không exit process ngay, giữ server sống, chỉ log lại để debug
});

process.on('uncaughtException', (error) => {
  console.error('\n💥 [NGHIÊM TRỌNG] Uncaught Exception:', error);
  // Lỗi này làm hỏng state của Node.js, nên gọi shutdown để thoát an toàn và để PM2/Docker tự khởi động lại
  shutdown('UNCAUGHT_EXCEPTION');
});
