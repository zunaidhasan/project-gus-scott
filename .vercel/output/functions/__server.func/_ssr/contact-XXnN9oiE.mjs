import { i as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, z as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as SubmitBtn, i as SiteShell } from "./Buttons-UQubYmaH.mjs";
import { t as saveLead } from "./leads-8oWwWhss.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-XXnN9oiE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	const [sent, setSent] = (0, import_react.useState)(false);
	function onSubmit(e) {
		e.preventDefault();
		const data = new FormData(e.currentTarget);
		saveLead({
			kind: "contact",
			name: String(data.get("name") || ""),
			email: String(data.get("email") || ""),
			company: String(data.get("company") || ""),
			projectType: String(data.get("projectType") || ""),
			message: String(data.get("message") || "")
		});
		setSent(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto grid max-w-[1240px] gap-12 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "label-kicker",
				children: "Contact"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-display mt-3 text-[40px] md:text-[52px]",
				children: "What are you building?"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 max-w-[420px] text-[16px] leading-[1.65] text-muted",
				children: "Tell us about the project. We’ll come back with a clear next step — not a generic pitch."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-8 text-[13px] text-muted",
				children: [
					"Prefer email?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "underline decoration-line underline-offset-4 hover:text-ink",
						href: "mailto:hello@gus.studio",
						children: "hello@gus.studio"
					})
				]
			})
		] }), sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border border-line bg-cream p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[13px] font-medium uppercase tracking-[0.14em] text-muted",
					children: "Received"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 text-[24px] font-medium",
					children: "Thank you."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-[15px] leading-[1.6] text-muted",
					children: "We’ve logged your enquiry. A member of the GUS team will follow up shortly."
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			className: "grid gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Name",
						name: "name",
						required: true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Email",
						name: "email",
						type: "email",
						required: true
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Company",
					name: "company"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[12px] font-medium tracking-[0.04em] text-muted",
						children: "Project type"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						name: "projectType",
						className: "min-h-11 border border-line bg-paper px-3 text-[14px] outline-none focus:border-ink",
						defaultValue: "",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								disabled: true,
								children: "Select project type"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "New construction" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Renovation / Retrofit" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Master planning" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "Other" })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "grid gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[12px] font-medium tracking-[0.04em] text-muted",
						children: "Message"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						name: "message",
						rows: 5,
						className: "border border-line bg-paper px-3 py-3 text-[14px] outline-none focus:border-ink",
						placeholder: "Tell us about your project…"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubmitBtn, {
					className: "justify-self-start",
					children: "Send Message"
				})
			]
		})]
	}) });
}
function Field({ label, name, type = "text", required }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "grid gap-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[12px] font-medium tracking-[0.04em] text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			name,
			type,
			required,
			className: "min-h-11 border border-line bg-paper px-3 text-[14px] outline-none focus:border-ink"
		})]
	});
}
//#endregion
export { ContactPage as component };
