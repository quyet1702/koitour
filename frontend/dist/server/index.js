// server/index.ts
import express from "express";
import compression from "compression";
import { v4 as uuidv4 } from "uuid";

// server/render.tsx
import { renderToString } from "react-dom/server";
import * as devalue from "devalue";

// src/components/Layout.tsx
import { Fragment, jsx } from "react/jsx-runtime";
var Layout = ({ children }) => {
  return /* @__PURE__ */ jsx(Fragment, { children });
};

// src/components/ErrorBoundary.tsx
import { Component } from "react";
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
var ErrorBoundary = class extends Component {
  state = {
    hasError: false,
    error: null
  };
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error("Uncaught error in React component:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      const isProd = typeof process !== "undefined" && typeof process.env !== "undefined" && process.env.NODE_ENV === "production";
      return /* @__PURE__ */ jsxs("div", { style: { padding: "20px", textAlign: "center", color: "#cc0000", fontFamily: "sans-serif" }, children: [
        /* @__PURE__ */ jsx2("h2", { children: "Oops! \u0110\xE3 x\u1EA3y ra l\u1ED7i tr\xEAn giao di\u1EC7n." }),
        /* @__PURE__ */ jsx2("p", { children: "Xin l\u1ED7i v\xEC s\u1EF1 b\u1EA5t ti\u1EC7n n\xE0y. Vui l\xF2ng t\u1EA3i l\u1EA1i trang." }),
        !isProd && /* @__PURE__ */ jsx2("pre", { style: { textAlign: "left", background: "#f8d7da", padding: "10px", borderRadius: "4px", overflowX: "auto" }, children: this.state.error?.toString() }),
        /* @__PURE__ */ jsx2("button", { onClick: () => window.location.reload(), style: { padding: "8px 16px", marginTop: "15px", cursor: "pointer" }, children: "T\u1EA3i l\u1EA1i trang" })
      ] });
    }
    return this.props.children;
  }
};

