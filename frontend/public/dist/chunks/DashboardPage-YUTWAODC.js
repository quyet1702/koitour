import {
  apiRequest,
  clearAuthToken,
  isAuthenticated
} from "./chunk-OJS5DHN5.js";
import {
  __toESM,
  require_jsx_runtime,
  require_react
} from "./chunk-QUXDE2YX.js";

// src/pages/DashboardPage.tsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var DashboardPage = ({ initialData }) => {
  const [me, setMe] = (0, import_react.useState)(null);
  const [tours, setTours] = (0, import_react.useState)([]);
  const [isLoading, setIsLoading] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)(null);
  const [search, setSearch] = (0, import_react.useState)("");
  const authed = isAuthenticated();
  const toursSectionDesc = isLoading ? "\u0110ang t\u1EA3i danh s\xE1ch tour..." : "Danh s\xE1ch l\u1EA5y t\u1EEB h\u1EC7 th\u1ED1ng \u0111\u1EC3 b\u1EA1n b\u1EAFt \u0111\u1EA7u nhanh.";
  const filteredTours = (0, import_react.useMemo)(() => {
    const q = search.trim().toLowerCase();
    if (!q)
      return tours;
    return tours.filter((t) => t.title.toLowerCase().includes(q) || (t.summary ?? "").toLowerCase().includes(q));
  }, [search, tours]);
  (0, import_react.useEffect)(() => {
    if (!authed)
      window.location.assign("/login");
  }, [authed]);
  (0, import_react.useEffect)(() => {
    if (!authed)
      return;
    let cancelled = false;
    setIsLoading(true);
    setError(null);
    Promise.all([
      apiRequest("/api/v1/auth/me", { method: "GET" }),
      apiRequest("/api/v1/tours?per_page=8", { method: "GET", auth: false })
    ]).then(([meRes, toursRes]) => {
      if (cancelled)
        return;
      setMe(meRes.data.user);
      setTours(toursRes.data.data);
    }).catch((err) => {
      if (cancelled)
        return;
      const apiErr = err;
      if (apiErr?.status === 401) {
        clearAuthToken();
        window.location.assign("/login");
        return;
      }
      setError(apiErr?.message || "Kh\xF4ng th\u1EC3 t\u1EA3i d\u1EEF li\u1EC7u. Vui l\xF2ng th\u1EED l\u1EA1i.");
    }).finally(() => {
      if (cancelled)
        return;
      setIsLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [authed]);
  const handleLogout = async () => {
    setError(null);
    try {
      await apiRequest("/api/v1/auth/logout", { method: "POST" });
    } catch {
    } finally {
      clearAuthToken();
      window.location.assign("/login");
    }
  };
  if (!authed)
    return null;
  const identity = me?.email || me?.phone || "Kh\xE1ch h\xE0ng";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "afterLogin__viewport", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "afterLogin__mesh", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__shell", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "afterLogin__header", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__brand", "aria-label": "KoiTour", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "afterLogin__mark", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "afterLogin__k", children: "K" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__brandText", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "afterLogin__brandName", children: "KoiTour" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "afterLogin__brandHint", children: "Kh\xE1m ph\xE1 \xB7 \u0110\u1EB7t tour \xB7 Theo d\xF5i h\xE0nh tr\xECnh" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__actions", "aria-label": "T\xE0i kho\u1EA3n", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__identity", title: identity, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "afterLogin__identityDot", "aria-hidden": "true" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "afterLogin__identityText", children: identity })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "afterLogin__logout", type: "button", onClick: handleLogout, children: "\u0110\u0103ng xu\u1EA5t" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { className: "afterLogin__main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "afterLogin__hero", "aria-label": "Ch\xE0o m\u1EEBng", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__heroCopy", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "afterLogin__eyebrow", children: "Ch\xE0o m\u1EEBng quay l\u1EA1i" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "afterLogin__headline", children: "H\xE0nh tr\xECnh \u0111\u1EB9p b\u1EAFt \u0111\u1EA7u t\u1EEB m\u1ED9t l\u1EF1a ch\u1ECDn \u0111\xFAng." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "afterLogin__lead", children: "T\xECm tour ph\xF9 h\u1EE3p theo l\u1ECBch kh\u1EDFi h\xE0nh, ng\xE2n s\xE1ch v\xE0 phong c\xE1ch tr\u1EA3i nghi\u1EC7m. KoiTour g\u1EE3i \xFD nhanh, r\xF5, v\xE0 an t\xE2m." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__search", role: "search", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { className: "visually-hidden", htmlFor: "tour-search", children: "T\xECm tour" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  id: "tour-search",
                  className: "afterLogin__searchInput",
                  placeholder: "T\xECm theo t\xEAn tour ho\u1EB7c m\xF4 t\u1EA3...",
                  value: search,
                  onChange: (e) => setSearch(e.target.value)
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__searchHint", children: [
                "C\u1EADp nh\u1EADt: ",
                new Date(initialData.lastUpdated).toLocaleString("vi-VN")
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__heroCard", "aria-label": "G\u1EE3i \xFD nhanh", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__heroCardTop", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "afterLogin__heroCardTitle", children: "G\u1EE3i \xFD nhanh" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "afterLogin__heroCardSub", children: "Ch\u1ECDn phong c\xE1ch ph\xF9 h\u1EE3p v\u1EDBi b\u1EA1n" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__chips", role: "list", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "afterLogin__chip", type: "button", onClick: () => setSearch("bi\u1EC3n"), children: "Bi\u1EC3n & ngh\u1EC9 d\u01B0\u1EE1ng" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "afterLogin__chip", type: "button", onClick: () => setSearch("\u0111\xE0 l\u1EA1t"), children: "\u0110\xE0 L\u1EA1t" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "afterLogin__chip", type: "button", onClick: () => setSearch("ph\xFA qu\u1ED1c"), children: "Ph\xFA Qu\u1ED1c" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "afterLogin__chip", type: "button", onClick: () => setSearch("v\u0103n ho\xE1"), children: "V\u0103n ho\xE1" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__heroCardFoot", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "afterLogin__badge", children: "B\u1EA3o m\u1EADt" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "afterLogin__badge", children: "Thanh to\xE1n linh ho\u1EA1t" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "afterLogin__badge", children: "H\u1ED7 tr\u1EE3 nhanh" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "afterLogin__section", "aria-label": "Tour g\u1EE3i \xFD", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__sectionHead", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "afterLogin__sectionTitle", children: "Tour g\u1EE3i \xFD cho b\u1EA1n" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "afterLogin__sectionDesc", children: toursSectionDesc })
          ] }),
          error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "afterLogin__alert", role: "alert", "aria-live": "polite", children: error }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__grid", children: [
            filteredTours.slice(0, 8).map((tour) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: "afterLogin__card", "aria-label": tour.title, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__cardTop", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "afterLogin__pill", children: tour.status }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "afterLogin__currency", children: tour.base_currency })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "afterLogin__cardTitle", children: tour.title }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "afterLogin__cardText", children: tour.summary || "L\u1ECBch tr\xECnh \u0111\u01B0\u1EE3c thi\u1EBFt k\u1EBF ch\u1EC9n chu, c\xE2n b\u1EB1ng tr\u1EA3i nghi\u1EC7m v\xE0 th\u1EDDi gian ngh\u1EC9 ng\u01A1i." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__cardFoot", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "afterLogin__slug", children: tour.slug }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { className: "afterLogin__cardBtn", type: "button", onClick: () => setSearch(tour.title), children: "Xem g\u1EE3i \xFD" })
              ] })
            ] }, tour.id)),
            filteredTours.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "afterLogin__empty", role: "status", "aria-live": "polite", children: isLoading ? "\u0110ang t\u1EA3i..." : "Kh\xF4ng t\xECm th\u1EA5y tour ph\xF9 h\u1EE3p. Th\u1EED t\u1EEB kh\xF3a kh\xE1c nh\xE9." })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "afterLogin__section", "aria-label": "H\u1ED7 tr\u1EE3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__support", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__supportCopy", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "afterLogin__sectionTitle", children: "C\u1EA7n h\u1ED7 tr\u1EE3 ch\u1ECDn tour?" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "afterLogin__sectionDesc", children: "\u0110\u1ED9i ng\u0169 KoiTour s\u1EB5n s\xE0ng g\u1EE3i \xFD l\u1ECBch tr\xECnh ph\xF9 h\u1EE3p ng\xE2n s\xE1ch v\xE0 th\u1EDDi gian c\u1EE7a b\u1EA1n." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__supportActions", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "afterLogin__supportBtn", href: "/index", children: "Kh\xE1m ph\xE1 th\xEAm" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "afterLogin__supportGhost", href: "/forgot-password", children: "Tr\u1EE3 gi\xFAp t\xE0i kho\u1EA3n" })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "afterLogin__footer", "aria-label": "Ch\xE2n trang", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "afterLogin__footerInner", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\xA9 KoiTour" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "afterLogin__footerDot", "aria-hidden": "true", children: "\xB7" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tr\u1EA3i nghi\u1EC7m tinh g\u1ECDn, b\u1EA3o m\u1EADt, th\xE2n thi\u1EC7n" })
      ] }) })
    ] })
  ] });
};
export {
  DashboardPage
};
//# sourceMappingURL=DashboardPage-YUTWAODC.js.map
