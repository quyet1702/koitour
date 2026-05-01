import React from 'react';
import { renderToString } from 'react-dom/server';
import * as devalue from 'devalue';
import { Layout } from '../src/components/Layout';
import { ErrorBoundary } from '../src/components/ErrorBoundary';

// Khai báo cấu hình Meta & Assets riêng cho từng trang
export interface PageAssets {
  title?: string;
  css?: string[];
  js?: string[];
}

export async function renderSSR(
  PageComponent: React.ComponentType<any>,
  pageName: string,
  initialData: any,
  assets: PageAssets = {} // Tham số tuỳ chọn mới
): Promise<string> {
  // 1. Serialize an toàn bằng devalue: Chống XSS, hỗ trợ Date, Set, Map...
  const safeInitialData = devalue.uneval(initialData);

  // 3. Render component ra chuỗi HTML
  // Bao bọc PageComponent bằng ErrorBoundary và Layout
  const appHtml = renderToString(
    <ErrorBoundary>
      <Layout>
        <PageComponent initialData={initialData} />
      </Layout>
    </ErrorBoundary>
  );

  // Xử lý chèn CSS/JS riêng của trang
  const extraCss = (assets.css || []).map(href => `<link rel="stylesheet" href="${href}">`).join('\n      ');
  const extraJs = (assets.js || []).map(src => `<script src="${src}"></script>`).join('\n      ');
  const pageTitle = assets.title || 'SSR App';

  // 4. Trả về HTML Shell chứa Data Injection
  return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <link rel="stylesheet" href="/public/assets/css/fonts.css">
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
      <link href="/public/bootstrap-5.0.2-dist/css/bootstrap.min.css" rel="stylesheet">
      <link rel="icon" type="image/png" sizes="16x16" href="/public/assets/images/favicon-16.png">
      <link rel="stylesheet" href="/public/assets/css/style.css?v=${process.env.APP_VERSION || '1.0.0'}">
      <link rel="stylesheet" href="/public/assets/css/page-transition.css?v=${process.env.APP_VERSION || '1.0.0'}">
      ${extraCss}
      <title>${pageTitle}</title>
      <script>
      </script>
    </head>
    <body class="bg-light">
      <!-- Nơi chứa giao diện React -->
      <a class="visually-hidden-focusable login__skip" href="#login-form">Bỏ qua để tới form đăng nhập</a>
      <main class="shell__page" role="main">
        <picture class="shell__bg" aria-hidden="true">
            <source type="image/webp" media="(max-width: 430px)" srcset="/public/assets/images/login-bg-mobile.webp">
            <source type="image/jpeg" media="(max-width: 430px)" srcset="/public/assets/images/login-bg-mobile.jpg">
            <source type="image/webp" media="(max-width: 834px)" srcset="/public/assets/images/login-bg-tablet.webp">
            <source type="image/png" media="(max-width: 834px)" srcset="/public/assets/images/login-bg-tablet.png">
            <source type="image/webp" media="(min-width: 835px)" srcset="/public/assets/images/login-bg-desktop.webp">
            <img src="/public/assets/images/login-bg-desktop.png" width="1512" height="982" fetchpriority="high" alt="">
        </picture>
        <div class="shell__scrim" aria-hidden="true"></div>
        <div id="root" style="display: contents;">${appHtml}</div>
      </main>
      <!-- Hợp đồng dữ liệu SSR: Nhúng InitialData để Client hydrate -->
      <script>
        window.__PAGE_NAME__ = "${pageName}";
        window.__INITIAL_DATA__ = ${safeInitialData};
      </script>

      <!-- Transition JS -->

      <!-- Script Client: Chạy hydration -->
      <script src="/public/dist/client.js?v=1.0.0" type="module"></script>
      ${extraJs}

      <!-- Bootstrap 5 JS Bundle CDN (Tuỳ chọn nếu cần Component JS như Modal/Dropdown) -->
      <script src="/public/bootstrap.bundle.min.js"></script>
    </body>
    </html>
  `.trim();
}
