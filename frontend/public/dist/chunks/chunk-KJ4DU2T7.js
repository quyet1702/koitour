import {
  __toESM,
  require_jsx_runtime,
  require_react
} from "./chunk-QUXDE2YX.js";

// src/components/ui/Input.tsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var Input = import_react.default.forwardRef(function Input2({ className = "", ...props }, ref) {
  const mergedClassName = ["form-control", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ref, className: mergedClassName, ...props });
});

// src/components/ui/Button.tsx
var import_react2 = __toESM(require_react(), 1);
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var Button = import_react2.default.forwardRef(function Button2({ className = "", ...props }, ref) {
  const mergedClassName = ["btn", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { ref, className: mergedClassName, ...props });
});

export {
  Input,
  Button
};
//# sourceMappingURL=chunk-KJ4DU2T7.js.map
