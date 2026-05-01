
function runTransitionJs() {
    try {
        const hasV2 = !!sessionStorage.getItem("kt:transition:cloud:v2");
        const hasV1 = sessionStorage.getItem("kt:transition:cloud") === "1";
        if (!hasV2 && !hasV1) return;

        const root = document.documentElement;
        root.classList.add("kt-transition-pending");

        const ensureCriticalStyle = () => {
        if (document.getElementById("kt-transition-critical")) return;
        const style = document.createElement("style");
        style.id = "kt-transition-critical";
        style.textContent = `
            html.kt-transition-pending{background:#071b1f}
            html.kt-transition-pending body{visibility:hidden}
            .kt-pageTransition{--kt-cloud-opacity:.97;--kt-scrim-opacity:.36;--kt-ease-open:cubic-bezier(.4,0,.2,1);--kt-ease-close:cubic-bezier(.22,1,.36,1);--kt-ease:var(--kt-ease-open);--kt-close-ms:420ms;--kt-open-ms:1000ms;--kt-left-delay:0ms;--kt-right-delay:35ms;--kt-open-fade-ms:400ms;--kt-cloud-scale-open:1.1;position:fixed;inset:0;z-index:9999;pointer-events:none;overflow:hidden;contain:layout paint size style}
            .kt-pageTransition__scrim{position:absolute;inset:0;background:radial-gradient(78% 62% at 50% 22%,rgba(255,255,255,.66),transparent 62%),radial-gradient(95% 78% at 50% 62%,rgba(208,239,242,.22),transparent 62%),linear-gradient(180deg,rgba(2,35,41,.18),rgba(255,255,255,.38));backdrop-filter:blur(14px) saturate(152%);-webkit-backdrop-filter:blur(14px) saturate(152%);opacity:var(--kt-scrim-opacity);will-change:opacity;transition:opacity var(--kt-open-ms) var(--kt-ease)}
            .kt-pageTransition__cloud{position:absolute;top:50%;width:230vw;height:230vh;opacity:var(--kt-cloud-opacity);will-change:transform,opacity;overflow:hidden;isolation:isolate;background:radial-gradient(65% 55% at 58% 42%,rgba(255,255,255,.96),rgba(255,255,255,0) 68%),radial-gradient(58% 48% at 35% 56%,rgba(232,249,250,.86),rgba(232,249,250,0) 70%),radial-gradient(78% 72% at 52% 55%,rgba(7,28,33,.34),rgba(7,28,33,0) 72%),linear-gradient(180deg,rgba(255,255,255,.84),rgba(210,241,244,.66));background-color:rgba(236,250,252,.94);backdrop-filter:blur(22px) saturate(158%);-webkit-backdrop-filter:blur(22px) saturate(158%);transition-property:transform,opacity;transition-timing-function:var(--kt-ease);transition-duration:var(--kt-open-ms);transform:translate3d(0,-50%,0)}
            .kt-pageTransition__cloud:before{content:"";position:absolute;inset:-12%;background:radial-gradient(58% 46% at 42% 44%,rgba(255,255,255,.92),rgba(255,255,255,0) 72%),radial-gradient(54% 44% at 62% 58%,rgba(218,244,246,.78),rgba(218,244,246,0) 74%),radial-gradient(72% 68% at 56% 52%,rgba(6,20,24,.22),rgba(6,20,24,0) 76%);filter:blur(34px);opacity:.85;mix-blend-mode:screen;transform:translate3d(0,0,0)}
            .kt-pageTransition__cloud:after{content:"";position:absolute;inset:-10%;background:repeating-radial-gradient(circle at 15% 22%,rgba(255,255,255,.085) 0 10px,rgba(255,255,255,0) 10px 26px),repeating-radial-gradient(circle at 72% 58%,rgba(10,30,34,.05) 0 12px,rgba(10,30,34,0) 12px 30px),linear-gradient(180deg,rgba(255,255,255,.08),rgba(10,30,34,.05));filter:blur(18px);opacity:.9;mix-blend-mode:overlay;transform:translate3d(0,0,0)}
            .kt-pageTransition__cloud--left{left:0;transform:translate3d(var(--kt-left-x,0%),-50%,0) scale(var(--kt-cloud-scale,1)) rotate(-2deg);-webkit-mask-image:linear-gradient(to right,#000 0%,#000 74%,transparent 100%);mask-image:linear-gradient(to right,#000 0%,#000 74%,transparent 100%)}
            .kt-pageTransition__cloud--right{right:0;transform:translate3d(var(--kt-right-x,0%),-50%,0) scale(var(--kt-cloud-scale,1)) rotate(-2deg);-webkit-mask-image:linear-gradient(to left,#000 0%,#000 74%,transparent 100%);mask-image:linear-gradient(to left,#000 0%,#000 74%,transparent 100%)}
            .kt-pageTransition[data-phase="closing-start"] .kt-pageTransition__cloud{opacity:0;transition:none;animation:none}
        `;
        document.head.appendChild(style);
        };

        const ensureCriticalOverlay = () => {
        if (root.querySelector(":scope > .kt-pageTransition")) return;
        ensureCriticalStyle();

        const overlay = document.createElement("div");
        overlay.className = "kt-pageTransition";
        overlay.setAttribute("aria-hidden", "true");
        overlay.dataset.phase = "idle";
        overlay.style.setProperty("--kt-left-x", "0%");
        overlay.style.setProperty("--kt-right-x", "0%");

        const scrim = document.createElement("div");
        scrim.className = "kt-pageTransition__scrim";
        const left = document.createElement("div");
        left.className = "kt-pageTransition__cloud kt-pageTransition__cloud--left";
        const right = document.createElement("div");
        right.className = "kt-pageTransition__cloud kt-pageTransition__cloud--right";

        overlay.append(scrim, left, right);
        root.appendChild(overlay);
        };

        ensureCriticalOverlay();
    } catch {
        null;
    }
}