// server/render.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
async function renderSSR(PageComponent, pageName, initialData, assets = {}) {
  const safeInitialData = devalue.uneval(initialData);
  const appHtml = renderToString(
    /* @__PURE__ */ jsx3(ErrorBoundary, { children: /* @__PURE__ */ jsx3(Layout, { children: /* @__PURE__ */ jsx3(PageComponent, { initialData }) }) })
  );
  const extraCss = (assets.css || []).map((href) => `<link rel="stylesheet" href="${href}">`).join("\n      ");
  const extraJs = (assets.js || []).map((src) => `<script src="${src}"></script>`).join("\n      ");
  const pageTitle = assets.title || "SSR App";
  return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <link rel="stylesheet" href="/public/assets/css/fonts.css">
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
      <link href="/public/bootstrap-5.0.2-dist/css/bootstrap.min.css" rel="stylesheet">
      <link rel="icon" type="image/png" sizes="16x16" href="/public/assets/images/favicon-16.png">
      <link rel="stylesheet" href="/public/assets/css/style.css?v=${process.env.APP_VERSION || "1.0.0"}">
      <link rel="stylesheet" href="/public/assets/css/page-transition.css?v=${process.env.APP_VERSION || "1.0.0"}">
      ${extraCss}
      <title>${pageTitle}</title>
      <script>
      </script>
    </head>
    <body class="bg-light">
      <!-- N\u01A1i ch\u1EE9a giao di\u1EC7n React -->
      <a class="visually-hidden-focusable login__skip" href="#login-form">B\u1ECF qua \u0111\u1EC3 t\u1EDBi form \u0111\u0103ng nh\u1EADp</a>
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
      <!-- H\u1EE3p \u0111\u1ED3ng d\u1EEF li\u1EC7u SSR: Nh\xFAng InitialData \u0111\u1EC3 Client hydrate -->
      <script>
        window.__PAGE_NAME__ = "${pageName}";
        window.__INITIAL_DATA__ = ${safeInitialData};
      </script>

      <!-- Transition JS -->

      <!-- Script Client: Ch\u1EA1y hydration -->
      <script src="/public/dist/client.js?v=1.0.0" type="module"></script>
      ${extraJs}

      <!-- Bootstrap 5 JS Bundle CDN (Tu\u1EF3 ch\u1ECDn n\u1EBFu c\u1EA7n Component JS nh\u01B0 Modal/Dropdown) -->
      <script src="/public/bootstrap.bundle.min.js"></script>
    </body>
    </html>
  `.trim();
}

// shared/api.ts
async function fetchOrders(customerId, page) {
  const isServer = typeof window === "undefined";
  const baseUrl = isServer ? "http://localhost:3000/api" : "/api";
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), isServer ? 2e3 : 5e3);
    const response = await fetch(`${baseUrl}/orders?customer_id=${customerId}&page=${page}`, {
      signal: controller.signal,
      headers: {
        "Accept": "application/json"
      }
    });
    clearTimeout(timeoutId);
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("L\u1ED7i khi g\u1ECDi API fetchOrders:", error);
    throw error;
  }
}

// src/pages/OrdersPage.tsx
import { useState } from "react";
import { jsx as jsx4, jsxs as jsxs2 } from "react/jsx-runtime";
var OrdersPage = ({ initialData }) => {
  const [data, setData] = useState(initialData);
  const [isLoading, setIsLoading] = useState(false);
  const handleNextPage = async () => {
    setIsLoading(true);
    try {
      const nextPage = data.page + 1;
      const newData = await fetchOrders(data.customerId, nextPage);
      setData(newData);
    } catch (error) {
      console.error("L\u1ED7i khi fetch data m\u1EDBi:", error);
      alert("Kh\xF4ng th\u1EC3 t\u1EA3i d\u1EEF li\u1EC7u, vui l\xF2ng th\u1EED l\u1EA1i!");
    } finally {
      setIsLoading(false);
    }
  };
  return /* @__PURE__ */ jsxs2("div", { style: { fontFamily: "sans-serif", padding: "20px" }, children: [
    /* @__PURE__ */ jsx4("h1", { children: "Danh s\xE1ch \u0111\u01A1n h\xE0ng" }),
    /* @__PURE__ */ jsxs2("p", { children: [
      "Customer ID: ",
      /* @__PURE__ */ jsx4("strong", { children: data.customerId }),
      " | Page: ",
      /* @__PURE__ */ jsx4("strong", { children: data.page })
    ] }),
    /* @__PURE__ */ jsx4("div", { style: { margin: "20px 0" }, children: /* @__PURE__ */ jsx4(
      "button",
      {
        onClick: handleNextPage,
        disabled: isLoading,
        style: { padding: "8px 16px", cursor: isLoading ? "wait" : "pointer" },
        children: isLoading ? "\u0110ang t\u1EA3i..." : "T\u1EA3i trang ti\u1EBFp theo (Client Fetch)"
      }
    ) }),
    /* @__PURE__ */ jsxs2("table", { border: 1, cellPadding: 10, style: { borderCollapse: "collapse", width: "100%" }, children: [
      /* @__PURE__ */ jsx4("thead", { children: /* @__PURE__ */ jsxs2("tr", { style: { background: "#f0f0f0" }, children: [
        /* @__PURE__ */ jsx4("th", { children: "ID" }),
        /* @__PURE__ */ jsx4("th", { children: "T\xEAn \u0110\u01A1n H\xE0ng" }),
        /* @__PURE__ */ jsx4("th", { children: "S\u1ED1 ti\u1EC1n (VN\u0110)" })
      ] }) }),
      /* @__PURE__ */ jsxs2("tbody", { children: [
        data.orders.map((order) => /* @__PURE__ */ jsxs2("tr", { children: [
          /* @__PURE__ */ jsx4("td", { children: order.id }),
          /* @__PURE__ */ jsx4("td", { children: order.name }),
          /* @__PURE__ */ jsx4("td", { children: Math.round(order.amount).toLocaleString("vi-VN") })
        ] }, order.id)),
        data.orders.length === 0 && /* @__PURE__ */ jsx4("tr", { children: /* @__PURE__ */ jsx4("td", { colSpan: 3, style: { textAlign: "center" }, children: "Kh\xF4ng c\xF3 d\u1EEF li\u1EC7u" }) })
      ] })
    ] })
  ] });
};

// src/pages/DashboardPage.tsx
import { useState as useState2 } from "react";
import { jsx as jsx5, jsxs as jsxs3 } from "react/jsx-runtime";
var DashboardPage = ({ initialData }) => {
  const [data, setData] = useState2(initialData);
  const [isRefreshing, setIsRefreshing] = useState2(false);
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setData({
        totalRevenue: data.totalRevenue + Math.floor(Math.random() * 1e6),
        activeUsers: data.activeUsers + Math.floor(Math.random() * 50),
        lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
      });
      setIsRefreshing(false);
    }, 600);
  };
  return /* @__PURE__ */ jsxs3("div", { style: { fontFamily: "sans-serif" }, children: [
    /* @__PURE__ */ jsx5("h1", { children: "Dashboard T\u1ED5ng Quan" }),
    /* @__PURE__ */ jsxs3("p", { style: { color: "#666" }, children: [
      "C\u1EADp nh\u1EADt l\u1EA7n cu\u1ED1i: ",
      new Date(data.lastUpdated).toLocaleString("vi-VN")
    ] }),
    /* @__PURE__ */ jsxs3("div", { style: { display: "flex", gap: "20px", marginTop: "20px" }, children: [
      /* @__PURE__ */ jsxs3("div", { style: { flex: 1, padding: "20px", background: "#e3f2fd", borderRadius: "8px", border: "1px solid #b6d4fe" }, children: [
        /* @__PURE__ */ jsx5("h3", { children: "Doanh thu" }),
        /* @__PURE__ */ jsxs3("p", { style: { fontSize: "24px", fontWeight: "bold", margin: "10px 0", color: "#0d6efd" }, children: [
          data.totalRevenue.toLocaleString("vi-VN"),
          " VN\u0110"
        ] })
      ] }),
      /* @__PURE__ */ jsxs3("div", { style: { flex: 1, padding: "20px", background: "#d1e7dd", borderRadius: "8px", border: "1px solid #a3cfbb" }, children: [
        /* @__PURE__ */ jsx5("h3", { children: "Ng\u01B0\u1EDDi d\xF9ng active" }),
        /* @__PURE__ */ jsx5("p", { style: { fontSize: "24px", fontWeight: "bold", margin: "10px 0", color: "#0f5132" }, children: data.activeUsers.toLocaleString("vi-VN") })
      ] })
    ] }),
    /* @__PURE__ */ jsx5("div", { style: { marginTop: "30px" }, children: /* @__PURE__ */ jsx5(
      "button",
      {
        onClick: handleRefresh,
        disabled: isRefreshing,
        style: { padding: "10px 20px", cursor: isRefreshing ? "wait" : "pointer", background: "#0d6efd", color: "white", border: "none", borderRadius: "4px" },
        children: isRefreshing ? "\u0110ang l\xE0m m\u1EDBi..." : "L\xE0m m\u1EDBi d\u1EEF li\u1EC7u"
      }
    ) })
  ] });
};

// src/pages/IndexPage.tsx
import { useState as useState3 } from "react";
import { jsx as jsx6, jsxs as jsxs4 } from "react/jsx-runtime";
var IndexPage = ({ initialData }) => {
  const [data, setData] = useState3(initialData);
  const [isRefreshing, setIsRefreshing] = useState3(false);
  const handleRefresh = () => {
    setIsRefreshing(true);
  };
  return /* @__PURE__ */ jsx6("section", { className: "home__viewport", children: /* @__PURE__ */ jsx6("div", { className: "container-fluid home__container", children: /* @__PURE__ */ jsx6("div", { className: "home__panel", children: /* @__PURE__ */ jsxs4("div", { className: "home__panelInner", children: [
    /* @__PURE__ */ jsxs4("div", { className: "home__topRow", children: [
      /* @__PURE__ */ jsxs4("div", { className: "home__brand", "aria-label": "KoiTour", children: [
        /* @__PURE__ */ jsx6("div", { className: "home__mark", "aria-hidden": "true", children: /* @__PURE__ */ jsx6("div", { className: "home__k", children: "K" }) }),
        /* @__PURE__ */ jsxs4("div", { className: "home__brandText", children: [
          /* @__PURE__ */ jsx6("h1", { className: "home__title", children: "KoiTour" }),
          /* @__PURE__ */ jsx6("p", { className: "home__subtitle", children: "N\u1EC1n t\u1EA3ng qu\u1EA3n l\xFD \u0111\u1EB7t tour, h\u1EE3p \u0111\u1ED3ng v\xE0 l\u1ECBch tr\xECnh v\u1EDBi tr\u1EA3i nghi\u1EC7m m\u01B0\u1EE3t m\xE0 v\xE0 b\u1EA3o m\u1EADt." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs4("nav", { className: "home__nav", "aria-label": "\u0110i\u1EC1u h\u01B0\u1EDBng", children: [
        /* @__PURE__ */ jsx6(
          "a",
          {
            className: "home__navLink",
            href: "login",
            "data-transition-link": true,
            "data-transition-nav-early-ms": "500",
            children: "\u0110\u0103ng nh\u1EADp"
          }
        ),
        /* @__PURE__ */ jsx6("a", { className: "home__navLink", href: "register", "data-transition-link": true, children: "\u0110\u0103ng k\xFD" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs4("div", { className: "home__layout", children: [
      /* @__PURE__ */ jsxs4("section", { className: "home__hero", "aria-label": "Gi\u1EDBi thi\u1EC7u", children: [
        /* @__PURE__ */ jsx6("p", { className: "home__eyebrow", children: "Ch\xE0o m\u1EEBng \u0111\u1EBFn v\u1EDBi KoiTour" }),
        /* @__PURE__ */ jsx6("h2", { className: "home__headline", children: "Qu\u1EA3n l\xFD tour chuy\xEAn nghi\u1EC7p, t\u1EEB \u0111\u1EB7t ch\u1ED7 \u0111\u1EBFn h\u1EE3p \u0111\u1ED3ng" }),
        /* @__PURE__ */ jsx6("p", { className: "home__lead", children: "Theo d\xF5i l\u1ECBch tr\xECnh, l\u01B0u tr\u1EEF h\u1EE3p \u0111\u1ED3ng v\xE0 qu\u1EA3n l\xFD \u0111\u1EB7t tour trong m\u1ED9t giao di\u1EC7n tinh g\u1ECDn, d\u1EC5 d\xF9ng. B\u1EAFt \u0111\u1EA7u ngay \u0111\u1EC3 t\u1ED1i \u01B0u v\u1EADn h\xE0nh v\xE0 ch\u0103m s\xF3c kh\xE1ch h\xE0ng hi\u1EC7u qu\u1EA3 h\u01A1n." }),
        /* @__PURE__ */ jsxs4("div", { className: "home__ctaRow", children: [
          /* @__PURE__ */ jsx6(
            "a",
            {
              className: "home__btnPrimary",
              href: "login",
              "data-transition-link": true,
              "data-transition-nav-early-ms": "500",
              children: "B\u1EAFt \u0111\u1EA7u"
            }
          ),
          /* @__PURE__ */ jsx6("a", { className: "home__btnSecondary", href: "register", "data-transition-link": true, children: "T\u1EA1o t\xE0i kho\u1EA3n" })
        ] }),
        /* @__PURE__ */ jsxs4("div", { className: "home__stats", "aria-label": "\u0110i\u1EC3m n\u1ED5i b\u1EADt", children: [
          /* @__PURE__ */ jsxs4("div", { className: "home__stat", children: [
            /* @__PURE__ */ jsx6("p", { className: "home__statNumber", children: "Nhanh" }),
            /* @__PURE__ */ jsx6("p", { className: "home__statLabel", children: "Lu\u1ED3ng thao t\xE1c t\u1ED1i \u01B0u" })
          ] }),
          /* @__PURE__ */ jsxs4("div", { className: "home__stat", children: [
            /* @__PURE__ */ jsx6("p", { className: "home__statNumber", children: "R\xF5" }),
            /* @__PURE__ */ jsx6("p", { className: "home__statLabel", children: "Th\xF4ng tin t\u1EADp trung" })
          ] }),
          /* @__PURE__ */ jsxs4("div", { className: "home__stat", children: [
            /* @__PURE__ */ jsx6("p", { className: "home__statNumber", children: "M\u01B0\u1EE3t" }),
            /* @__PURE__ */ jsx6("p", { className: "home__statLabel", children: "Chuy\u1EC3n trang tinh t\u1EBF" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs4("section", { className: "home__side", "aria-label": "B\u1EAFt \u0111\u1EA7u nhanh", children: [
        /* @__PURE__ */ jsx6("h3", { className: "home__sideTitle", children: "B\u1EAFt \u0111\u1EA7u nhanh" }),
        /* @__PURE__ */ jsxs4("ul", { className: "home__sideList", children: [
          /* @__PURE__ */ jsxs4("li", { className: "home__sideItem", children: [
            /* @__PURE__ */ jsx6("span", { className: "home__dot", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx6("span", { children: "\u0110\u0103ng nh\u1EADp \u0111\u1EC3 qu\u1EA3n l\xFD \u0111\u1EB7t tour, theo d\xF5i tr\u1EA1ng th\xE1i v\xE0 th\xF4ng b\xE1o." })
          ] }),
          /* @__PURE__ */ jsxs4("li", { className: "home__sideItem", children: [
            /* @__PURE__ */ jsx6("span", { className: "home__dot", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx6("span", { children: "T\u1EA1o t\xE0i kho\u1EA3n \u0111\u1EC3 l\u01B0u h\u1ED3 s\u01A1, l\u1ECBch s\u1EED \u0111\u1EB7t ch\u1ED7 v\xE0 th\xF4ng tin li\xEAn h\u1EC7." })
          ] }),
          /* @__PURE__ */ jsxs4("li", { className: "home__sideItem", children: [
            /* @__PURE__ */ jsx6("span", { className: "home__dot", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx6("span", { children: "Kh\xF4i ph\u1EE5c truy c\u1EADp n\u1EBFu b\u1EA1n qu\xEAn m\u1EADt kh\u1EA9u ho\u1EB7c c\u1EA7n \u0111\u1EB7t l\u1EA1i nhanh." })
          ] })
        ] }),
        /* @__PURE__ */ jsxs4("div", { className: "home__support", "aria-label": "Li\xEAn k\u1EBFt h\u1ED7 tr\u1EE3", children: [
          /* @__PURE__ */ jsx6("a", { className: "home__supportLink", href: "forgot-password", "data-transition-link": true, children: "Qu\xEAn m\u1EADt kh\u1EA9u?" }),
          /* @__PURE__ */ jsx6("span", { className: "home__footerText", "aria-hidden": "true", children: "\xB7" }),
          /* @__PURE__ */ jsx6("a", { className: "home__supportLink", href: "transition-demo", "data-transition-link": true, children: "Xem hi\u1EC7u \u1EE9ng" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs4("footer", { className: "home__footer", "aria-label": "Ch\xE2n trang", children: [
      /* @__PURE__ */ jsx6("p", { className: "home__footerText", children: "\xA9 KoiTour" }),
      /* @__PURE__ */ jsxs4("div", { className: "home__footerLinks", children: [
        /* @__PURE__ */ jsx6("a", { className: "home__footerLink", href: "login", "data-transition-link": true, children: "\u0110\u0103ng nh\u1EADp" }),
        /* @__PURE__ */ jsx6("a", { className: "home__footerLink", href: "register", "data-transition-link": true, children: "\u0110\u0103ng k\xFD" }),
        /* @__PURE__ */ jsx6("a", { className: "home__footerLink", href: "forgot-password", "data-transition-link": true, children: "Qu\xEAn m\u1EADt kh\u1EA9u" })
      ] })
    ] })
  ] }) }) }) });
};
IndexPage.pageTitle = "\u0110\u0103ng nh\u1EADp";

// src/pages/LoginPage.tsx
import { useState as useState4 } from "react";

// src/components/ui/Input.tsx
import React5 from "react";
import { jsx as jsx7 } from "react/jsx-runtime";
var Input = React5.forwardRef(function Input2({ className = "", ...props }, ref) {
  const mergedClassName = ["form-control", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsx7("input", { ref, className: mergedClassName, ...props });
});

// src/pages/LoginPage.tsx
import { jsx as jsx8, jsxs as jsxs5 } from "react/jsx-runtime";
var LoginPage = ({ initialData }) => {
  const [data, setData] = useState4(initialData);
  const [isRefreshing, setIsRefreshing] = useState4(false);
  const handleRefresh = () => {
    setIsRefreshing(true);
  };
  return /* @__PURE__ */ jsx8("section", { className: "login__viewport", children: /* @__PURE__ */ jsx8("div", { className: "container-fluid login__container", children: /* @__PURE__ */ jsxs5("div", { className: "login__panel", role: "region", "aria-label": "\u0110\u0103ng nh\u1EADp", children: [
    /* @__PURE__ */ jsxs5("header", { className: "login__header", children: [
      /* @__PURE__ */ jsx8("div", { className: "login__brand", "aria-hidden": true, children: /* @__PURE__ */ jsx8("div", { className: "login__k", children: "K" }) }),
      /* @__PURE__ */ jsx8("h1", { className: "login__title", children: "\u0110\u0102NG NH\u1EACP" })
    ] }),
    /* @__PURE__ */ jsxs5("form", { id: "login-form", className: "login__form needs-validation", method: "post", noValidate: true, children: [
      /* @__PURE__ */ jsx8(
        "div",
        {
          className: "alert alert-danger login__alert d-none",
          role: "alert",
          "aria-live": "polite"
        }
      ),
      /* @__PURE__ */ jsxs5("div", { className: "login__field", children: [
        /* @__PURE__ */ jsx8("label", { className: "visually-hidden", htmlFor: "phone", children: "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i" }),
        /* @__PURE__ */ jsx8(
          "input",
          {
            id: "phone",
            name: "phone",
            type: "tel",
            inputMode: "tel",
            autoComplete: "tel",
            className: "form-control login__input",
            placeholder: "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i",
            required: true
          }
        ),
        /* @__PURE__ */ jsx8("div", { className: "invalid-feedback", children: "Vui l\xF2ng nh\u1EADp s\u1ED1 \u0111i\u1EC7n tho\u1EA1i." })
      ] }),
      /* @__PURE__ */ jsxs5("div", { className: "login__field", children: [
        /* @__PURE__ */ jsx8("label", { className: "visually-hidden", htmlFor: "password", children: "M\u1EADt kh\u1EA9u" }),
        /* @__PURE__ */ jsxs5("div", { className: "login__control", children: [
          /* @__PURE__ */ jsx8(
            Input,
            {
              id: "password",
              name: "password",
              type: "password",
              autoComplete: "current-password",
              className: "form-control login__input login__input--password",
              placeholder: "M\u1EADt kh\u1EA9u",
              required: true
            }
          ),
          /* @__PURE__ */ jsx8(
            "button",
            {
              className: "btn login__toggle",
              type: "button",
              "data-toggle-password": "",
              "aria-label": "Hi\u1EC7n m\u1EADt kh\u1EA9u",
              "aria-pressed": false,
              children: /* @__PURE__ */ jsx8("span", { className: "login__toggleText", "data-toggle-password-text": "", children: "Hi\u1EC7n" })
            }
          ),
          /* @__PURE__ */ jsx8("div", { className: "invalid-feedback", children: "Vui l\xF2ng nh\u1EADp m\u1EADt kh\u1EA9u." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs5("div", { className: "login__metaRow", children: [
        /* @__PURE__ */ jsxs5("div", { className: "form-check login__remember", children: [
          /* @__PURE__ */ jsx8(
            "input",
            {
              className: "form-check-input login__check",
              type: "checkbox",
              value: "1",
              id: "remember",
              name: "remember"
            }
          ),
          /* @__PURE__ */ jsx8("label", { className: "form-check-label login__checkLabel", htmlFor: "remember", children: "Nh\u1EDB m\u1EADt kh\u1EA9u" })
        ] }),
        /* @__PURE__ */ jsx8(
          "a",
          {
            className: "login__forgot",
            href: "forgot-password.html",
            "data-transition-link": "",
            "aria-label": "Qu\xEAn m\u1EADt kh\u1EA9u",
            children: "Qu\xEAn m\u1EADt kh\u1EA9u?"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs5("div", { className: "login__divider", role: "separator", "aria-label": "Ho\u1EB7c", children: [
        /* @__PURE__ */ jsx8("span", { className: "login__dividerLine", "aria-hidden": true }),
        /* @__PURE__ */ jsx8("span", { className: "login__dividerText", children: "Ho\u1EB7c" }),
        /* @__PURE__ */ jsx8("span", { className: "login__dividerLine", "aria-hidden": true })
      ] }),
      /* @__PURE__ */ jsxs5("div", { className: "login__social", role: "group", "aria-label": "\u0110\u0103ng nh\u1EADp b\u1EB1ng t\xE0i kho\u1EA3n kh\xE1c", children: [
        /* @__PURE__ */ jsx8(
          "button",
          {
            type: "button",
            className: "login__socialBtn",
            "aria-label": "\u0110\u0103ng nh\u1EADp v\u1EDBi Google",
            children: /* @__PURE__ */ jsxs5("picture", { children: [
              /* @__PURE__ */ jsx8("source", { type: "image/webp", srcSet: "/public/assets/images/icon-google.webp" }),
              /* @__PURE__ */ jsx8(
                "img",
                {
                  src: "/public/assets/images/icon-google.png",
                  width: "31",
                  height: "31",
                  loading: "lazy",
                  alt: ""
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsx8(
          "button",
          {
            type: "button",
            className: "login__socialBtn",
            "aria-label": "\u0110\u0103ng nh\u1EADp v\u1EDBi Apple",
            children: /* @__PURE__ */ jsxs5("picture", { children: [
              /* @__PURE__ */ jsx8("source", { type: "image/webp", srcSet: "/public/assets/images/icon-apple.webp" }),
              /* @__PURE__ */ jsx8(
                "img",
                {
                  src: "/public/assets/images/icon-apple.png",
                  width: "29",
                  height: "35",
                  loading: "lazy",
                  alt: ""
                }
              )
            ] })
          }
        )
      ] }),
      /* @__PURE__ */ jsxs5("button", { type: "submit", className: "btn login__submit", "data-submit": "", children: [
        /* @__PURE__ */ jsx8("span", { className: "login__submitText", "data-submit-text": "", children: "\u0110\u0103ng nh\u1EADp" }),
        /* @__PURE__ */ jsx8(
          "span",
          {
            className: "spinner-border spinner-border-sm login__spinner d-none",
            "aria-hidden": true
          }
        )
      ] }),
      /* @__PURE__ */ jsxs5("p", { className: "login__footer", children: [
        "Ch\u01B0a c\xF3 t\xE0i kho\u1EA3n Focus? ",
        " ",
        /* @__PURE__ */ jsx8(
          "a",
          {
            className: "login__footerLink",
            href: "/register",
            "data-transition-link": "",
            "data-transition-nav-early-ms": "500",
            children: "\u0110\u0103ng k\xFD ngay"
          }
        )
      ] })
    ] })
  ] }) }) });
};
LoginPage.pageTitle = "\u0110\u0103ng nh\u1EADp";

// src/pages/RegisterPage.tsx
import { jsx as jsx9, jsxs as jsxs6 } from "react/jsx-runtime";
var RegisterPage = ({ initialData }) => {
  return /* @__PURE__ */ jsx9("section", { className: "register__viewport", children: /* @__PURE__ */ jsx9("div", { className: "container-fluid register__container", children: /* @__PURE__ */ jsxs6("div", { className: "register__panel", role: "region", "aria-label": "\u0110\u0103ng k\xFD", children: [
    /* @__PURE__ */ jsxs6("header", { className: "register__header", children: [
      /* @__PURE__ */ jsx9("div", { className: "register__brand", "aria-hidden": "true", children: /* @__PURE__ */ jsx9("div", { className: "register__k", children: "K" }) }),
      /* @__PURE__ */ jsx9("h1", { className: "register__title", children: "\u0110\u0102NG K\xDD" }),
      /* @__PURE__ */ jsx9("p", { className: "register__subtitle", children: "T\u1EA1o t\xE0i kho\u1EA3n \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u h\xE0nh tr\xECnh c\xF9ng KoiTour" })
    ] }),
    /* @__PURE__ */ jsxs6("form", { id: "register-form", className: "register__form needs-validation", noValidate: true, children: [
      /* @__PURE__ */ jsx9("div", { className: "alert alert-danger register__alert d-none", role: "alert", "aria-live": "polite" }),
      /* @__PURE__ */ jsx9("div", { className: "alert alert-success register__alert register__alert--success d-none", role: "status", "aria-live": "polite" }),
      /* @__PURE__ */ jsxs6("div", { className: "register__field", children: [
        /* @__PURE__ */ jsx9("label", { className: "visually-hidden", htmlFor: "fullName", children: "H\u1ECD t\xEAn \u0111\u1EA7y \u0111\u1EE7" }),
        /* @__PURE__ */ jsx9("input", { id: "fullName", name: "fullName", type: "text", autoComplete: "name", className: "form-control register__input", placeholder: "H\u1ECD t\xEAn \u0111\u1EA7y \u0111\u1EE7", required: true }),
        /* @__PURE__ */ jsx9("div", { className: "invalid-feedback", children: "Vui l\xF2ng nh\u1EADp h\u1ECD t\xEAn \u0111\u1EA7y \u0111\u1EE7." })
      ] }),
      /* @__PURE__ */ jsxs6("div", { className: "register__field", children: [
        /* @__PURE__ */ jsx9("label", { className: "visually-hidden", htmlFor: "email", children: "Email" }),
        /* @__PURE__ */ jsx9("input", { id: "email", name: "email", type: "email", inputMode: "email", autoComplete: "email", className: "form-control register__input", placeholder: "Email", required: true }),
        /* @__PURE__ */ jsx9("div", { className: "invalid-feedback", children: "Vui l\xF2ng nh\u1EADp email h\u1EE3p l\u1EC7." })
      ] }),
      /* @__PURE__ */ jsxs6("div", { className: "register__field", children: [
        /* @__PURE__ */ jsx9("label", { className: "visually-hidden", htmlFor: "phone", children: "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i" }),
        /* @__PURE__ */ jsx9("input", { id: "phone", name: "phone", type: "tel", inputMode: "tel", autoComplete: "tel", className: "form-control register__input", placeholder: "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i", required: true }),
        /* @__PURE__ */ jsx9("div", { className: "invalid-feedback", children: "Vui l\xF2ng nh\u1EADp s\u1ED1 \u0111i\u1EC7n tho\u1EA1i Vi\u1EC7t Nam h\u1EE3p l\u1EC7." })
      ] }),
      /* @__PURE__ */ jsxs6("div", { className: "register__field", children: [
        /* @__PURE__ */ jsx9("label", { className: "visually-hidden", htmlFor: "password", children: "M\u1EADt kh\u1EA9u" }),
        /* @__PURE__ */ jsxs6("div", { className: "register__control", children: [
          /* @__PURE__ */ jsx9("input", { id: "password", name: "password", type: "password", autoComplete: "new-password", className: "form-control register__input register__input--password", placeholder: "M\u1EADt kh\u1EA9u", required: true }),
          /* @__PURE__ */ jsx9("button", { className: "btn register__toggle", type: "button", "data-toggle-password": "", "data-toggle-target": "#password", "aria-label": "Hi\u1EC7n m\u1EADt kh\u1EA9u", "aria-pressed": "false", children: /* @__PURE__ */ jsx9("span", { className: "register__toggleText", "data-toggle-password-text": "", children: "Hi\u1EC7n" }) }),
          /* @__PURE__ */ jsx9("div", { className: "invalid-feedback", children: "M\u1EADt kh\u1EA9u t\u1ED1i thi\u1EC3u 8 k\xFD t\u1EF1, g\u1ED3m ch\u1EEF hoa, ch\u1EEF th\u01B0\u1EDDng, s\u1ED1 v\xE0 k\xFD t\u1EF1 \u0111\u1EB7c bi\u1EC7t." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs6("div", { className: "register__field", children: [
        /* @__PURE__ */ jsx9("label", { className: "visually-hidden", htmlFor: "confirmPassword", children: "X\xE1c nh\u1EADn m\u1EADt kh\u1EA9u" }),
        /* @__PURE__ */ jsxs6("div", { className: "register__control", children: [
          /* @__PURE__ */ jsx9("input", { id: "confirmPassword", name: "confirmPassword", type: "password", autoComplete: "new-password", className: "form-control register__input register__input--password", placeholder: "X\xE1c nh\u1EADn m\u1EADt kh\u1EA9u", required: true }),
          /* @__PURE__ */ jsx9("button", { className: "btn register__toggle", type: "button", "data-toggle-password": "", "data-toggle-target": "#confirmPassword", "aria-label": "Hi\u1EC7n m\u1EADt kh\u1EA9u", "aria-pressed": "false", children: /* @__PURE__ */ jsx9("span", { className: "register__toggleText", "data-toggle-password-text": "", children: "Hi\u1EC7n" }) }),
          /* @__PURE__ */ jsx9("div", { className: "invalid-feedback", children: "M\u1EADt kh\u1EA9u x\xE1c nh\u1EADn ch\u01B0a kh\u1EDBp." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs6("div", { className: "form-check register__terms", children: [
        /* @__PURE__ */ jsx9("input", { className: "form-check-input register__check m-0", type: "checkbox", value: "1", id: "terms", name: "terms", required: true }),
        /* @__PURE__ */ jsxs6("label", { className: "form-check-label register__checkLabel", htmlFor: "terms", children: [
          "T\xF4i \u0111\u1ED3ng \xFD v\u1EDBi ",
          /* @__PURE__ */ jsx9("a", { className: "register__termsLink", href: "#", children: "\u0111i\u1EC1u kho\u1EA3n" })
        ] }),
        /* @__PURE__ */ jsx9("div", { className: "invalid-feedback", children: "B\u1EA1n c\u1EA7n \u0111\u1ED3ng \xFD \u0111i\u1EC1u kho\u1EA3n \u0111\u1EC3 ti\u1EBFp t\u1EE5c." })
      ] }),
      /* @__PURE__ */ jsxs6("button", { type: "submit", className: "btn register__submit", "data-submit": "", children: [
        /* @__PURE__ */ jsx9("span", { className: "register__submitText", "data-submit-text": "", children: "T\u1EA1o t\xE0i kho\u1EA3n" }),
        /* @__PURE__ */ jsx9("span", { className: "spinner-border spinner-border-sm register__spinner d-none", "aria-hidden": "true" })
      ] }),
      /* @__PURE__ */ jsxs6("p", { className: "register__footer", children: [
        "\u0110\xE3 c\xF3 t\xE0i kho\u1EA3n?",
        /* @__PURE__ */ jsx9("a", { className: "register__footerLink", href: "/login", "data-transition-link": "", children: "\u0110\u0103ng nh\u1EADp" })
      ] })
    ] })
  ] }) }) });
};
RegisterPage.pageTitle = "\u0110\u0103ng k\xFD";

// server/routes.ts
function setupRoutes(app2) {
  app2.get("/health", (req, res) => res.status(200).send("OK"));
  app2.get("/orders", async (req, res, next) => {
    try {
      const reqId = req.headers["x-request-id"];
      const customerId = req.query.customer_id;
      const page = req.query.page || "1";
      console.log(`[${reqId}] X\u1EED l\xFD SSR /orders - Customer: ${customerId}, Page: ${page}`);
      const initialData = await fetchOrders(customerId, parseInt(page, 10));
      const html = await renderSSR(OrdersPage, "OrdersPage", initialData, {
        title: "Trang \u0110\u01A1n H\xE0ng",
        css: ["/public/assets/orders.css"],
        js: []
      });
      res.status(200).send(html);
    } catch (error) {
      next(error);
    }
  });
  app2.get("/dashboard", async (req, res, next) => {
    try {
      const reqId = req.headers["x-request-id"];
      console.log(`[${reqId}] X\u1EED l\xFD SSR /dashboard`);
      const initialData = {
        totalRevenue: 154e6,
        activeUsers: 342,
        lastUpdated: (/* @__PURE__ */ new Date()).toISOString()
      };
      const html = await renderSSR(DashboardPage, "DashboardPage", initialData, {
        title: "B\u1EA3ng \u0110i\u1EC1u Khi\u1EC3n - Th\u1ED1ng K\xEA",
        css: ["/public/assets/dashboard.css", "https://cdn.com/chart.css"],
        js: ["https://cdn.com/chart.min.js"]
      });
      res.status(200).send(html);
    } catch (error) {
      next(error);
    }
  });
  app2.get("/login", async (req, res, next) => {
    try {
      const reqId = req.headers["x-request-id"];
      console.log(`[${reqId}] X\u1EED l\xFD SSR /login`);
      const initialData = {};
      const html = await renderSSR(LoginPage, "LoginPage", initialData, {
        title: "Trang \u0110\u0103ng Nh\u1EADp",
        css: ["/public/assets/css/login.css"],
        js: []
      });
      res.status(200).send(html);
    } catch (error) {
      next(error);
    }
  });
  app2.get("/register", async (req, res, next) => {
    try {
      const reqId = req.headers["x-request-id"];
      console.log(`[${reqId}] X\u1EED l\xFD SSR /register`);
      const initialData = {};
      const html = await renderSSR(RegisterPage, "RegisterPage", initialData, {
        title: "Trang \u0110\u0103ng K\xFD",
        css: ["/public/assets/css/register.css"],
        js: []
      });
      res.status(200).send(html);
    } catch (error) {
      next(error);
    }
  });
  app2.get("/index", async (req, res, next) => {
    try {
      const reqId = req.headers["x-request-id"];
      console.log(`[${reqId}] X\u1EED l\xFD SSR /register`);
      const initialData = {};
      const html = await renderSSR(IndexPage, "IndexPage", initialData, {
        title: "Trang Ch\u1EE7 - KoiTour",
        css: ["/public/assets/css/index.css"],
        js: []
      });
      res.status(200).send(html);
    } catch (error) {
      next(error);
    }
  });
  app2.use("*", (req, res) => {
    res.status(404).send("<h1>404 - Kh\xF4ng t\xECm th\u1EA5y trang</h1>");
  });
}

// server/index.ts
var app = express();
var PORT = process.env.PORT || 3e3;
app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});
app.use(compression());
app.use((req, res, next) => {
  const reqId = req.headers["x-request-id"] || uuidv4();
  req.headers["x-request-id"] = reqId;
  res.setHeader("x-request-id", reqId);
  res.setHeader("Cache-Control", "public, s-maxage=60");
  next();
});
app.get("/api/orders", (req, res) => {
  const customerId = req.query.customer_id || "all";
  const page = parseInt(req.query.page) || 1;
  setTimeout(() => {
    res.json({
      customerId,
      page,
      orders: [
        { id: Date.now() + 1, name: `\u0110\u01A1n h\xE0ng X (Page ${page})`, amount: 1e5 * page },
        { id: Date.now() + 2, name: `\u0110\u01A1n h\xE0ng Y (Page ${page})`, amount: 2e5 * page }
      ]
    });
  }, 300);
});
app.use("/public", express.static("public", {
  setHeaders: (res, filePath) => {
    if (filePath.includes("/dist/chunks/")) {
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      return;
    }
    if (filePath.endsWith("/dist/client.js") || filePath.endsWith("/dist/client.js.map")) {
      res.setHeader("Cache-Control", "no-cache");
      return;
    }
    res.setHeader("Cache-Control", "no-cache");
  }
}));
setupRoutes(app);
app.use((err, req, res, next) => {
  const reqId = req.headers["x-request-id"];
  console.error(`[${reqId}] SSR Error:`, err);
  res.status(500).send(`
    <h1>500 - L\u1ED7i h\u1EC7 th\u1ED1ng</h1>
    <p>\u0110\xE3 x\u1EA3y ra l\u1ED7i trong qu\xE1 tr\xECnh x\u1EED l\xFD. Request ID: ${reqId}</p>
  `);
});
var server = app.listen(PORT, () => {
  console.log(`\u{1F680} Server \u0111ang ch\u1EA1y t\u1EA1i http://localhost:${PORT}`);
});
var shutdown = (signal) => {
  console.log(`
Nh\u1EADn \u0111\u01B0\u1EE3c t\xEDn hi\u1EC7u ${signal}. \u0110ang \u0111\xF3ng c\xE1c k\u1EBFt n\u1ED1i an to\xE0n...`);
  server.close(() => {
    console.log("\u{1F6D1} Server \u0111\xE3 t\u1EAFt ho\xE0n to\xE0n.");
    process.exit(0);
  });
  setTimeout(() => {
    console.error("B\u1ECB treo qu\xE1 l\xE2u, \xE9p bu\u1ED9c t\u1EAFt Server!");
    process.exit(1);
  }, 1e4);
};
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("unhandledRejection", (reason, promise) => {
  console.error("\n\u{1F525} [C\u1EA2NH B\xC1O] Unhandled Rejection t\u1EA1i:", promise, "L\xFD do:", reason);
});
process.on("uncaughtException", (error) => {
  console.error("\n\u{1F4A5} [NGHI\xCAM TR\u1ECCNG] Uncaught Exception:", error);
  shutdown("UNCAUGHT_EXCEPTION");
});
process.on("unhandledRejection", (reason, promise) => {
  console.error("\u{1F525} L\u1ED7i Unhandled Rejection t\u1EA1i:", promise, "L\xFD do:", reason);
});
//# sourceMappingURL=index.js.map
