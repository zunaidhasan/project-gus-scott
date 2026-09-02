import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as ArrowRight, i as Network, n as Users, o as Layers, s as Box } from "../_libs/lucide-react.mjs";
import { i as SiteShell, n as BtnOutline, r as BtnPrimary, t as BtnLime } from "./Buttons-UQubYmaH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Dt5qEkkq.js
var import_jsx_runtime = require_jsx_runtime();
var FEATURES = [
	{
		n: "01",
		title: "Systems Integration",
		body: "Align structural, mechanical and envelope decisions early."
	},
	{
		n: "02",
		title: "Product Intelligence",
		body: "Match the right products to performance targets and budgets."
	},
	{
		n: "03",
		title: "Project Coordination",
		body: "Keep teams, data and decisions connected throughout the build."
	},
	{
		n: "04",
		title: "Outcome Focus",
		body: "Deliver measurable performance, not just completed drawings."
	}
];
var APPROACH = [
	{
		n: "01",
		title: "Understand",
		body: "We map the full project context — performance targets, constraints, stakeholders and existing systems — before any solution is proposed."
	},
	{
		n: "02",
		title: "Optimise",
		body: "We evaluate system combinations and product pathways against cost, timeline and performance criteria to identify the strongest configuration."
	},
	{
		n: "03",
		title: "Deliver",
		body: "We coordinate the right people, products and information so the chosen solution is executed with precision on site."
	},
	{
		n: "04",
		title: "Measure",
		body: "We keep performance targets visible from concept through construction, so intent survives the build process."
	}
];
var OPTIONS = [
	{
		src: "/images/option-a.jpg",
		label: "Option A",
		title: "Integrated Core",
		body: "Balanced performance across structure, envelope and MEP for mid-scale projects."
	},
	{
		src: "/images/option-b.jpg",
		label: "Option B",
		title: "High-Performance",
		body: "Advanced configuration for projects with ambitious energy and comfort targets."
	},
	{
		src: "/images/option-c.jpg",
		label: "Option C",
		title: "Adaptive",
		body: "A flexible modular approach designed for phased delivery and future expansion."
	}
];
var ISOS = [
	{
		src: "/images/iso-a.jpg",
		alt: "Integrated building systems drawing"
	},
	{
		src: "/images/iso-b.jpg",
		alt: "Core and plant systems drawing",
		featured: true
	},
	{
		src: "/images/iso-a.jpg",
		alt: "Vertical systems drawing",
		className: "scale-x-[-1]"
	}
];
var PARTNERS = [
	{
		title: "Manufacturers & product partners",
		body: "Specified systems, tested assemblies and supply-chain intelligence."
	},
	{
		title: "Architects & engineers",
		body: "Early coordination so drawings, details and performance stay aligned."
	},
	{
		title: "Builders & trades",
		body: "Clear interfaces, sequencing and product decisions that hold on site."
	},
	{
		title: "Owners & developers",
		body: "A single path from ambition to a building that actually performs."
	}
];
var STEPS = [
	{
		n: "01",
		title: "Discovery & Framing",
		body: "We define performance targets, constraints and success criteria with the core team."
	},
	{
		n: "02",
		title: "System Mapping",
		body: "We model the key interfaces and identify the highest-leverage decision points."
	},
	{
		n: "03",
		title: "Solution Development",
		body: "We develop and stress-test the preferred configuration against real project conditions."
	},
	{
		n: "04",
		title: "Coordinated Delivery",
		body: "We support the team through procurement and construction to protect the outcome."
	}
];
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Decisions, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Approach, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Intelligence, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Systems, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Options, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterStrip, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Partners, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Collaboration, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Practice, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCta, {})
	] });
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-[1240px] px-5 pb-16 pt-10 md:px-10 md:pb-20 md:pt-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "label-kicker mb-5",
					children: "High-performance buildings"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "text-display text-[42px] md:text-[58px] lg:text-[64px]",
					children: [
						"Building performance",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"from the ground up."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 max-w-[420px] text-[16px] leading-[1.65] text-muted text-pretty",
					children: "We bring together high-performance building systems, products and people — creating better outcomes through intelligent coordination and project-specific solutions."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BtnPrimary, {
						to: "/contact",
						children: "Start a Project"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BtnOutline, {
						to: "/#approach",
						children: "Learn More"
					})]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden bg-paper-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/hero.jpg",
					alt: "Modern cantilevered house with timber soffit and glass at dusk",
					className: "aspect-[5/4] w-full object-cover",
					width: 1e3,
					height: 800
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-14 flex items-center justify-center gap-8 md:mt-16 md:gap-16",
			children: [
				Layers,
				Box,
				Network,
				Users
			].map((Icon, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex size-12 items-center justify-center rounded-full border border-line text-muted md:size-14",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "size-4",
					strokeWidth: 1.4
				})
			}, i))
		})]
	});
}
function Decisions() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "border-t border-line px-5 py-16 md:px-10 md:py-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-[860px] text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[13px] font-medium uppercase tracking-[0.14em] text-muted",
				children: "A building isn’t one decision. It’s thousands of them."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto mt-5 max-w-[540px] text-[15px] leading-[1.65] text-muted text-pretty",
				children: "We coordinate the complex interplay of systems, products and stakeholders so high-performance projects move forward with clarity and precision."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto mt-14 grid max-w-[1240px] gap-10 sm:grid-cols-2 lg:grid-cols-4",
			children: FEATURES.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto mb-4 flex size-11 items-center justify-center rounded-full border border-line text-[12px] font-medium text-muted",
						children: f.n
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-[14px] font-medium",
						children: f.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-[13px] leading-[1.55] text-muted",
						children: f.body
					})
				]
			}, f.n))
		})]
	});
}
function Approach() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "approach",
		className: "scroll-mt-20 border-t border-line bg-cream",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-[1240px] gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "label-kicker",
					children: "Our method"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-display mt-3 text-[34px] md:text-[44px]",
					children: "The GUS Approach"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-[380px] text-[15px] leading-[1.65] text-muted",
					children: "A structured process that turns fragmented decisions into coherent, high-performance outcomes."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-8 sm:grid-cols-2",
				children: APPROACH.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-line pt-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[12px] font-medium tracking-[0.08em] text-muted",
							children: s.n
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-2 text-[17px] font-medium",
							children: s.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-[14px] leading-[1.6] text-muted",
							children: s.body
						})
					]
				}, s.n))
			})]
		})
	});
}
function Intelligence() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-dark text-paper",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-2 lg:gap-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-medium uppercase tracking-[0.18em] text-paper/45",
					children: "Technical depth"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-display mt-3 text-[34px] text-paper md:text-[44px]",
					children: "The intelligence behind GUS"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-[15.5px] leading-[1.7] text-paper/70",
					children: "High-performance buildings are the result of thousands of interconnected decisions. We treat every project as a system — mapping relationships between structure, envelope, mechanical systems and the people who deliver them."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-[15.5px] leading-[1.7] text-paper/70",
					children: "Our process surfaces the critical interfaces early, reduces rework, and keeps performance targets visible from concept through construction."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BtnLime, {
					to: "/contact",
					className: "mt-8",
					children: "Discuss a Project"
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden border border-white/10 bg-dark-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/iso-a.jpg",
					alt: "Isometric technical drawing of building systems",
					className: "aspect-[16/10] w-full object-cover opacity-90",
					loading: "lazy"
				})
			})]
		})
	});
}
function Systems() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "systems",
		className: "scroll-mt-20 px-5 py-16 md:px-10 md:py-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-[720px] text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "label-kicker",
					children: "Project-specific solutions"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-display mt-3 text-[30px] md:text-[42px]",
					children: "One project. Many possible buildings."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-[15px] leading-[1.65] text-muted",
					children: [
						"Different systems. Different products. Different budgets.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"One project-specific solution."
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto mt-14 grid max-w-[1100px] items-center gap-6 md:grid-cols-3",
			children: ISOS.map((iso) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: iso.featured ? "border border-ink bg-cream p-4 md:p-5" : "border border-transparent p-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: iso.src,
					alt: iso.alt,
					className: `aspect-square w-full object-contain ${iso.className ?? ""}`,
					loading: "lazy"
				})
			}, iso.alt))
		})]
	});
}
function Options() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "px-5 pb-8 md:px-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto grid max-w-[1240px] gap-5 md:grid-cols-3",
			children: OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "group border border-line bg-cream",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: opt.src,
						alt: `${opt.label} — ${opt.title}`,
						className: "aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]",
						loading: "lazy"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-t border-line px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[12px] tracking-[0.06em] text-muted",
						children: opt.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-0.5 text-[14px] font-medium",
						children: opt.title
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
						className: "size-4 text-muted",
						strokeWidth: 1.5
					})]
				})]
			}, opt.label))
		})
	});
}
function FilterStrip() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 md:grid-cols-4",
			children: [
				"/images/detail.jpg",
				"/images/interior.jpg",
				"/images/night.jpg",
				"/images/studio.jpg"
			].map((src) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt: "",
				className: "aspect-[5/4] h-40 w-full object-cover md:h-52",
				loading: "lazy"
			}, src))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-y border-line py-8 text-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[12px] font-medium uppercase tracking-[0.2em] text-muted",
				children: "High performance is the filter"
			})
		})]
	});
}
function Partners() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-[1240px] px-5 py-16 md:px-10 md:py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "label-kicker",
				children: "Who we work with"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-display mt-3 max-w-[520px] text-[32px] md:text-[42px]",
				children: "What we work with"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4",
				children: PARTNERS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-line pt-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-[15px] font-medium leading-snug",
						children: p.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-[13.5px] leading-[1.6] text-muted",
						children: p.body
					})]
				}, p.title))
			})
		]
	});
}
function Collaboration() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "bg-dark px-5 py-16 text-center text-paper md:py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-display text-[28px] uppercase tracking-[0.04em] text-paper md:text-[36px]",
				children: "Collaboration is our infrastructure."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto mt-4 max-w-[480px] text-[15px] leading-[1.65] text-paper/60",
				children: "We connect the right people, products and information to move high-performance projects forward."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto mt-12 flex max-w-[720px] flex-wrap items-center justify-center gap-4 md:gap-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollabNode, { label: "Systems" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden h-px w-10 bg-paper/20 md:block" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "px-3 text-[26px] font-semibold tracking-[0.18em] text-lime",
						children: "GUS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden h-px w-10 bg-paper/20 md:block" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollabNode, { label: "People" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden h-px w-10 bg-paper/20 md:block" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CollabNode, { label: "Projects" })
				]
			})
		]
	});
}
function CollabNode({ label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center gap-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex size-12 items-center justify-center rounded-full border border-paper/20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-paper/70" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[11px] uppercase tracking-[0.14em] text-paper/50",
			children: label
		})]
	});
}
function Practice() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "practice",
		className: "scroll-mt-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-2 lg:gap-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "label-kicker",
					children: "How we work"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-display mt-3 text-[32px] md:text-[42px]",
					children: "A clear path from ambition to delivery"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-6",
					children: STEPS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-[32px_1fr] gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[12px] font-medium text-muted",
							children: s.n
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-[15px] font-medium",
							children: s.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-[13.5px] leading-[1.6] text-muted",
							children: s.body
						})] })]
					}, s.n))
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden bg-paper-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/studio.jpg",
					alt: "GUS studio with architectural models",
					className: "aspect-[4/3] w-full object-cover",
					loading: "lazy"
				})
			})]
		})
	});
}
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "about",
		className: "scroll-mt-20 border-t border-line bg-cream",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-[720px] px-5 py-16 text-center md:py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "label-kicker",
					children: "About"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-display mt-3 text-[32px] md:text-[42px]",
					children: "Performance in practice"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-[16px] leading-[1.7] text-muted text-pretty",
					children: "GUS exists for the gap between a high-performance brief and a building that actually delivers it. We sit between systems, products and people — not as another consultant in the stack, but as the infrastructure that keeps the project coherent."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BtnOutline, {
						to: "/subscribe",
						children: "Subscribe"
					})
				})
			]
		})
	});
}
function FinalCta() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-t border-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-[720px] px-5 py-20 text-center md:py-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-display text-[34px] md:text-[46px]",
					children: "What are you building?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-[16px] text-muted",
					children: "Tell us about your project. We’ll help you find the clearest path to performance."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BtnPrimary, {
						to: "/contact",
						children: "Start a Conversation"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BtnOutline, {
						to: "/subscribe",
						children: "Subscribe"
					})]
				})
			]
		})
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomePage, {}) });
}
//#endregion
export { Home as component };
