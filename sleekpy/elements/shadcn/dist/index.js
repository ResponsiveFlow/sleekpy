import { Comment as ie, Fragment as Z, Teleport as oe, computed as Q, createBlock as i, createCommentVNode as a, createElementBlock as o, createElementVNode as s, createSlots as c, createTextVNode as l, createVNode as u, getCurrentInstance as d, guardReactiveProps as f, h as p, inject as m, mergeProps as h, nextTick as g, normalizeClass as _, normalizeProps as v, normalizeStyle as y, onBeforeUnmount as b, onMounted as x, onUnmounted as S, onUpdated as C, openBlock as w, provide as T, reactive as E, ref as D, renderList as O, renderSlot as k, resolveComponent as A, resolveDynamicComponent as j, shallowReactive as M, shallowRef as N, toDisplayString as P, toRaw as F, toRef as I, unref as L, useAttrs as R, useId as z, useSlots as B, useTemplateRef as ee, vModelText as V, vShow as H, watch as U, withCtx as W, withDirectives as te, withKeys as G, withModifiers as K } from "vue";
// src/attachment/Attachment.vue
var q = [
	"data-state",
	"data-size",
	"data-orientation"
], ne = ["aria-label", "aria-describedby"], J = ["src"], Y = {
	key: 0,
	"data-slot": "attachment-spinner",
	class: "sk:size-[1em] sk:animate-spin sk:motion-reduce:[animation-duration:3s]",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round"
}, re = ["id"], X = ["id"], e = {
	__name: "Attachment",
	props: {
		title: String,
		description: String,
		icon: String,
		src: String,
		state: {
			type: String,
			default: "done"
		},
		size: {
			type: String,
			default: "default"
		},
		orientation: {
			type: String,
			default: "horizontal"
		},
		clickable: Boolean
	},
	emits: ["click"],
	setup(e, { emit: t }) {
		let n = e, r = t, c = z(), l = {
			idle: "Not uploaded",
			uploading: "Uploading",
			processing: "Processing",
			error: "Failed"
		}, u = {
			default: "sk:gap-2 sk:p-2 sk:rounded-xl sk:text-sm",
			sm: "sk:gap-2.5 sk:p-1.5 sk:rounded-xl sk:text-xs",
			xs: "sk:gap-1.5 sk:p-1 sk:rounded-lg sk:text-xs"
		}, d = {
			default: [
				"sk:w-10",
				"sk:rounded-lg",
				"sk:text-base"
			],
			sm: [
				"sk:w-8",
				"sk:rounded-lg",
				"sk:text-base"
			],
			xs: [
				"sk:w-7",
				"sk:rounded-md",
				"sk:text-sm"
			]
		}, f = Q(() => n.orientation === "vertical"), p = Q(() => n.state === "uploading" || n.state === "processing"), m = Q(() => n.state === "error"), h = Q(() => {
			let [e, t, r] = d[n.size] ?? d.default;
			return [
				t,
				f.value ? "sk:w-full sk:text-2xl" : `${e} ${r}`,
				m.value ? "sk:bg-destructive/10 sk:text-destructive" : "sk:bg-muted sk:text-foreground"
			];
		});
		function g(e) {
			e.target.closest("[data-slot=\"attachment-actions\"]") || r("click", e);
		}
		return (t, n) => {
			let r = A("q-icon");
			return w(), o("div", {
				"data-slot": "attachment",
				"data-state": e.state,
				"data-size": e.size,
				"data-orientation": e.orientation,
				class: _([
					"sk:relative sk:box-border sk:flex sk:max-w-full sk:min-w-0 sk:shrink-0 sk:border sk:bg-card sk:text-card-foreground",
					"sk:transition-[color,background-color,border-color,box-shadow]",
					u[e.size] ?? u.default,
					f.value ? "sk:w-30 sk:flex-col" : "sk:w-fit sk:min-w-40 sk:items-center",
					m.value ? "sk:border-destructive/30" : "sk:border-border",
					e.state === "idle" && "sk:border-dashed",
					e.clickable && "sk:cursor-pointer sk:hover:bg-muted/50 sk:has-[>[data-slot=attachment-trigger]:focus-visible]:ring-3 sk:has-[>[data-slot=attachment-trigger]:focus-visible]:ring-ring/50"
				]),
				onClick: g
			}, [
				e.clickable ? (w(), o("button", {
					key: 0,
					type: "button",
					"data-slot": "attachment-trigger",
					"aria-label": e.title || "Open attachment",
					"aria-describedby": `${L(c)}-description ${L(c)}-status`,
					class: "sk:absolute sk:inset-0 sk:m-0 sk:cursor-pointer sk:rounded-[inherit] sk:border-0 sk:bg-transparent sk:p-0 sk:outline-none"
				}, null, 8, ne)) : a("", !0),
				s("div", {
					"data-slot": "attachment-media",
					"aria-hidden": "true",
					class: _(["sk:relative sk:flex sk:aspect-square sk:shrink-0 sk:items-center sk:justify-center sk:overflow-hidden", h.value])
				}, [e.src ? (w(), o("img", {
					key: 0,
					src: e.src,
					alt: "",
					class: _(["sk:absolute sk:inset-0 sk:size-full sk:object-cover", e.state !== "done" && e.state !== "idle" && "sk:opacity-60"])
				}, null, 10, J)) : a("", !0), p.value || m.value || !e.src ? (w(), o("span", {
					key: 1,
					class: _(["sk:relative sk:flex sk:rounded-full", e.src && "sk:bg-background/80 sk:p-0.5"])
				}, [p.value ? (w(), o("svg", Y, [...n[0] ||= [s("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }, null, -1)]])) : (w(), i(r, {
					key: 1,
					name: m.value ? "error_outline" : e.icon
				}, null, 8, ["name"]))], 2)) : a("", !0)], 2),
				s("div", {
					"data-slot": "attachment-content",
					class: _(["sk:relative sk:max-w-full sk:min-w-0 sk:flex-1", f.value && "sk:px-1"])
				}, [
					s("span", {
						"data-slot": "attachment-title",
						class: _(["sk:block sk:truncate sk:leading-tight sk:font-medium", p.value && "sleekpy-shimmer"])
					}, P(e.title), 3),
					e.description ? (w(), o("span", {
						key: 0,
						id: `${L(c)}-description`,
						"data-slot": "attachment-description",
						class: _(["sk:mt-0.5 sk:block sk:truncate sk:text-xs sk:leading-tight", m.value ? "sk:text-destructive/80" : "sk:text-muted-foreground"])
					}, P(e.description), 11, re)) : a("", !0),
					s("span", {
						id: `${L(c)}-status`,
						role: "status",
						class: "sk:sr-only"
					}, P(l[e.state]), 9, X)
				], 2),
				s("div", {
					"data-slot": "attachment-actions",
					class: _(["q-anchor--skip sk:z-20 sk:flex sk:shrink-0 sk:items-center sk:empty:hidden", f.value ? "sk:absolute sk:top-3 sk:right-3 sk:gap-1" : "sk:relative"])
				}, [k(t.$slots, "default")], 2)
			], 10, q);
		};
	}
},
// src/avatar/Avatar.vue
t = {
	__name: "Avatar",
	props: {
		size: String,
		fontSize: String,
		color: String,
		textColor: String,
		icon: String,
		square: Boolean,
		rounded: Boolean
	},
	setup(e) {
		let t = e, n = R(), r = {
			xs: "20px",
			sm: "24px",
			md: "32px",
			lg: "40px",
			xl: "48px"
		}, c = Q(() => [n.class].flat(1e400).some((e) => /(^|\s)bg-/.test(e)) || Object.keys(n.style ?? {}).some((e) => e.startsWith("background"))), l = Q(() => {
			let e = t.textColor ? `text-${t.textColor}` : "";
			return t.color === "primary" ? ["sk:bg-primary", e || "sk:text-primary-foreground"] : t.color ? [`bg-${t.color}`, e] : c.value ? [e] : ["sk:bg-muted", e || "sk:text-muted-foreground"];
		});
		return (t, n) => {
			let c = A("q-icon");
			return w(), o("div", {
				"data-slot": "avatar",
				class: _([
					"q-avatar sk:isolate sk:shrink-0 sk:select-none",
					e.square ? "q-avatar--square sk:rounded-none" : e.rounded ? "sk:rounded-lg" : "sk:rounded-full",
					"sk:after:pointer-events-none sk:after:absolute sk:after:inset-0 sk:after:box-border sk:after:rounded-[inherit]",
					"sk:after:border sk:after:border-border sk:after:mix-blend-darken sk:dark:after:mix-blend-lighten",
					l.value
				]),
				style: y(e.size && { fontSize: r[e.size] ?? e.size })
			}, [s("div", {
				class: _(["q-avatar__content row flex-center overflow-hidden sk:leading-none", !e.fontSize && "sk:text-[0.4375em] sk:[&>.q-icon]:text-[1.1428em]"]),
				style: y({ fontSize: e.fontSize })
			}, [e.icon === void 0 ? a("", !0) : (w(), i(c, {
				key: 0,
				name: e.icon
			}, null, 8, ["name"])), k(t.$slots, "default")], 6)], 6);
		};
	}
},
// src/badge/Badge.vue
ae = ["data-variant"], n = {
	__name: "Badge",
	props: {
		variant: String,
		label: [String, Number],
		color: String,
		textColor: String,
		outline: Boolean,
		rounded: Boolean,
		transparent: Boolean,
		multiLine: Boolean,
		floating: Boolean,
		align: String
	},
	setup(e) {
		let t = e, n = R(), r = {
			default: "sk:border-transparent sk:bg-primary sk:text-primary-foreground",
			secondary: "sk:border-transparent sk:bg-secondary sk:text-secondary-foreground",
			destructive: "sk:border-transparent sk:bg-destructive/10 sk:text-destructive sk:dark:bg-destructive/20 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40",
			outline: "sk:border-border sk:bg-transparent sk:text-foreground",
			ghost: "sk:border-transparent sk:bg-transparent sk:text-inherit sk:hover:bg-muted sk:hover:text-muted-foreground sk:dark:hover:bg-muted/50",
			link: "sk:border-transparent sk:bg-transparent sk:text-primary sk:underline-offset-4 sk:hover:underline"
		}, i = Q(() => t.variant ? t.variant in r ? t.variant : "default" : t.outline ? "outline" : "default"), a = Q(() => [n.class].flat(1e400).some((e) => /(^|\s)bg-/.test(e)) || Object.keys(n.style ?? {}).some((e) => e.startsWith("background"))), s = Q(() => {
			let e = t.textColor ? ` text-${t.textColor}` : "";
			if (t.color && t.color !== "primary") {
				let n = t.textColor || t.color;
				return i.value === "outline" ? `sk:border-current sk:bg-transparent text-${n}` : i.value === "ghost" ? `sk:border-transparent sk:bg-transparent sk:hover:bg-current/10 text-${n}` : i.value === "link" ? `${r.link} text-${n}` : `sk:border-transparent bg-${t.color} sk:text-white${e}`;
			}
			return !t.color && a.value ? `sk:border-transparent sk:text-white${e}` : r[i.value] + e;
		}), c = Q(() => t.multiLine ? `${t.rounded ? "sk:rounded-2xl" : "sk:rounded-lg"} sk:whitespace-normal sk:wrap-anywhere` : "sk:rounded-4xl sk:whitespace-nowrap");
		return (t, n) => (w(), o("span", {
			"data-slot": "badge",
			"data-variant": i.value,
			role: "status",
			class: _([
				"q-badge sk:box-border sk:inline-flex sk:items-center sk:justify-center sk:gap-1",
				"sk:border sk:text-xs sk:font-medium sk:outline-none",
				"sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50",
				"sk:[&>svg]:pointer-events-none sk:[&>svg]:size-3",
				"sk:empty:size-3 sk:empty:min-h-0 sk:empty:min-w-0 sk:empty:p-0",
				e.multiLine ? "sk:max-w-full" : "sk:w-fit sk:shrink-0",
				e.floating ? "q-badge--floating sk:min-h-4.5 sk:min-w-4.5 sk:px-1 sk:py-0" : "sk:min-h-5 sk:min-w-5 sk:px-2 sk:py-0.5",
				e.transparent && "sk:opacity-80",
				s.value,
				c.value
			]),
			style: y({ verticalAlign: e.align })
		}, [l(P(e.label), 1), k(t.$slots, "default")], 14, ae));
	}
},
// src/banner/Banner.vue
se = ["data-variant"], ce = {
	key: 0,
	"data-slot": "banner-icon",
	"aria-hidden": "true",
	class: "sk:flex sk:size-4 sk:shrink-0"
}, le = {
	key: 1,
	"data-slot": "banner-text",
	class: "sk:min-w-0 sk:whitespace-pre-wrap sk:wrap-anywhere"
}, r = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Banner",
	props: {
		text: String,
		variant: String,
		position: String,
		sticky: Boolean,
		icon: String,
		closable: Boolean,
		remember: [String, Number]
	},
	emits: ["close", "remembered"],
	setup(e, { emit: t }) {
		let n = e, r = t, c = {
			default: "sk:bg-primary sk:text-primary-foreground",
			secondary: "sk:bg-muted sk:text-foreground",
			outline: "sk:border-0 sk:border-solid sk:border-border sk:bg-background sk:text-foreground"
		}, l = {
			bottom: "sk:border-t",
			left: "sk:border-r",
			right: "sk:border-l"
		}, d = Q(() => n.position === "left" || n.position === "right"), f = Q(() => d.value || !!n.position && n.sticky), p = Q(() => !!n.position && !f.value), m = A("q-page-sticky"), g = {
			marginTop: "var(--sleekpy-banner-top, 0px)",
			marginBottom: "var(--sleekpy-banner-bottom, 0px)",
			height: "calc(100% - var(--sleekpy-banner-top, 0px) - var(--sleekpy-banner-bottom, 0px))"
		}, v = (e, { slots: t }) => t.default(), y = ee("bar"), S = null, T = null, E = null, O = null;
		function M() {
			O?.disconnect(), S?.style.removeProperty(T), S?.style.removeProperty(E), O = S = null;
		}
		function N() {
			M(), (S = n.position ? y.value.closest(".q-page") : null) && (T = `padding-${n.position}`, E = `--sleekpy-banner-${n.position}`, p.value && (S.style.position = "relative"), O = new ResizeObserver(() => {
				let e = d.value ? y.value.offsetWidth : y.value.offsetHeight;
				S.style.setProperty(T, `${e}px`), f.value && S.style.setProperty(E, `${e}px`);
			}), O.observe(y.value));
		}
		U(() => [n.position, n.sticky], N, { flush: "post" }), b(M);
		let F = D(!1), I = () => `sleekpy-banner:${n.text || y.value.textContent.trim()}`, R = () => n.remember === "session" ? sessionStorage : localStorage;
		function z() {
			if (n.remember) try {
				R().setItem(I(), Date.now());
			} catch {}
			r("close");
		}
		return x(() => {
			F.value = function() {
				if (!n.remember) return !1;
				try {
					let e = Number(R().getItem(I()));
					return e > 0 && (n.remember === "session" || Date.now() - e < n.remember * 864e5);
				} catch {
					return !1;
				}
			}(), F.value && r("remembered"), N();
		}), C(() => {
			y.value.classList.contains("hidden") && (F.value = !1);
		}), (t, n) => {
			let r = A("q-icon");
			return w(), i(j(f.value ? L(m) : v), {
				position: e.position,
				expand: f.value,
				class: _(f.value && "sk:z-10")
			}, {
				default: W(() => [te(s("div", h({
					ref_key: "bar",
					ref: y
				}, t.$attrs, {
					"data-slot": "banner",
					style: d.value && g,
					"data-variant": e.variant in c ? e.variant : "default",
					class: [
						p.value ? ["sk:absolute sk:inset-x-0", e.position === "top" ? "sk:top-0" : "sk:bottom-0"] : "sk:relative",
						"sk:box-border sk:flex sk:items-center sk:justify-center sk:py-2 sk:text-sm",
						d.value ? "sk:min-w-10 sk:[writing-mode:vertical-rl]" : "sk:min-h-10 sk:w-full",
						e.closable ? "sk:px-12" : "sk:px-4",
						c[e.variant] ?? c.default,
						e.variant === "outline" && (l[e.position] ?? "sk:border-b")
					]
				}), [s("div", {
					"data-slot": "banner-content",
					class: _([e.position === "left" && "sk:rotate-180", "q-anchor--skip sk:flex sk:min-w-0 sk:flex-wrap sk:items-center sk:justify-center sk:gap-x-2 sk:gap-y-1 sk:text-center sk:[&>a]:font-medium sk:[&>a]:text-inherit sk:[&>a]:underline sk:[&>a]:underline-offset-4"])
				}, [
					e.icon ? (w(), o("span", ce, [u(r, {
						name: e.icon,
						size: "1rem"
					}, null, 8, ["name"])])) : a("", !0),
					e.text ? (w(), o("span", le, P(e.text), 1)) : a("", !0),
					k(t.$slots, "default")
				], 2), e.closable ? (w(), o("button", {
					key: 0,
					type: "button",
					"aria-label": "Close",
					"data-slot": "banner-close",
					class: _([d.value ? "sk:top-2 sk:right-1.5" : "sk:top-1.5 sk:right-2", "sk:absolute sk:m-0 sk:flex sk:size-7 sk:cursor-pointer sk:items-center sk:justify-center sk:rounded-md sk:border-0 sk:bg-transparent sk:p-0 sk:text-inherit sk:opacity-70 sk:outline-none sk:hover:opacity-100 sk:focus-visible:opacity-100 sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50"]),
					onClick: z
				}, [...n[0] ||= [s("svg", {
					class: "sk:size-4",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"aria-hidden": "true"
				}, [s("path", { d: "M18 6 6 18" }), s("path", { d: "m6 6 12 12" })], -1)]], 2)) : a("", !0)], 16, se), [[H, !F.value]])]),
				_: 3
			}, 8, [
				"position",
				"expand",
				"class"
			]);
		};
	}
}),
// src/breadcrumb/Breadcrumb.vue
ue = {
	"aria-label": "breadcrumb",
	"data-slot": "breadcrumb",
	class: "sk:text-sm sk:text-muted-foreground"
}, de = {
	"data-slot": "breadcrumb-list",
	class: "sk:m-0 sk:flex sk:list-none sk:flex-wrap sk:items-center sk:gap-1.5 sk:p-0 sk:wrap-anywhere"
}, et = {
	__name: "Breadcrumb",
	props: { separator: {
		type: String,
		default: "chevron_right"
	} },
	setup(e) {
		let t = e;
		return T("breadcrumbSeparator", I(() => t.separator)), (e, t) => (w(), o("nav", ue, [s("ol", de, [k(e.$slots, "default")])]));
	}
},
// src/breadcrumb/BreadcrumbItem.vue
tt = {
	"data-slot": "breadcrumb-separator",
	"aria-hidden": "true",
	class: "sk:text-muted-foreground"
}, $ = { key: 1 }, nt = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "BreadcrumbItem",
	props: {
		label: String,
		icon: String,
		href: String,
		hasMenu: Boolean
	},
	setup(e) {
		let t = e, n = R(), r = m("breadcrumbSeparator", D("chevron_right")), c = Q(() => /^[a-z0-9_]{2,}$/.test(r.value)), u = (e) => Object.fromEntries(Object.entries(n).filter(([t]) => ((e) => /^(onClick|aria-|target$|rel$|download$|tabindex$)/.test(e))(t) === e)), d = D("");
		x(() => setTimeout(() => d.value = window.path_prefix ?? ""));
		let f = Q(() => (t.href?.startsWith("/") ? d.value : "") + t.href);
		function p() {
			return t.href === void 0 ? t.hasMenu || Object.keys(n).some((e) => e.startsWith("onClick")) ? {
				is: "button",
				attrs: {
					type: "button",
					...t.hasMenu ? {
						"aria-haspopup": "menu",
						"aria-label": t.label ? void 0 : "More"
					} : {}
				}
			} : {
				is: "span",
				attrs: {
					role: "link",
					"aria-disabled": "true",
					"aria-current": "page"
				}
			} : {
				is: "a",
				attrs: { href: f.value }
			};
		}
		return (t, n) => {
			let d = A("q-icon");
			return w(), o("li", h({ "data-slot": "breadcrumb-item" }, u(!1), { class: ["sk:inline-flex sk:items-center sk:gap-1.5", p().is === "span" && "sk:text-foreground"] }), [s("span", tt, [c.value ? (w(), i(d, {
				key: 0,
				name: L(r),
				class: "sk:text-[14px] sk:rtl:-scale-x-100"
			}, null, 8, ["name"])) : (w(), o(Z, { key: 1 }, [l(P(L(r)), 1)], 64))]), (w(), i(j(p().is), h({
				...p().attrs,
				...u(!0)
			}, {
				"data-slot": p().is === "span" ? "breadcrumb-page" : "breadcrumb-link",
				class: [
					"sk:m-0 sk:inline-flex sk:items-center sk:gap-1 sk:border-0 sk:bg-transparent sk:p-0 sk:no-underline",
					"sk:[font:inherit] sk:text-inherit",
					p().is !== "span" && "sk:cursor-pointer sk:rounded-sm sk:outline-none sk:transition-colors sk:hover:text-foreground sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50"
				]
			}), {
				default: W(() => [
					e.icon ? (w(), i(d, {
						key: 0,
						name: e.icon,
						class: "sk:text-base",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : a("", !0),
					e.label ? (w(), o("span", $, P(e.label), 1)) : a("", !0),
					k(t.$slots, "default")
				]),
				_: 3
			}, 16, ["data-slot", "class"]))], 16);
		};
	}
}),
// src/bubble/variants.mjs
rt = "sk:relative sk:box-border sk:min-w-0 sk:rounded-xl sk:border sk:px-3 sk:py-2 sk:text-sm sk:leading-relaxed sk:wrap-anywhere", it = "sk:max-w-[max(80%,min(100%,16rem))]", at = {
	default: "sk:border-transparent sk:bg-primary sk:text-primary-foreground",
	secondary: "sk:border-transparent sk:bg-secondary sk:text-secondary-foreground",
	muted: "sk:border-transparent sk:bg-muted sk:text-foreground",
	tinted: "sk:border-transparent sk:bg-[oklch(from_var(--primary)_0.93_calc(c*0.4)_h)] sk:dark:bg-[oklch(from_var(--primary)_0.3_calc(c*0.4)_h)] sk:text-foreground",
	outline: "sk:border-border sk:bg-background sk:text-foreground",
	ghost: "",
	destructive: "sk:border-transparent sk:bg-destructive/10 sk:dark:bg-destructive/20 sk:text-destructive"
},
// src/bubble/Bubble.vue
ot = ["data-variant", "data-align"], st = {
	key: 0,
	class: "sk:whitespace-pre-wrap"
}, ct = {
	__name: "Bubble",
	props: {
		text: String,
		variant: String,
		align: String,
		reactions: Array
	},
	setup(e) {
		let t = e, n = Q(() => t.variant in at ? t.variant : "default");
		return (t, r) => (w(), o("div", {
			"data-slot": "bubble",
			"data-variant": n.value,
			"data-align": e.align === "end" ? "end" : "start",
			class: _([
				n.value === "ghost" ? "sk:relative sk:box-border sk:w-fit sk:min-w-0 sk:max-w-full sk:text-sm sk:leading-relaxed sk:wrap-anywhere" : [
					L(rt),
					"sk:w-fit",
					L(it),
					L(at)[n.value]
				],
				e.align === "end" && "sk:ml-auto sk:self-end",
				e.reactions?.length && "sk:mb-4"
			])
		}, [
			e.text ? (w(), o("span", st, P(e.text), 1)) : a("", !0),
			k(t.$slots, "default"),
			e.reactions?.length ? (w(), o("div", {
				key: 1,
				"data-slot": "bubble-reactions",
				class: _(["sk:absolute sk:bottom-0 sk:z-10 sk:flex sk:w-max sk:translate-y-3/4 sk:items-center sk:gap-1 sk:rounded-full sk:bg-muted sk:px-1.5 sk:py-0.5 sk:text-sm sk:leading-5 sk:text-foreground sk:ring-3 sk:ring-card", e.align === "end" ? "sk:right-3" : "sk:left-3"])
			}, [(w(!0), o(Z, null, O(e.reactions, (e, t) => (w(), o("span", { key: t }, P(e), 1))), 128))], 2)) : a("", !0)
		], 10, ot));
	}
},
// src/button/variants.mjs
lt = "sk:inline-flex sk:items-center sk:justify-center sk:gap-1.5 sk:shrink-0 sk:relative sk:align-middle sk:text-sm sk:font-medium sk:whitespace-nowrap sk:outline-none sk:cursor-pointer sk:select-none sk:active:not-data-disabled:not-aria-[haspopup]:translate-y-px sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50 sk:data-disabled:opacity-50! sk:data-disabled:cursor-not-allowed", ut = {
	default: "sk:bg-primary sk:text-primary-foreground sk:not-data-disabled:hover:bg-primary/80",
	destructive: "sk:bg-destructive/10 sk:text-destructive sk:not-data-disabled:hover:bg-destructive/20 sk:dark:bg-destructive/20 sk:dark:not-data-disabled:hover:bg-destructive/30 sk:focus-visible:border-destructive/40 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40",
	outline: "sk:border sk:border-border sk:bg-background sk:text-foreground sk:not-data-disabled:hover:bg-muted sk:aria-expanded:bg-muted sk:dark:bg-input/30 sk:dark:border-input sk:dark:not-data-disabled:hover:bg-input/50",
	secondary: "sk:bg-secondary sk:text-secondary-foreground sk:not-data-disabled:hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
	ghost: "sk:not-data-disabled:hover:bg-muted sk:not-data-disabled:hover:text-foreground sk:aria-expanded:bg-muted sk:dark:not-data-disabled:hover:bg-muted/50",
	link: "sk:text-primary sk:underline-offset-4 sk:not-data-disabled:hover:underline"
}, dt = "sk:transition-[box-shadow,translate,filter]", en = dt + " sk:not-data-disabled:hover:brightness-90", tn = dt + " sk:border sk:border-current sk:not-data-disabled:hover:bg-current/10", nn = dt + " sk:not-data-disabled:hover:bg-current/10", rn = {
	xs: "sk:min-h-6 sk:min-w-6 sk:gap-1 sk:px-2 sk:text-xs",
	sm: "sk:min-h-7 sk:min-w-7 sk:gap-1 sk:px-2.5 sk:text-[0.8rem]",
	default: "sk:min-h-8 sk:min-w-8 sk:px-2.5 sk:py-1",
	lg: "sk:min-h-9 sk:min-w-9 sk:px-2.5 sk:py-1"
}, an = {
	xs: "sk:min-h-6 sk:min-w-6 sk:p-0.5 sk:text-xs",
	sm: "sk:min-h-7 sk:min-w-7 sk:p-1",
	default: "sk:min-h-8 sk:min-w-8 sk:p-1",
	lg: "sk:min-h-9 sk:min-w-9 sk:p-1"
}, on = {
	md: "default",
	xl: "lg"
}, sn = {
	lg: "default",
	default: "sm",
	sm: "xs",
	xs: "xs"
},
// src/button/Button.vue
cn = { key: 2 }, ln = {
	__name: "Button",
	props: {
		variant: String,
		size: String,
		label: [String, Number],
		icon: String,
		iconRight: String,
		color: String,
		textColor: String,
		disable: Boolean,
		loading: Boolean,
		type: {
			type: String,
			default: "button"
		},
		tag: String,
		href: String,
		target: String,
		flat: Boolean,
		outline: Boolean,
		dense: Boolean,
		round: Boolean,
		rounded: Boolean,
		square: Boolean,
		fab: Boolean,
		fabMini: Boolean,
		stack: Boolean,
		align: String,
		padding: String,
		unelevated: Boolean,
		push: Boolean,
		glossy: Boolean,
		noCaps: Boolean,
		noWrap: Boolean,
		stretch: Boolean,
		ripple: {
			type: [Boolean, Object],
			default: !0
		}
	},
	setup(e, { expose: t }) {
		let n = e, r = D(null);
		t({
			click: () => r.value?.click(),
			focus: () => r.value?.focus(),
			blur: () => r.value?.blur()
		});
		let c = Q(() => n.tag === "a" || n.href !== void 0), l = Q(() => n.disable || n.loading), u = Q(() => n.label !== void 0 && n.label !== null && n.label !== ""), d = Q(() => c.value ? {
			href: l.value ? void 0 : n.href,
			target: n.target,
			role: n.href === void 0 ? "button" : void 0,
			tabindex: l.value ? -1 : 0,
			"aria-disabled": l.value || void 0
		} : {
			type: n.type,
			disabled: l.value
		}), f = Q(() => n.variant ? n.variant in ut ? n.variant : "default" : n.flat ? "ghost" : n.outline ? "outline" : "default"), p = Q(() => {
			let e = n.textColor ? ` text-${n.textColor}` : "";
			return n.color && n.color !== "primary" ? f.value === "outline" ? `${tn} text-${n.textColor || n.color}` : ["ghost", "link"].includes(f.value) ? `${nn} text-${n.textColor || n.color}` : `${en} bg-${n.color} text-${n.textColor || "white"}` : !n.color && f.value === "default" && !n.variant ? en + e : `sk:transition-all ${ut[f.value]}${e}`;
		}), m = Q(() => {
			if (!n.size) return "default";
			let e = n.size.replace(/^icon-/, "").replace(/^icon$/, "default"), t = on[e] || e;
			return t in rn ? t : null;
		}), g = Q(() => n.size?.startsWith("icon") || n.round || n.icon && !u.value && !n.iconRight), _ = Q(() => n.dense ? sn[m.value] : m.value), v = Q(() => n.fab ? "sk:min-h-14 sk:min-w-14 sk:p-4 sk:shadow-lg" : n.fabMini ? "sk:min-h-10 sk:min-w-10 sk:p-2 sk:shadow-lg" : m.value ? (g.value ? an : rn)[_.value] : g.value ? "sk:p-[0.4em]" : "sk:px-[1em] sk:py-[0.4em]"), y = Q(() => n.round || n.rounded || n.fab || n.fabMini ? "sk:rounded-full" : n.square ? "sk:rounded-none" : ["xs", "sm"].includes(_.value) ? "sk:rounded-md" : "sk:rounded-lg"), b = {
			left: "sk:justify-start",
			right: "sk:justify-end",
			between: "sk:justify-between",
			around: "sk:justify-around",
			evenly: "sk:justify-evenly"
		}, x = {
			none: "0",
			xs: "4px",
			sm: "8px",
			md: "16px",
			lg: "24px",
			xl: "32px"
		}, S = Q(() => ({
			fontSize: m.value ? void 0 : n.size,
			...n.padding && {
				padding: n.padding.split(/\s+/).map((e) => x[e] || e).join(" "),
				minWidth: "0",
				minHeight: "0"
			}
		}));
		function C(e) {
			l.value && (e.preventDefault(), e.stopImmediatePropagation());
		}
		return (t, n) => {
			let g = A("q-icon");
			return w(), i(j(c.value ? "a" : "button"), h({
				ref_key: "root",
				ref: r,
				"data-slot": "button",
				"data-variant": f.value,
				"data-size": m.value || e.size,
				"data-disabled": l.value ? "" : void 0,
				"aria-busy": e.loading || void 0
			}, d.value, {
				class: [
					L(lt),
					v.value,
					p.value,
					y.value,
					b[e.align],
					e.stack && "sk:flex-col"
				],
				style: S.value,
				onClickCapture: C
			}), {
				default: W(() => [
					e.loading ? k(t.$slots, "loading", {}, () => [n[0] ||= s("svg", {
						class: "sk:size-4 sk:animate-spin",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2"
					}, [s("path", {
						d: "M21 12a9 9 0 1 1-6.219-8.56",
						"stroke-linecap": "round"
					})], -1)], void 0, 0) : a("", !0),
					e.icon && !e.loading ? (w(), i(g, {
						key: 1,
						name: e.icon,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : a("", !0),
					u.value ? (w(), o("span", cn, P(e.label), 1)) : a("", !0),
					e.iconRight ? (w(), i(g, {
						key: 3,
						name: e.iconRight,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : a("", !0),
					k(t.$slots, "default")
				]),
				_: 3
			}, 16, [
				"data-variant",
				"data-size",
				"data-disabled",
				"aria-busy",
				"class",
				"style"
			]);
		};
	}
},
// src/popover.mjs
un = "sk:min-w-32 sk:rounded-lg sk:bg-popover sk:p-1 sk:text-sm sk:text-popover-foreground sk:shadow-md sk:ring-1 sk:ring-foreground/10",
// src/button/DropdownButton.vue
dn = ["id"], er = {
	key: 1,
	class: "sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"aria-hidden": "true"
}, tr = {
	key: 1,
	class: "sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"aria-hidden": "true"
}, nr = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "DropdownButton",
	props: {
		modelValue: Boolean,
		split: Boolean,
		dropdownIcon: String,
		noIconAnimation: Boolean,
		disable: Boolean,
		disableMainBtn: Boolean,
		disableDropdown: Boolean,
		toggleAriaLabel: String,
		contentClass: [
			String,
			Array,
			Object
		],
		contentStyle: [
			String,
			Array,
			Object
		],
		autoClose: Boolean,
		persistent: Boolean,
		cover: Boolean,
		noEscDismiss: Boolean,
		noRouteDismiss: Boolean,
		noFocus: Boolean,
		noRefocus: Boolean,
		menuAnchor: {
			type: String,
			default: "bottom end"
		},
		menuSelf: {
			type: String,
			default: "top end"
		},
		menuOffset: {
			type: Array,
			default: () => [0, 4]
		},
		loopback: Boolean
	},
	emits: [
		"update:modelValue",
		"update:model-value",
		"show",
		"hide",
		"before-show",
		"before-hide"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, c = n, l = R(), d = D(r.modelValue);
		U(() => r.modelValue, (e) => d.value = e);
		let f = [
			"variant",
			"color",
			"size",
			"flat",
			"outline",
			"dense",
			"square",
			"rounded"
		], p = ["textColor", "text-color"], m = Q(() => Object.fromEntries(Object.entries(l).filter(([e]) => [...f, ...p].includes(e)))), g = Q(() => {
			let { id: e, class: t, style: n, ...r } = l;
			return r;
		}), v = Q(() => ({
			autoClose: r.autoClose,
			persistent: r.persistent,
			cover: r.cover,
			noEscDismiss: r.noEscDismiss,
			noRouteDismiss: r.noRouteDismiss,
			noFocus: r.noFocus,
			noRefocus: r.noRefocus,
			anchor: r.menuAnchor,
			self: r.menuSelf,
			offset: r.menuOffset,
			separateClosePopup: !0,
			fit: !0,
			transitionDuration: 100,
			class: [un, r.contentClass],
			style: r.contentStyle
		}));
		function b(e) {
			c("show", e), c("update:modelValue", !0);
		}
		function x(e) {
			c("hide", e), c("update:modelValue", !1);
		}
		return t({
			show: () => d.value = !0,
			hide: () => d.value = !1,
			toggle: () => d.value = !d.value
		}), (t, n) => {
			let r = A("q-icon"), f = A("q-menu");
			return e.split ? (w(), o("div", {
				key: 0,
				id: L(l).id,
				"data-slot": "button-group",
				class: _(["sk:inline-flex sk:rounded-lg sk:align-middle", L(l).class]),
				style: y(L(l).style)
			}, [u(ln, h(g.value, {
				disable: e.disable || e.disableMainBtn,
				onClick: n[0] ||= (e) => d.value = !1
			}), {
				default: W(() => [k(t.$slots, "label")]),
				_: 3
			}, 16, ["disable"]), u(ln, h(m.value, {
				disable: e.disable || e.disableDropdown,
				"aria-label": e.toggleAriaLabel || L(l).label,
				"aria-expanded": d.value,
				"aria-haspopup": "true",
				class: "sk:px-1.5!"
			}), {
				default: W(() => [s("span", { class: _(["sk:inline-flex sk:transition-transform", d.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (w(), i(r, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-[1.15em]",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (w(), o("svg", er, [...n[7] ||= [s("path", {
					d: "m6 9 6 6 6-6",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, null, -1)]]))], 2), e.disableDropdown ? a("", !0) : (w(), i(f, h({
					key: 0,
					modelValue: d.value,
					"onUpdate:modelValue": n[1] ||= (e) => d.value = e
				}, v.value, {
					"data-slot": "popover",
					"data-menu": "",
					onBeforeShow: n[2] ||= (e) => c("before-show", e),
					onBeforeHide: n[3] ||= (e) => c("before-hide", e),
					onShow: b,
					onHide: x
				}), {
					default: W(() => [k(t.$slots, "default")]),
					_: 3
				}, 16, ["modelValue"]))]),
				_: 3
			}, 16, [
				"disable",
				"aria-label",
				"aria-expanded"
			])], 14, dn)) : (w(), i(ln, h({ key: 1 }, L(l), {
				disable: e.disable || e.disableMainBtn,
				"aria-label": e.toggleAriaLabel,
				"aria-expanded": d.value,
				"aria-haspopup": "true"
			}), {
				default: W(() => [
					k(t.$slots, "label"),
					s("span", { class: _(["sk:inline-flex sk:transition-transform", d.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (w(), i(r, {
						key: 0,
						name: e.dropdownIcon,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : (w(), o("svg", tr, [...n[8] ||= [s("path", {
						d: "m6 9 6 6 6-6",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, null, -1)]]))], 2),
					e.disableDropdown ? a("", !0) : (w(), i(f, h({
						key: 0,
						modelValue: d.value,
						"onUpdate:modelValue": n[4] ||= (e) => d.value = e
					}, v.value, {
						"data-slot": "popover",
						"data-menu": "",
						onBeforeShow: n[5] ||= (e) => c("before-show", e),
						onBeforeHide: n[6] ||= (e) => c("before-hide", e),
						onShow: b,
						onHide: x
					}), {
						default: W(() => [k(t.$slots, "default")]),
						_: 3
					}, 16, ["modelValue"]))
				]),
				_: 3
			}, 16, [
				"disable",
				"aria-label",
				"aria-expanded"
			]));
		};
	}
}),
// src/card/Card.vue
rr = {
	__name: "Card",
	props: {
		tag: {
			type: String,
			default: "div"
		},
		flat: Boolean,
		bordered: Boolean,
		square: Boolean,
		dark: {
			type: Boolean,
			default: null
		}
	},
	setup(e) {
		return (t, n) => (w(), i(j(e.tag), {
			"data-slot": "card",
			"data-theme": e.dark === null ? void 0 : e.dark ? "dark" : "light",
			class: _([
				"q-card sk:bg-card sk:text-card-foreground",
				e.square ? "sk:rounded-none" : "sk:rounded-xl",
				e.bordered && "sk:border sk:border-border",
				!e.flat && !e.bordered && "sk:ring-1 sk:ring-foreground/10",
				(e.flat || e.bordered) && "sk:shadow-none"
			])
		}, {
			default: W(() => [k(t.$slots, "default")]),
			_: 3
		}, 8, ["data-theme", "class"]));
	}
},
// src/card/CardActions.vue
ir = {
	__name: "CardActions",
	props: {
		align: String,
		vertical: Boolean
	},
	setup(e) {
		let t = e, n = {
			left: "sk:justify-start",
			center: "sk:justify-center",
			right: "sk:justify-end",
			between: "sk:justify-between",
			around: "sk:justify-around",
			evenly: "sk:justify-evenly",
			stretch: "sk:justify-stretch"
		}, r = {
			left: "sk:items-start",
			center: "sk:items-center",
			right: "sk:items-end",
			stretch: "sk:items-stretch"
		}, i = Q(() => t.vertical ? ["sk:flex-col", r[t.align] || r.stretch] : ["sk:flex-wrap sk:items-center", n[t.align] || n.left]);
		return (e, t) => (w(), o("div", {
			"data-slot": "card-footer",
			class: _(["q-card__actions sk:flex sk:gap-2", i.value])
		}, [k(e.$slots, "default")], 2));
	}
},
// src/card/CardSection.vue
ar = {
	__name: "CardSection",
	props: {
		tag: {
			type: String,
			default: "div"
		},
		horizontal: Boolean
	},
	setup(e) {
		return (t, n) => (w(), i(j(e.tag), {
			"data-slot": "card-content",
			class: _(["q-card__section", e.horizontal ? "q-card__section--horiz row no-wrap" : "q-card__section--vert"])
		}, {
			default: W(() => [k(t.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
},
// src/circular-progress/CircularProgress.vue
or = [
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"data-state",
	"data-instant"
], sr = ["viewBox"], cr = [
	"cx",
	"cy",
	"r"
], lr = [
	"stroke-width",
	"cx",
	"cy"
], ur = [
	"stroke-width",
	"stroke-linecap",
	"stroke-dashoffset",
	"data-empty",
	"cx",
	"cy"
], dr = { key: 1 }, ei = 50, ti = {
	__name: "CircularProgress",
	props: {
		value: { default: 0 },
		min: {
			type: [Number, String],
			default: 0
		},
		max: {
			type: [Number, String],
			default: 100
		},
		size: String,
		thickness: {
			type: [Number, String],
			default: .2
		},
		color: String,
		centerColor: String,
		trackColor: String,
		fontSize: String,
		rounded: {
			type: Boolean,
			default: !0
		},
		reverse: Boolean,
		instantFeedback: Boolean,
		indeterminate: Boolean,
		showValue: Boolean,
		angle: {
			type: [Number, String],
			default: 0
		},
		animationSpeed: [Number, String],
		loopback: Boolean
	},
	setup(e) {
		let t = e, n = {
			xs: "18px",
			sm: "24px",
			md: "32px",
			lg: "38px",
			xl: "46px"
		}, r = 2 * Math.PI * ei, i = d().appContext.config.globalProperties.$q.lang, c = Q(() => Math.max(Number(t.min), Math.min(Number(t.max), Number(t.value) || 0))), l = Q(() => (c.value - t.min) / (t.max - t.min) || 0), u = Q(() => 100 / (1 - t.thickness / 2)), f = Q(() => t.thickness / 2 * u.value), p = Q(() => {
			if (t.indeterminate) return r * .75;
			let e = 1 - l.value, n = t.rounded && e > 0 && e < .25 ? f.value / 2 * (1 - e / .25) : 0;
			return r * e + n;
		}), m = Q(() => {
			if (t.indeterminate) return;
			let e = (i.rtl ? -1 : 1) * t.angle;
			return t.reverse === (i.rtl === !0) ? `rotate(${e - 90}deg)` : `scaleX(-1) rotate(${-90 - e}deg)`;
		}), h = (e) => e && (e === "primary" ? "sk:text-primary" : `text-${e}`);
		return (t, i) => (w(), o("div", {
			"data-slot": "circular-progress",
			role: "progressbar",
			"aria-valuemin": e.min,
			"aria-valuemax": e.max,
			"aria-valuenow": e.indeterminate ? void 0 : c.value,
			"data-state": e.indeterminate ? "indeterminate" : "determinate",
			"data-instant": e.instantFeedback ? "" : void 0,
			class: "sk:relative sk:inline-block sk:size-[1em] sk:shrink-0 sk:align-middle sk:leading-none",
			style: y({
				fontSize: n[e.size] ?? e.size,
				"--circular-duration": e.animationSpeed ? `${Number.parseFloat(e.animationSpeed)}ms` : void 0
			})
		}, [(w(), o("svg", {
			class: _(["sk:block sk:size-full", e.indeterminate && "sk:animate-spin sk:motion-reduce:[animation-duration:3s]"]),
			style: y({ transform: m.value }),
			viewBox: `${u.value / 2} ${u.value / 2} ${u.value} ${u.value}`,
			fill: "none",
			"aria-hidden": "true"
		}, [
			e.centerColor && e.centerColor !== "transparent" ? (w(), o("circle", {
				key: 0,
				"data-slot": "circular-progress-center",
				class: _(h(e.centerColor)),
				fill: "currentColor",
				cx: u.value,
				cy: u.value,
				r: ei - f.value / 2
			}, null, 10, cr)) : a("", !0),
			e.trackColor === "transparent" ? a("", !0) : (w(), o("circle", {
				key: 1,
				"data-slot": "circular-progress-track",
				class: _(h(e.trackColor) || "sk:text-muted"),
				stroke: "currentColor",
				"stroke-width": f.value,
				cx: u.value,
				cy: u.value,
				r: ei
			}, null, 10, lr)),
			s("circle", {
				"data-slot": "circular-progress-indicator",
				class: _(h(e.color)),
				stroke: "currentColor",
				"stroke-width": f.value,
				"stroke-linecap": e.rounded ? "round" : "butt",
				"stroke-dasharray": r,
				"stroke-dashoffset": p.value,
				"data-empty": l.value === 0 && !e.indeterminate ? "" : void 0,
				cx: u.value,
				cy: u.value,
				r: ei
			}, null, 10, ur)
		], 14, sr)), e.showValue ? (w(), o("div", {
			key: 0,
			"data-slot": "circular-progress-value",
			class: "sk:absolute sk:inset-0 sk:flex sk:items-center sk:justify-center sk:text-[0.25em] sk:tabular-nums",
			style: y({ fontSize: e.fontSize })
		}, [t.$slots.default ? k(t.$slots, "default", {}, void 0, void 0, 0) : (w(), o("div", dr, P(c.value), 1))], 4)) : a("", !0)], 12, or));
	}
},
// src/chat-message/ChatMessage.vue
ni = {
	key: 0,
	class: "q-message-label sk:mx-0 sk:my-4 sk:flex sk:items-center sk:gap-2 sk:text-sm sk:text-muted-foreground sk:before:mr-1 sk:before:h-px sk:before:flex-1 sk:before:bg-border sk:after:ml-1 sk:after:h-px sk:after:flex-1 sk:after:bg-border"
}, ri = ["innerHTML"], ii = { key: 2 }, ai = ["src"], oi = ["innerHTML"], si = ["innerHTML"], ci = { key: 2 }, li = {
	key: 1,
	class: "q-message-stamp sk:m-0 sk:block sk:max-w-full sk:px-3 sk:text-xs sk:font-medium sk:text-muted-foreground sk:opacity-100"
}, ui = ["innerHTML"], di = {
	__name: "ChatMessage",
	props: {
		sent: Boolean,
		label: String,
		bgColor: String,
		textColor: String,
		name: String,
		avatar: String,
		text: Array,
		stamp: String,
		size: String,
		labelHtml: Boolean,
		nameHtml: Boolean,
		textHtml: Boolean,
		stampHtml: Boolean
	},
	setup(e) {
		let t = e, n = B(), r = Q(() => t.sent ? "sent" : "received"), c = Q(() => t.bgColor === "primary" ? at.default : t.bgColor ? `sk:border-transparent sk:text-black bg-${t.bgColor}` : at[t.sent ? "default" : "secondary"]), u = Q(() => t.textColor ? t.textColor === "primary" ? "sk:text-primary" : `text-${t.textColor}` : "sk:text-inherit");
		function d(e) {
			return e.flatMap((e) => e.type === Z ? d(e.children) : e.type === ie ? [] : [e]);
		}
		return (f, p) => (w(), o("div", {
			"data-slot": "message",
			class: _(`q-message q-message-${r.value} sk:box-border sk:min-w-0 sk:self-stretch sk:text-sm`)
		}, [f.$slots.label || e.label !== void 0 ? (w(), o("div", ni, [f.$slots.label ? k(f.$slots, "label", {}, void 0, void 0, 0) : e.labelHtml ? (w(), o("span", {
			key: 1,
			innerHTML: e.label
		}, null, 8, ri)) : (w(), o("span", ii, P(e.label), 1))])) : a("", !0), s("div", { class: _(["q-message-container row no-wrap sk:items-end sk:gap-2", e.sent && "sk:flex-row-reverse"]) }, [f.$slots.avatar || e.avatar !== void 0 ? (w(), o("div", {
			key: 0,
			"data-slot": "message-avatar",
			class: _(["sk:flex sk:shrink-0", (f.$slots.stamp || e.stamp) && "sk:mb-6"])
		}, [f.$slots.avatar ? k(f.$slots, "avatar", {}, void 0, void 0, 0) : (w(), o("img", {
			key: 1,
			class: _(`q-message-avatar q-message-avatar--${r.value} sk:m-0 sk:size-8 sk:min-w-8 sk:rounded-full sk:bg-muted sk:object-cover`),
			src: e.avatar,
			"aria-hidden": "true"
		}, null, 10, ai))], 2)) : a("", !0), s("div", {
			"data-slot": "message-content",
			class: _([
				"sk:flex sk:min-w-0 sk:flex-col sk:gap-2",
				e.size === void 0 ? "sk:flex-1" : `col-${e.size}`,
				e.sent ? "sk:items-end" : "sk:items-start"
			])
		}, [
			f.$slots.name || e.name !== void 0 ? (w(), o("div", {
				key: 0,
				class: _(`q-message-name q-message-name--${r.value} sk:max-w-full sk:px-3 sk:text-xs sk:font-medium sk:text-muted-foreground`)
			}, [f.$slots.name ? k(f.$slots, "name", {}, void 0, void 0, 0) : e.nameHtml ? (w(), o("span", {
				key: 1,
				innerHTML: e.name
			}, null, 8, oi)) : (w(), o(Z, { key: 2 }, [l(P(e.name), 1)], 64))], 2)) : a("", !0),
			(w(!0), o(Z, null, O(n.default ? d(n.default()) : t.text ?? [], (t, n) => (w(), o("div", {
				key: n,
				"data-slot": "message-bubble",
				class: _([
					`q-message-text q-message-text--${r.value} sk:m-0 sk:min-h-0 sk:before:hidden`,
					L(rt),
					e.size === void 0 ? ["sk:w-fit", L(it)] : "sk:w-full",
					c.value
				])
			}, [s("div", { class: _(`q-message-text-content q-message-text-content--${r.value} ${u.value}`) }, [typeof t == "object" ? (w(), i(j(t), { key: 0 })) : e.textHtml ? (w(), o("div", {
				key: 1,
				innerHTML: t
			}, null, 8, si)) : (w(), o("div", ci, P(t), 1))], 2)], 2))), 128)),
			f.$slots.stamp || e.stamp ? (w(), o("div", li, [f.$slots.stamp ? k(f.$slots, "stamp", {}, void 0, void 0, 0) : e.stampHtml ? (w(), o("span", {
				key: 1,
				innerHTML: e.stamp
			}, null, 8, ui)) : (w(), o(Z, { key: 2 }, [l(P(e.stamp), 1)], 64))])) : a("", !0)
		], 2)], 2)], 2));
	}
},
// src/checkbox/Checkbox.vue
ea = ["id"], ta = [
	"aria-label",
	"aria-checked",
	"aria-disabled",
	"aria-required",
	"aria-invalid",
	"aria-describedby",
	"onKeyup",
	"data-state",
	"data-disabled",
	"tabindex"
], na = {
	key: 0,
	class: "sk:size-3.5",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.5",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, ra = ["d"], ia = ["name", "value"], aa = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, oa = {
	key: 3,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, sa = ["id"], ca = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Checkbox",
	props: {
		modelValue: { default: null },
		val: {},
		trueValue: { default: !0 },
		falseValue: { default: !1 },
		indeterminateValue: { default: null },
		toggleOrder: String,
		toggleIndeterminate: Boolean,
		label: String,
		leftLabel: Boolean,
		checkedIcon: String,
		uncheckedIcon: String,
		indeterminateIcon: String,
		color: String,
		disable: Boolean,
		required: Boolean,
		error: {
			type: Boolean,
			default: null
		},
		errorMessage: String,
		tabindex: {
			type: [String, Number],
			default: 0
		},
		name: String,
		size: String,
		dense: Boolean,
		dark: {
			type: Boolean,
			default: null
		},
		keepColor: Boolean,
		loopback: Boolean
	},
	emits: ["update:modelValue", "update:model-value"],
	setup(e, { expose: t, emit: n }) {
		let r = e, c = n, u = R(), d = Q(() => {
			let { id: e, class: t, style: n, ...r } = u;
			return r;
		}), f = z(), p = D(null), m = Q(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), g = Q(() => r.val !== void 0 && Array.isArray(r.modelValue)), v = Q(() => g.value ? m.value > -1 : r.modelValue === r.trueValue), b = Q(() => g.value ? m.value === -1 : r.modelValue === r.falseValue), x = Q(() => v.value ? "checked" : b.value ? "unchecked" : "indeterminate"), S = Q(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[x.value]), C = Q(() => x.value === "unchecked" && r.error ? "sk:border-destructive sk:dark:bg-input/30" : x.value === "unchecked" ? "sk:border-input sk:dark:bg-input/30" : r.color && r.color !== "primary" ? `sk:border-transparent bg-${r.color} text-white` : "sk:border-primary sk:bg-primary sk:text-primary-foreground");
		function T(e) {
			r.disable || c("update:modelValue", function() {
				if (g.value) return v.value ? r.modelValue.filter((e, t) => t !== m.value) : [...r.modelValue, r.val];
				let e = r.toggleOrder === "ft";
				if (v.value) {
					if (!e || !r.toggleIndeterminate) return r.falseValue;
				} else if (b.value) {
					if (e || !r.toggleIndeterminate) return r.trueValue;
				} else return e ? r.falseValue : r.trueValue;
				return r.indeterminateValue;
			}(), e);
		}
		return t({
			toggle: T,
			focus: () => p.value?.focus(),
			blur: () => p.value?.blur()
		}), (t, n) => {
			let r = A("q-icon");
			return w(), o("div", {
				id: L(u).id,
				"data-slot": "checkbox-field",
				class: _(["sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle", L(u).class]),
				style: y(L(u).style)
			}, [s("div", h({
				ref_key: "control",
				ref: p,
				"data-slot": "checkbox",
				role: "checkbox",
				"aria-label": e.label,
				"aria-checked": x.value === "indeterminate" ? "mixed" : v.value,
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? L(f) : void 0,
				onClick: K(T, ["stop", "prevent"]),
				onKeydown: n[0] ||= G(K(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: G(K(T, ["stop", "prevent"]), ["enter", "space"])
			}, d.value, {
				"data-state": x.value,
				"data-disabled": e.disable ? "" : void 0,
				tabindex: e.disable ? -1 : e.tabindex,
				class: [
					"sk:group/checkbox sk:inline-flex sk:items-center sk:gap-2 sk:align-middle sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				]
			}), [
				S.value ? (w(), i(r, {
					key: 0,
					name: S.value,
					class: _(["sk:text-xl", v.value && e.color && `text-${e.color}`]),
					"aria-hidden": "true"
				}, null, 8, ["name", "class"])) : (w(), o("span", {
					key: 1,
					"data-slot": "checkbox-box",
					class: _([
						"sk:relative sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-[4px] sk:border",
						"sk:transition-colors sk:group-focus-visible/checkbox:border-ring",
						"sk:group-focus-visible/checkbox:ring-3 sk:group-focus-visible/checkbox:ring-ring/50",
						C.value
					])
				}, [x.value === "unchecked" ? a("", !0) : (w(), o("svg", na, [s("path", { d: v.value ? "M20 6 9 17l-5-5" : "M5 12h14" }, null, 8, ra)]))], 2)),
				e.name && v.value && !e.disable ? (w(), o("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: g.value ? e.val : e.trueValue
				}, null, 8, ia)) : a("", !0),
				s("span", aa, [l(P(e.label), 1), k(t.$slots, "default")]),
				e.required ? (w(), o("span", oa, "*")) : a("", !0)
			], 16, ta), e.error && e.errorMessage ? (w(), o("span", {
				key: 0,
				id: L(f),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, P(e.errorMessage), 9, sa)) : a("", !0)], 14, ea);
		};
	}
}),
// src/dialog/Dialog.vue
la = {
	__name: "Dialog",
	props: {
		position: {
			type: String,
			default: "standard"
		},
		transitionShow: String,
		transitionHide: String,
		transitionDuration: {
			type: [String, Number],
			default: 100
		}
	},
	setup(e) {
		let t = e;
		function n() {
			return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "fade" : t.position === "standard" ? "shadcn-dialog" : void 0;
		}
		function r() {
			document.documentElement.classList.add("sleekpy-dialog-open");
		}
		function a() {
			document.documentElement.classList.remove("sleekpy-dialog-open");
		}
		return S(a), (t, o) => {
			let s = A("q-dialog");
			return w(), i(s, {
				ref: "qRef",
				"data-slot": "dialog",
				position: e.position,
				"transition-show": e.transitionShow ?? n(),
				"transition-hide": e.transitionHide ?? n(),
				"transition-duration": e.transitionDuration,
				onShow: r,
				onHide: a
			}, {
				default: W(() => [k(t.$slots, "default")]),
				_: 3
			}, 8, [
				"position",
				"transition-show",
				"transition-hide",
				"transition-duration"
			]);
		};
	}
},
// src/hover-card/HoverCard.vue
ua = /* @__PURE__ */ new Set(), da = Symbol("hover-card"), eo = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "HoverCard",
	props: {
		modelValue: {
			type: [Boolean, Array],
			default: !1
		},
		side: {
			type: String,
			default: "bottom"
		},
		align: {
			type: String,
			default: "center"
		},
		openDelay: {
			type: Number,
			default: .3
		},
		closeDelay: {
			type: Number,
			default: .2
		}
	},
	setup(e, { expose: t }) {
		let n = e, r = {
			start: "start",
			center: "middle",
			end: "end"
		}, a = {
			start: "top",
			center: "center",
			end: "bottom"
		}, o = {
			top: (e) => ({
				anchor: `top ${r[e]}`,
				self: `bottom ${r[e]}`,
				offset: [0, 4]
			}),
			bottom: (e) => ({
				anchor: `bottom ${r[e]}`,
				self: `top ${r[e]}`,
				offset: [0, 4]
			}),
			left: (e) => ({
				anchor: `${a[e]} left`,
				self: `${a[e]} right`,
				offset: [4, 0]
			}),
			right: (e) => ({
				anchor: `${a[e]} right`,
				self: `${a[e]} left`,
				offset: [4, 0]
			})
		}, s = Q(() => [n.modelValue].flat()[0] === !0), { proxy: c } = d(), l = D(null), u = null, f = null, p = null, g = !1, _ = {
			parent: m(da, null),
			opened: !1,
			cancelClose: y,
			scheduleClose: S,
			close: C
		};
		T(da, _);
		function v() {
			clearTimeout(f), f = null;
		}
		function y() {
			clearTimeout(p);
		}
		function S() {
			y(), p = setTimeout(() => {
				let e = l.value?.contentEl;
				u.matches(":focus-visible") || u.querySelector(":focus-visible") || e?.querySelector(":focus-visible") || C();
			}, n.closeDelay * 1e3);
		}
		function C() {
			v(), y(), l.value?.hide();
		}
		function E() {
			for (let e = _; e; e = e.parent) e.cancelClose();
		}
		function O() {
			E(), s.value || f || g || (f = setTimeout(j, n.openDelay * 1e3));
		}
		function j() {
			if (f = null, [...ua].some((e) => e.anchor !== u && u.contains(e.anchor) && e.anchor.matches(":hover"))) return;
			let e = /* @__PURE__ */ new Set();
			for (let t = _.parent; t; t = t.parent) e.add(t);
			for (let t of ua) t !== _ && t.opened && !e.has(t) && t.close();
			_.opened = !0, l.value?.show();
		}
		let M = (e) => u.contains(e) || !!l.value?.contentEl?.contains(e), N = {
			pointerover: (e) => e.pointerType !== "touch" && O(),
			pointerleave: (e) => {
				e.pointerType !== "touch" && (g = !1, v(), S());
			},
			focusin: (e) => e.target.matches(":focus-visible") && O(),
			focusout: (e) => {
				M(e.relatedTarget) || (g = !1, v(), S());
			},
			keydown: (e) => e.key === "Escape" && v()
		}, P = {
			onPointerenter: (e) => e.pointerType !== "touch" && E(),
			onPointerleave: (e) => {
				if (e.pointerType !== "touch") for (let e = _; e; e = e.parent) e.scheduleClose();
			},
			onFocusin: () => E(),
			onFocusout: (e) => M(e.relatedTarget) || S(),
			onEscapeKey: () => g = !0
		};
		return U(s, (e) => e || (_.opened = !1)), x(() => {
			for (u = c.$el.parentElement; u.classList.contains("q-anchor--skip");) u = u.parentElement;
			for (let [e, t] of Object.entries(N)) u.addEventListener(e, t);
			_.anchor = u, ua.add(_);
		}), b(() => {
			v(), y(), ua.delete(_);
			for (let [e, t] of Object.entries(N)) u?.removeEventListener(e, t);
		}), t({
			show: (e) => l.value?.show(e),
			hide: (e) => l.value?.hide(e),
			toggle: (e) => l.value?.toggle(e),
			updatePosition: () => l.value?.updatePosition()
		}), (t, n) => {
			let r = A("q-menu");
			return w(), i(r, h({
				ref_key: "menu",
				ref: l,
				"data-slot": "hover-card",
				"model-value": s.value,
				"no-parent-event": "",
				"no-focus": "",
				"no-refocus": ""
			}, {
				...o[e.side](e.align),
				...P,
				...t.$attrs
			}, {
				"transition-show": "shadcn-menu",
				"transition-hide": "shadcn-menu",
				"transition-duration": 100,
				class: "sk:box-border sk:w-64 sk:rounded-lg sk:bg-popover sk:p-2.5 sk:text-sm sk:text-popover-foreground sk:shadow-md sk:ring-1 sk:ring-foreground/10 sk:outline-none"
			}), {
				default: W(() => [k(t.$slots, "default")]),
				_: 3
			}, 16, ["model-value"]);
		};
	}
}),
// src/field/props.mjs
to = {
	label: String,
	required: Boolean,
	hint: String,
	hideHint: Boolean,
	prefix: String,
	suffix: String,
	error: {
		type: Boolean,
		default: null
	},
	errorMessage: String,
	clearIcon: {
		type: String,
		default: "cancel"
	},
	loading: Boolean,
	disable: Boolean,
	labelColor: String,
	bgColor: String,
	dense: Boolean,
	rounded: Boolean,
	square: Boolean,
	borderless: Boolean,
	filled: Boolean,
	standout: {
		type: [Boolean, String],
		default: !1
	}
}, no = {
	color: String,
	dark: {
		type: Boolean,
		default: null
	},
	outlined: Boolean,
	stackLabel: Boolean,
	labelSlot: Boolean,
	bottomSlots: Boolean,
	hideBottomSpace: Boolean,
	itemAligned: Boolean,
	noErrorIcon: Boolean,
	lazyRules: [Boolean, String],
	loopback: Boolean
};
function ro(e) {
	return Object.fromEntries(Object.keys(to).map((t) => [t, e[t]]));
}
// src/field/Field.vue
var io = ["data-invalid", "data-disabled"], ao = ["for"], oo = {
	key: 0,
	class: "sk:ml-1 sk:text-destructive",
	"aria-hidden": "true"
}, so = { class: "sk:flex sk:w-full sk:items-center sk:gap-2" }, co = {
	key: 0,
	"data-slot": "input-addon"
}, lo = {
	key: 1,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, uo = {
	key: 2,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, es = {
	key: 5,
	"data-slot": "input-addon"
}, ts = {
	key: 1,
	"data-slot": "field-description",
	class: "sk:flex sk:justify-between sk:gap-2 sk:text-sm sk:text-muted-foreground"
}, ns = ["id"], rs = ["id"], is = { key: 0 }, as = {
	__name: "Field",
	props: {
		...to,
		controlId: String,
		showClear: Boolean,
		counterText: String
	},
	emits: ["clear", "box-click"],
	setup(e) {
		let t = e, n = Q(() => {
			let e = t.rounded ? "sk:rounded-full sk:px-3" : t.square ? "sk:px-2.5" : "sk:rounded-lg sk:px-2.5", n = t.dense ? "sk:min-h-7" : "sk:min-h-8";
			return t.borderless ? [
				e,
				n,
				"sk:border-transparent"
			] : t.filled || t.standout ? [
				e,
				n,
				"sk:border-transparent sk:bg-muted"
			] : [
				e,
				n,
				"sk:border-input",
				t.disable ? "sk:bg-input/50 sk:dark:bg-input/80" : "sk:dark:bg-input/30"
			];
		});
		return (t, r) => {
			let i = A("q-icon");
			return w(), o("div", {
				"data-slot": "field",
				"data-invalid": t.error || void 0,
				"data-disabled": t.disable ? "" : void 0,
				class: "sk:inline-flex sk:min-w-0 sk:flex-col sk:gap-2 sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50"
			}, [
				t.label || t.$slots.label ? (w(), o("label", {
					key: 0,
					"data-slot": "label",
					for: e.controlId,
					class: _(["sk:text-sm sk:leading-none sk:font-medium sk:select-none", t.labelColor && `text-${t.labelColor}`])
				}, [k(t.$slots, "label", {}, () => [l(P(t.label), 1)]), t.required ? (w(), o("span", oo, "*")) : a("", !0)], 10, ao)) : a("", !0),
				s("div", so, [
					k(t.$slots, "before"),
					s("div", {
						"data-slot": "input-group",
						class: _([
							"sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:items-center sk:gap-1.5 sk:border sk:text-base sk:md:text-sm",
							"sk:transition-[color,box-shadow] sk:has-[[data-control]:focus-visible]:border-ring",
							"sk:has-[[data-control]:focus-visible]:ring-3 sk:has-[[data-control]:focus-visible]:ring-ring/50",
							t.error && "sk:border-destructive! sk:has-[[data-control]:focus-visible]:ring-destructive/20!",
							t.bgColor && `bg-${t.bgColor}`,
							n.value
						]),
						onClick: r[1] ||= (e) => t.$emit("box-click", e)
					}, [
						t.$slots.prepend ? (w(), o("span", co, [k(t.$slots, "prepend")])) : a("", !0),
						t.prefix ? (w(), o("span", lo, P(t.prefix), 1)) : a("", !0),
						k(t.$slots, "control"),
						t.suffix ? (w(), o("span", uo, P(t.suffix), 1)) : a("", !0),
						e.showClear ? (w(), o("button", {
							key: 3,
							type: "button",
							"data-slot": "input-clear",
							"aria-label": "Clear",
							tabindex: "-1",
							onClick: r[0] ||= (e) => t.$emit("clear")
						}, [u(i, {
							name: t.clearIcon,
							"aria-hidden": "true"
						}, null, 8, ["name"])])) : a("", !0),
						t.loading ? k(t.$slots, "loading", {}, () => [r[2] ||= s("svg", {
							class: "sk:size-4 sk:shrink-0 sk:animate-spin sk:text-muted-foreground",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2"
						}, [s("path", {
							d: "M21 12a9 9 0 1 1-6.219-8.56",
							"stroke-linecap": "round"
						})], -1)], void 0, 4) : a("", !0),
						k(t.$slots, "indicator"),
						t.$slots.append ? (w(), o("span", es, [k(t.$slots, "append")])) : a("", !0),
						k(t.$slots, "default")
					], 2),
					k(t.$slots, "after")
				]),
				t.error && (t.errorMessage || t.$slots.error) || t.hint || t.$slots.hint || e.counterText || t.$slots.counter ? (w(), o("div", ts, [t.error && (t.errorMessage || t.$slots.error) ? (w(), o("span", {
					key: 0,
					id: `${e.controlId}-description`,
					role: "alert",
					class: "sk:text-destructive"
				}, [k(t.$slots, "error", {}, () => [l(P(t.errorMessage), 1)])], 8, ns)) : (w(), o("span", {
					key: 1,
					id: `${e.controlId}-description`,
					class: _(t.hideHint && "sk:invisible sk:in-focus-within:visible")
				}, [k(t.$slots, "hint", {}, () => [l(P(t.hint), 1)])], 10, rs)), k(t.$slots, "counter", {}, () => [e.counterText ? (w(), o("span", is, P(e.counterText), 1)) : a("", !0)])])) : a("", !0)
			], 8, io);
		};
	}
},
// src/input/Input.vue
os = {
	key: 0,
	class: "sk:pointer-events-none sk:absolute sk:inset-0 sk:flex sk:items-center sk:overflow-hidden sk:whitespace-pre",
	"aria-hidden": "true"
}, ss = { class: "sk:invisible" }, cs = { class: "sk:text-muted-foreground" }, ls = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Input",
	props: {
		...to,
		...no,
		modelValue: {
			type: [String, Number],
			default: ""
		},
		shadowText: String,
		type: {
			type: String,
			default: "text"
		},
		autogrow: Boolean,
		rows: {
			type: [String, Number],
			default: 6
		},
		for: String,
		counter: Boolean,
		maxlength: [String, Number],
		clearable: Boolean,
		readonly: Boolean,
		autofocus: Boolean,
		inputClass: [
			String,
			Array,
			Object
		],
		inputStyle: [
			String,
			Array,
			Object
		]
	},
	emits: [
		"update:modelValue",
		"clear",
		"change"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, l = n, u = R(), d = Q(() => {
			let { class: e, style: t, ...n } = u;
			return n;
		}), p = D(null), m = z(), g = Q(() => r.for || m), y = D(null), S = Q(() => r.type === "textarea" || r.autogrow), C = Q(() => {
			let e = String(r.modelValue ?? "");
			return S.value ? e.replace(/\r\n?/g, "\n") : e;
		}), T = Q(() => {
			if (r.counter) return r.maxlength === void 0 ? String(C.value.length) : `${C.value.length} / ${r.maxlength}`;
		}), E = /[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}\p{scx=Hangul}]/u;
		function A(e) {
			e.isComposing && (y.value !== null || E.test(e.data)) ? y.value = e.target.value : M(e);
		}
		function M(e) {
			y.value = null, l("update:modelValue", e.target.value);
		}
		function N() {
			l("update:modelValue", null), l("clear", r.modelValue), p.value?.focus();
		}
		let F = Q(() => [
			"sk:box-border sk:self-stretch sk:max-h-full",
			r.dense ? "sk:min-h-6.5 sk:py-[3px]" : "sk:min-h-7.5 sk:py-[5px]",
			r.autogrow ? "sk:resize-none sk:field-sizing-content sk:[contain:inline-size] sk:[contain-intrinsic-inline-size:10em]" : r.disable ? "sk:resize-none" : "sk:resize-y sk:pointer-coarse:resize-none"
		]), I = Q(() => [
			"sk:[&>div:has(>[data-slot=input-group])]:min-h-0 sk:[&>div:has(>[data-slot=input-group])]:grow",
			"sk:[&>div:has(>[data-slot=input-group])]:items-start",
			"sk:[&>div>[data-slot=input-group]]:self-stretch sk:[&>div>[data-slot=input-group]]:items-start",
			"sk:[&>div>[data-slot=input-group]>svg]:my-1.5",
			r.rounded && "sk:[&>div>[data-slot=input-group]]:rounded-[1rem]",
			r.dense ? "sk:[&>div>[data-slot=input-group]>:is(span,button)]:min-h-6.5 sk:[&>div>[data-slot=input-group]>span:not([data-slot])]:py-[3px]" : "sk:[&>div>[data-slot=input-group]>:is(span,button)]:min-h-7.5 sk:[&>div>[data-slot=input-group]>span:not([data-slot])]:py-[5px]"
		]);
		if (!CSS.supports("field-sizing", "content")) {
			let e, t = () => {
				p.value && r.autogrow && (p.value.style.height = "0", p.value.style.height = `${p.value.scrollHeight}px`);
			}, n = new ResizeObserver(([n]) => {
				n.contentRect.width !== e && t(), e = n.contentRect.width;
			});
			U([
				C,
				y,
				() => r.autogrow,
				() => r.dense
			], t, { flush: "post" }), U(p, (e, t) => {
				t && n.unobserve(t), e && n.observe(e);
			}), b(() => n.disconnect());
		}
		return t({
			focus: () => p.value?.focus(),
			blur: () => p.value?.blur(),
			select: () => p.value?.select(),
			getNativeElement: () => p.value,
			nativeEl: p
		}), x(() => {
			r.autofocus && p.value?.focus();
		}), (t, n) => (w(), i(as, h(L(ro)(r), {
			"control-id": g.value,
			"show-clear": e.clearable && C.value !== "" && !t.disable && !e.readonly,
			"counter-text": T.value,
			class: [S.value && I.value, L(u).class],
			style: L(u).style,
			onClear: N
		}), c({
			control: W(() => [s("span", {
				"data-slot": "input-wrapper",
				class: _(["sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:self-stretch", S.value && "sk:last:-mr-2.5 sk:last:*:pr-2.5"])
			}, [(w(), i(j(S.value ? "textarea" : "input"), h({
				ref_key: "native",
				ref: p,
				"data-slot": "input",
				"data-control": "",
				"aria-label": t.label,
				"aria-invalid": t.error || void 0,
				"aria-describedby": t.error || t.hint ? `${g.value}-description` : void 0,
				"data-autofocus": e.autofocus || void 0
			}, d.value, {
				id: g.value,
				type: S.value ? void 0 : e.type,
				rows: S.value ? e.autogrow ? 1 : e.rows : void 0,
				value: y.value ?? C.value,
				maxlength: e.maxlength,
				required: t.required,
				disabled: t.disable,
				readonly: e.readonly,
				class: [
					"sk:w-full sk:min-w-0 sk:placeholder:text-muted-foreground",
					S.value && F.value,
					e.inputClass
				],
				style: e.inputStyle,
				onInput: A,
				onCompositionend: M,
				onChange: n[0] ||= (e) => l("change", e.target.value)
			}), null, 16, [
				"aria-label",
				"aria-invalid",
				"aria-describedby",
				"data-autofocus",
				"id",
				"type",
				"rows",
				"value",
				"maxlength",
				"required",
				"disabled",
				"readonly",
				"class",
				"style"
			])), e.shadowText ? (w(), o("span", os, [s("span", ss, P(C.value), 1), s("span", cs, P(e.shadowText), 1)])) : a("", !0)], 2)]),
			_: 2
		}, [O(t.$slots, (e, n) => ({
			name: n,
			fn: W((e) => [k(t.$slots, n, v(f(e || {})))])
		}))]), 1040, [
			"control-id",
			"show-clear",
			"counter-text",
			"class",
			"style"
		]));
	}
}),
// src/input-otp/InputOtp.vue
us = {
	key: 0,
	"data-slot": "input-otp-separator",
	class: "sk:size-4 sk:shrink-0",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"aria-hidden": "true"
}, ds = ["data-active"], ec = {
	key: 0,
	"data-slot": "input-otp-caret",
	class: "sk:pointer-events-none sk:absolute sk:h-4 sk:w-px sk:bg-foreground"
}, tc = [
	"inputmode",
	"aria-label",
	"aria-invalid",
	"aria-describedby",
	"data-autofocus",
	"id",
	"maxlength",
	"required",
	"disabled",
	"readonly"
], nc = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "InputOtp",
	props: {
		...to,
		...no,
		modelValue: {
			type: String,
			default: ""
		},
		length: {
			type: Number,
			default: 6
		},
		groups: Array,
		pattern: {
			type: String,
			default: "[0-9]"
		},
		inputmode: {
			type: String,
			default: "numeric"
		},
		readonly: Boolean,
		autofocus: Boolean
	},
	emits: ["update:modelValue", "complete"],
	setup(e, { expose: t, emit: n }) {
		let r = e, u = n, d = R(), p = Q(() => {
			let { class: e, style: t, id: n, ...r } = d;
			return r;
		}), m = z(), g = D(null), S = D(null), C = D(String(r.modelValue ?? "")), T = D(!1), E = D([0, 0]), A = Q(() => RegExp(`^(?:${r.pattern})$`, "u")), j = (e) => [...e].filter((e) => A.value.test(e)).join("").slice(0, r.length), M = Q(() => {
			let e = 0;
			return (r.groups ?? [r.length]).map((t) => Array.from({ length: t }, () => e++));
		});
		function N(e) {
			let [t, n] = E.value;
			return T.value && (t === n ? e === t : e >= t && e < n);
		}
		function F(e, t) {
			g.value.setSelectionRange(e, t), E.value = [e, t];
		}
		function I(e) {
			let t = Math.max(0, Math.min(e, C.value.length, r.length - 1));
			F(t, Math.min(t + 1, C.value.length));
		}
		function B() {
			let e = g.value;
			if (!e || document.activeElement !== e) return;
			let { selectionStart: t, selectionEnd: n } = e;
			t === n ? I(t) : E.value = [t, n];
		}
		function ee(e) {
			let t = C.value;
			e !== t && (C.value = e, u("update:modelValue", e), t.length < r.length && e.length === r.length && u("complete", {
				value: e,
				previous: t
			}));
		}
		function V(e) {
			let t = e.target;
			if (e.inputType?.startsWith("insert") && e.data && !j(e.data)) {
				t.value = C.value, F(...E.value);
				return;
			}
			let n = j(t.value);
			if (n !== t.value) {
				let e = j(t.value.slice(0, t.selectionStart)).length;
				t.value = n, t.setSelectionRange(e, e);
			}
			ee(n), B();
		}
		function H(e) {
			e.preventDefault();
			let t = j(e.clipboardData.getData("text"));
			if (!t || r.readonly) return;
			let n = g.value, { selectionStart: i, selectionEnd: a } = n, o = t.length === r.length, s = j(o ? t : C.value.slice(0, i) + t + C.value.slice(a));
			n.value = s;
			let c = o ? s.length : i + t.length;
			n.setSelectionRange(c, c), ee(s), B();
		}
		function te(e) {
			if (e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
			let [t, n] = E.value, i = n - t > 1, a = {
				ArrowLeft: i ? t : t - 1,
				ArrowRight: i ? n - 1 : t + 1,
				Home: 0,
				End: r.length
			};
			e.key in a && (e.preventDefault(), I(a[e.key]));
		}
		function G(e) {
			if (e.button !== 0 || r.disable) return;
			e.preventDefault(), g.value.focus();
			let t = [...S.value.querySelectorAll("[data-slot=input-otp-slot]")].map((t) => {
				let { left: n, width: r } = t.getBoundingClientRect();
				return Math.abs(e.clientX - n - r / 2);
			});
			I(t.indexOf(Math.min(...t)));
		}
		function K() {
			T.value = !0, I(C.value.length);
		}
		U(() => r.modelValue, (e) => {
			let t = String(e ?? "");
			C.value = t, g.value && g.value.value !== t && (g.value.value = t, T.value && I(t.length));
		}), x(() => {
			g.value.value = C.value, document.addEventListener("selectionchange", B), r.autofocus && g.value.focus();
		}), b(() => document.removeEventListener("selectionchange", B));
		let q = Q(() => [
			"sk:relative sk:box-border sk:flex sk:grow sk:items-center sk:justify-center sk:border-y sk:border-r sk:border-solid",
			"sk:text-sm sk:transition-all sk:first:border-l sk:data-active:z-10 sk:data-active:ring-3",
			r.dense ? "sk:size-7" : "sk:size-8",
			r.rounded ? "sk:first:rounded-l-full sk:last:rounded-r-full" : !r.square && "sk:first:rounded-l-lg sk:last:rounded-r-lg",
			r.error ? "sk:border-destructive sk:data-active:ring-destructive/20 sk:dark:data-active:ring-destructive/40" : "sk:border-input sk:data-active:border-ring sk:data-active:ring-ring/50",
			r.bgColor ? `bg-${r.bgColor}` : r.filled || r.standout ? "sk:bg-muted" : r.disable ? "sk:dark:bg-input/80" : "sk:dark:bg-input/30"
		]);
		return t({
			focus: () => g.value?.focus(),
			blur: () => g.value?.blur(),
			select: () => g.value?.select(),
			getNativeElement: () => g.value,
			nativeEl: g
		}), (t, n) => (w(), i(as, h(L(ro)(r), {
			"bg-color": void 0,
			"control-id": L(m),
			"data-input-otp": "",
			id: L(d).id,
			class: L(d).class,
			style: L(d).style
		}), c({
			control: W(() => [s("div", {
				ref_key: "slotsContainer",
				ref: S,
				"data-slot": "input-otp",
				dir: "ltr",
				class: "sk:relative sk:flex sk:grow sk:items-center sk:gap-2"
			}, [(w(!0), o(Z, null, O(M.value, (i, c) => (w(), o(Z, { key: c }, [c ? (w(), o("svg", us, [...n[1] ||= [s("path", { d: "M5 12h14" }, null, -1)]])) : a("", !0), s("div", {
				"data-slot": "input-otp-group",
				style: y({ flexGrow: i.length }),
				class: _([
					"sk:flex sk:items-center",
					r.rounded ? "sk:rounded-full" : !r.square && "sk:rounded-lg",
					t.error && "sk:ring-3 sk:ring-destructive/20 sk:dark:ring-destructive/40"
				]),
				"aria-hidden": "true"
			}, [(w(!0), o(Z, null, O(i, (t) => (w(), o("div", {
				key: t,
				"data-slot": "input-otp-slot",
				"data-active": N(t) ? "" : void 0,
				class: _(q.value)
			}, [l(P(C.value[t]) + " ", 1), N(t) && E.value[0] === E.value[1] && !e.readonly ? (w(), o("span", ec)) : a("", !0)], 10, ds))), 128))], 6)], 64))), 128)), s("input", h({
				ref_key: "native",
				ref: g,
				"data-slot": "input-otp-input",
				type: "text",
				inputmode: e.inputmode,
				autocomplete: "one-time-code",
				autocorrect: "off",
				autocapitalize: "off",
				spellcheck: "false",
				"aria-label": t.label || "One-time code",
				"aria-invalid": t.error || void 0,
				"aria-describedby": t.error || t.hint ? `${L(m)}-description` : void 0,
				"data-autofocus": e.autofocus || void 0
			}, p.value, {
				id: L(m),
				maxlength: e.length,
				required: t.required,
				disabled: t.disable,
				readonly: e.readonly,
				class: "sk:absolute sk:inset-0 sk:z-20 sk:size-full sk:cursor-text sk:disabled:cursor-not-allowed",
				onInput: V,
				onPaste: H,
				onKeydown: te,
				onMousedown: G,
				onFocus: K,
				onBlur: n[0] ||= (e) => T.value = !1
			}), null, 16, tc)], 512)]),
			default: W(() => [k(t.$slots, "default")]),
			_: 2
		}, [O(Object.keys(t.$slots).filter((e) => e !== "default"), (e) => ({
			name: e,
			fn: W((n) => [k(t.$slots, e, v(f(n || {})))])
		}))]), 1040, [
			"control-id",
			"id",
			"class",
			"style"
		]));
	}
}),
// src/marker/Marker.vue
rc = ["data-variant"], ic = {
	key: 0,
	"data-slot": "marker-icon",
	"aria-hidden": "true",
	class: "sk:flex sk:size-4 sk:shrink-0"
}, ac = {
	key: 1,
	"data-slot": "marker-content",
	class: "sk:min-w-0 sk:whitespace-pre-wrap sk:wrap-anywhere"
}, oc = {
	__name: "Marker",
	props: {
		text: String,
		variant: String,
		icon: String
	},
	setup(e) {
		let t = e, n = {
			default: "",
			separator: "sk:justify-center sk:text-center sk:before:mr-1 sk:before:h-px sk:before:min-w-0 sk:before:flex-1 sk:before:bg-border sk:after:ml-1 sk:after:h-px sk:after:min-w-0 sk:after:flex-1 sk:after:bg-border",
			border: "sk:border-0 sk:border-b sk:border-solid sk:border-border sk:pb-2"
		};
		return (r, i) => {
			let s = A("q-icon");
			return w(), o("div", {
				"data-slot": "marker",
				"data-variant": e.variant in n ? e.variant : "default",
				class: _([
					"sk:relative sk:box-border sk:flex sk:min-h-4 sk:self-stretch sk:items-center sk:gap-2 sk:text-sm sk:text-muted-foreground",
					"sk:[&>a]:text-inherit sk:[&>a]:underline sk:[&>a]:underline-offset-3 sk:[&>a:hover]:text-foreground",
					n[t.variant]
				])
			}, [
				e.icon ? (w(), o("span", ic, [u(s, {
					name: e.icon,
					size: "1rem"
				}, null, 8, ["name"])])) : a("", !0),
				e.text ? (w(), o("span", ac, P(e.text), 1)) : a("", !0),
				k(r.$slots, "default")
			], 10, rc);
		};
	}
},
// src/menu/Menu.vue
sc = ".q-item--clickable", cc = "a[href], button, input, select, textarea, [tabindex='0']", lc = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Menu",
	setup(e, { expose: t }) {
		let n = R(), { proxy: r } = d(), a = D(null), o = D();
		T("_q_li_", o);
		let s = (...e) => e.some((e) => ![
			void 0,
			null,
			!1
		].includes(n[e])), c = Q(() => h({
			role: o.value,
			offset: s("anchor", "self", "cover", "touch-position", "touchPosition") ? void 0 : [0, 4],
			transitionShow: "shadcn-menu",
			transitionHide: "shadcn-menu",
			transitionDuration: 100,
			class: un,
			"data-slot": "popover",
			"data-menu": "",
			onBeforeShow: l,
			onKeydown: u,
			onPointermove: f
		}, n));
		async function l() {
			await g();
			let e = [...a.value?.contentEl?.querySelectorAll(cc) ?? []];
			o.value = e.length && e.every((e) => e.matches(sc)) ? "menu" : void 0;
		}
		function u(e) {
			let { currentTarget: t, target: n, key: i } = e;
			if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || n !== t && !n.matches(sc)) return;
			let o = getComputedStyle(t).direction === "rtl", s = [...t.querySelectorAll(sc)].filter((e) => e.getClientRects().length), c = s.indexOf(n);
			if (i === "ArrowDown") s[c + 1]?.focus();
			else if (i === "ArrowUp") s.at(c < 0 ? -1 : Math.max(c - 1, 0))?.focus();
			else if (i === "Home") s[0]?.focus();
			else if (i === "End") s.at(-1)?.focus();
			else if (i === (o ? "ArrowLeft" : "ArrowRight") && n.ariaExpanded === "false") n.click();
			else if (i === (o ? "ArrowRight" : "ArrowLeft") && r.$el.parentElement?.closest("[data-slot=\"popover\"]")) a.value.hide(e);
			else return;
			s.length && e.preventDefault();
		}
		function f(e) {
			let t = document.activeElement, n = e.target.closest(sc);
			n && n !== t && e.pointerType !== "touch" && (t === e.currentTarget || e.currentTarget.contains(t) && t.matches(sc)) && n.focus({ preventScroll: !0 });
		}
		return t({
			show: (e) => a.value?.show(e),
			hide: (e) => a.value?.hide(e),
			toggle: (e) => a.value?.toggle(e),
			focus: () => a.value?.focus(),
			updatePosition: () => a.value?.updatePosition()
		}), (e, t) => {
			let n = A("q-menu");
			return w(), i(n, h({
				ref_key: "menu",
				ref: a
			}, c.value), {
				default: W(() => [k(e.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
}),
// src/menubar/Menubar.vue
uc = {
	role: "menubar",
	"data-slot": "menubar",
	class: "sk:box-border sk:flex sk:min-h-8 sk:items-center sk:gap-0.5 sk:rounded-lg sk:border sk:border-solid sk:border-border sk:bg-background sk:p-[3px] sk:text-foreground"
}, dc = Symbol("menubar"), el = {
	__name: "Menubar",
	setup(e) {
		let t = M(/* @__PURE__ */ new Set()), n = N(null), r = 0;
		function i() {
			return [...t].filter((e) => !e.isDisabled()).sort((e, t) => e.element().compareDocumentPosition(t.element()) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
		}
		let a = Q(() => {
			let e = n.value;
			return e && t.has(e) && !e.isDisabled() ? e : i()[0];
		});
		return T(dc, {
			menus: t,
			current: n,
			tabStop: a,
			ordered: i,
			nextRequest: () => ++r,
			isLatest: (e) => e === r,
			anyOpen: () => [...t].some((e) => e.isOpen()),
			closeOthers(e) {
				let n = [...t].filter((t) => t !== e && t.isOpen());
				return n.forEach((e) => e.close()), n.length > 0;
			}
		}), (e, t) => (w(), o("div", uc, [k(e.$slots, "default")]));
	}
},
// src/menubar/MenubarMenu.vue
tl = [
	"aria-expanded",
	"tabindex",
	"disabled"
], nl = ".q-item--clickable", rl = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "MenubarMenu",
	props: {
		modelValue: {
			type: [Boolean, Array],
			default: !1
		},
		label: String,
		disable: Boolean,
		contentClass: [
			String,
			Array,
			Object
		],
		contentStyle: [
			String,
			Array,
			Object
		]
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /^on(Show|Hide|BeforeShow|BeforeHide|EscapeKey)/, a = R(), { uid: s } = d(), c = m(dc, null), f = D(null), p = () => [n.modelValue].flat()[0] === !0, _ = D(p());
		U(() => n.modelValue, () => _.value = p());
		let v = null, y = !1, S = null;
		function C(e) {
			_.value !== e && (_.value = e, e || (y = !1), r("update:modelValue", e));
		}
		async function T(e = null) {
			if (n.disable) return;
			let t = c?.nextRequest();
			c?.closeOthers(M) && (await g(), !c.isLatest(t)) || (f.value.focus({ preventScroll: !0 }), v = e, _.value ? O() : C(!0));
		}
		let E = () => document.querySelector(`[data-menubar-content="${s}"]`);
		function O() {
			let e = [...E()?.querySelectorAll(nl) ?? []].filter((e) => e.getClientRects().length);
			v && e.at(v === "last" ? -1 : 0)?.focus(), v = null;
		}
		function A() {
			document.activeElement === E() && O(), v = null;
		}
		function j(e) {
			e?.qKeyEvent && document.activeElement === document.body && f.value?.focus({ preventScroll: !0 });
		}
		let M = {
			element: () => f.value,
			isDisabled: () => n.disable,
			isOpen: () => _.value,
			focus: () => f.value.focus(),
			open: T,
			close: () => C(!1)
		};
		U(_, (e) => e && c?.closeOthers(M)), U(() => n.disable, (e) => e && C(!1)), x(() => c?.menus.add(M)), b(() => c?.menus.delete(M));
		let N = Q(() => !c || c.tabStop.value === M ? 0 : -1);
		function F() {
			_.value && y ? y = !1 : _.value ? C(!1) : T();
		}
		function I(e) {
			e.pointerType === "touch" || n.disable || _.value || !c?.anyOpen() || (y = !0, T());
		}
		function z(e, t) {
			let n = e === "ArrowRight" ? 1 : e === "ArrowLeft" ? -1 : 0;
			return getComputedStyle(t).direction === "rtl" ? -n : n;
		}
		function B(e) {
			let t = c?.ordered() ?? [], n = t[(t.indexOf(M) + e + t.length) % t.length];
			return n === M ? void 0 : n;
		}
		function ee(e) {
			if (e.ctrlKey || e.metaKey || e.altKey) return;
			let { key: t } = e, n = z(t, e.currentTarget);
			if (n || t === "Home" || t === "End") {
				let e = c?.anyOpen(), r = n ? B(n) : c?.ordered().at(t === "Home" ? 0 : -1);
				e ? r?.open("first") : r?.focus();
			} else if (t === "ArrowDown" || t === "ArrowUp") T(t === "ArrowDown" ? "first" : "last");
			else if (t === "Enter" || t === " ") S = t;
			else return;
			e.preventDefault();
		}
		function V(e) {
			e.key === S && (S = null, e.preventDefault(), _.value ? C(!1) : T("first"));
		}
		function H(e) {
			let { currentTarget: t, target: n, key: r } = e;
			if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || n !== t && !n.matches(nl)) return;
			let i = z(r, t);
			i && (e.preventDefault(), B(i)?.open("first"));
		}
		let te = (e) => Object.fromEntries(Object.entries(a).filter(([t]) => (/^(class$|style$|id$|title$|data-|aria-|on)/.test(t) && !i.test(t)) === e));
		return (t, r) => (w(), o("button", h({
			ref_key: "button",
			ref: f
		}, te(!0), {
			type: "button",
			role: "menuitem",
			"data-slot": "menubar-trigger",
			"aria-haspopup": "menu",
			"aria-expanded": _.value,
			tabindex: N.value,
			disabled: e.disable || void 0,
			class: "sk:m-0 sk:inline-flex sk:cursor-pointer sk:items-center sk:rounded-md sk:border-0 sk:bg-transparent sk:px-1.5 sk:py-0.5 sk:text-sm sk:leading-5 sk:font-medium sk:text-inherit sk:outline-none sk:select-none sk:[font-family:inherit] sk:hover:bg-muted sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50 sk:aria-expanded:bg-muted sk:disabled:pointer-events-none sk:disabled:opacity-50",
			onClick: F,
			onPointerenter: I,
			onKeydown: ee,
			onKeyup: V,
			onFocus: r[0] ||= (e) => L(c) && (L(c).current.value = M)
		}), [l(P(e.label) + " ", 1), u(lc, h({
			anchor: "bottom start",
			self: "top start",
			offset: [4, 8],
			...te(!1),
			class: n.contentClass,
			style: n.contentStyle
		}, {
			"model-value": _.value,
			"no-parent-event": "",
			"data-menubar-content": L(s),
			"onUpdate:modelValue": C,
			onKeydown: H,
			onShow: A,
			onHide: j
		}), {
			default: W(() => [k(t.$slots, "default")]),
			_: 3
		}, 16, ["model-value", "data-menubar-content"])], 16, tl));
	}
}),
// src/native-select/NativeSelect.vue
il = [
	"data-size",
	"data-plain",
	"data-pill"
], al = [
	"aria-label",
	"aria-invalid",
	"aria-describedby",
	"data-autofocus",
	"id",
	"required",
	"disabled"
], ol = {
	key: 0,
	value: "",
	disabled: "",
	hidden: ""
}, sl = ["label"], cl = ["value"], ll = ["value"], ul = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "NativeSelect",
	props: {
		...to,
		...no,
		modelValue: {
			type: Number,
			default: null
		},
		options: {
			type: Array,
			default: () => []
		},
		placeholder: String,
		size: {
			type: String,
			default: "default"
		},
		for: String,
		autofocus: Boolean,
		multiple: Boolean
	},
	emits: ["update:modelValue"],
	setup(e, { expose: t, emit: n }) {
		let r = e, l = n, u = R(), d = Q(() => {
			let { class: e, style: t, ...n } = u;
			return n;
		}), p = D(null), m = z(), g = Q(() => r.for || m), y = Q(() => r.size === "sm" || r.dense), b = Q(() => !(r.borderless || r.filled || r.standout || r.bgColor));
		function S() {
			p.value.value = String(r.modelValue ?? "");
		}
		return C(S), x(() => {
			S(), r.autofocus && p.value.focus();
		}), t({
			focus: () => p.value?.focus(),
			blur: () => p.value?.blur(),
			showPopup: () => p.value?.showPicker(),
			nativeEl: p
		}), (t, n) => (w(), i(as, h(L(ro)(r), {
			dense: y.value,
			"control-id": g.value,
			class: L(u).class,
			style: L(u).style
		}), c({
			control: W(() => [s("span", {
				"data-slot": "native-select-wrapper",
				"data-size": y.value ? "sm" : "default",
				"data-plain": b.value && !t.disable || void 0,
				"data-pill": t.rounded || t.square || void 0,
				class: _(["sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:self-stretch", t.rounded ? "sk:first:-ml-3 sk:first:[&>select]:pl-3 sk:last:-mr-3" : "sk:first:-ml-2.5 sk:first:[&>select]:pl-2.5 sk:last:-mr-2.5"])
			}, [s("select", h({
				ref_key: "native",
				ref: p,
				"data-slot": "native-select",
				"data-control": "",
				"aria-label": t.label,
				"aria-invalid": t.error || void 0,
				"aria-describedby": t.error || t.hint ? `${g.value}-description` : void 0,
				"data-autofocus": e.autofocus || void 0
			}, d.value, {
				id: g.value,
				required: t.required,
				disabled: t.disable,
				class: ["sk:w-full sk:min-w-0 sk:truncate sk:pr-8", e.modelValue === null && "sk:text-muted-foreground"],
				onChange: n[0] ||= (e) => l("update:modelValue", Number(e.target.value))
			}), [e.modelValue === null ? (w(), o("option", ol, P(e.placeholder), 1)) : a("", !0), (w(!0), o(Z, null, O(e.options, (e, t) => (w(), o(Z, { key: t }, [e.options ? (w(), o("optgroup", {
				key: 0,
				label: e.group,
				class: "sk:bg-[Canvas] sk:text-[CanvasText]"
			}, [(w(!0), o(Z, null, O(e.options, (e) => (w(), o("option", {
				key: e.value,
				value: e.value,
				class: "sk:bg-[Canvas] sk:text-[CanvasText]"
			}, P(e.label), 9, cl))), 128))], 8, sl)) : (w(), o("option", {
				key: 1,
				value: e.value,
				class: "sk:bg-[Canvas] sk:text-[CanvasText]"
			}, P(e.label), 9, ll))], 64))), 128))], 16, al), n[1] ||= s("svg", {
				class: "sk:pointer-events-none sk:absolute sk:top-1/2 sk:right-2.5 sk:size-4 sk:-translate-y-1/2 sk:text-muted-foreground",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "2",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true"
			}, [s("path", { d: "m6 9 6 6 6-6" })], -1)], 10, il)]),
			_: 2
		}, [O(t.$slots, (e, n) => ({
			name: n,
			fn: W((e) => [k(t.$slots, n, v(f(e || {})))])
		}))]), 1040, [
			"dense",
			"control-id",
			"class",
			"style"
		]));
	}
}),
// src/navigation-menu/NavigationMenu.vue
dl = {
	"data-slot": "navigation-menu",
	class: "sk:flex sk:gap-0 sk:text-foreground"
}, eu = Symbol("navigation-menu"), tu = 300, nu = {
	__name: "NavigationMenu",
	setup(e) {
		let t = D(null), n = /* @__PURE__ */ new Set(), r = -1e400;
		T(eu, {
			isWarm: () => n.size > 0 || performance.now() - r < tu,
			opened(e) {
				i(), n.add(e);
			},
			closed(e) {
				n.delete(e) && (r = performance.now());
			},
			closeAll: i,
			focusNext: (e, t) => a()[a().indexOf(e) + t]?.focus()
		});
		function i() {
			[...n].forEach((e) => e());
		}
		function a() {
			return [...t.value.querySelectorAll("[data-navigation-item]")];
		}
		function c(e) {
			let t = a(), n = t.indexOf(e.target);
			if (n < 0 || e.ctrlKey || e.metaKey || e.altKey) return;
			let r = getComputedStyle(e.target).direction === "rtl";
			if (e.key === (r ? "ArrowLeft" : "ArrowRight")) t[(n + 1) % t.length].focus();
			else if (e.key === (r ? "ArrowRight" : "ArrowLeft")) t.at(n - 1).focus();
			else if (e.key === "Home") t[0].focus();
			else if (e.key === "End") t.at(-1).focus();
			else return;
			e.preventDefault();
		}
		return (e, n) => (w(), o("nav", dl, [s("ul", {
			ref_key: "list",
			ref: t,
			"data-slot": "navigation-menu-list",
			class: "sk:m-0 sk:flex sk:list-none sk:flex-wrap sk:items-center sk:p-0 sk:[gap:inherit]",
			onKeydown: c
		}, [k(e.$slots, "default")], 544)]));
	}
};
// src/navigation-menu/url.mjs
function ru(e) {
	let t = D("");
	return x(() => setTimeout(() => t.value = window.path_prefix ?? "")), Q(() => (e.href?.startsWith("/") ? t.value : "") + e.href);
}
var iu = "sk:box-border sk:cursor-pointer sk:text-inherit sk:no-underline sk:outline-none sk:transition-colors sk:hover:bg-muted sk:focus:bg-muted sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50",
// src/navigation-menu/NavigationMenuItem.vue
au = "a[href], button:not(:disabled), input:not(:disabled), select, textarea, [tabindex]:not([tabindex='-1'])", ou = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "NavigationMenuItem",
	props: {
		label: String,
		href: String,
		target: String,
		active: Boolean,
		hasPanel: Boolean,
		contentClass: [
			String,
			Array,
			Object
		],
		contentStyle: [
			String,
			Array,
			Object
		],
		openDelay: {
			type: [Number, String],
			default: .2
		},
		closeDelay: {
			type: [Number, String],
			default: .15
		}
	},
	setup(e) {
		let t = e, n = [iu, "sk:m-0 sk:inline-flex sk:h-8 sk:items-center sk:justify-center sk:gap-1 sk:rounded-lg sk:border-0 sk:px-2.5 sk:py-1.5 sk:whitespace-nowrap sk:[font:inherit]"], r = ru(t), { uid: a } = d(), c = m(eu, null), f = D(null), p = D(null), g = D(!1), v = null, x = null, S = !1, C = !1, T = !1;
		function E() {
			clearTimeout(v), v = null;
		}
		let O = () => clearTimeout(x);
		function M() {
			E(), O(), g.value = !1;
		}
		function N(e = !1) {
			E(), O(), S = e, c?.opened(M), g.value = !0;
		}
		U(g, (e) => e || c?.closed(M)), U(() => t.hasPanel, (e) => e || M()), b(() => {
			M(), c?.closed(M);
		});
		let F = () => document.querySelector(`[data-navigation-panel="${a}"]`), I = () => [...F()?.querySelectorAll(au) ?? []].filter((e) => e.getClientRects().length);
		function R(e) {
			e.pointerType !== "touch" && (O(), t.hasPanel ? g.value || C || v || (c?.isWarm() ? N(!0) : v = setTimeout(() => N(!0), t.openDelay * 1e3)) : c?.closeAll());
		}
		function z(e) {
			e.pointerType !== "touch" && (C = !1, E(), g.value && (O(), x = setTimeout(() => {
				f.value?.matches(":focus-visible") || F()?.querySelector(":focus-visible") || M();
			}, t.closeDelay * 1e3)));
		}
		function B() {
			t.hasPanel && (g.value && S ? S = !1 : g.value ? M() : N());
		}
		function ee(e) {
			if (e.key === "Escape" && E(), !(!t.hasPanel || e.ctrlKey || e.metaKey || e.altKey)) {
				if (e.key === "ArrowDown") g.value ? I()[0]?.focus() : (T = !0, N());
				else if (e.key === "Tab" && !e.shiftKey && g.value && I().length) I()[0].focus();
				else return;
				e.preventDefault();
			}
		}
		function V() {
			p.value?.updatePosition(), T && I()[0]?.focus(), T = !1;
		}
		function H(e) {
			let t = e.relatedTarget;
			t && t !== f.value && !F()?.contains(t) && M();
		}
		function te(e) {
			if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
			let { key: t, target: n } = e, r = I(), i = r.indexOf(n);
			if (t === "Tab") {
				if (e.shiftKey && i === 0) f.value.focus();
				else if (!e.shiftKey && i === r.length - 1) M(), c?.focusNext(f.value, 1);
				else return;
			} else if (n.matches("a, button")) {
				if (t === "ArrowDown") r[i + 1]?.focus();
				else if (t === "ArrowUp") (i > 0 ? r[i - 1] : f.value).focus();
				else if (t === "Home") r[0].focus();
				else if (t === "End") r.at(-1).focus();
				else return;
			} else return;
			e.preventDefault();
		}
		function G() {
			C = !0, F()?.contains(document.activeElement) && f.value.focus();
		}
		function K(e) {
			e.target.closest("a[href]") && M();
		}
		return (t, c) => {
			let d = A("q-menu");
			return w(), o("li", h(t.$attrs, {
				"data-slot": "navigation-menu-item",
				class: "sk:flex sk:rounded-lg sk:text-sm sk:font-medium"
			}), [(w(), i(j(!e.hasPanel && e.href ? "a" : "button"), h({
				ref_key: "trigger",
				ref: f
			}, !e.hasPanel && e.href ? {
				href: L(r),
				target: e.target
			} : { type: "button" }, {
				"data-slot": e.hasPanel ? "navigation-menu-trigger" : "navigation-menu-link",
				"data-navigation-item": "",
				"aria-expanded": e.hasPanel ? g.value : void 0,
				"aria-current": e.active ? "page" : void 0,
				class: [n, g.value || e.active ? "sk:bg-muted/50" : "sk:bg-transparent"],
				onClick: B,
				onKeydown: ee,
				onPointerenter: R,
				onPointerleave: z,
				onFocusout: H
			}), {
				default: W(() => [l(P(e.label) + " ", 1), e.hasPanel ? (w(), o(Z, { key: 0 }, [(w(), o("svg", {
					class: _(["sk:size-3 sk:transition-transform sk:duration-300", g.value && "sk:rotate-180"]),
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"aria-hidden": "true"
				}, [...c[1] ||= [s("path", {
					d: "m6 9 6 6 6-6",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, null, -1)]], 2)), u(d, {
					ref_key: "menu",
					ref: p,
					"model-value": g.value,
					"no-parent-event": "",
					"no-focus": "",
					"no-refocus": "",
					anchor: "bottom start",
					self: "top start",
					offset: [0, 8],
					"transition-show": "shadcn-menu",
					"transition-hide": "shadcn-menu",
					"transition-duration": 100,
					"data-slot": "navigation-menu-content",
					"data-navigation-panel": L(a),
					class: _([
						L(un),
						"sk:box-border sk:font-normal sk:outline-none",
						e.contentClass
					]),
					style: y(e.contentStyle),
					"onUpdate:modelValue": c[0] ||= (e) => e || M(),
					onShow: V,
					onEscapeKey: G,
					onPointerenter: O,
					onPointerleave: z,
					onFocusout: H,
					onKeydown: te,
					onClickCapture: K
				}, {
					default: W(() => [k(t.$slots, "default")]),
					_: 3
				}, 8, [
					"model-value",
					"data-navigation-panel",
					"class",
					"style"
				])], 64)) : k(t.$slots, "default", {}, void 0, void 0, 1)]),
				_: 3
			}, 16, [
				"data-slot",
				"aria-expanded",
				"aria-current",
				"class"
			]))], 16);
		};
	}
}),
// src/navigation-menu/NavigationMenuLink.vue
su = [
	"href",
	"target",
	"aria-current"
], cu = {
	key: 1,
	"data-slot": "navigation-menu-description",
	class: "sk:line-clamp-2 sk:max-w-72 sk:text-muted-foreground"
}, lu = {
	__name: "NavigationMenuLink",
	props: {
		label: String,
		description: String,
		href: String,
		target: String,
		active: Boolean
	},
	setup(e) {
		let t = ru(e);
		return (n, r) => (w(), o("a", {
			"data-slot": "navigation-menu-link",
			href: L(t),
			target: e.target,
			"aria-current": e.active ? "page" : void 0,
			class: _([
				L(iu),
				"sk:flex sk:rounded-md sk:p-2 sk:text-sm",
				e.description ? "sk:flex-col sk:gap-1" : "sk:items-center sk:gap-2",
				e.active && "sk:bg-muted/50"
			])
		}, [
			e.label ? (w(), o("span", {
				key: 0,
				"data-slot": "navigation-menu-title",
				class: _(e.description && "sk:font-medium sk:leading-none")
			}, P(e.label), 3)) : a("", !0),
			e.description ? (w(), o("span", cu, P(e.description), 1)) : a("", !0),
			k(n.$slots, "default")
		], 10, su));
	}
},
// src/number/Number.vue
uu = [
	"aria-label",
	"aria-disabled",
	"onPointerdown",
	"onClick"
], du = {
	class: "sk:size-3",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, ed = ["d"], td = 400, nd = 60, rd = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Number",
	props: {
		modelValue: [String, Number],
		type: {
			type: String,
			default: "number"
		},
		min: [String, Number],
		max: [String, Number],
		step: [String, Number],
		disable: Boolean,
		readonly: Boolean,
		hideControls: Boolean,
		dense: Boolean,
		inputClass: [
			String,
			Array,
			Object
		]
	},
	setup(e, { expose: t }) {
		let n = e, r = [{
			direction: 1,
			label: "Increase",
			path: "m18 15-6-6-6 6"
		}, {
			direction: -1,
			label: "Decrease",
			path: "m6 9 6 6 6-6"
		}], a = D(null), l = (e) => e == null || e === "" ? NaN : Number(e), u = Q(() => {
			let e = l(n.modelValue), t = !n.disable && !n.readonly;
			return {
				1: t && !(e >= l(n.max)),
				"-1": t && !(e <= l(n.min))
			};
		});
		function d(e) {
			let t = a.value?.getNativeElement();
			if (!t || !u.value[e]) return !1;
			let r = t.value;
			if (t.step.toLowerCase() === "any") {
				let r = Number(((t.valueAsNumber || 0) + e).toPrecision(15));
				t.value = (e > 0 ? r > l(n.max) : r < l(n.min)) ? e > 0 ? n.max : n.min : r;
			} else e > 0 ? t.stepUp() : t.stepDown();
			return t.value !== r && (t.dispatchEvent(new Event("input", { bubbles: !0 })), !0);
		}
		let p, m = !1, g = !1;
		function y() {
			clearTimeout(p), m && a.value?.getNativeElement()?.dispatchEvent(new Event("change", { bubbles: !0 })), m = !1;
		}
		function x({ target: e }) {
			e.value = e.value;
		}
		b(() => clearTimeout(p));
		let S = (e) => (...t) => a.value?.[e](...t);
		return t({
			focus: S("focus"),
			blur: S("blur"),
			select: S("select"),
			getNativeElement: S("getNativeElement"),
			nativeEl: Q(() => a.value?.nativeEl)
		}), (t, l) => (w(), i(ls, h({
			ref_key: "input",
			ref: a
		}, t.$attrs, {
			"model-value": e.modelValue,
			type: e.type,
			min: e.min,
			max: e.max,
			step: e.step,
			disable: e.disable,
			readonly: e.readonly,
			dense: e.dense,
			"input-class": ["sk:[appearance:textfield] sk:[&::-webkit-inner-spin-button]:hidden sk:[&::-webkit-outer-spin-button]:hidden", e.inputClass],
			onBlur: x
		}), c({ _: 2 }, [O(t.$slots, (e, n) => ({
			name: n,
			fn: W((e) => [k(t.$slots, n, v(f(e || {})))])
		})), e.type === "number" && !e.hideControls ? {
			name: "indicator",
			fn: W(() => [s("span", {
				"data-slot": "number-controls",
				class: "sk:-mr-1 sk:flex sk:shrink-0 sk:flex-col",
				onMousedown: l[0] ||= K(() => {}, ["prevent"])
			}, [(w(), o(Z, null, O(r, ({ direction: t, label: r, path: i }) => s("span", {
				key: t,
				role: "button",
				"aria-label": r,
				"aria-disabled": !u.value[t] || void 0,
				class: _([
					"sk:flex sk:w-5 sk:items-center sk:justify-center sk:rounded-sm sk:select-none",
					e.dense ? "sk:h-3" : "sk:h-3.5",
					"sk:text-muted-foreground sk:transition-colors",
					u.value[t] ? "sk:cursor-pointer sk:hover:bg-accent sk:hover:text-accent-foreground" : "sk:opacity-40"
				]),
				onPointerdown: (e) => function(e, t) {
					if (!(g = e.pointerType === "mouse") || e.button !== 0 || n.disable || (e.currentTarget.setPointerCapture(e.pointerId), a.value?.focus(), clearTimeout(p), !d(t))) return;
					m = !0;
					let r = () => {
						d(t) && (p = setTimeout(r, nd));
					};
					p = setTimeout(r, td);
				}(e, t),
				onLostpointercapture: y,
				onClick: (e) => function(e, t) {
					if (g && e.detail !== 0) return;
					m = d(t);
					let n = a.value?.getNativeElement(), r = m && document.activeElement !== n;
					y(), r && n.dispatchEvent(new FocusEvent("blur"));
				}(e, t)
			}, [(w(), o("svg", du, [s("path", { d: i }, null, 8, ed)]))], 42, uu)), 64))], 32)]),
			key: "0"
		} : void 0]), 1040, [
			"model-value",
			"type",
			"min",
			"max",
			"step",
			"disable",
			"readonly",
			"dense",
			"input-class"
		]));
	}
}),
// src/pagination/Pagination.vue
id = ["aria-label", "aria-disabled"], ad = [
	"min",
	"max",
	"placeholder",
	"aria-label",
	"disabled"
], od = {
	__name: "Pagination",
	props: {
		modelValue: {
			type: Number,
			default: null
		},
		min: {
			type: [Number, String],
			default: 1
		},
		max: {
			type: [Number, String],
			required: !0
		},
		maxPages: {
			type: [Number, String],
			default: 0
		},
		boundaryLinks: {
			type: Boolean,
			default: null
		},
		boundaryNumbers: {
			type: Boolean,
			default: null
		},
		directionLinks: {
			type: Boolean,
			default: null
		},
		ellipses: {
			type: Boolean,
			default: null
		},
		disable: Boolean,
		input: Boolean,
		inputStyle: [
			Array,
			String,
			Object
		],
		inputClass: [
			Array,
			String,
			Object
		],
		iconPrev: String,
		iconNext: String,
		iconFirst: String,
		iconLast: String,
		toFn: Function,
		color: String,
		textColor: String,
		activeDesign: {
			type: String,
			default: ""
		},
		activeColor: String,
		activeTextColor: String,
		size: String,
		padding: String,
		gutter: String,
		round: Boolean,
		rounded: Boolean,
		flat: Boolean,
		outline: Boolean,
		unelevated: Boolean,
		push: Boolean,
		glossy: Boolean,
		ripple: {
			type: [Boolean, Object],
			default: null
		},
		dark: {
			type: Boolean,
			default: null
		}
	},
	emits: ["update:modelValue"],
	setup(e, { expose: t, emit: n }) {
		let r = e, a = n, c = d().proxy.$q, l = D(null), u = Q(() => parseInt(r.min, 10)), f = Q(() => parseInt(r.max, 10)), p = Q(() => r.boundaryLinks ?? r.input), m = Q(() => r.boundaryNumbers ?? !r.input), v = Q(() => r.directionLinks ?? r.input), b = Q(() => r.ellipses ?? !r.input);
		function x(e) {
			let t = parseInt(e, 10);
			if (r.disable || !Number.isFinite(t)) return;
			let n = f.value <= u.value ? u.value : Math.min(f.value, Math.max(u.value, t));
			r.modelValue !== n && a("update:modelValue", n);
		}
		t({
			set: x,
			setByOffset: (e) => x(r.modelValue + e)
		}), U([u, f], () => x(r.modelValue)), U(() => [r.modelValue, r.disable], () => {
			l.value?.contains(document.activeElement) && g(() => {
				let e = document.activeElement;
				(!l.value?.contains(e) || e.disabled) && l.value?.querySelector("[aria-current=\"page\"]")?.focus();
			});
		});
		let S = Q(() => {
			let e = parseInt(r.maxPages, 10), t = {
				from: u.value,
				to: f.value
			}, n = Math.max(e, 1 + (b.value ? 2 : 0) + (m.value ? 2 : 0));
			return !e || n >= f.value - u.value + 1 || (n = 1 + Math.floor(n / 2) * 2, t.from = Math.max(u.value, Math.min(f.value - n + 1, r.modelValue - Math.floor(n / 2))), t.to = Math.min(f.value, t.from + n - 1), m.value && (t.boundaryStart = !0, t.from++), b.value && t.from > u.value + +!!m.value && (t.ellipsisStart = !0, t.from++), m.value && (t.boundaryEnd = !0, t.to--), b.value && t.to < f.value - +!!m.value && (t.ellipsisEnd = !0, t.to--)), t;
		}), C = (e) => c.lang.formatNumber?.(String(e)) ?? String(e), T = Q(() => {
			let { from: e, to: t, boundaryStart: n, boundaryEnd: i, ellipsisStart: a, ellipsisEnd: o } = S.value, s = c.lang.pagination, l = [
				"first",
				"prev",
				"next",
				"last"
			].map((e) => r[`icon${e[0].toUpperCase()}${e.slice(1)}`] || c.iconSet.pagination[e]);
			c.lang.rtl && l.reverse();
			let d = r.modelValue <= u.value, m = r.modelValue >= f.value, h = (e, t, n, r, i) => ({
				key: e,
				page: t,
				icon: n,
				ariaLabel: r,
				disable: i
			}), g = (e, t) => ({
				key: e,
				page: t,
				label: C(t),
				ariaLabel: C(t),
				active: t === r.modelValue
			}), _ = (e, t) => ({
				key: e,
				page: t,
				icon: "more_horiz",
				ariaLabel: C(t)
			}), y = [];
			if (p.value && y.push(h("bls", u.value, l[0], s.first, d)), v.value && y.push(h("bdp", r.modelValue - 1, l[1], s.prev, d)), r.input) y.push({
				key: "input",
				input: !0
			});
			else {
				n && y.push(g("bns", u.value)), a && y.push(_("bes", e - 1));
				for (let n = e; n <= t; n++) y.push(g(`bpg${n}`, n));
				o && y.push(_("bee", t + 1)), i && y.push(g("bne", f.value));
			}
			return v.value && y.push(h("bdn", r.modelValue + 1, l[2], s.next, m)), p.value && y.push(h("ble", f.value, l[3], s.last, m)), y;
		}), E = Q(() => [
			"flat",
			"outline",
			"push",
			"unelevated"
		].find((e) => r[e]) ?? "flat"), k = Q(() => r.activeColor || r.color), A = Q(() => r.size ? [
			"xs",
			"sm",
			"md",
			"lg",
			"xl"
		].includes(r.size) ? `icon-${r.size}` : r.size : "icon"), j = Q(() => {
			let e = String(f.value).length;
			return e > 2 ? { minWidth: `calc(${e}ch + 0.75rem)` } : void 0;
		}), M = {
			none: 0,
			xs: 4,
			sm: 8,
			md: 16,
			lg: 24,
			xl: 32
		}, N = Q(() => r.gutter in M ? `${M[r.gutter]}px` : r.gutter), P = D(""), F = Q(() => `${r.modelValue} / ${f.value}`);
		function I() {
			x(P.value), P.value = "", c.platform.is.mobile && document.activeElement.blur();
		}
		return (t, n) => (w(), o("nav", {
			ref_key: "root",
			ref: l,
			"data-slot": "pagination",
			"aria-label": L(c).lang.pagination.label,
			"aria-disabled": e.disable || void 0,
			class: "sk:flex sk:max-w-full sk:min-w-0"
		}, [s("ul", {
			"data-slot": "pagination-content",
			class: "sk:m-0 sk:flex sk:min-w-0 sk:list-none sk:flex-wrap sk:items-center sk:gap-0.5 sk:p-0",
			style: y({ gap: N.value })
		}, [(w(!0), o(Z, null, O(T.value, (t) => (w(), o("li", {
			key: t.key,
			"data-slot": "pagination-item",
			class: "sk:flex"
		}, [t.input ? te((w(), o("input", {
			key: 0,
			"onUpdate:modelValue": n[0] ||= (e) => P.value = e,
			type: "number",
			"data-slot": "pagination-input",
			min: u.value,
			max: f.value,
			placeholder: F.value,
			"aria-label": L(c).lang.pagination.label,
			disabled: e.disable,
			class: _([
				"sk:m-0 sk:box-content sk:h-7.5 sk:appearance-none sk:rounded-lg sk:border sk:border-solid sk:border-input",
				"sk:bg-transparent sk:px-1.5 sk:py-0 sk:text-center sk:text-sm sk:text-foreground sk:tabular-nums",
				"sk:outline-none sk:placeholder:text-muted-foreground sk:dark:bg-input/30",
				"sk:[appearance:textfield] sk:[&::-webkit-inner-spin-button]:appearance-none",
				"sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50",
				"sk:disabled:cursor-not-allowed! sk:disabled:opacity-50!",
				e.inputClass
			]),
			style: y([{ width: `${F.value.length + 1}ch` }, e.inputStyle]),
			onKeyup: G(I, ["enter"]),
			onBlur: I
		}, null, 46, ad)), [[V, P.value]]) : (w(), i(ln, h({
			key: 1,
			ref_for: !0
		}, {
			...function(e) {
				if (!e) {
					let e = r.color ? "default" : "secondary";
					return {
						variant: {
							flat: "ghost",
							outline: "outline"
						}[E.value] ?? e,
						color: r.color,
						textColor: r.textColor
					};
				}
				let t = k.value || E.value !== "flat" ? "default" : "outline", n = {
					flat: "ghost",
					outline: "outline",
					push: "default",
					unelevated: "default"
				}[r.activeDesign];
				return {
					variant: n ?? t,
					color: k.value,
					textColor: r.activeTextColor || r.textColor,
					class: n === "ghost" ? "sk:bg-muted" : void 0
				};
			}(t.active),
			...function(e) {
				if (!r.toFn) return { onClick: () => x(e) };
				let t = r.toFn(e);
				return { href: typeof t == "string" ? t : t?.path };
			}(t.page)
		}, {
			label: t.label,
			icon: t.icon,
			size: A.value,
			padding: e.padding,
			round: e.round,
			rounded: e.rounded,
			disable: e.disable || t.disable,
			"aria-label": t.ariaLabel,
			"aria-current": t.active ? "page" : void 0,
			style: t.label ? j.value : void 0,
			class: "sk:tabular-nums"
		}), null, 16, [
			"label",
			"icon",
			"size",
			"padding",
			"round",
			"rounded",
			"disable",
			"aria-label",
			"aria-current",
			"style"
		]))]))), 128))], 4)], 8, id));
	}
},
// src/popup/Popup.vue
sd = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Popup",
	setup(e, { expose: t }) {
		let n = R(), r = D(null), a = () => r.value?.currentComponent.type === "dialog", s = Q(() => {
			let e = (e) => ![
				void 0,
				null,
				!1
			].includes(n[e]);
			if (e("cover") || e("touch-position")) return;
			let [t, r] = (n.anchor || "bottom start").split(" "), [i, a] = (n.self || "top start").split(" ");
			return t === i ? r === a ? void 0 : [4, 0] : [0, 4];
		}), c = Q(() => {
			let e = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "fade" : "shadcn-menu", t = h({
				role: "dialog",
				offset: s.value,
				transitionShow: e,
				transitionHide: e,
				transitionDuration: 100,
				"data-slot": "popup",
				onBeforeShow: () => l(!0),
				onBeforeHide: () => l(!1)
			}, n);
			return a() && (t.class = _(n.class).split(" ").includes("hidden") ? "hidden" : void 0, t.style = void 0), t;
		});
		function l(e) {
			let t = r.value?.$el.parentElement;
			a() && t?.matches("button, a[href]") && (t.setAttribute("aria-haspopup", "dialog"), t.setAttribute("aria-expanded", e));
		}
		return t({
			show: (e) => r.value?.show(e),
			hide: (e) => r.value?.hide(e),
			toggle: (e) => r.value?.toggle(e)
		}), (e, t) => {
			let s = A("q-popup-proxy");
			return w(), i(s, h({
				ref_key: "popup",
				ref: r
			}, c.value), {
				default: W(() => [a() ? (w(), o("div", {
					key: 0,
					"data-slot": "popup-content",
					class: _(L(n).class),
					style: y(L(n).style)
				}, [k(e.$slots, "default")], 6)) : k(e.$slots, "default", {}, void 0, void 0, 1)]),
				_: 3
			}, 16);
		};
	}
}),
// src/progress/Progress.vue
cd = [
	"aria-valuenow",
	"data-state",
	"data-reversed",
	"data-instant",
	"data-theme"
], ld = ["data-stripe"], ud = {
	__name: "Progress",
	props: {
		value: { default: 0 },
		buffer: [Number, String],
		color: String,
		trackColor: String,
		size: String,
		reverse: Boolean,
		stripe: Boolean,
		indeterminate: Boolean,
		query: Boolean,
		rounded: {
			type: Boolean,
			default: !0
		},
		square: Boolean,
		animationSpeed: [Number, String],
		instantFeedback: Boolean,
		dark: {
			type: Boolean,
			default: null
		},
		loopback: Boolean
	},
	setup(e) {
		let t = e, n = {
			xs: "2px",
			sm: "4px",
			md: "6px",
			lg: "10px",
			xl: "14px"
		}, r = d().appContext.config.globalProperties.$q.lang, i = (e) => Math.max(0, Math.min(1, Number(e) || 0)), c = Q(() => i(t.value)), l = Q(() => t.indeterminate || t.query), u = Q(() => (t.reverse || t.query) !== (r.rtl === !0)), f = Q(() => u.value ? "sk:right-0" : "sk:left-0"), p = Q(() => t.buffer !== void 0 && t.buffer !== null), m = Q(() => ({
			fontSize: n[t.size] ?? t.size,
			"--progress-value": c.value,
			"--progress-duration": t.animationSpeed ? `${Number.parseFloat(t.animationSpeed)}ms` : void 0
		})), h = Q(() => t.trackColor ? ["sk:opacity-40", t.trackColor === "primary" ? "sk:bg-primary" : `bg-${t.trackColor}`] : null);
		return (t, n) => (w(), o("div", {
			"data-slot": "progress",
			role: "progressbar",
			"aria-valuemin": "0",
			"aria-valuemax": "1",
			"aria-valuenow": l.value ? void 0 : c.value,
			"data-state": l.value ? "indeterminate" : "determinate",
			"data-reversed": u.value ? "" : void 0,
			"data-instant": e.instantFeedback ? "" : void 0,
			"data-theme": e.dark === null ? void 0 : e.dark ? "dark" : "light",
			class: _([
				"sk:relative sk:isolate sk:h-[1em] sk:w-full sk:overflow-hidden sk:text-[4px]",
				e.rounded && !e.square && "sk:rounded-full",
				e.color && e.color !== "primary" ? `text-${e.color}` : "sk:text-primary"
			]),
			style: y(m.value)
		}, [
			s("div", {
				"data-slot": "progress-track",
				class: _(["sk:absolute sk:inset-0", !p.value && h.value || "sk:bg-muted"]),
				"aria-hidden": "true"
			}, null, 2),
			p.value && !l.value ? (w(), o("div", {
				key: 0,
				"data-slot": "progress-buffer",
				class: _([
					"sk:absolute sk:inset-y-0",
					f.value,
					h.value || "sk:bg-current sk:opacity-25"
				]),
				style: y({ width: `${i(e.buffer) * 100}%` }),
				"aria-hidden": "true"
			}, null, 6)) : a("", !0),
			s("div", {
				"data-slot": "progress-indicator",
				"data-stripe": e.stripe && !l.value ? "" : void 0,
				class: _(["sk:absolute sk:inset-y-0 sk:bg-current", f.value]),
				"aria-hidden": "true"
			}, null, 10, ld),
			k(t.$slots, "default")
		], 14, cd));
	}
},
// src/questionnaire/Questionnaire.vue
dd = {
	"data-slot": "questionnaire",
	class: "sk:w-full sk:min-w-0"
}, ef = [
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext",
	"aria-label"
], tf = ["aria-invalid", "aria-describedby"], nf = ["id"], rf = {
	"data-slot": "questionnaire-choices",
	class: "sk:grid sk:min-w-0 sk:grid-cols-[minmax(0,1fr)] sk:gap-2"
}, af = [
	"type",
	"name",
	"checked",
	"disabled",
	"aria-invalid",
	"aria-keyshortcuts",
	"onChange"
], of = {
	key: 0,
	class: "sk:size-3.5",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.5",
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, sf = {
	key: 1,
	class: "sk:size-2 sk:rounded-full sk:bg-current"
}, cf = { class: "sk:flex sk:min-w-0 sk:flex-1 sk:flex-col sk:gap-0.5 sk:leading-snug sk:wrap-anywhere" }, lf = { class: "sk:font-medium" }, uf = {
	key: 0,
	class: "sk:text-muted-foreground"
}, df = {
	key: 0,
	"data-slot": "questionnaire-choice-shortcut",
	"aria-hidden": "true",
	class: "sk:pointer-events-none sk:flex sk:size-5 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-md sk:border sk:border-input sk:bg-background sk:font-mono sk:text-[0.625rem] sk:leading-none sk:font-medium sk:text-muted-foreground"
}, ep = [
	"value",
	"disabled",
	"aria-label",
	"placeholder",
	"aria-invalid",
	"aria-describedby"
], tp = ["id"], np = {
	"data-slot": "questionnaire-actions",
	class: "sk:grid sk:w-full sk:grid-cols-[minmax(0,1fr)_auto_auto] sk:items-center sk:gap-2"
}, rp = "sk:pointer-events-none sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:border sk:transition-colors", ip = {
	__name: "Questionnaire",
	props: {
		questions: {
			type: Array,
			default: () => []
		},
		modelValue: {
			type: Object,
			default: () => ({})
		},
		shortcuts: Boolean,
		disable: Boolean,
		previousLabel: {
			type: String,
			default: "Previous"
		},
		skipLabel: {
			type: String,
			default: "Skip"
		},
		nextLabel: {
			type: String,
			default: "Next"
		},
		submitLabel: {
			type: String,
			default: "Submit"
		},
		progressLabel: {
			type: String,
			default: "Question {current} of {total}"
		},
		errorMessage: {
			type: String,
			default: "Please answer this question."
		},
		loopback: Boolean
	},
	emits: ["update:modelValue", "submit"],
	setup(e, { emit: t }) {
		let n = e, r = t, c = z(), l = D(null), u = D(0), d = D(!1), f = Q(() => Math.max(0, Math.min(u.value, n.questions.length - 1))), p = Q(() => n.questions[f.value]), m = Q(() => f.value === n.questions.length - 1), h = Q(() => n.modelValue?.[p.value?.name] ?? {
			choices: [],
			text: ""
		}), v = Q(() => n.progressLabel.replace("{current}", f.value + 1).replace("{total}", n.questions.length)), y = Q(() => d.value && !x(p.value)), b = Q(() => [p.value.description && `${c}-description`, y.value && `${c}-error`].filter(Boolean).join(" ") || void 0);
		function x(e) {
			let t = n.modelValue?.[e.name];
			return !!t && (t.choices.length > 0 || t.text.trim() !== "");
		}
		function S(e, t) {
			let i = {
				...n.modelValue,
				[p.value.name]: {
					choices: e,
					text: t
				}
			};
			!e.length && !t && delete i[p.value.name], r("update:modelValue", i);
		}
		function C(e) {
			if (n.disable) return;
			if (!p.value.multiple) return S([e], "");
			let { choices: t, text: r } = h.value;
			S(t.includes(e) ? t.filter((t) => t !== e) : [...t, e].sort((e, t) => e - t), r);
		}
		async function T(e) {
			u.value = e, await g(), l.value?.focus();
		}
		async function E(e) {
			u.value = e, d.value = !0, await g(), l.value?.querySelector("input")?.focus();
		}
		function A(e) {
			d.value = !1, T(e);
		}
		function j(e) {
			let t = n.questions.findIndex((t) => t.required && t.name !== e && !x(t));
			if (t > -1) return E(t);
			d.value = !1, r("submit");
		}
		function M() {
			if (!n.disable) {
				if (p.value.required && !x(p.value)) return E(f.value);
				m.value ? j() : A(f.value + 1);
			}
		}
		function N() {
			let { name: e } = p.value;
			S([], ""), m.value ? j(e) : A(f.value + 1);
		}
		function F(e) {
			if (!n.shortcuts || e.altKey || e.ctrlKey || e.metaKey || e.repeat || e.target.matches("input:not([type=\"radio\"], [type=\"checkbox\"])") || !/^[1-9]$/.test(e.key)) return;
			let t = Number(e.key) - 1;
			t >= p.value.options.length || (e.preventDefault(), e.stopPropagation(), C(t), l.value.querySelectorAll("input")[t].focus());
		}
		return (t, n) => (w(), o("div", dd, [p.value ? (w(), o("form", {
			key: 0,
			"data-slot": "questionnaire-form",
			class: "sk:flex sk:flex-col sk:gap-4",
			novalidate: "",
			onSubmit: K(M, ["stop", "prevent"]),
			onKeydown: F
		}, [
			s("div", {
				"data-slot": "questionnaire-progress",
				role: "progressbar",
				"aria-valuemin": "1",
				"aria-valuemax": e.questions.length,
				"aria-valuenow": f.value + 1,
				"aria-valuetext": v.value,
				"aria-label": v.value,
				class: "sk:w-fit sk:text-xs sk:font-medium sk:text-muted-foreground sk:tabular-nums"
			}, P(v.value), 9, ef),
			(w(), o("fieldset", {
				key: p.value.name,
				ref_key: "item",
				ref: l,
				"data-slot": "questionnaire-item",
				tabindex: "-1",
				"aria-invalid": y.value || void 0,
				"aria-describedby": b.value
			}, [
				s("legend", {
					"data-slot": "questionnaire-title",
					class: _(["sk:text-base sk:leading-snug sk:font-medium sk:text-pretty", p.value.description ? "sk:mb-1" : "sk:mb-4"])
				}, P(p.value.title), 3),
				p.value.description ? (w(), o("p", {
					key: 0,
					id: `${L(c)}-description`,
					"data-slot": "questionnaire-description",
					class: "sk:mb-4 sk:text-sm sk:text-pretty sk:text-muted-foreground"
				}, P(p.value.description), 9, nf)) : a("", !0),
				s("div", rf, [(w(!0), o(Z, null, O(p.value.options, (t, r) => (w(), o("label", {
					key: r,
					"data-slot": "questionnaire-choice",
					class: _([
						"sk:relative sk:flex sk:min-h-11 sk:min-w-0 sk:items-start sk:gap-2.5 sk:rounded-lg sk:border",
						"sk:px-3 sk:py-2.5 sk:text-sm sk:text-start sk:transition-colors sk:select-none",
						"sk:has-[>input:focus-visible]:ring-3 sk:has-[>input:focus-visible]:ring-ring/50",
						y.value ? "sk:border-destructive" : ["sk:has-[>input:focus-visible]:border-ring", h.value.choices.includes(r) ? "sk:border-primary/40" : "sk:border-input"],
						h.value.choices.includes(r) ? "sk:bg-muted" : ["sk:dark:bg-input/20", !e.disable && "sk:hover:bg-muted/50"],
						e.disable ? "sk:cursor-not-allowed sk:opacity-50" : "sk:cursor-pointer"
					])
				}, [
					s("input", {
						type: p.value.multiple ? "checkbox" : "radio",
						name: `${L(c)}-${f.value}`,
						checked: h.value.choices.includes(r),
						disabled: e.disable,
						"aria-invalid": y.value || void 0,
						"aria-keyshortcuts": e.shortcuts && r < 9 ? r + 1 : void 0,
						class: "sk:sr-only sk:opacity-0!",
						onChange: (e) => C(r)
					}, null, 40, af),
					s("span", {
						"data-slot": "questionnaire-choice-indicator",
						"aria-hidden": "true",
						class: _([
							rp,
							t.description ? "sk:translate-y-0.5" : "sk:translate-y-px",
							p.value.multiple ? "sk:rounded-[4px]" : "sk:rounded-full",
							h.value.choices.includes(r) ? "sk:border-primary sk:bg-primary sk:text-primary-foreground" : "sk:border-input sk:dark:bg-input/30"
						])
					}, [h.value.choices.includes(r) ? (w(), o(Z, { key: 0 }, [p.value.multiple ? (w(), o("svg", of, [...n[2] ||= [s("path", { d: "M20 6 9 17l-5-5" }, null, -1)]])) : (w(), o("span", sf))], 64)) : a("", !0)], 2),
					s("span", cf, [s("span", lf, P(t.label), 1), t.description ? (w(), o("span", uf, P(t.description), 1)) : a("", !0)]),
					e.shortcuts && r < 9 ? (w(), o("kbd", df, P(r + 1), 1)) : a("", !0)
				], 2))), 128)), p.value.input ? (w(), o("input", {
					key: 0,
					"data-slot": "questionnaire-input",
					type: "text",
					value: h.value.text,
					disabled: e.disable,
					"aria-label": p.value.input,
					placeholder: p.value.input,
					"aria-invalid": y.value || void 0,
					"aria-describedby": y.value ? `${L(c)}-error` : void 0,
					class: _([
						"sk:min-h-8 sk:w-full sk:min-w-0 sk:rounded-lg sk:border sk:px-2.5 sk:py-1 sk:text-base sk:md:text-sm",
						"sk:max-sm:min-h-11 sk:outline-none sk:transition-[color,box-shadow] sk:dark:bg-input/30",
						"sk:placeholder:text-muted-foreground sk:focus-visible:ring-3",
						"sk:disabled:cursor-not-allowed sk:disabled:opacity-50!",
						y.value ? "sk:border-destructive sk:focus-visible:ring-destructive/20" : "sk:border-input sk:focus-visible:border-ring sk:focus-visible:ring-ring/50"
					]),
					onInput: n[0] ||= (e) => function(e) {
						S(p.value.multiple || !e ? h.value.choices : [], e);
					}(e.target.value)
				}, null, 42, ep)) : a("", !0)]),
				y.value ? (w(), o("p", {
					key: 1,
					id: `${L(c)}-error`,
					"data-slot": "questionnaire-error",
					role: "alert",
					class: "sk:mt-2 sk:text-sm sk:text-destructive"
				}, P(e.errorMessage), 9, tp)) : a("", !0)
			], 8, tf)),
			s("div", np, [
				f.value > 0 ? (w(), i(ln, {
					key: 0,
					variant: "outline",
					label: e.previousLabel,
					disable: e.disable,
					class: "sk:col-start-1 sk:row-start-1 sk:justify-self-start sk:max-sm:min-h-11",
					onClick: n[1] ||= (e) => A(f.value - 1)
				}, null, 8, ["label", "disable"])) : a("", !0),
				p.value.required ? a("", !0) : (w(), i(ln, {
					key: 1,
					variant: "outline",
					label: e.skipLabel,
					disable: e.disable,
					class: "sk:col-start-2 sk:row-start-1 sk:max-sm:min-h-11",
					onClick: N
				}, null, 8, ["label", "disable"])),
				(w(), i(ln, {
					key: m.value ? "submit" : "next",
					type: "submit",
					color: "primary",
					label: m.value ? e.submitLabel : e.nextLabel,
					disable: e.disable,
					class: "sk:col-start-3 sk:row-start-1 sk:max-sm:min-h-11"
				}, null, 8, ["label", "disable"]))
			])
		], 32)) : a("", !0), k(t.$slots, "default")]));
	}
},
// src/radio/Radio.vue
ap = [
	"aria-disabled",
	"aria-required",
	"aria-invalid",
	"aria-describedby"
], op = [
	"aria-checked",
	"aria-disabled",
	"data-state",
	"data-disabled",
	"tabindex",
	"onClick",
	"onKeydown",
	"onKeyup"
], sp = {
	key: 0,
	"data-slot": "radio-group-indicator",
	class: "sk:size-1/2 sk:rounded-full sk:bg-current"
}, cp = ["name", "value"], lp = { class: "q-radio__label sk:min-w-0 sk:text-sm sk:font-medium sk:empty:hidden" }, up = ["id"], dp = "sk:border-primary sk:bg-primary sk:text-primary-foreground", em = {
	__name: "Radio",
	props: {
		modelValue: { default: null },
		options: {
			type: Array,
			default: () => []
		},
		optionValue: [Function, String],
		optionLabel: [Function, String],
		optionDisable: [Function, String],
		name: String,
		color: String,
		keepColor: Boolean,
		size: String,
		dense: Boolean,
		leftLabel: Boolean,
		inline: Boolean,
		disable: Boolean,
		required: Boolean,
		error: {
			type: Boolean,
			default: null
		},
		errorMessage: String,
		type: String,
		dark: {
			type: Boolean,
			default: null
		},
		loopback: Boolean
	},
	emits: [
		"update:modelValue",
		"update:model-value",
		"focus",
		"blur"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, c = {
			xs: "12px",
			sm: "14px",
			md: "16px",
			lg: "20px",
			xl: "24px"
		}, u = D(null), d = z(), f = (e, t, n) => typeof t == "function" ? t(e) : e[t ?? n], p = Q(() => n.options.map((e) => {
			let t = f(e, n.optionValue, "value"), r = F(t) === F(n.modelValue), i = e.size ?? n.size;
			return {
				option: e,
				value: t,
				checked: r,
				label: f(e, n.optionLabel, "label"),
				disable: n.disable || !!f(e, n.optionDisable, "disable"),
				leftLabel: e.leftLabel ?? n.leftLabel,
				name: e.name ?? n.name,
				icon: r ? e.checkedIcon : e.uncheckedIcon,
				color: function(e, t, r) {
					let i = e && e !== "primary";
					return t ? i ? `sk:border-transparent bg-${e} text-white` : dp : i && r ? `sk:border-current text-${e}` : ["sk:dark:bg-input/30", n.error ? "sk:border-destructive" : "sk:border-input"];
				}(e.color ?? n.color, r, e.keepColor ?? n.keepColor),
				size: i && (c[i] ?? `calc(${i} / 2)`)
			};
		})), m = Q(() => {
			let e = p.value.findIndex((e) => e.checked && !e.disable);
			return e > -1 ? e : p.value.findIndex((e) => !e.disable);
		});
		function g(e) {
			!e.disable && !e.checked && r("update:modelValue", e.value);
		}
		function v(e, t) {
			u.value.contains(t.relatedTarget) || r(e, t);
		}
		return (t, n) => {
			let r = A("q-icon");
			return w(), o("div", {
				ref_key: "root",
				ref: u,
				"data-slot": "radio-group",
				role: "radiogroup",
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? L(d) : void 0,
				class: _([
					"sk:flex",
					e.inline ? "sk:flex-wrap sk:items-center" : "sk:flex-col sk:items-start",
					e.inline ? e.dense ? "sk:gap-x-3 sk:gap-y-1.5" : "sk:gap-x-4 sk:gap-y-3" : e.dense ? "sk:gap-1" : "sk:gap-2"
				]),
				onFocusin: n[1] ||= (e) => v("focus", e),
				onFocusout: n[2] ||= (e) => v("blur", e)
			}, [(w(!0), o(Z, null, O(p.value, (e, c) => (w(), o("div", {
				key: c,
				"data-slot": "radio-group-item",
				role: "radio",
				"aria-checked": e.checked,
				"aria-disabled": e.disable || void 0,
				"data-state": e.checked ? "checked" : "unchecked",
				"data-disabled": e.disable ? "" : void 0,
				tabindex: c === m.value ? 0 : -1,
				class: _([
					"sk:group/radio sk:inline-flex sk:max-w-full sk:items-center sk:gap-2 sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				]),
				onClick: K((t) => g(e), ["stop"]),
				onKeydown: [(e) => function(e, t) {
					if (e.altKey || e.ctrlKey || e.metaKey) return;
					let n = {
						ArrowUp: -1,
						ArrowLeft: -1,
						ArrowDown: 1,
						ArrowRight: 1
					}[e.key];
					if (!n) return;
					e.preventDefault(), e.stopPropagation(), ["ArrowLeft", "ArrowRight"].includes(e.key) && getComputedStyle(u.value).direction === "rtl" && (n = -n);
					let r = p.value.length, i = t;
					do
						i = (i + n + r) % r;
					while (i !== t && p.value[i].disable);
					i !== t && (u.value.querySelectorAll("[data-slot=\"radio-group-item\"]")[i].focus(), g(p.value[i]));
				}(e, c), n[0] ||= G(K(() => {}, ["prevent", "stop"]), ["enter", "space"])],
				onKeyup: G(K((t) => g(e), ["stop"]), ["enter", "space"])
			}, [
				e.icon ? (w(), i(r, {
					key: 0,
					name: e.icon,
					class: _(["sk:rounded-full sk:text-xl sk:group-focus-visible/radio:ring-3 sk:group-focus-visible/radio:ring-ring/50", e.color]),
					style: y(e.size && { fontSize: e.size }),
					"aria-hidden": "true"
				}, null, 8, [
					"name",
					"class",
					"style"
				])) : (w(), o("span", {
					key: 1,
					"data-slot": "radio-group-circle",
					class: _([
						"sk:box-border sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-full sk:border",
						"sk:transition-colors sk:group-focus-visible/radio:border-ring",
						"sk:group-focus-visible/radio:ring-3 sk:group-focus-visible/radio:ring-ring/50",
						e.color
					]),
					style: y(e.size && {
						width: e.size,
						height: e.size
					}),
					"aria-hidden": "true"
				}, [e.checked ? (w(), o("span", sp)) : a("", !0)], 6)),
				e.name && e.checked && !e.disable ? (w(), o("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: e.value
				}, null, 8, cp)) : a("", !0),
				s("span", lp, [t.$slots[`label-${c}`] ? k(t.$slots, `label-${c}`, h({ ref_for: !0 }, e.option), void 0, void 0, 0) : k(t.$slots, "label", h({ ref_for: !0 }, e.option), () => [l(P(e.label), 1)], void 0, 1)])
			], 42, op))), 128)), e.error && e.errorMessage ? (w(), o("div", {
				key: 0,
				id: L(d),
				role: "alert",
				class: "sk:basis-full sk:text-sm sk:text-destructive"
			}, P(e.errorMessage), 9, up)) : a("", !0)], 42, ap);
		};
	}
},
// src/select/Select.vue
tm = {
	key: 1,
	class: "sk:truncate"
}, nm = {
	key: 2,
	class: "sk:truncate sk:text-muted-foreground"
}, rm = [
	"value",
	"placeholder",
	"disabled",
	"readonly"
], im = [
	"name",
	"value",
	"disabled"
], am = [
	"id",
	"aria-label",
	"aria-multiselectable"
], om = [
	"id",
	"aria-selected",
	"aria-disabled",
	"onMousemove",
	"onClick"
], sm = {
	key: 0,
	class: "sk:absolute sk:right-2 sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, cm = {
	key: 0,
	role: "status",
	class: "sk:py-2 sk:text-center sk:text-muted-foreground"
}, lm = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Select",
	props: {
		...to,
		...no,
		modelValue: { default: null },
		options: {
			type: Array,
			default: () => []
		},
		multiple: Boolean,
		useChips: Boolean,
		clearable: Boolean,
		readonly: Boolean,
		autofocus: Boolean,
		displayValue: [String, Number],
		placeholder: String,
		for: String,
		name: String,
		tabindex: {
			type: [String, Number],
			default: 0
		},
		popupContentClass: [
			String,
			Array,
			Object
		],
		popupContentStyle: [
			String,
			Array,
			Object
		],
		hideDropdownIcon: Boolean,
		dropdownIcon: String,
		hideSelected: Boolean,
		useInput: Boolean,
		newValueMode: String,
		inputClass: [
			String,
			Array,
			Object
		],
		inputStyle: [
			String,
			Array,
			Object
		],
		optionsDense: Boolean,
		optionsDark: {
			type: Boolean,
			default: null
		},
		optionsCover: Boolean,
		menuShrink: Boolean,
		fillInput: Boolean,
		inputDebounce: [String, Number]
	},
	emits: [
		"update:modelValue",
		"popup-show",
		"popup-hide",
		"clear",
		"filter",
		"input-value"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, d = n, p = R(), m = Q(() => {
			let { class: e, style: t, ...n } = p;
			return n;
		}), b = D(null), S = D(null), C = D(!1), T = (e) => b.value = e, E = D(-1), M = z(), N = B(), F = Q(() => Object.keys(N).filter((e) => e !== "default")), I = Q(() => r.for || M), ee = z(), V = (e) => typeof e == "object" && e ? e.value : e, H = (e) => String((typeof e == "object" && e ? e.label : e) ?? ""), te = (e) => !!e?.disable, G = Q(() => r.multiple ? Array.isArray(r.modelValue) ? r.modelValue : [] : r.modelValue === null || r.modelValue === void 0 ? [] : [r.modelValue]), q = Q(() => new Set(G.value.map(V))), ne = Q(() => String(r.displayValue ?? G.value.map(H).join(", "))), J = Q(() => !r.disable && !r.readonly), Y = D(null), re = Q(() => r.multiple ? "" : ne.value), X = Q(() => {
			let e = Y.value?.toLocaleLowerCase();
			return e ? r.options.filter((t) => H(t).toLocaleLowerCase().includes(e)) : r.options;
		}), ie = Q(() => C.value && (X.value.length > 0 || r.useInput && !r.newValueMode));
		function ae() {
			J.value && !C.value && (r.options.length || r.useInput) && (E.value = X.value.findIndex((e) => q.value.has(V(e))), C.value = !0);
		}
		function oe() {
			C.value = !1;
		}
		U(ie, (e) => d(e ? "popup-show" : "popup-hide")), U([ie, E], async () => {
			await g(), ie.value && S.value?.children[E.value]?.scrollIntoView({ block: "nearest" });
		}), U(() => r.options.length, (e) => {
			!e && !r.useInput && oe();
		}), U(() => X.value.map(H).join("\n"), () => {
			Y.value ? se() : E.value >= X.value.length && (E.value = -1);
		});
		function se() {
			E.value = -1, r.newValueMode || rt(0, 1);
		}
		function ce(e) {
			Y.value = e.target.value, ae(), Y.value ? se() : E.value = -1, d("input-value", Y.value);
		}
		function le() {
			if (Y.value === null) return;
			let e = Y.value !== re.value;
			Y.value = null, e && d("input-value", re.value);
		}
		function ue(e) {
			C.value = e, !e && !r.newValueMode && le();
		}
		function de() {
			r.useInput && (oe(), le());
		}
		function et(e) {
			if (te(e)) return;
			let t = q.value.has(V(e));
			r.multiple ? d("update:modelValue", t ? tt(e) : [...G.value, e]) : (Y.value = null, t || d("update:modelValue", e), oe());
		}
		function tt(e) {
			return G.value.filter((t) => V(t) !== V(e));
		}
		function $() {
			Y.value = null, d("update:modelValue", null), d("clear", r.modelValue), b.value?.focus();
		}
		function nt(e) {
			if (!e.target.closest("[data-slot=input-addon], [data-slot=input-clear], [data-slot=chip-remove]")) {
				if (b.value?.focus(), !r.useInput) return C.value ? oe() : ae();
				if (C.value && e.target.closest("[data-slot=select-indicator]")) return oe();
				C.value || (ae(), Y.value === null && b.value?.select());
			}
		}
		function rt(e, t) {
			for (let n = e; n >= 0 && n < X.value.length; n += t) if (!te(X.value[n])) {
				E.value = n;
				return;
			}
		}
		let it = Q(() => ({
			"data-slot": "select-trigger",
			"data-control": "",
			role: "combobox",
			"aria-haspopup": "listbox",
			"aria-label": r.label,
			"aria-expanded": ie.value,
			"aria-controls": ie.value ? ee : void 0,
			"aria-activedescendant": ie.value && E.value >= 0 ? `${ee}-${E.value}` : void 0,
			"aria-required": r.required || void 0,
			"aria-invalid": r.error || void 0,
			"aria-disabled": r.disable || void 0,
			"aria-readonly": r.readonly || void 0,
			"aria-describedby": r.error || r.hint ? `${I.value}-description` : void 0,
			"data-autofocus": r.autofocus || void 0,
			...m.value,
			id: I.value,
			tabindex: r.disable ? -1 : r.tabindex
		})), at = "", ot;
		function st(e) {
			if (!J.value || e.ctrlKey || e.metaKey || e.isComposing) return;
			let t = X.value.length - 1;
			if (e.key === "Tab") return Y.value && !r.multiple && !e.shiftKey && ct(), oe();
			if (e.key === "ArrowDown") C.value && !e.altKey ? rt(E.value + 1, 1) : ae();
			else if (e.key === "ArrowUp") C.value ? e.altKey ? oe() : rt(E.value < 0 ? t : E.value - 1, -1) : ae();
			else if (r.useInput) {
				if (e.key === "Enter") C.value || Y.value ? ct() : ae();
				else if (e.key === "Backspace" && !Y.value && r.multiple && (r.useChips || r.clearable)) {
					G.value.length && d("update:modelValue", G.value.slice(0, -1));
					return;
				} else return;
			} else if (e.key === "Home" && C.value) rt(0, 1);
			else if (e.key === "End" && C.value) rt(t, -1);
			else if (e.key === "Enter" || e.key === " " && !at) C.value ? E.value >= 0 && et(r.options[E.value]) : ae();
			else if (e.key.length === 1 && !e.altKey) {
				let t = e.key;
				clearTimeout(ot), ot = setTimeout(() => at = "", 500), at += t.toLocaleLowerCase();
				let n = (e) => !te(e) && H(e).toLocaleLowerCase().startsWith(at), i = at.length === 1 ? E.value + 1 : Math.max(E.value, 0), a = r.options.findIndex((e, t) => t >= i && n(e));
				ae();
				let o = a >= 0 ? a : r.options.findIndex(n);
				o >= 0 && (E.value = o);
			} else return;
			e.preventDefault();
		}
		function ct() {
			E.value >= 0 ? et(X.value[E.value]) : Y.value && r.newValueMode && function() {
				let e = Y.value;
				Y.value = null, d("update:modelValue", r.multiple ? [...G.value, e] : e), r.multiple || oe();
			}();
		}
		return t({
			focus: () => b.value?.focus(),
			blur: () => b.value?.blur(),
			showPopup: ae,
			hidePopup: oe
		}), x(() => {
			r.autofocus && b.value?.focus();
		}), (t, n) => {
			let m = A("q-icon"), g = A("q-menu");
			return w(), i(as, h(L(ro)(r), {
				for: I.value,
				"control-id": I.value,
				"show-clear": e.clearable && G.value.length > 0 && J.value,
				class: L(p).class,
				style: L(p).style,
				onClear: $,
				onBoxClick: nt
			}), c({
				control: W(() => [(w(), i(j(e.useInput ? "span" : "div"), h({ ref: e.useInput ? void 0 : T }, e.useInput ? {} : it.value, {
					class: [
						"sk:flex sk:min-h-5 sk:min-w-8 sk:flex-1 sk:items-center sk:outline-none",
						e.useInput ? "sk:flex-wrap sk:gap-1" : "sk:select-none",
						e.useInput && e.multiple && "sk:py-1",
						J.value && !e.useInput && "sk:cursor-pointer"
					],
					onKeydown: st
				}), {
					default: W(() => [e.useChips && G.value.length && !e.hideSelected ? (w(), o("span", {
						key: 0,
						class: _(e.useInput ? "sk:contents" : "sk:flex sk:flex-wrap sk:gap-1 sk:py-1"),
						onMousedown: n[0] ||= (t) => e.useInput && t.preventDefault()
					}, [(w(!0), o(Z, null, O(G.value, (t) => (w(), o("span", {
						key: V(t),
						class: "sk:inline-flex sk:items-center sk:gap-1 sk:rounded-sm sk:bg-secondary sk:px-1.5 sk:py-0.5 sk:text-xs sk:font-medium sk:text-secondary-foreground"
					}, [s("span", null, P(H(t)), 1), J.value ? (w(), i(m, {
						key: 0,
						name: "cancel",
						"data-slot": "chip-remove",
						class: "sk:cursor-pointer sk:opacity-60 sk:hover:opacity-100",
						onClick: (n) => d("update:modelValue", e.multiple ? tt(t) : null)
					}, null, 8, ["onClick"])) : a("", !0)]))), 128))], 34)) : ne.value && !e.hideSelected && (e.multiple || !e.useInput) ? (w(), o("span", tm, P(ne.value), 1)) : e.placeholder && !e.useInput ? (w(), o("span", nm, P(e.placeholder), 1)) : a("", !0), e.useInput ? (w(), o("input", h({
						key: 3,
						ref: T
					}, it.value, {
						type: "text",
						autocomplete: "off",
						"aria-autocomplete": "list",
						value: Y.value ?? re.value,
						placeholder: G.value.length ? void 0 : e.placeholder,
						disabled: t.disable,
						readonly: e.readonly,
						class: ["sk:min-w-8 sk:flex-1 sk:basis-0 sk:text-ellipsis sk:placeholder:text-muted-foreground", e.inputClass],
						style: e.inputStyle,
						onInput: ce,
						onBlur: de
					}), null, 16, rm)) : a("", !0)]),
					_: 1
				}, 16, ["class"])), e.name ? (w(), o("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: ne.value,
					disabled: t.disable
				}, null, 8, im)) : a("", !0)]),
				default: W(() => [k(t.$slots, "default"), u(g, {
					"model-value": ie.value,
					fit: "",
					"no-parent-event": "",
					"no-focus": "",
					"no-refocus": "",
					offset: [0, 4],
					"transition-duration": 100,
					"data-slot": "popover",
					class: _([L(un), e.popupContentClass]),
					style: y(e.popupContentStyle),
					"onUpdate:modelValue": ue
				}, {
					default: W(() => [s("div", {
						id: L(ee),
						ref_key: "list",
						ref: S,
						role: "listbox",
						"aria-label": t.label,
						"aria-multiselectable": e.multiple || void 0,
						onMousedown: n[3] ||= K(() => {}, ["prevent"])
					}, [(w(!0), o(Z, null, O(X.value, (e, t) => (w(), o("div", {
						id: `${L(ee)}-${t}`,
						key: V(e),
						role: "option",
						"aria-selected": q.value.has(V(e)),
						"aria-disabled": te(e) || void 0,
						class: _([
							"sk:relative sk:flex sk:min-h-7 sk:cursor-default sk:items-center sk:rounded-md sk:py-1 sk:pr-8 sk:pl-1.5 sk:select-none",
							te(e) && "sk:opacity-50",
							t === E.value && "sk:bg-accent sk:text-accent-foreground"
						]),
						onMousemove: (n) => te(e) || (E.value = t),
						onClick: (t) => et(e)
					}, [l(P(H(e)) + " ", 1), q.value.has(V(e)) ? (w(), o("svg", sm, [...n[5] ||= [s("path", { d: "M20 6 9 17l-5-5" }, null, -1)]])) : a("", !0)], 42, om))), 128))], 40, am), X.value.length ? a("", !0) : (w(), o("div", cm, P(t.$q.lang.table.noResults), 1))]),
					_: 1
				}, 8, [
					"model-value",
					"class",
					"style"
				])]),
				_: 2
			}, [e.hideDropdownIcon ? void 0 : {
				name: "indicator",
				fn: W(() => [e.dropdownIcon ? (w(), i(m, {
					key: 0,
					name: e.dropdownIcon,
					"data-slot": "select-indicator",
					class: "sk:text-lg sk:text-muted-foreground",
					"aria-hidden": "true",
					onMousedown: n[1] ||= K(() => {}, ["prevent"])
				}, null, 8, ["name"])) : (w(), o("svg", {
					key: 1,
					"data-slot": "select-indicator",
					class: _(["sk:size-4 sk:shrink-0 sk:text-muted-foreground", J.value && "sk:cursor-pointer"]),
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"aria-hidden": "true",
					onMousedown: n[2] ||= K(() => {}, ["prevent"])
				}, [...n[4] ||= [s("path", { d: "m6 9 6 6 6-6" }, null, -1)]], 34))]),
				key: "0"
			}, O(F.value, (e) => ({
				name: e,
				fn: W((n) => [k(t.$slots, e, v(f(n || {})))])
			}))]), 1040, [
				"for",
				"control-id",
				"show-clear",
				"class",
				"style"
			]);
		};
	}
}),
// src/separator/Separator.vue
um = ["aria-orientation"], dm = {
	__name: "Separator",
	props: {
		vertical: Boolean,
		inset: [Boolean, String],
		spaced: [Boolean, String],
		color: String,
		size: String,
		dark: {
			type: Boolean,
			default: null
		}
	},
	setup(e) {
		let t = e, n = {
			xs: "2px",
			sm: "4px",
			md: "8px",
			lg: "16px",
			xl: "24px"
		}, r = {
			true: "inset",
			item: "item-inset",
			"item-thumbnail": "item-thumbnail-inset"
		}, i = Q(() => t.vertical ? "vertical" : "horizontal"), a = Q(() => t.color === "primary" ? "sk:bg-primary" : t.color ? `bg-${t.color}` : t.dark ? "sk:bg-white/10" : "sk:bg-border"), s = Q(() => {
			let e = {};
			if (t.size !== void 0 && (e[t.vertical ? "width" : "height"] = t.size), t.spaced) {
				let r = t.spaced === !0 ? n.md : n[t.spaced] ?? t.spaced;
				for (let n of t.vertical ? ["Left", "Right"] : ["Top", "Bottom"]) e[`margin${n}`] = r;
			}
			return e;
		});
		return (t, n) => (w(), o("hr", {
			"data-slot": "separator",
			class: _([
				`q-separator q-separator--${i.value}`,
				e.inset && `q-separator--${i.value}-${r[e.inset]}`,
				a.value
			]),
			style: y(s.value),
			"aria-orientation": i.value
		}, null, 14, um));
	}
},
// src/sheet/Sheet.vue
eh = ["data-swiping"], th = "input, textarea, select, canvas, [contenteditable], [role=slider], [data-no-swipe]", nh = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Sheet",
	props: {
		side: {
			type: String,
			default: "right",
			validator: (e) => [
				"left",
				"right",
				"top",
				"bottom"
			].includes(e)
		},
		persistent: Boolean,
		noSwipe: Boolean,
		transitionShow: String,
		transitionHide: String,
		transitionDuration: {
			type: [String, Number],
			default: 300
		}
	},
	setup(e) {
		let t = e, n = R(), r = d().proxy.$q, c = D(null), l = D(null), u = Q(() => {
			let { class: e, style: t, ...r } = n;
			return r;
		}), f = Q(() => [n.class].flat(1e400).some((e) => /(^|\s)hidden(\s|$)/.test(e))), p = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "fade" : void 0, m = () => document.documentElement.classList.remove("sleekpy-dialog-open"), g = () => document.documentElement.classList.add("sleekpy-dialog-open");
		S(m);
		let v = Q(() => !t.persistent && !t.noSwipe), b = Q(() => ["top", "bottom"].includes(t.side)), x = Q(() => b.value ? t.side === "bottom" ? 1 : -1 : t.side === "right" == (r.lang.rtl === !0) ? -1 : 1), C = D(0), T = D(!1), E = null, O = (e) => b.value ? e.clientY : e.clientX, j = () => b.value ? l.value.offsetHeight : l.value.offsetWidth, M = Q(() => C.value && l.value ? Math.min(1, C.value / j()) : 0), N = Q(() => {
			if (!C.value) return;
			let e = `${C.value * x.value}px`;
			return { transform: b.value ? `translateY(${e})` : `translateX(${e})` };
		});
		function P(e, t) {
			E = {
				x: e.clientX,
				y: e.clientY,
				start: O(e),
				last: O(e),
				time: t,
				speed: 0
			};
		}
		function F(e, t) {
			T.value = !0;
			let n = O(e);
			t > E.time && (E.speed = (n - E.last) * x.value / (t - E.time)), E.last = n, E.time = t, C.value = Math.max(0, (n - E.start) * x.value);
		}
		function I(e) {
			T.value && (C.value > j() * .35 || C.value > 10 && E.speed > .5) ? c.value.hide(e) : C.value = 0, z();
		}
		function z() {
			E = null, T.value = !1;
		}
		function B(e) {
			e.button === 0 && (e.currentTarget.setPointerCapture(e.pointerId), P(e, e.timeStamp));
		}
		function ee(e) {
			E && F(e, e.timeStamp);
		}
		function V(e) {
			if (!v.value || e.touches.length !== 1 || e.target.closest(th)) return z();
			P(e.touches[0], e.timeStamp);
		}
		function H(e) {
			if (!E) return;
			let t = e.touches[0];
			if (!T.value) {
				let n = t.clientX - E.x, r = t.clientY - E.y;
				if (Math.max(Math.abs(n), Math.abs(r)) < 8) return;
				let i = b.value ? Math.abs(r) > Math.abs(n) : Math.abs(n) > Math.abs(r), a = (b.value ? r : n) * x.value > 0;
				if (!e.cancelable || !i || !a || function(e) {
					for (; e && e !== l.value; e = e.parentElement) {
						let { overflowX: t, overflowY: n } = getComputedStyle(e);
						if (!/auto|scroll/.test(b.value ? n : t)) continue;
						let r = Math.abs(b.value ? e.scrollTop : e.scrollLeft), i = b.value ? e.scrollHeight - e.clientHeight : e.scrollWidth - e.clientWidth;
						if (x.value > 0 ? r > 0 : r < i - 1) return !0;
					}
					return !1;
				}(e.target)) return z();
				E.start = O(t);
			}
			e.preventDefault(), F(t, e.timeStamp);
		}
		return (t, r) => {
			let d = A("q-dialog");
			return w(), i(d, h({
				ref_key: "qRef",
				ref: c
			}, u.value, {
				"data-slot": "sheet",
				class: { hidden: f.value },
				position: e.side,
				persistent: e.persistent,
				"transition-show": e.transitionShow ?? p(),
				"transition-hide": e.transitionHide ?? p(),
				"transition-duration": e.transitionDuration,
				style: { "--sheet-progress": M.value },
				onBeforeShow: r[5] ||= (e) => C.value = 0,
				onShow: g,
				onHide: m
			}), {
				default: W(() => [s("div", {
					ref_key: "frame",
					ref: l,
					"data-slot": "sheet-frame",
					"data-swiping": T.value ? "" : void 0,
					style: y(N.value),
					onTouchstart: V,
					onTouchmove: H,
					onTouchend: r[3] ||= (e) => L(E) && I(e),
					onTouchcancel: r[4] ||= (e) => L(E) && I(e)
				}, [s("div", {
					"data-slot": "sheet-content",
					class: _(L(n).class),
					style: y(L(n).style)
				}, [k(t.$slots, "default")], 6), e.side === "bottom" && v.value ? (w(), o("div", {
					key: 0,
					"data-slot": "sheet-handle",
					"aria-hidden": "true",
					onTouchstart: r[0] ||= K(() => {}, ["stop"]),
					onPointerdown: B,
					onPointermove: ee,
					onPointerup: r[1] ||= (e) => L(E) && I(e),
					onPointercancel: r[2] ||= (e) => L(E) && I(e)
				}, null, 32)) : a("", !0)], 44, eh)]),
				_: 3
			}, 16, [
				"class",
				"position",
				"persistent",
				"transition-show",
				"transition-hide",
				"transition-duration",
				"style"
			]);
		};
	}
}),
// src/skeleton/Skeleton.vue
rh = {
	__name: "Skeleton",
	props: {
		tag: {
			type: String,
			default: "div"
		},
		type: {
			type: String,
			default: "rect"
		},
		animation: {
			type: String,
			default: "pulse"
		},
		animationSpeed: {
			type: [String, Number],
			default: 1500
		},
		square: Boolean,
		bordered: Boolean,
		dark: {
			type: Boolean,
			default: null
		},
		size: String,
		width: String,
		height: String
	},
	setup(e) {
		let t = e, n = Q(() => ({
			"--skeleton-speed": `${t.animationSpeed}ms`,
			width: t.size ?? t.width,
			height: t.size ?? t.height
		}));
		return (t, r) => (w(), i(j(e.tag), {
			"data-slot": "skeleton",
			"data-type": e.type,
			"data-animation": e.animation,
			"data-square": e.square ? "" : void 0,
			"data-bordered": e.bordered ? "" : void 0,
			"data-dark": e.dark ? "" : void 0,
			"data-sized": e.size || e.height ? "" : void 0,
			style: y(n.value)
		}, {
			default: W(() => [k(t.$slots, "default")]),
			_: 3
		}, 8, [
			"data-type",
			"data-animation",
			"data-square",
			"data-bordered",
			"data-dark",
			"data-sized",
			"style"
		]));
	}
},
// src/spinner/Spinner.vue
ih = [
	"width",
	"height",
	"stroke-width"
], ah = {
	__name: "Spinner",
	props: {
		size: {
			type: [String, Number],
			default: "1em"
		},
		color: String,
		thickness: {
			type: [Number, String],
			default: 5
		}
	},
	setup(e) {
		let t = e, n = {
			xs: "18px",
			sm: "24px",
			md: "32px",
			lg: "38px",
			xl: "46px"
		}, r = Q(() => n[t.size] ?? t.size);
		return (t, n) => (w(), o("svg", {
			"data-slot": "spinner",
			role: "status",
			"aria-label": "Loading",
			width: r.value,
			height: r.value,
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": e.thickness * .4,
			"stroke-linecap": "round",
			class: _(["sk:shrink-0 sk:animate-spin sk:align-middle sk:motion-reduce:[animation-duration:3s]", e.color && (e.color === "primary" ? "sk:text-primary" : `text-${e.color}`)])
		}, [...n[0] ||= [s("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }, null, -1)]], 10, ih));
	}
},
// src/switch/Switch.vue
oh = ["id"], sh = [
	"aria-label",
	"aria-checked",
	"aria-disabled",
	"aria-required",
	"aria-invalid",
	"aria-describedby",
	"onKeyup",
	"data-state",
	"data-disabled",
	"tabindex"
], ch = ["name", "value"], lh = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, uh = {
	key: 1,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, dh = ["id"], eg = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Switch",
	props: {
		modelValue: { default: null },
		val: {},
		trueValue: { default: !0 },
		falseValue: { default: !1 },
		indeterminateValue: { default: null },
		toggleOrder: String,
		toggleIndeterminate: Boolean,
		label: String,
		leftLabel: Boolean,
		icon: String,
		checkedIcon: String,
		uncheckedIcon: String,
		indeterminateIcon: String,
		iconColor: String,
		color: String,
		keepColor: Boolean,
		disable: Boolean,
		required: Boolean,
		error: {
			type: Boolean,
			default: null
		},
		errorMessage: String,
		tabindex: {
			type: [String, Number],
			default: 0
		},
		name: String,
		size: String,
		dense: Boolean,
		dark: {
			type: Boolean,
			default: null
		},
		loopback: Boolean
	},
	emits: ["update:modelValue", "update:model-value"],
	setup(e, { expose: t, emit: n }) {
		let r = e, c = n, u = R(), d = Q(() => {
			let { id: e, class: t, style: n, ...r } = u;
			return r;
		}), f = z(), p = D(null), m = Q(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), g = Q(() => r.val !== void 0 && Array.isArray(r.modelValue)), v = Q(() => g.value ? m.value > -1 : r.modelValue === r.trueValue), b = Q(() => g.value ? m.value === -1 : r.modelValue === r.falseValue), x = Q(() => v.value ? "checked" : b.value ? "unchecked" : "indeterminate"), S = Q(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[x.value] || r.icon), C = {
			xs: "30px",
			sm: "35px",
			md: "40px",
			lg: "50px",
			xl: "60px"
		}, T = Q(() => `calc(${C[r.size] ?? (r.size || C.md)} * 0.4)`), E = Q(() => r.color && r.color !== "primary" ? r.color : null), O = Q(() => v.value ? E.value ? `bg-${E.value}` : "sk:bg-primary" : "sk:bg-input sk:dark:bg-input/80"), j = Q(() => v.value ? E.value ? `sk:bg-white text-${E.value}` : "sk:bg-background sk:text-primary sk:dark:bg-primary-foreground" : r.keepColor && E.value ? `bg-${E.value} text-white` : r.keepColor && r.color ? "sk:bg-primary sk:text-primary-foreground" : "sk:bg-background sk:text-muted-foreground sk:dark:bg-foreground sk:dark:text-background"), M = Q(() => ({
			checked: "sk:translate-x-[calc(100%-2px)] sk:rtl:translate-x-[calc(2px-100%)]",
			unchecked: "sk:translate-x-0",
			indeterminate: "sk:translate-x-[calc(50%-1px)] sk:rtl:translate-x-[calc(1px-50%)]"
		})[x.value]);
		function N(e) {
			r.disable || c("update:modelValue", function() {
				if (g.value) return v.value ? r.modelValue.filter((e, t) => t !== m.value) : [...r.modelValue, r.val];
				let e = r.toggleOrder === "ft";
				if (v.value) {
					if (!e || !r.toggleIndeterminate) return r.falseValue;
				} else if (b.value) {
					if (e || !r.toggleIndeterminate) return r.trueValue;
				} else return e ? r.falseValue : r.trueValue;
				return r.indeterminateValue;
			}(), e);
		}
		return t({
			toggle: N,
			focus: () => p.value?.focus(),
			blur: () => p.value?.blur()
		}), (t, n) => {
			let r = A("q-icon");
			return w(), o("div", {
				id: L(u).id,
				"data-slot": "switch-field",
				class: _(["sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle", L(u).class]),
				style: y(L(u).style)
			}, [s("div", h({
				ref_key: "control",
				ref: p,
				"data-slot": "switch",
				role: "switch",
				"aria-label": e.label || void 0,
				"aria-checked": v.value,
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? L(f) : void 0,
				onClick: K(N, ["stop", "prevent"]),
				onKeydown: n[0] ||= G(K(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: G(K(N, ["stop", "prevent"]), ["enter", "space"])
			}, d.value, {
				"data-state": x.value,
				"data-disabled": e.disable ? "" : void 0,
				tabindex: e.disable ? -1 : e.tabindex,
				class: [
					"sk:group/switch sk:inline-flex sk:items-center sk:gap-2 sk:align-middle sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				]
			}), [
				s("span", {
					"data-slot": "switch-track",
					"aria-hidden": "true",
					style: y({ fontSize: T.value }),
					class: _([
						"sk:box-border sk:inline-flex sk:h-[1.15em] sk:w-[2em] sk:shrink-0 sk:items-center sk:rounded-full sk:border",
						"sk:transition-all sk:group-focus-visible/switch:border-ring",
						"sk:group-focus-visible/switch:ring-3 sk:group-focus-visible/switch:ring-ring/50",
						e.error && !v.value ? "sk:border-destructive" : "sk:border-transparent",
						O.value
					])
				}, [s("span", {
					"data-slot": "switch-thumb",
					class: _([
						"sk:pointer-events-none sk:flex sk:size-[1em] sk:items-center sk:justify-center sk:rounded-full",
						"sk:transition-transform",
						j.value,
						M.value
					])
				}, [S.value ? (w(), i(r, {
					key: 0,
					name: S.value,
					size: "0.75em",
					color: v.value ? e.iconColor : void 0
				}, null, 8, ["name", "color"])) : a("", !0)], 2)], 6),
				e.name && v.value && !e.disable ? (w(), o("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: g.value ? e.val : e.trueValue
				}, null, 8, ch)) : a("", !0),
				s("span", lh, [l(P(e.label), 1), k(t.$slots, "default")]),
				e.required ? (w(), o("span", uh, "*")) : a("", !0)
			], 16, sh), e.error && e.errorMessage ? (w(), o("span", {
				key: 0,
				id: L(f),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, P(e.errorMessage), 9, dh)) : a("", !0)], 14, oh);
		};
	}
}),
// src/slider/Slider.vue
tg = [
	"role",
	"data-disabled",
	"data-orientation"
], ng = [
	"tabindex",
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], rg = ["onKeydown"], ig = ["name", "value"], ag = 2, og = 4, sg = "var(--slider-thumb) / 2", cg = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Slider",
	props: {
		range: Boolean,
		modelValue: { default: null },
		min: {
			type: [Number, String],
			default: 0
		},
		max: {
			type: [Number, String],
			default: 100
		},
		innerMin: [Number, String],
		innerMax: [Number, String],
		step: {
			type: [Number, String],
			default: 1
		},
		snap: Boolean,
		vertical: Boolean,
		reverse: Boolean,
		markers: [
			Boolean,
			Number,
			String
		],
		disable: Boolean,
		readonly: Boolean,
		dense: Boolean,
		tabindex: [Number, String],
		name: String,
		color: String,
		trackColor: String,
		innerTrackColor: String,
		selectionColor: String,
		thumbColor: String,
		thumbSize: String,
		trackSize: String,
		label: Boolean,
		labelAlways: Boolean,
		labelValue: [Number, String],
		labelColor: String,
		labelTextColor: String,
		switchLabelSide: Boolean,
		minRange: [Number, String],
		maxRange: [Number, String],
		dragRange: Boolean,
		dragOnlyRange: Boolean,
		leftLabelValue: [Number, String],
		rightLabelValue: [Number, String],
		leftLabelColor: String,
		rightLabelColor: String,
		leftLabelTextColor: String,
		rightLabelTextColor: String,
		leftThumbColor: String,
		rightThumbColor: String,
		leftThumbAriaLabel: String,
		rightThumbAriaLabel: String,
		dark: {
			type: Boolean,
			default: null
		},
		markerLabels: Boolean,
		markerLabelsClass: String,
		switchMarkerLabelsSide: Boolean,
		loopback: Boolean
	},
	emits: [
		"update:modelValue",
		"update:model-value",
		"change",
		"pan"
	],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, c = R(), l = (e) => Object.fromEntries(Object.entries(c).filter(([t]) => (!r.range && ![
			"id",
			"class",
			"style"
		].includes(t) && !/^on[A-Z]/.test(t)) === e)), u = d().appContext.config.globalProperties.$q.lang, f = (e, t, n) => Math.max(t, Math.min(n, e)), p = (e, t) => e == null || e === "" || !Number.isFinite(Number(e)) ? t : Number(e);
		function m(e) {
			let [t, n] = String(e).split("e");
			return f((t.split(".")[1] || "").length - (Number(n) || 0), 0, 100);
		}
		let v = Q(() => p(r.min, 0)), x = Q(() => p(r.max, 100)), S = Q(() => p(r.step, 1)), C = Q(() => Math.max(v.value, p(r.innerMin, v.value))), T = Q(() => Math.min(x.value, p(r.innerMax, x.value))), E = Q(() => !r.disable && !r.readonly && C.value < T.value), k = Q(() => r.range && (r.dragRange || r.dragOnlyRange)), A = Q(() => E.value ? r.tabindex || 0 : -1), j = Q(() => r.vertical ? r.reverse : r.reverse !== (u.rtl === !0)), M = Q(() => (r.vertical ? ["top", "bottom"] : ["left", "right"])[Number(j.value)]), N = Q(() => (r.vertical ? ["bottom", "top"] : ["right", "left"])[Number(j.value)]);
		function F(e) {
			return S.value === 0 ? e : Number.parseFloat(e.toFixed(Math.max(m(S.value), m(C.value))));
		}
		function I(e) {
			return x.value === v.value ? 0 : (e - v.value) / (x.value - v.value);
		}
		function z(e) {
			let t = v.value + e * (x.value - v.value);
			return S.value > 0 && (t = C.value + Math.round((t - C.value) / S.value) * S.value), f(F(t), C.value, T.value);
		}
		let B = Q(() => {
			let e = T.value - C.value, t = f(p(r.minRange, 0), 0, e);
			return {
				min: t,
				max: f(p(r.maxRange, e), t, e)
			};
		});
		function ee(e, t) {
			return r.range ? e === 0 ? [Math.max(C.value, t - B.value.max), t - B.value.min] : [t + B.value.min, Math.min(T.value, t + B.value.max)] : [C.value, T.value];
		}
		let V = Q(() => (r.range ? [r.modelValue?.min, r.modelValue?.max] : [r.modelValue]).map((e) => p(e, null))), H = Q(() => V.value.includes(null)), W = (e) => e.join("|"), te = Q(() => V.value.map(String).join("|"));
		function G([e, t]) {
			let n = f(e ?? C.value, C.value, T.value);
			if (!r.range) return [n];
			let i = f(t ?? T.value, C.value, T.value);
			return (r.minRange !== void 0 || r.maxRange !== void 0) && (i = f(i, n + B.value.min, n + B.value.max)) > T.value && (i = T.value, n = i - B.value.min), [n, i];
		}
		let q = D(G(V.value)), ne = te.value, J = [], Y = null;
		function re() {
			clearTimeout(Y), J = [], ne = te.value, q.value = G(V.value);
		}
		function X() {
			return $ !== null || ae !== null;
		}
		U(te, (e) => {
			clearTimeout(Y);
			let t = J.indexOf(e);
			J = t < 0 ? [] : J.slice(t + 1), J.length === 0 ? X() || re() : Y = setTimeout(() => {
				J = [], X() || re();
			}, 2e3);
		}), U([
			C,
			T,
			B
		], () => {
			q.value = G(J.length || X() ? q.value : V.value);
		}), b(() => clearTimeout(Y));
		let ie = () => r.range ? {
			min: q.value[0],
			max: q.value[1]
		} : q.value[0], ae = null;
		function oe() {
			ae ??= ne;
		}
		function se() {
			let e = W(q.value);
			e !== ne && (ne = e, J.push(e), i("update:modelValue", ie()));
		}
		function ce() {
			if (ae === null || $) return;
			let e = ie(), t = ae !== W(q.value);
			ae = null, J.length === 0 && re(), t && i("change", e);
		}
		let le = D(null), ue = D([]), de = D(null), et = D(null), tt = D(null), $ = null, nt = null, rt = Q(() => et.value ?? q.value.map(I));
		function it(e) {
			let t = le.value.getBoundingClientRect(), n = ue.value[0].getBoundingClientRect(), [i, a] = r.vertical ? [e.clientY - t.top - n.height / 2, t.height - n.height] : [e.clientX - t.left - n.width / 2, t.width - n.width], o = a > 0 ? f(i / a, 0, 1) : 0, s = [I(C.value), I(T.value)];
			return {
				ratio: f(j.value ? 1 - o : o, ...s),
				sensitivity: n.width / 2 / a
			};
		}
		function at({ ratio: e, sensitivity: t }) {
			if (!r.range) return 0;
			if (r.dragOnlyRange) return ag;
			let [n, i] = q.value.map(I);
			return e < n + t ? 0 : e >= i - t ? 1 : r.dragRange ? ag : +(i - e < e - n);
		}
		function ot(e) {
			let t = it(e);
			oe(), $ = {
				pointerId: e.pointerId,
				index: at(t),
				ratio: t.ratio,
				values: [...q.value]
			}, le.value.setPointerCapture?.(e.pointerId), i("pan", "start");
		}
		function st(e) {
			let { ratio: t } = it(e), n = $.index, i;
			if (n === ag) {
				let e = $.values[1] - $.values[0], n = z(t) - z($.ratio), r = F(f($.values[0] + n, C.value, T.value - e));
				q.value = [r, F(r + e)];
				let [a, o] = $.values.map(I), s = f(t - $.ratio, I(C.value) - a, I(T.value) - o);
				i = [a + s, o + s];
			} else {
				let e = $.values[1 - n];
				r.range && B.value.min === 0 && (n === 0 && t > I(e) ? n = 1 : n === 1 && t < I(e) && (n = 0));
				let a = ee(n, e), o = f(z(t), ...a), s = f(t, ...a.map(I));
				q.value = r.range ? n === 0 ? [o, e] : [e, o] : [o], i = q.value.map((e, t) => t === n ? s : I(e));
			}
			et.value = r.snap && S.value > 0 ? q.value.map(I) : i, tt.value !== n && (tt.value = n, (n === ag ? de.value : ue.value[n])?.focus({ preventScroll: !0 })), se();
		}
		function ct() {
			nt = null, $ && ($ = null, et.value = null, tt.value = null, ce(), i("pan", "end"));
		}
		function lt(e) {
			E.value && !$ && e.isPrimary && e.button === 0 && (e.pointerType === "mouse" ? (ot(e), st(e)) : nt = e);
		}
		function ut(e) {
			if (nt?.pointerId === e.pointerId) {
				let t = r.vertical ? e.clientY - nt.clientY : e.clientX - nt.clientX;
				if (Math.abs(t) < og) return;
				ot(nt), nt = null;
			}
			$?.pointerId === e.pointerId && (E.value ? st(e) : ct());
		}
		function dt(e) {
			nt?.pointerId === e.pointerId && ot(nt), $?.pointerId === e.pointerId && (E.value && st(e), ct());
		}
		let en = {
			ArrowLeft: -1,
			ArrowDown: -1,
			PageDown: -10,
			ArrowRight: 1,
			ArrowUp: 1,
			PageUp: 10,
			Home: -1e400,
			End: 1e400
		};
		function tn(e, t) {
			if (!(e.key in en) || !E.value || $ || e.altKey || e.ctrlKey || e.metaKey) return;
			e.preventDefault(), e.stopPropagation(), oe();
			let n = en[e.key];
			Number.isFinite(n) && j.value !== r.vertical && (n = -n);
			let i = n * (S.value || 1), a = (e, t, n) => f(Number.isFinite(i) ? F(e + i) : i, t, n), [o, s] = q.value;
			if (t === ag) {
				let e = a(o, C.value, T.value - (s - o));
				q.value = [e, F(e + s - o)];
			} else {
				let e = a(q.value[t], ...ee(t, q.value[1 - t]));
				q.value = q.value.map((n, r) => r === t ? e : n);
			}
			se();
		}
		function nn(e) {
			e.key in en && ce();
		}
		let rn = (e) => `${e} * (100% - var(--slider-thumb)) + ${sg}`;
		function an(e, t) {
			let n = e <= 0 ? "0px" : rn(e), i = t >= 1 ? "100%" : rn(t);
			return {
				[M.value]: `calc(${n})`,
				[r.vertical ? "height" : "width"]: `calc(${i} - (${n}))`
			};
		}
		let on = Q(() => r.innerTrackColor !== "transparent" && (r.innerTrackColor || C.value > v.value || T.value < x.value)), sn = Q(() => an(I(C.value), I(T.value))), cn = Q(() => r.range ? an(...rt.value) : an(I(C.value), rt.value[0])), ln = Q(() => {
			let e = r.selectionColor || r.color;
			return e && e !== "primary" ? `sk:bg-current text-${e}` : "sk:bg-primary";
		}), un = Q(() => {
			let e = p(r.markers === !0 ? null : r.markers, 0) || S.value || 1, [t, n] = [I(C.value), I(T.value)], i = `calc(${e / (T.value - C.value || 1)} * (100% - 2px))`, [a, o] = r.vertical ? [`100% ${i}`, "100% 2px"] : [`${i} 100%`, "2px 100%"];
			return {
				[M.value]: `calc(${rn(t)} - 1px)`,
				[r.vertical ? "height" : "width"]: `calc(${n - t} * (100% - var(--slider-thumb)) + 2px)`,
				backgroundImage: `linear-gradient(to ${N.value}, currentColor 2px, transparent 2px), linear-gradient(currentColor, currentColor)`,
				backgroundPosition: `${M.value}, ${N.value}`,
				backgroundRepeat: "repeat, no-repeat",
				backgroundSize: `${a}, ${o}`
			};
		}), dn = Q(() => r.vertical ? `sk:inset-y-0 sk:flex sk:items-center ${r.switchLabelSide ? "sk:end-full sk:me-2" : "sk:start-full sk:ms-2"}` : `sk:inset-x-0 sk:flex sk:justify-center ${r.switchLabelSide ? "sk:top-full sk:mt-1.5" : "sk:bottom-full sk:mb-1.5"}`), er = Q(() => q.value.map((e, t) => {
			let n = r.range ? ["left", "right"][t] : "", i = (e) => r[n + e] ?? r[e[0].toLowerCase() + e.slice(1)], a = i("ThumbColor") || r.color, o = i("LabelColor") || a, s = i("LabelTextColor"), l = r.range ? r[`${n}LabelValue`] : r.labelValue, d = ee(t, q.value[1 - t]), f = o && o !== "primary";
			return {
				label: l ?? e,
				thumbClass: a && a !== "primary" ? `sk:border-current text-${a}` : "sk:border-ring",
				labelClass: [f ? `bg-${o}` : "sk:bg-primary", s ? `text-${s}` : f ? "text-white" : "sk:text-primary-foreground"],
				aria: {
					role: "slider",
					tabindex: A.value,
					"aria-label": r.range ? r[`${n}ThumbAriaLabel`] || u.label[t === 0 ? "minimum" : "maximum"] : c["aria-labelledby"] ? void 0 : "Slider",
					"aria-valuemin": d[0],
					"aria-valuemax": d[1],
					"aria-valuenow": e,
					"aria-valuetext": l ?? (V.value[t] === null ? u.label.noValue : void 0),
					...tr.value
				}
			};
		})), tr = Q(() => ({
			"aria-orientation": r.vertical ? "vertical" : "horizontal",
			"aria-disabled": r.disable || void 0,
			"aria-readonly": r.readonly || void 0
		}));
		return t({ focus: function() {
			g(() => (ue.value[0]?.tabIndex >= 0 ? ue.value[0] : de.value)?.focus());
		} }), (t, n) => (w(), o("div", h({
			"data-slot": "slider",
			role: e.range ? "group" : void 0,
			"data-disabled": e.disable ? "" : void 0,
			"data-orientation": e.vertical ? "vertical" : "horizontal",
			class: [
				"sk:relative sk:inline-flex sk:box-border sk:select-none",
				e.vertical ? "sk:h-50 sk:justify-center" : "sk:w-full sk:items-center",
				e.vertical ? e.dense ? "sk:w-4" : "sk:w-7" : e.dense ? "sk:h-4" : "sk:h-7",
				e.disable && "sk:opacity-50"
			]
		}, l(!1), {
			onMousedown: n[2] ||= K(() => {}, ["stop"]),
			onTouchstartPassive: n[3] ||= K(() => {}, ["stop"])
		}), [s("div", {
			ref_key: "control",
			ref: le,
			"data-slot": "slider-control",
			class: _([
				"sk:group/slider sk:relative sk:flex sk:size-full sk:items-center sk:justify-center",
				e.vertical ? "sk:touch-pan-x" : "sk:touch-pan-y",
				e.disable ? "sk:cursor-not-allowed" : E.value ? tt.value === null ? "sk:cursor-grab" : "sk:cursor-grabbing" : "sk:cursor-default"
			]),
			style: y({ "--slider-thumb": e.thumbSize || "0.75rem" }),
			onMousedown: n[1] ||= K(() => {}, ["prevent"]),
			onPointerdown: lt,
			onPointermove: ut,
			onPointerup: dt,
			onPointercancel: ct,
			onLostpointercapture: K(ct, ["self"])
		}, [
			s("div", {
				"data-slot": "slider-track",
				class: _([
					"sk:relative sk:shrink-0 sk:overflow-hidden sk:rounded-full",
					e.vertical ? "sk:h-full sk:w-1" : "sk:h-1 sk:w-full",
					e.trackColor ? `bg-${e.trackColor}` : "sk:bg-muted"
				]),
				style: y({ [e.vertical ? "width" : "height"]: e.trackSize })
			}, [
				on.value ? (w(), o("div", {
					key: 0,
					"data-slot": "slider-inner-track",
					class: _([
						"sk:absolute",
						e.vertical ? "sk:w-full" : "sk:h-full",
						e.innerTrackColor ? `bg-${e.innerTrackColor}` : "sk:bg-muted-foreground/25"
					]),
					style: y(sn.value)
				}, null, 6)) : a("", !0),
				e.selectionColor !== "transparent" && (!H.value || et.value) ? (w(), o("div", {
					key: 1,
					"data-slot": "slider-range",
					class: _([
						"sk:absolute",
						e.vertical ? "sk:w-full" : "sk:h-full",
						ln.value
					]),
					style: y(cn.value)
				}, null, 6)) : a("", !0),
				e.markers === !1 ? a("", !0) : (w(), o("div", {
					key: 2,
					"data-slot": "slider-markers",
					class: _(["sk:absolute sk:text-muted-foreground/60", e.vertical ? "sk:w-full" : "sk:h-full"]),
					style: y(un.value)
				}, null, 6))
			], 6),
			k.value ? (w(), o("div", h({
				key: 0,
				ref_key: "rangeHandle",
				ref: de,
				"data-slot": "slider-range-handle",
				role: "slider",
				tabindex: A.value,
				"aria-label": L(u).label.range,
				"aria-valuemin": C.value,
				"aria-valuemax": T.value,
				"aria-valuenow": q.value[0],
				"aria-valuetext": `${er.value[0].label}–${er.value[1].label}`
			}, tr.value, {
				class: ["sk:absolute sk:rounded-full sk:outline-none sk:ring-ring/50 sk:focus-visible:ring-3", e.vertical ? "sk:w-1" : "sk:h-1"],
				style: cn.value,
				onKeydown: n[0] ||= (e) => tn(e, ag),
				onKeyup: nn,
				onBlur: ce
			}), null, 16, ng)) : a("", !0),
			(w(!0), o(Z, null, O(er.value, (t, n) => (w(), o("div", h({
				key: n,
				ref_for: !0,
				ref_key: "thumbs",
				ref: ue,
				"data-slot": "slider-thumb"
			}, { ref_for: !0 }, e.dragOnlyRange && e.range ? {} : {
				...t.aria,
				...l(!0)
			}, {
				class: [
					"sk:group/thumb sk:absolute sk:box-border sk:size-(--slider-thumb) sk:rounded-full sk:border sk:border-solid",
					"sk:bg-white sk:ring-ring/50 sk:outline-none sk:transition-[box-shadow,opacity]",
					"sk:focus-visible:ring-3 sk:after:absolute sk:after:-inset-2",
					E.value && "sk:hover:ring-3",
					(tt.value === n || tt.value === ag) && "sk:ring-3",
					tt.value === n && "sk:z-1",
					H.value && !et.value && "sk:not-focus-visible:not-group-hover/slider:opacity-0",
					t.thumbClass
				],
				style: { [M.value]: `calc(${rt.value[n]} * (100% - var(--slider-thumb)))` },
				onKeydown: (e) => tn(e, n),
				onKeyup: nn,
				onBlur: ce
			}), [e.label || e.labelAlways ? (w(), o("div", {
				key: 0,
				"data-slot": "slider-label",
				class: _([
					"sk:pointer-events-none sk:absolute sk:transition-opacity",
					dn.value,
					!e.labelAlways && tt.value !== n && tt.value !== ag && "sk:not-group-hover/slider:not-group-focus-visible/thumb:opacity-0"
				]),
				"aria-hidden": "true"
			}, [s("span", {
				class: _(["sk:rounded-md sk:px-1.5 sk:py-0.5 sk:text-xs sk:whitespace-nowrap", t.labelClass]),
				style: y(function(e) {
					if (r.vertical) return;
					let t = j.value ? 1 - e : e;
					return { transform: `translateX(calc(${t - .5} * var(--slider-thumb) + ${50 - 100 * t}%))` };
				}(rt.value[n]))
			}, P(t.label), 7)], 2)) : a("", !0)], 16, rg))), 128)),
			e.name && !e.disable ? (w(), o("input", {
				key: 1,
				type: "hidden",
				name: e.name,
				value: W(V.value)
			}, null, 8, ig)) : a("", !0)
		], 38)], 16, tg));
	}
}),
// src/slider/index.mjs
lg = [
	"markerLabels",
	"trackImg",
	"innerTrackImg",
	"selectionImg",
	"thumbPath"
], ug = ["marker-label", "marker-label-group"], dg = (e) => e != null && e !== !1, e_ = (e) => e.replace(/-(\w)/g, (e, t) => t.toUpperCase());
function t_(e, t) {
	return {
		inheritAttrs: !1,
		setup(n, { attrs: r, slots: i }) {
			return () => Object.entries(r).some(([e, t]) => lg.includes(e_(e)) && dg(t)) || ug.some((e) => e in i) ? p(A(e), r, i) : p(cg, {
				...r,
				range: t
			});
		}
	};
}
var n_ = t_("q-slider", !1), r_ = t_("q-range", !0),
// src/tabs/Tab.vue
i_ = {
	__name: "Tab",
	props: { ripple: {
		type: [Boolean, Object],
		default: !1
	} },
	setup(e) {
		return (t, n) => {
			let r = A("q-tab");
			return w(), i(r, {
				"data-slot": "tab",
				ripple: e.ripple
			}, {
				default: W(() => [k(t.$slots, "default")]),
				_: 3
			}, 8, ["ripple"]);
		};
	}
},
// src/tabs/Tabs.vue
a_ = {
	__name: "Tabs",
	props: {
		variant: String,
		align: {
			type: String,
			default: "justify"
		},
		indicatorColor: String,
		switchIndicator: Boolean,
		narrowIndicator: Boolean,
		inlineLabel: {
			type: Boolean,
			default: !0
		},
		noCaps: {
			type: Boolean,
			default: !0
		},
		outsideArrows: {
			type: Boolean,
			default: !0
		}
	},
	setup(e) {
		let t = e, n = Q(() => t.switchIndicator || t.narrowIndicator || t.indicatorColor && t.indicatorColor !== "transparent"), r = Q(() => t.variant || (n.value ? "line" : "default"));
		return (t, n) => {
			let a = A("q-tabs");
			return w(), i(a, {
				"data-slot": "tabs",
				"data-variant": r.value,
				align: e.align,
				"indicator-color": e.indicatorColor,
				"switch-indicator": e.switchIndicator,
				"narrow-indicator": e.narrowIndicator,
				"inline-label": e.inlineLabel,
				"no-caps": e.noCaps,
				"outside-arrows": e.outsideArrows
			}, {
				default: W(() => [k(t.$slots, "default")]),
				_: 3
			}, 8, [
				"data-variant",
				"align",
				"indicator-color",
				"switch-indicator",
				"narrow-indicator",
				"inline-label",
				"no-caps",
				"outside-arrows"
			]);
		};
	}
},
// src/toast/store.mjs
o_ = E({ hidden: document.hidden });
document.addEventListener("visibilitychange", () => o_.hidden = document.hidden);
var s_ = {}, c_ = (e, t) => e.contains(t) && t.matches(":focus-visible"),
// src/toast/Toast.vue
l_ = [
	"data-type",
	"data-behind",
	"data-limited",
	"data-leaving",
	"data-swiping",
	"role",
	"tabindex",
	"inert",
	"onKeydown"
], u_ = { "data-slot": "toast-clip" }, d_ = {
	key: 4,
	d: "M21 12a9 9 0 1 1-6.219-8.56"
}, e1 = { class: "sk:flex sk:min-w-0 sk:flex-1 sk:flex-col sk:gap-1 sk:text-sm sk:[overflow-wrap:anywhere]" }, t1 = {
	"data-slot": "toast-title",
	class: "sk:font-medium"
}, n1 = {
	key: 0,
	"data-slot": "toast-description",
	class: "sk:text-current/60"
}, r1 = 12, i1 = 12, a1 = 3, o1 = 500, s1 = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Toast",
	props: {
		title: String,
		description: String,
		type: String,
		action: String,
		timeout: {
			type: Number,
			default: 5
		},
		position: {
			type: String,
			default: "bottom-right"
		},
		closeButton: {
			type: Boolean,
			default: !0
		}
	},
	emits: ["action", "dismiss"],
	setup(e, { expose: t, emit: n }) {
		let r = e, c = n, l = D(null), u = D(null), d = E({
			height: 0,
			leaving: !1
		}), f = Q(() => {
			var e = r.position;
			return s_[e] ??= function(e) {
				let t = document.createElement("div");
				t.dataset.slot = "toast-viewport", t.dataset.position = e, t.setAttribute("role", "region"), t.setAttribute("aria-label", `Notifications ${e.replace("-", " ")}`);
				let n = E({
					viewport: t,
					items: [],
					hovered: !1,
					focused: !1,
					update() {
						n.hovered &&= t.matches(":hover"), n.focused &&= c_(t, document.activeElement);
					}
				});
				return t.addEventListener("pointerenter", () => n.hovered = !0), t.addEventListener("pointerleave", () => n.hovered = !1), t.addEventListener("focusin", (e) => {
					e.stopPropagation(), n.focused = c_(t, e.target);
				}), t.addEventListener("focusout", (e) => n.focused &&= t.contains(e.relatedTarget)), document.body.append(t), n;
			}(e);
		}), p = D(!0), m = E({
			x: 0,
			y: 0,
			active: !1,
			out: null
		}), v = Q(() => r.position.startsWith("top")), y = Q(() => f.value.items.filter((e) => !e.leaving)), S = {
			index: 0,
			offset: 0,
			frontHeight: 0
		}, C = Q(() => {
			let e = y.value.indexOf(d);
			return e < 0 ? S : S = {
				index: e,
				offset: y.value.slice(0, e).reduce((e, t) => e + t.height + r1, 0),
				frontHeight: y.value[0].height
			};
		}), T = Q(() => C.value.index >= a1), O = Q(() => f.value.hovered || f.value.focused), k = Q(() => {
			let e = v.value ? -1 : 1, { index: t, offset: n, frontHeight: r } = C.value, i = O.value ? n : t * i1, a = O.value ? 1 : Math.max(0, 1 - t * .1);
			if (p.value) return `translateY(${150 * e}%)`;
			if (m.out) {
				let [t, n] = m.out;
				return `translate(calc(${m.x}px + ${t * 150}%), calc(${-i * e + m.y}px + ${n * 150}%))`;
			}
			if (d.leaving) return `translateY(${150 * e}%)`;
			let o = O.value ? 0 : (1 - a) * r;
			return `translate(${m.x}px, ${m.y - (i + o) * e}px) scale(${a})`;
		}), A = Q(() => {
			let e = O.value ? d.height : C.value.frontHeight;
			return {
				transform: k.value,
				height: d.height ? `${e}px` : void 0,
				zIndex: 1e3 - C.value.index
			};
		}), j = null, M = 0, N = 0, F = Q(() => O.value || o_.hidden || m.active);
		function I() {
			j !== null && (clearTimeout(j), j = null, M -= performance.now() - N);
		}
		function L() {
			j !== null || F.value || d.leaving || !r.timeout || (N = performance.now(), j = setTimeout(z, M));
		}
		U(() => [
			r.title,
			r.description,
			r.type,
			r.timeout
		], () => {
			I(), M = r.timeout * 1e3, L();
		}, { immediate: !0 }), U(F, (e) => e ? I() : L());
		let R = null;
		function z() {
			d.leaving || (d.leaving = !0, I(), function() {
				if (!l.value?.contains(document.activeElement)) return;
				let e = [...f.value.viewport.children].filter((e) => e !== l.value && !e.inert).find((e) => !e.hasAttribute("data-leaving"));
				e ? e.focus() : B?.isConnected ? B.focus() : document.activeElement.blur();
			}(), R = setTimeout(() => {
				f.value.update(), c("dismiss");
			}, o1));
		}
		let B = null;
		function ee(e) {
			f.value.viewport.contains(e.relatedTarget) || (B = e.relatedTarget);
		}
		function V() {
			d.leaving || (c("action"), z());
		}
		let H = null, te = Q(() => ({
			left: !r.position.endsWith("right"),
			right: !r.position.endsWith("left"),
			up: v.value,
			down: !v.value
		}));
		function q(e) {
			e.button !== 0 || d.leaving || e.target.closest("button, a, input, textarea, select") || (H = {
				x: e.clientX,
				y: e.clientY,
				id: e.pointerId
			});
		}
		function ne(e) {
			if (!H || e.pointerId !== H.id) return;
			let t = e.clientX - H.x, n = e.clientY - H.y;
			if (!m.active) {
				if (Math.max(Math.abs(t), Math.abs(n)) < 5) return;
				m.active = !0, l.value.setPointerCapture(e.pointerId);
			}
			let { left: r, right: i, up: a, down: o } = te.value, s = Math.abs(t) > Math.abs(n);
			m.x = s && (t < 0 ? r : i) ? t : 0, m.y = !s && (n < 0 ? a : o) ? n : 0;
		}
		function J(e) {
			H && e.pointerId === H.id && (H = null, m.active = !1, e.type === "pointerup" && Math.max(Math.abs(m.x), Math.abs(m.y)) > 40 ? (m.out = [Math.sign(m.x), Math.sign(m.y)], z()) : m.x = m.y = 0);
		}
		let Y = null, re = () => d.height = u.value.offsetHeight + l.value.offsetHeight - l.value.clientHeight;
		function X(e) {
			let t = e.items.indexOf(d);
			t >= 0 && e.items.splice(t, 1), g(() => e.update());
		}
		return x(() => {
			f.value.items.unshift(d), re(), Y = new ResizeObserver(re), Y.observe(u.value), g(() => {
				l.value.offsetHeight, p.value = !1;
			});
		}), U(f, (e, t) => {
			X(t), e.items.unshift(d);
		}), b(() => {
			I(), clearTimeout(R), Y?.disconnect(), X(f.value);
		}), t({
			dismiss: z,
			focus: () => l.value?.focus()
		}), (t, n) => (w(), i(oe, { to: f.value.viewport }, [s("div", h({
			ref_key: "root",
			ref: l
		}, t.$attrs, {
			"data-slot": "toast",
			"data-type": e.type || void 0,
			"data-behind": !O.value && C.value.index > 0 ? "" : void 0,
			"data-limited": T.value ? "" : void 0,
			"data-leaving": d.leaving ? "" : void 0,
			"data-swiping": m.active ? "" : void 0,
			role: e.type === "error" ? "alert" : "status",
			"aria-atomic": "true",
			tabindex: T.value || d.leaving ? -1 : 0,
			inert: T.value || d.leaving,
			class: [
				"sk:box-border sk:rounded-[calc(var(--radius)*1.8)] sk:border sk:border-solid sk:border-border sk:bg-popover",
				"sk:text-popover-foreground sk:shadow-lg sk:outline-none",
				"sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50"
			],
			style: [A.value, t.$attrs.style],
			onKeydown: G(K(z, ["stop", "prevent"]), ["esc"]),
			onKeyup: n[0] ||= G(K(() => {}, ["stop"]), ["esc"]),
			onFocusin: ee,
			onPointerdown: q,
			onPointermove: ne,
			onPointerup: J,
			onPointercancel: J
		}), [s("div", u_, [s("div", {
			ref_key: "body",
			ref: u,
			"data-slot": "toast-content",
			class: "sk:flex sk:items-center sk:gap-3 sk:p-4"
		}, [
			e.type ? (w(), o("span", {
				key: 0,
				"data-slot": "toast-icon",
				class: _(["sk:flex sk:shrink-0", e.type === "error" && "sk:text-destructive"])
			}, [(w(), o("svg", {
				class: _(["sk:size-4", e.type === "loading" && "sk:animate-spin sk:motion-reduce:[animation-duration:3s]"]),
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "2",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true"
			}, [e.type === "success" ? (w(), o(Z, { key: 0 }, [n[1] ||= s("circle", {
				cx: "12",
				cy: "12",
				r: "10"
			}, null, -1), n[2] ||= s("path", { d: "m9 12 2 2 4-4" }, null, -1)], 64)) : e.type === "info" ? (w(), o(Z, { key: 1 }, [
				n[3] ||= s("circle", {
					cx: "12",
					cy: "12",
					r: "10"
				}, null, -1),
				n[4] ||= s("path", { d: "M12 16v-4" }, null, -1),
				n[5] ||= s("path", { d: "M12 8h.01" }, null, -1)
			], 64)) : e.type === "warning" ? (w(), o(Z, { key: 2 }, [
				n[6] ||= s("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }, null, -1),
				n[7] ||= s("path", { d: "M12 9v4" }, null, -1),
				n[8] ||= s("path", { d: "M12 17h.01" }, null, -1)
			], 64)) : e.type === "error" ? (w(), o(Z, { key: 3 }, [
				n[9] ||= s("path", { d: "m15 9-6 6" }, null, -1),
				n[10] ||= s("path", { d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" }, null, -1),
				n[11] ||= s("path", { d: "m9 9 6 6" }, null, -1)
			], 64)) : (w(), o("path", d_))], 2))], 2)) : a("", !0),
			s("div", e1, [s("div", t1, P(e.title), 1), e.description ? (w(), o("div", n1, P(e.description), 1)) : a("", !0)]),
			e.action ? (w(), i(ln, {
				key: 1,
				variant: "outline",
				size: "sm",
				label: e.action,
				class: "sk:shrink-0",
				onClick: V
			}, null, 8, ["label"])) : a("", !0),
			e.closeButton ? (w(), i(ln, {
				key: 2,
				variant: "ghost",
				size: "icon-sm",
				"aria-label": "Close toast",
				class: "sk:shrink-0 sk:text-current/60",
				onClick: z
			}, {
				default: W(() => [...n[12] ||= [s("svg", {
					class: "sk:size-4",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"aria-hidden": "true"
				}, [s("path", {
					d: "M18 6 6 18M6 6l12 12",
					"stroke-linecap": "round"
				})], -1)]]),
				_: 1
			})) : a("", !0)
		], 512)])], 16, l_)], 8, ["to"]));
	}
}),
// src/toggle/Toggle.vue
c1 = [
	"data-variant",
	"aria-disabled",
	"aria-readonly"
], l1 = [
	"aria-checked",
	"data-state",
	"disabled",
	"tabindex",
	"onFocus",
	"onClick",
	"onKeydown"
], u1 = ["name", "value"], d1 = "sk:bg-muted sk:text-foreground", e0 = "sk:not-disabled:hover:bg-muted sk:not-disabled:hover:text-foreground", t0 = {
	__name: "Toggle",
	props: {
		modelValue: { default: null },
		options: {
			type: Array,
			default: () => []
		},
		variant: String,
		name: String,
		color: String,
		textColor: String,
		toggleColor: String,
		toggleTextColor: String,
		size: String,
		padding: String,
		align: String,
		clearable: Boolean,
		disable: Boolean,
		readonly: Boolean,
		spread: Boolean,
		stretch: Boolean,
		vertical: Boolean,
		stack: Boolean,
		dense: Boolean,
		rounded: Boolean,
		square: Boolean,
		flat: Boolean,
		outline: Boolean,
		noWrap: Boolean,
		noCaps: Boolean,
		push: Boolean,
		glossy: Boolean,
		unelevated: Boolean,
		ripple: {
			type: [Boolean, Object],
			default: !0
		},
		loopback: Boolean
	},
	emits: [
		"update:modelValue",
		"update:model-value",
		"clear",
		"click"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, s = D(null), c = D(-1), l = Q(() => n.variant ? n.variant === "default" ? "default" : "outline" : n.flat ? "default" : "outline"), u = Q(() => l.value === "outline"), d = /* @__PURE__ */ "value.label.icon.iconRight.slot.attrs.disable.color.textColor.toggleColor.toggleTextColor.size.padding.align.stack.noWrap.noCaps.ripple.stretch.dense.rounded.square.flat.outline.push.glossy.unelevated.href.to.loading".split("."), f = (e) => e.replace(/-(\w)/g, (e, t) => t.toUpperCase()), p = Q(() => n.options.map((e) => {
			var t;
			let r = Object.fromEntries(Object.entries(e).map(([e, t]) => [f(e), t])), i = (e) => r[e] ?? n[e], a = r.value === n.modelValue, o = b(i("size"));
			return {
				original: e,
				checked: a,
				value: r.value,
				label: r.label,
				hasLabel: r.label !== void 0 && r.label !== null && r.label !== "",
				icon: r.icon,
				iconRight: r.iconRight,
				slot: r.slot,
				disable: n.disable || r.disable === !0,
				noWrap: i("noWrap"),
				attributes: {
					...r.attrs,
					...Object.fromEntries(Object.entries(e).filter(([e]) => !d.includes(f(e))))
				},
				classes: [
					u.value ? o.joined : o.separate,
					x[i("align")] ?? "sk:justify-center",
					i("stack") && "sk:flex-col",
					a ? m(i("toggleColor"), i("toggleTextColor"), d1) : m(i("color"), i("textColor"), e0)
				],
				style: {
					fontSize: o.fontSize,
					...(t = i("padding")) ? {
						padding: t.split(/\s+/).map((e) => S[e] ?? e).join(" "),
						minWidth: "0",
						minHeight: "0"
					} : {}
				}
			};
		}));
		function m(e, t, r) {
			if (!e) return t ? `${r} text-${t}` : r;
			if (n.flat || n.outline) {
				let n = t || e;
				return [r === d1 ? "sk:bg-muted" : "sk:not-disabled:hover:bg-muted", n === "primary" ? "sk:text-primary" : `text-${n}`];
			}
			let i = t ? `text-${t}` : e === "primary" ? "sk:text-primary-foreground" : "text-white";
			return `sk:not-disabled:hover:brightness-90 ${e === "primary" ? "sk:bg-primary" : `bg-${e}`} ${i}`;
		}
		let g = {
			xs: {
				joined: "sk:min-h-[calc(1.5rem-1px)] sk:min-w-6",
				separate: "sk:min-h-6 sk:min-w-6",
				text: "sk:px-2 sk:text-xs sk:leading-4"
			},
			sm: {
				joined: "sk:min-h-[calc(1.75rem-1px)] sk:min-w-7",
				separate: "sk:min-h-7 sk:min-w-7",
				text: "sk:px-2.5 sk:text-[0.8rem] sk:leading-5"
			},
			md: {
				joined: "sk:min-h-[calc(2rem-1px)] sk:min-w-8",
				separate: "sk:min-h-8 sk:min-w-8",
				text: "sk:px-2.5 sk:text-sm sk:leading-5"
			},
			lg: {
				joined: "sk:min-h-[calc(2.25rem-1px)] sk:min-w-9",
				separate: "sk:min-h-9 sk:min-w-9",
				text: "sk:px-2.5 sk:text-sm sk:leading-5"
			}
		}, v = {
			default: "md",
			xl: "lg"
		}, y = {
			lg: "md",
			md: "sm",
			sm: "xs",
			xs: "xs"
		};
		function b(e = "md") {
			let t = v[e] ?? e;
			if (!(t in g)) return {
				joined: "sk:px-[1em] sk:py-[0.4em]",
				separate: "sk:px-[1em] sk:py-[0.4em]",
				fontSize: e
			};
			let { joined: r, separate: i, text: a } = g[n.dense ? y[t] : t];
			return {
				joined: `${r} ${a} sk:py-0.5`,
				separate: `${i} ${a} sk:py-0.5`
			};
		}
		let x = {
			left: "sk:justify-start",
			right: "sk:justify-end",
			between: "sk:justify-between",
			around: "sk:justify-around",
			evenly: "sk:justify-evenly"
		}, S = {
			none: "0",
			xs: "4px",
			sm: "8px",
			md: "16px",
			lg: "24px",
			xl: "32px"
		}, C = Q(() => n.square || n.stretch ? "sk:rounded-none" : n.rounded ? "sk:rounded-[1.75rem]" : "sk:rounded-lg"), T = Q(() => {
			if (p.value[c.value] && !p.value[c.value].disable) return c.value;
			let e = p.value.findIndex((e) => e.checked && !e.disable);
			return e > -1 ? e : p.value.findIndex((e) => !e.disable);
		});
		function E(e) {
			s.value.contains(e.relatedTarget) || (c.value = -1);
		}
		return (t, d) => {
			let f = A("q-icon");
			return w(), o("div", {
				ref_key: "root",
				ref: s,
				"data-slot": "toggle-group",
				"data-variant": l.value,
				role: "radiogroup",
				"aria-disabled": e.disable || void 0,
				"aria-readonly": e.readonly || void 0,
				class: _([
					"sk:max-w-full sk:align-middle",
					e.spread ? "sk:flex sk:w-full" : "sk:inline-flex sk:w-fit",
					e.vertical ? "sk:flex-col" : "sk:flex-wrap",
					e.stretch && "sk:self-stretch",
					C.value,
					u.value ? [
						"sk:border sk:border-input sk:transition-[border-color,box-shadow]",
						"sk:has-focus-visible:border-ring sk:has-focus-visible:ring-3 sk:has-focus-visible:ring-ring/50",
						"sk:not-has-[.q-badge--floating]:overflow-clip"
					] : "sk:gap-1"
				]),
				onFocusout: E
			}, [
				(w(!0), o(Z, null, O(p.value, (l, d) => (w(), o("button", h({
					key: d,
					type: "button"
				}, { ref_for: !0 }, l.attributes, {
					"data-slot": "toggle-group-item",
					role: "radio",
					"aria-checked": l.checked,
					"data-state": l.checked ? "on" : "off",
					disabled: l.disable,
					tabindex: d === T.value ? 0 : -1,
					class: [
						"sk:relative sk:inline-flex sk:items-center sk:gap-1 sk:font-medium",
						"sk:cursor-pointer sk:transition-colors sk:select-none",
						"sk:disabled:cursor-not-allowed! sk:disabled:opacity-50!",
						e.spread && !e.vertical && "sk:flex-[1_1_0%]",
						u.value ? ["sk:-ms-px sk:-mt-px sk:max-w-[calc(100%+1px)] sk:border-s sk:border-t sk:border-input", "sk:focus-visible:outline-2 sk:focus-visible:-outline-offset-2 sk:focus-visible:outline-ring"] : [C.value, "sk:max-w-full sk:outline-none sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50"],
						l.classes
					],
					style: l.style,
					onFocus: (e) => c.value = d,
					onClick: (e) => function(e, t) {
						n.readonly || (e.checked ? n.clearable && (r("update:modelValue", null, null), r("clear")) : r("update:modelValue", e.value, e.original), r("click", t));
					}(l, e),
					onKeydown: (e) => function(e, t) {
						if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
						let n = p.value.flatMap((e, t) => e.disable ? [] : [t]), r = n.indexOf(t), i = {
							ArrowUp: -1,
							ArrowLeft: -1,
							ArrowDown: 1,
							ArrowRight: 1
						}[e.key], a;
						if (e.key.match(/^Arrow(Left|Right)$/) && getComputedStyle(s.value).direction === "rtl" && (i = -i), i) a = n.at((r + i) % n.length);
						else if (e.key === "Home") a = n[0];
						else if (e.key === "End") a = n.at(-1);
						else return;
						e.preventDefault(), e.stopPropagation(), s.value.querySelectorAll(":scope > [data-slot=\"toggle-group-item\"]")[a]?.focus();
					}(e, d)
				}), [
					l.icon ? (w(), i(f, {
						key: 0,
						name: l.icon,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : a("", !0),
					l.hasLabel ? (w(), o("span", {
						key: 1,
						class: _(l.noWrap ? "sk:min-w-0 sk:truncate" : "sk:min-w-0")
					}, P(l.label), 3)) : a("", !0),
					l.slot ? k(t.$slots, l.slot, {}, void 0, void 0, 2) : a("", !0),
					l.iconRight ? (w(), i(f, {
						key: 3,
						name: l.iconRight,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : a("", !0)
				], 16, l1))), 128)),
				e.name && !e.disable && p.value.some((e) => e.checked) ? (w(), o("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: e.modelValue
				}, null, 8, u1)) : a("", !0),
				k(t.$slots, "default")
			], 42, c1);
		};
	}
},
// src/tooltip/Tooltip.vue
n0 = 10, r0 = {
	__name: "Tooltip",
	setup(e, { expose: t }) {
		let n = D(null), r = D(null), a = null, o = null;
		function c() {
			(function() {
				let e = r.value, t = e.parentElement;
				if (o?.isConnected || (o = document.querySelector(`[aria-describedby~="${CSS.escape(t.id)}"]`)), !o) return;
				let n = t.getBoundingClientRect(), i = o.getBoundingClientRect(), a = n.top >= i.bottom ? "top" : n.bottom <= i.top ? "bottom" : n.left >= i.right ? "left" : n.right <= i.left ? "right" : null;
				if (a) {
					let [r, o, s, c] = ["top", "bottom"].includes(a) ? [
						"left",
						"right",
						"offsetWidth",
						"clientLeft"
					] : [
						"top",
						"bottom",
						"offsetHeight",
						"clientTop"
					], l = (n[o] - n[r]) / t[s] || 1, u = Math.min(n0 * l, (n[o] - n[r]) / 2), d = (i[r] + i[o]) / 2, f = Math.min(Math.max(d, n[r] + u), n[o] - u);
					(f < i[r] || f > i[o]) && (a = null), e.style.setProperty("--arrow-position", `${(f - n[r]) / l - t[c]}px`);
				}
				e.dataset.side = a ?? "none";
			})(), a = requestAnimationFrame(c);
		}
		function l() {
			cancelAnimationFrame(a), o = null;
		}
		return t({
			show: (e) => n.value?.show(e),
			hide: (e) => n.value?.hide(e),
			toggle: (e) => n.value?.toggle(e),
			updatePosition: () => n.value?.updatePosition()
		}), U(r, (e) => {
			l(), e && c();
		}), b(l), (e, t) => {
			let a = A("q-tooltip");
			return w(), i(a, {
				ref_key: "tooltip",
				ref: n,
				"data-slot": "tooltip",
				offset: [8, 8],
				"transition-show": "shadcn-tooltip",
				"transition-hide": "shadcn-tooltip",
				"transition-duration": 150,
				class: "sk:rounded-md sk:bg-foreground sk:px-3 sk:py-1.5 sk:text-xs sk:text-balance sk:text-background"
			}, {
				default: W(() => [s("span", {
					ref_key: "arrow",
					ref: r,
					"data-slot": "tooltip-arrow",
					"data-side": "none",
					"aria-hidden": "true"
				}, null, 512), k(e.$slots, "default")]),
				_: 3
			}, 512);
		};
	}
};
export { e as Attachment, t as Avatar, n as Badge, r as Banner, et as Breadcrumb, nt as BreadcrumbItem, ct as Bubble, ln as Button, rr as Card, ir as CardActions, ar as CardSection, di as ChatMessage, ca as Checkbox, ti as CircularProgress, la as Dialog, nr as DropdownButton, eo as HoverCard, ls as Input, nc as InputOtp, oc as Marker, lc as Menu, el as Menubar, rl as MenubarMenu, ul as NativeSelect, nu as NavigationMenu, ou as NavigationMenuItem, lu as NavigationMenuLink, rd as Number, od as Pagination, sd as Popup, ud as Progress, ip as Questionnaire, em as Radio, r_ as Range, lm as Select, dm as Separator, nh as Sheet, rh as Skeleton, n_ as Slider, ah as Spinner, eg as Switch, i_ as Tab, a_ as Tabs, s1 as Toast, t0 as Toggle, r0 as Tooltip };

//# sourceMappingURL=index.js.map
