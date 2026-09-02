import { i as __toESM } from "../_runtime.mjs";
import { b as require_jsx_runtime, d as useRouterState, v as Link, z as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Menu, t as X } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Buttons-UQubYmaH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var HASH_NAV = [
	{
		label: "Approach",
		href: "/#approach"
	},
	{
		label: "Systems",
		href: "/#systems"
	},
	{
		label: "Practice",
		href: "/#practice"
	},
	{
		label: "About",
		href: "/#about"
	}
];
function Header() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-md",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 md:h-[68px] md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "text-[15px] font-semibold tracking-[0.22em]",
					children: "GUS"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden items-center gap-8 md:flex",
					"aria-label": "Primary",
					children: [HASH_NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						className: "text-[13px] font-normal tracking-[0.01em] text-muted transition-colors hover:text-ink",
						children: item.label
					}, item.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						className: cn("text-[13px] font-normal tracking-[0.01em] text-muted transition-colors hover:text-ink", pathname === "/contact" && "text-ink"),
						children: "Contact"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "flex size-11 items-center justify-center md:hidden",
					"aria-label": open ? "Close menu" : "Open menu",
					onClick: () => setOpen((v) => !v),
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
						className: "size-5",
						strokeWidth: 1.5
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
						className: "size-5",
						strokeWidth: 1.5
					})
				})
			]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-line bg-paper md:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex flex-col px-5 py-4",
				"aria-label": "Mobile",
				children: [
					HASH_NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						className: "flex min-h-11 items-center text-[15px] text-ink",
						onClick: () => setOpen(false),
						children: item.label
					}, item.label)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						className: "flex min-h-11 items-center text-[15px] text-ink",
						onClick: () => setOpen(false),
						children: "Contact"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/subscribe",
						className: "mt-2 flex min-h-11 items-center text-[15px] text-muted",
						onClick: () => setOpen(false),
						children: "Subscribe"
					})
				]
			})
		}) : null]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 px-5 py-8 md:flex-row md:items-center md:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "text-[13px] font-semibold tracking-[0.2em]",
					children: "GUS"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-x-7 gap-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/#approach",
							className: "text-[12.5px] text-muted hover:text-ink",
							children: "Approach"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/#systems",
							className: "text-[12.5px] text-muted hover:text-ink",
							children: "Systems"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/#practice",
							className: "text-[12.5px] text-muted hover:text-ink",
							children: "Practice"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "text-[12.5px] text-muted hover:text-ink",
							children: "Contact"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/subscribe",
							className: "text-[12.5px] text-muted hover:text-ink",
							children: "Subscribe"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[12px] text-subtle",
					children: "© 2026 GUS. All rights reserved."
				})
			]
		})
	});
}
function SiteShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			children,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
var base = "inline-flex min-h-11 items-center justify-center px-6 text-[13px] font-medium tracking-[0.02em] transition-colors";
function BtnPrimary({ to, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		className: cn(base, "bg-ink text-paper hover:bg-ink/90", className),
		children
	});
}
function BtnOutline({ to, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		className: cn(base, "border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper", className),
		children
	});
}
function BtnLime({ to, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to,
		className: cn(base, "bg-lime text-ink hover:bg-lime/90", className),
		children
	});
}
function SubmitBtn({ children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "submit",
		className: cn(base, "bg-ink text-paper hover:bg-ink/90", className),
		children
	});
}
//#endregion
export { SubmitBtn as a, SiteShell as i, BtnOutline as n, BtnPrimary as r, BtnLime as t };
