import { i as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, v as Link, z as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as SubmitBtn, i as SiteShell } from "./Buttons-UQubYmaH.mjs";
import { t as saveLead } from "./leads-8oWwWhss.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/subscribe-B0tMbfay.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SubscribePage() {
	const [sent, setSent] = (0, import_react.useState)(false);
	function onSubmit(e) {
		e.preventDefault();
		const data = new FormData(e.currentTarget);
		saveLead({
			kind: "subscribe",
			name: String(data.get("name") || ""),
			email: String(data.get("email") || "")
		});
		setSent(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-[640px] px-5 py-20 md:py-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "label-kicker",
				children: "Briefing"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-display mt-3 text-[40px] md:text-[52px]",
				children: "Subscribe"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 text-[16px] leading-[1.65] text-muted",
				children: "Occasional notes on systems, products and the work of delivering high-performance buildings. No noise."
			}),
			sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 border border-line bg-cream p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-[22px] font-medium",
						children: "You’re on the list."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-[15px] text-muted",
						children: "We’ll be in touch when there is something worth sending."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "mt-6 inline-block text-[13px] underline underline-offset-4",
						children: "Back to GUS"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit,
				className: "mt-10 grid gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[12px] font-medium tracking-[0.04em] text-muted",
							children: "Name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "name",
							required: true,
							className: "min-h-11 border border-line bg-paper px-3 text-[14px] outline-none focus:border-ink"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[12px] font-medium tracking-[0.04em] text-muted",
							children: "Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							name: "email",
							type: "email",
							required: true,
							className: "min-h-11 border border-line bg-paper px-3 text-[14px] outline-none focus:border-ink"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitBtn, {
						className: "justify-self-start",
						children: "Subscribe"
					})
				]
			})
		]
	}) });
}
//#endregion
export { SubscribePage as component };
