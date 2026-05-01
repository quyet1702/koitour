import {
  __toESM,
  require_jsx_runtime,
  require_react
} from "./chunk-QUXDE2YX.js";

// src/pages/OrdersPage.tsx
var import_react = __toESM(require_react(), 1);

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
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var OrdersPage = ({ initialData }) => {
  const [data, setData] = (0, import_react.useState)(initialData);
  const [isLoading, setIsLoading] = (0, import_react.useState)(false);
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { fontFamily: "sans-serif", padding: "20px" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Danh s\xE1ch \u0111\u01A1n h\xE0ng" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
      "Customer ID: ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: data.customerId }),
      " | Page: ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: data.page })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { margin: "20px 0" }, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        onClick: handleNextPage,
        disabled: isLoading,
        style: { padding: "8px 16px", cursor: isLoading ? "wait" : "pointer" },
        children: isLoading ? "\u0110ang t\u1EA3i..." : "T\u1EA3i trang ti\u1EBFp theo (Client Fetch)"
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { border: 1, cellPadding: 10, style: { borderCollapse: "collapse", width: "100%" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { style: { background: "#f0f0f0" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "ID" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "T\xEAn \u0110\u01A1n H\xE0ng" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "S\u1ED1 ti\u1EC1n (VN\u0110)" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [
        data.orders.map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: order.id }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: order.name }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: Math.round(order.amount).toLocaleString("vi-VN") })
        ] }, order.id)),
        data.orders.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { colSpan: 3, style: { textAlign: "center" }, children: "Kh\xF4ng c\xF3 d\u1EEF li\u1EC7u" }) })
      ] })
    ] })
  ] });
};
export {
  OrdersPage
};
//# sourceMappingURL=OrdersPage-XAFD4HHT.js.map
