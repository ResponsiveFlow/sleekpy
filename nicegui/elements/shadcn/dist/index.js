import { Fragment as W, Teleport as K, computed as J, createBlock as Z, createCommentVNode as i, createElementBlock as a, createElementVNode as o, createSlots as s, createTextVNode as c, createVNode as l, getCurrentInstance as u, guardReactiveProps as d, h as f, inject as p, mergeProps as m, nextTick as h, normalizeClass as g, normalizeProps as _, normalizeStyle as v, onBeforeUnmount as y, onMounted as b, onUnmounted as x, onUpdated as S, openBlock as C, provide as w, reactive as T, ref as E, renderList as D, renderSlot as O, resolveComponent as k, resolveDynamicComponent as A, toDisplayString as j, toRaw as M, toRef as N, unref as P, useAttrs as F, useId as I, useSlots as L, vModelText as R, watch as z, withCtx as B, withDirectives as V, withKeys as H, withModifiers as U } from "vue";
// src/avatar/Avatar.vue
var e = {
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
		let t = e, n = F(), r = {
			xs: "20px",
			sm: "24px",
			md: "32px",
			lg: "40px",
			xl: "48px"
		}, s = J(() => [n.class].flat(1e400).some((e) => /(^|\s)bg-/.test(e)) || Object.keys(n.style ?? {}).some((e) => e.startsWith("background"))), c = J(() => {
			let e = t.textColor ? `text-${t.textColor}` : "";
			return t.color === "primary" ? ["sk:bg-primary", e || "sk:text-primary-foreground"] : t.color ? [`bg-${t.color}`, e] : s.value ? [e] : ["sk:bg-muted", e || "sk:text-muted-foreground"];
		});
		return (t, n) => {
			let s = k("q-icon");
			return C(), a("div", {
				"data-slot": "avatar",
				class: g([
					"q-avatar sk:isolate sk:shrink-0 sk:select-none",
					e.square ? "q-avatar--square sk:rounded-none" : e.rounded ? "sk:rounded-lg" : "sk:rounded-full",
					"sk:after:pointer-events-none sk:after:absolute sk:after:inset-0 sk:after:box-border sk:after:rounded-[inherit]",
					"sk:after:border sk:after:border-border sk:after:mix-blend-darken sk:dark:after:mix-blend-lighten",
					c.value
				]),
				style: v(e.size && { fontSize: r[e.size] ?? e.size })
			}, [o("div", {
				class: g(["q-avatar__content row flex-center overflow-hidden sk:leading-none", !e.fontSize && "sk:text-[0.4375em] sk:[&>.q-icon]:text-[1.1428em]"]),
				style: v({ fontSize: e.fontSize })
			}, [e.icon === void 0 ? i("", !0) : (C(), Z(s, {
				key: 0,
				name: e.icon
			}, null, 8, ["name"])), O(t.$slots, "default")], 6)], 6);
		};
	}
},
// src/badge/Badge.vue
G = ["data-variant"], t = {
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
		let t = e, n = F(), r = {
			default: "sk:border-transparent sk:bg-primary sk:text-primary-foreground",
			secondary: "sk:border-transparent sk:bg-secondary sk:text-secondary-foreground",
			destructive: "sk:border-transparent sk:bg-destructive/10 sk:text-destructive sk:dark:bg-destructive/20 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40",
			outline: "sk:border-border sk:bg-transparent sk:text-foreground",
			ghost: "sk:border-transparent sk:bg-transparent sk:text-inherit sk:hover:bg-muted sk:hover:text-muted-foreground sk:dark:hover:bg-muted/50",
			link: "sk:border-transparent sk:bg-transparent sk:text-primary sk:underline-offset-4 sk:hover:underline"
		}, i = J(() => t.variant ? t.variant in r ? t.variant : "default" : t.outline ? "outline" : "default"), o = J(() => [n.class].flat(1e400).some((e) => /(^|\s)bg-/.test(e)) || Object.keys(n.style ?? {}).some((e) => e.startsWith("background"))), s = J(() => {
			let e = t.textColor ? ` text-${t.textColor}` : "";
			if (t.color && t.color !== "primary") {
				let n = t.textColor || t.color;
				return i.value === "outline" ? `sk:border-current sk:bg-transparent text-${n}` : i.value === "ghost" ? `sk:border-transparent sk:bg-transparent sk:hover:bg-current/10 text-${n}` : i.value === "link" ? `${r.link} text-${n}` : `sk:border-transparent bg-${t.color} sk:text-white${e}`;
			}
			return !t.color && o.value ? `sk:border-transparent sk:text-white${e}` : r[i.value] + e;
		}), l = J(() => t.multiLine ? `${t.rounded ? "sk:rounded-2xl" : "sk:rounded-lg"} sk:whitespace-normal sk:wrap-anywhere` : "sk:rounded-4xl sk:whitespace-nowrap");
		return (t, n) => (C(), a("span", {
			"data-slot": "badge",
			"data-variant": i.value,
			role: "status",
			class: g([
				"q-badge sk:box-border sk:inline-flex sk:items-center sk:justify-center sk:gap-1",
				"sk:border sk:text-xs sk:font-medium sk:outline-none",
				"sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50",
				"sk:[&>svg]:pointer-events-none sk:[&>svg]:size-3",
				"sk:empty:size-3 sk:empty:min-h-0 sk:empty:min-w-0 sk:empty:p-0",
				e.multiLine ? "sk:max-w-full" : "sk:w-fit sk:shrink-0",
				e.floating ? "q-badge--floating sk:min-h-4.5 sk:min-w-4.5 sk:px-1 sk:py-0" : "sk:min-h-5 sk:min-w-5 sk:px-2 sk:py-0.5",
				e.transparent && "sk:opacity-80",
				s.value,
				l.value
			]),
			style: v({ verticalAlign: e.align })
		}, [c(j(e.label), 1), O(t.$slots, "default")], 14, G));
	}
},
// src/breadcrumb/Breadcrumb.vue
ee = {
	"aria-label": "breadcrumb",
	"data-slot": "breadcrumb",
	class: "sk:text-sm sk:text-muted-foreground"
}, q = {
	"data-slot": "breadcrumb-list",
	class: "sk:m-0 sk:flex sk:list-none sk:flex-wrap sk:items-center sk:gap-1.5 sk:p-0 sk:wrap-anywhere"
}, n = {
	__name: "Breadcrumb",
	props: { separator: {
		type: String,
		default: "chevron_right"
	} },
	setup(e) {
		let t = e;
		return w("breadcrumbSeparator", N(() => t.separator)), (e, t) => (C(), a("nav", ee, [o("ol", q, [O(e.$slots, "default")])]));
	}
},
// src/breadcrumb/BreadcrumbItem.vue
Y = {
	"data-slot": "breadcrumb-separator",
	"aria-hidden": "true",
	class: "sk:text-muted-foreground"
}, X = { key: 1 }, r = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "BreadcrumbItem",
	props: {
		label: String,
		icon: String,
		href: String,
		hasMenu: Boolean
	},
	setup(e) {
		let t = e, n = F(), r = p("breadcrumbSeparator", E("chevron_right")), s = J(() => /^[a-z0-9_]{2,}$/.test(r.value)), l = (e) => Object.fromEntries(Object.entries(n).filter(([t]) => ((e) => /^(onClick|aria-|target$|rel$|download$|tabindex$)/.test(e))(t) === e)), u = E("");
		b(() => setTimeout(() => u.value = window.path_prefix ?? ""));
		let d = J(() => (t.href?.startsWith("/") ? u.value : "") + t.href);
		function f() {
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
				attrs: { href: d.value }
			};
		}
		return (t, n) => {
			let u = k("q-icon");
			return C(), a("li", m({ "data-slot": "breadcrumb-item" }, l(!1), { class: ["sk:inline-flex sk:items-center sk:gap-1.5", f().is === "span" && "sk:text-foreground"] }), [o("span", Y, [s.value ? (C(), Z(u, {
				key: 0,
				name: P(r),
				class: "sk:text-[14px] sk:rtl:-scale-x-100"
			}, null, 8, ["name"])) : (C(), a(W, { key: 1 }, [c(j(P(r)), 1)], 64))]), (C(), Z(A(f().is), m({
				...f().attrs,
				...l(!0)
			}, {
				"data-slot": f().is === "span" ? "breadcrumb-page" : "breadcrumb-link",
				class: [
					"sk:m-0 sk:inline-flex sk:items-center sk:gap-1 sk:border-0 sk:bg-transparent sk:p-0 sk:no-underline",
					"sk:[font:inherit] sk:text-inherit",
					f().is !== "span" && "sk:cursor-pointer sk:rounded-sm sk:outline-none sk:transition-colors sk:hover:text-foreground sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50"
				]
			}), {
				default: B(() => [
					e.icon ? (C(), Z(u, {
						key: 0,
						name: e.icon,
						class: "sk:text-base",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : i("", !0),
					e.label ? (C(), a("span", X, j(e.label), 1)) : i("", !0),
					O(t.$slots, "default")
				]),
				_: 3
			}, 16, ["data-slot", "class"]))], 16);
		};
	}
}),
// src/button/variants.mjs
Q = "sk:inline-flex sk:items-center sk:justify-center sk:gap-1.5 sk:shrink-0 sk:relative sk:align-middle sk:text-sm sk:font-medium sk:whitespace-nowrap sk:outline-none sk:cursor-pointer sk:select-none sk:active:not-data-disabled:not-aria-[haspopup]:translate-y-px sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50 sk:data-disabled:opacity-50! sk:data-disabled:cursor-not-allowed", te = {
	default: "sk:bg-primary sk:text-primary-foreground sk:not-data-disabled:hover:bg-primary/80",
	destructive: "sk:bg-destructive/10 sk:text-destructive sk:not-data-disabled:hover:bg-destructive/20 sk:dark:bg-destructive/20 sk:dark:not-data-disabled:hover:bg-destructive/30 sk:focus-visible:border-destructive/40 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40",
	outline: "sk:border sk:border-border sk:bg-background sk:text-foreground sk:not-data-disabled:hover:bg-muted sk:aria-expanded:bg-muted sk:dark:bg-input/30 sk:dark:border-input sk:dark:not-data-disabled:hover:bg-input/50",
	secondary: "sk:bg-secondary sk:text-secondary-foreground sk:not-data-disabled:hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
	ghost: "sk:not-data-disabled:hover:bg-muted sk:not-data-disabled:hover:text-foreground sk:aria-expanded:bg-muted sk:dark:not-data-disabled:hover:bg-muted/50",
	link: "sk:text-primary sk:underline-offset-4 sk:not-data-disabled:hover:underline"
}, ne = "sk:transition-[box-shadow,translate,filter]", re = ne + " sk:not-data-disabled:hover:brightness-90", ie = ne + " sk:border sk:border-current sk:not-data-disabled:hover:bg-current/10", ae = ne + " sk:not-data-disabled:hover:bg-current/10", oe = {
	xs: "sk:min-h-6 sk:min-w-6 sk:gap-1 sk:px-2 sk:text-xs",
	sm: "sk:min-h-7 sk:min-w-7 sk:gap-1 sk:px-2.5 sk:text-[0.8rem]",
	default: "sk:min-h-8 sk:min-w-8 sk:px-2.5 sk:py-1",
	lg: "sk:min-h-9 sk:min-w-9 sk:px-2.5 sk:py-1"
}, se = {
	xs: "sk:min-h-6 sk:min-w-6 sk:p-0.5 sk:text-xs",
	sm: "sk:min-h-7 sk:min-w-7 sk:p-1",
	default: "sk:min-h-8 sk:min-w-8 sk:p-1",
	lg: "sk:min-h-9 sk:min-w-9 sk:p-1"
}, ce = {
	md: "default",
	xl: "lg"
}, le = {
	lg: "default",
	default: "sm",
	sm: "xs",
	xs: "xs"
},
// src/button/Button.vue
ue = { key: 2 }, de = {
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
		let n = e, r = E(null);
		t({
			click: () => r.value?.click(),
			focus: () => r.value?.focus(),
			blur: () => r.value?.blur()
		});
		let s = J(() => n.tag === "a" || n.href !== void 0), c = J(() => n.disable || n.loading), l = J(() => n.label !== void 0 && n.label !== null && n.label !== ""), u = J(() => s.value ? {
			href: c.value ? void 0 : n.href,
			target: n.target,
			role: n.href === void 0 ? "button" : void 0,
			tabindex: c.value ? -1 : 0,
			"aria-disabled": c.value || void 0
		} : {
			type: n.type,
			disabled: c.value
		}), d = J(() => n.variant ? n.variant in te ? n.variant : "default" : n.flat ? "ghost" : n.outline ? "outline" : "default"), f = J(() => {
			let e = n.textColor ? ` text-${n.textColor}` : "";
			return n.color && n.color !== "primary" ? d.value === "outline" ? `${ie} text-${n.textColor || n.color}` : ["ghost", "link"].includes(d.value) ? `${ae} text-${n.textColor || n.color}` : `${re} bg-${n.color} text-${n.textColor || "white"}` : !n.color && d.value === "default" && !n.variant ? re + e : `sk:transition-all ${te[d.value]}${e}`;
		}), p = J(() => {
			if (!n.size) return "default";
			let e = n.size.replace(/^icon-/, "").replace(/^icon$/, "default"), t = ce[e] || e;
			return t in oe ? t : null;
		}), h = J(() => n.size?.startsWith("icon") || n.round || n.icon && !l.value && !n.iconRight), g = J(() => n.dense ? le[p.value] : p.value), _ = J(() => n.fab ? "sk:min-h-14 sk:min-w-14 sk:p-4 sk:shadow-lg" : n.fabMini ? "sk:min-h-10 sk:min-w-10 sk:p-2 sk:shadow-lg" : p.value ? (h.value ? se : oe)[g.value] : h.value ? "sk:p-[0.4em]" : "sk:px-[1em] sk:py-[0.4em]"), v = J(() => n.round || n.rounded || n.fab || n.fabMini ? "sk:rounded-full" : n.square ? "sk:rounded-none" : ["xs", "sm"].includes(g.value) ? "sk:rounded-md" : "sk:rounded-lg"), y = {
			left: "sk:justify-start",
			right: "sk:justify-end",
			between: "sk:justify-between",
			around: "sk:justify-around",
			evenly: "sk:justify-evenly"
		}, b = {
			none: "0",
			xs: "4px",
			sm: "8px",
			md: "16px",
			lg: "24px",
			xl: "32px"
		}, x = J(() => ({
			fontSize: p.value ? void 0 : n.size,
			...n.padding && {
				padding: n.padding.split(/\s+/).map((e) => b[e] || e).join(" "),
				minWidth: "0",
				minHeight: "0"
			}
		}));
		function S(e) {
			c.value && (e.preventDefault(), e.stopImmediatePropagation());
		}
		return (t, n) => {
			let h = k("q-icon");
			return C(), Z(A(s.value ? "a" : "button"), m({
				ref_key: "root",
				ref: r,
				"data-slot": "button",
				"data-variant": d.value,
				"data-size": p.value || e.size,
				"data-disabled": c.value ? "" : void 0,
				"aria-busy": e.loading || void 0
			}, u.value, {
				class: [
					P(Q),
					_.value,
					f.value,
					v.value,
					y[e.align],
					e.stack && "sk:flex-col"
				],
				style: x.value,
				onClickCapture: S
			}), {
				default: B(() => [
					e.loading ? O(t.$slots, "loading", {}, () => [n[0] ||= o("svg", {
						class: "sk:size-4 sk:animate-spin",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2"
					}, [o("path", {
						d: "M21 12a9 9 0 1 1-6.219-8.56",
						"stroke-linecap": "round"
					})], -1)], void 0, 0) : i("", !0),
					e.icon && !e.loading ? (C(), Z(h, {
						key: 1,
						name: e.icon,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : i("", !0),
					l.value ? (C(), a("span", ue, j(e.label), 1)) : i("", !0),
					e.iconRight ? (C(), Z(h, {
						key: 3,
						name: e.iconRight,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : i("", !0),
					O(t.$slots, "default")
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
et = "sk:min-w-32 sk:rounded-lg sk:bg-popover sk:p-1 sk:text-sm sk:text-popover-foreground sk:shadow-md sk:ring-1 sk:ring-foreground/10",
// src/button/DropdownButton.vue
tt = ["id"], $ = {
	key: 1,
	class: "sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"aria-hidden": "true"
}, nt = {
	key: 1,
	class: "sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"aria-hidden": "true"
}, rt = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, s = n, c = F(), u = E(r.modelValue);
		z(() => r.modelValue, (e) => u.value = e);
		let d = [
			"variant",
			"color",
			"size",
			"flat",
			"outline",
			"dense",
			"square",
			"rounded"
		], f = ["textColor", "text-color"], p = J(() => Object.fromEntries(Object.entries(c).filter(([e]) => [...d, ...f].includes(e)))), h = J(() => {
			let { id: e, class: t, style: n, ...r } = c;
			return r;
		}), _ = J(() => ({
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
			class: [et, r.contentClass],
			style: r.contentStyle
		}));
		function y(e) {
			s("show", e), s("update:modelValue", !0);
		}
		function b(e) {
			s("hide", e), s("update:modelValue", !1);
		}
		return t({
			show: () => u.value = !0,
			hide: () => u.value = !1,
			toggle: () => u.value = !u.value
		}), (t, n) => {
			let r = k("q-icon"), d = k("q-menu");
			return e.split ? (C(), a("div", {
				key: 0,
				id: P(c).id,
				"data-slot": "button-group",
				class: g(["sk:inline-flex sk:rounded-lg sk:align-middle", P(c).class]),
				style: v(P(c).style)
			}, [l(de, m(h.value, {
				disable: e.disable || e.disableMainBtn,
				onClick: n[0] ||= (e) => u.value = !1
			}), {
				default: B(() => [O(t.$slots, "label")]),
				_: 3
			}, 16, ["disable"]), l(de, m(p.value, {
				disable: e.disable || e.disableDropdown,
				"aria-label": e.toggleAriaLabel || P(c).label,
				"aria-expanded": u.value,
				"aria-haspopup": "true",
				class: "sk:px-1.5!"
			}), {
				default: B(() => [o("span", { class: g(["sk:inline-flex sk:transition-transform", u.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (C(), Z(r, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-[1.15em]",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (C(), a("svg", $, [...n[7] ||= [o("path", {
					d: "m6 9 6 6 6-6",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, null, -1)]]))], 2), e.disableDropdown ? i("", !0) : (C(), Z(d, m({
					key: 0,
					modelValue: u.value,
					"onUpdate:modelValue": n[1] ||= (e) => u.value = e
				}, _.value, {
					"data-slot": "popover",
					"data-menu": "",
					onBeforeShow: n[2] ||= (e) => s("before-show", e),
					onBeforeHide: n[3] ||= (e) => s("before-hide", e),
					onShow: y,
					onHide: b
				}), {
					default: B(() => [O(t.$slots, "default")]),
					_: 3
				}, 16, ["modelValue"]))]),
				_: 3
			}, 16, [
				"disable",
				"aria-label",
				"aria-expanded"
			])], 14, tt)) : (C(), Z(de, m({ key: 1 }, P(c), {
				disable: e.disable || e.disableMainBtn,
				"aria-label": e.toggleAriaLabel,
				"aria-expanded": u.value,
				"aria-haspopup": "true"
			}), {
				default: B(() => [
					O(t.$slots, "label"),
					o("span", { class: g(["sk:inline-flex sk:transition-transform", u.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (C(), Z(r, {
						key: 0,
						name: e.dropdownIcon,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : (C(), a("svg", nt, [...n[8] ||= [o("path", {
						d: "m6 9 6 6 6-6",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, null, -1)]]))], 2),
					e.disableDropdown ? i("", !0) : (C(), Z(d, m({
						key: 0,
						modelValue: u.value,
						"onUpdate:modelValue": n[4] ||= (e) => u.value = e
					}, _.value, {
						"data-slot": "popover",
						"data-menu": "",
						onBeforeShow: n[5] ||= (e) => s("before-show", e),
						onBeforeHide: n[6] ||= (e) => s("before-hide", e),
						onShow: y,
						onHide: b
					}), {
						default: B(() => [O(t.$slots, "default")]),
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
it = {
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
		return (t, n) => (C(), Z(A(e.tag), {
			"data-slot": "card",
			"data-theme": e.dark === null ? void 0 : e.dark ? "dark" : "light",
			class: g([
				"q-card sk:bg-card sk:text-card-foreground",
				e.square ? "sk:rounded-none" : "sk:rounded-xl",
				e.bordered && "sk:border sk:border-border",
				!e.flat && !e.bordered && "sk:ring-1 sk:ring-foreground/10",
				(e.flat || e.bordered) && "sk:shadow-none"
			])
		}, {
			default: B(() => [O(t.$slots, "default")]),
			_: 3
		}, 8, ["data-theme", "class"]));
	}
},
// src/card/CardActions.vue
at = {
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
		}, i = J(() => t.vertical ? ["sk:flex-col", r[t.align] || r.stretch] : ["sk:flex-wrap sk:items-center", n[t.align] || n.left]);
		return (e, t) => (C(), a("div", {
			"data-slot": "card-footer",
			class: g(["q-card__actions sk:flex sk:gap-2", i.value])
		}, [O(e.$slots, "default")], 2));
	}
},
// src/card/CardSection.vue
ot = {
	__name: "CardSection",
	props: {
		tag: {
			type: String,
			default: "div"
		},
		horizontal: Boolean
	},
	setup(e) {
		return (t, n) => (C(), Z(A(e.tag), {
			"data-slot": "card-content",
			class: g(["q-card__section", e.horizontal ? "q-card__section--horiz row no-wrap" : "q-card__section--vert"])
		}, {
			default: B(() => [O(t.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
},
// src/circular-progress/CircularProgress.vue
st = [
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"data-state",
	"data-instant"
], ct = ["viewBox"], lt = [
	"cx",
	"cy",
	"r"
], ut = [
	"stroke-width",
	"cx",
	"cy"
], dt = [
	"stroke-width",
	"stroke-linecap",
	"stroke-dashoffset",
	"data-empty",
	"cx",
	"cy"
], en = { key: 1 }, tn = 50, nn = {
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
		}, r = 2 * Math.PI * tn, s = u().appContext.config.globalProperties.$q.lang, c = J(() => Math.max(Number(t.min), Math.min(Number(t.max), Number(t.value) || 0))), l = J(() => (c.value - t.min) / (t.max - t.min) || 0), d = J(() => 100 / (1 - t.thickness / 2)), f = J(() => t.thickness / 2 * d.value), p = J(() => {
			if (t.indeterminate) return r * .75;
			let e = 1 - l.value, n = t.rounded && e > 0 && e < .25 ? f.value / 2 * (1 - e / .25) : 0;
			return r * e + n;
		}), m = J(() => {
			if (t.indeterminate) return;
			let e = (s.rtl ? -1 : 1) * t.angle;
			return t.reverse === (s.rtl === !0) ? `rotate(${e - 90}deg)` : `scaleX(-1) rotate(${-90 - e}deg)`;
		}), h = (e) => e && (e === "primary" ? "sk:text-primary" : `text-${e}`);
		return (t, s) => (C(), a("div", {
			"data-slot": "circular-progress",
			role: "progressbar",
			"aria-valuemin": e.min,
			"aria-valuemax": e.max,
			"aria-valuenow": e.indeterminate ? void 0 : c.value,
			"data-state": e.indeterminate ? "indeterminate" : "determinate",
			"data-instant": e.instantFeedback ? "" : void 0,
			class: "sk:relative sk:inline-block sk:size-[1em] sk:shrink-0 sk:align-middle sk:leading-none",
			style: v({
				fontSize: n[e.size] ?? e.size,
				"--circular-duration": e.animationSpeed ? `${Number.parseFloat(e.animationSpeed)}ms` : void 0
			})
		}, [(C(), a("svg", {
			class: g(["sk:block sk:size-full", e.indeterminate && "sk:animate-spin sk:motion-reduce:[animation-duration:3s]"]),
			style: v({ transform: m.value }),
			viewBox: `${d.value / 2} ${d.value / 2} ${d.value} ${d.value}`,
			fill: "none",
			"aria-hidden": "true"
		}, [
			e.centerColor && e.centerColor !== "transparent" ? (C(), a("circle", {
				key: 0,
				"data-slot": "circular-progress-center",
				class: g(h(e.centerColor)),
				fill: "currentColor",
				cx: d.value,
				cy: d.value,
				r: tn - f.value / 2
			}, null, 10, lt)) : i("", !0),
			e.trackColor === "transparent" ? i("", !0) : (C(), a("circle", {
				key: 1,
				"data-slot": "circular-progress-track",
				class: g(h(e.trackColor) || "sk:text-muted"),
				stroke: "currentColor",
				"stroke-width": f.value,
				cx: d.value,
				cy: d.value,
				r: tn
			}, null, 10, ut)),
			o("circle", {
				"data-slot": "circular-progress-indicator",
				class: g(h(e.color)),
				stroke: "currentColor",
				"stroke-width": f.value,
				"stroke-linecap": e.rounded ? "round" : "butt",
				"stroke-dasharray": r,
				"stroke-dashoffset": p.value,
				"data-empty": l.value === 0 && !e.indeterminate ? "" : void 0,
				cx: d.value,
				cy: d.value,
				r: tn
			}, null, 10, dt)
		], 14, ct)), e.showValue ? (C(), a("div", {
			key: 0,
			"data-slot": "circular-progress-value",
			class: "sk:absolute sk:inset-0 sk:flex sk:items-center sk:justify-center sk:text-[0.25em] sk:tabular-nums",
			style: v({ fontSize: e.fontSize })
		}, [t.$slots.default ? O(t.$slots, "default", {}, void 0, void 0, 0) : (C(), a("div", en, j(c.value), 1))], 4)) : i("", !0)], 12, st));
	}
},
// src/checkbox/Checkbox.vue
rn = ["id"], an = [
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
], on = {
	key: 0,
	class: "sk:size-3.5",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.5",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, sn = ["d"], cn = ["name", "value"], ln = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, un = {
	key: 3,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, dn = ["id"], er = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, s = n, l = F(), u = J(() => {
			let { id: e, class: t, style: n, ...r } = l;
			return r;
		}), d = I(), f = E(null), p = J(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), h = J(() => r.val !== void 0 && Array.isArray(r.modelValue)), _ = J(() => h.value ? p.value > -1 : r.modelValue === r.trueValue), y = J(() => h.value ? p.value === -1 : r.modelValue === r.falseValue), b = J(() => _.value ? "checked" : y.value ? "unchecked" : "indeterminate"), x = J(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[b.value]), S = J(() => b.value === "unchecked" && r.error ? "sk:border-destructive sk:dark:bg-input/30" : b.value === "unchecked" ? "sk:border-input sk:dark:bg-input/30" : r.color && r.color !== "primary" ? `sk:border-transparent bg-${r.color} text-white` : "sk:border-primary sk:bg-primary sk:text-primary-foreground");
		function w(e) {
			r.disable || s("update:modelValue", function() {
				if (h.value) return _.value ? r.modelValue.filter((e, t) => t !== p.value) : [...r.modelValue, r.val];
				let e = r.toggleOrder === "ft";
				if (_.value) {
					if (!e || !r.toggleIndeterminate) return r.falseValue;
				} else if (y.value) {
					if (e || !r.toggleIndeterminate) return r.trueValue;
				} else return e ? r.falseValue : r.trueValue;
				return r.indeterminateValue;
			}(), e);
		}
		return t({
			toggle: w,
			focus: () => f.value?.focus(),
			blur: () => f.value?.blur()
		}), (t, n) => {
			let r = k("q-icon");
			return C(), a("div", {
				id: P(l).id,
				"data-slot": "checkbox-field",
				class: g(["sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle", P(l).class]),
				style: v(P(l).style)
			}, [o("div", m({
				ref_key: "control",
				ref: f,
				"data-slot": "checkbox",
				role: "checkbox",
				"aria-label": e.label,
				"aria-checked": b.value === "indeterminate" ? "mixed" : _.value,
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? P(d) : void 0,
				onClick: U(w, ["stop", "prevent"]),
				onKeydown: n[0] ||= H(U(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: H(U(w, ["stop", "prevent"]), ["enter", "space"])
			}, u.value, {
				"data-state": b.value,
				"data-disabled": e.disable ? "" : void 0,
				tabindex: e.disable ? -1 : e.tabindex,
				class: [
					"sk:group/checkbox sk:inline-flex sk:items-center sk:gap-2 sk:align-middle sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				]
			}), [
				x.value ? (C(), Z(r, {
					key: 0,
					name: x.value,
					class: g(["sk:text-xl", _.value && e.color && `text-${e.color}`]),
					"aria-hidden": "true"
				}, null, 8, ["name", "class"])) : (C(), a("span", {
					key: 1,
					"data-slot": "checkbox-box",
					class: g([
						"sk:relative sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-[4px] sk:border",
						"sk:transition-colors sk:group-focus-visible/checkbox:border-ring",
						"sk:group-focus-visible/checkbox:ring-3 sk:group-focus-visible/checkbox:ring-ring/50",
						S.value
					])
				}, [b.value === "unchecked" ? i("", !0) : (C(), a("svg", on, [o("path", { d: _.value ? "M20 6 9 17l-5-5" : "M5 12h14" }, null, 8, sn)]))], 2)),
				e.name && _.value && !e.disable ? (C(), a("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: h.value ? e.val : e.trueValue
				}, null, 8, cn)) : i("", !0),
				o("span", ln, [c(j(e.label), 1), O(t.$slots, "default")]),
				e.required ? (C(), a("span", un, "*")) : i("", !0)
			], 16, an), e.error && e.errorMessage ? (C(), a("span", {
				key: 0,
				id: P(d),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, j(e.errorMessage), 9, dn)) : i("", !0)], 14, rn);
		};
	}
}),
// src/dialog/Dialog.vue
tr = {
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
			document.documentElement.classList.add("nicegui-dialog-open");
		}
		function i() {
			document.documentElement.classList.remove("nicegui-dialog-open");
		}
		return x(i), (t, a) => {
			let o = k("q-dialog");
			return C(), Z(o, {
				ref: "qRef",
				"data-slot": "dialog",
				position: e.position,
				"transition-show": e.transitionShow ?? n(),
				"transition-hide": e.transitionHide ?? n(),
				"transition-duration": e.transitionDuration,
				onShow: r,
				onHide: i
			}, {
				default: B(() => [O(t.$slots, "default")]),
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
nr = /* @__PURE__ */ new Set(), rr = Symbol("hover-card"), ir = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		}, i = {
			start: "top",
			center: "center",
			end: "bottom"
		}, a = {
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
				anchor: `${i[e]} left`,
				self: `${i[e]} right`,
				offset: [4, 0]
			}),
			right: (e) => ({
				anchor: `${i[e]} right`,
				self: `${i[e]} left`,
				offset: [4, 0]
			})
		}, o = J(() => [n.modelValue].flat()[0] === !0), { proxy: s } = u(), c = E(null), l = null, d = null, f = null, h = !1, g = {
			parent: p(rr, null),
			opened: !1,
			cancelClose: v,
			scheduleClose: x,
			close: S
		};
		w(rr, g);
		function _() {
			clearTimeout(d), d = null;
		}
		function v() {
			clearTimeout(f);
		}
		function x() {
			v(), f = setTimeout(() => {
				let e = c.value?.contentEl;
				l.matches(":focus-visible") || l.querySelector(":focus-visible") || e?.querySelector(":focus-visible") || S();
			}, n.closeDelay * 1e3);
		}
		function S() {
			_(), v(), c.value?.hide();
		}
		function T() {
			for (let e = g; e; e = e.parent) e.cancelClose();
		}
		function D() {
			T(), o.value || d || h || (d = setTimeout(A, n.openDelay * 1e3));
		}
		function A() {
			if (d = null, [...nr].some((e) => e.anchor !== l && l.contains(e.anchor) && e.anchor.matches(":hover"))) return;
			let e = /* @__PURE__ */ new Set();
			for (let t = g.parent; t; t = t.parent) e.add(t);
			for (let t of nr) t !== g && t.opened && !e.has(t) && t.close();
			g.opened = !0, c.value?.show();
		}
		let j = (e) => l.contains(e) || !!c.value?.contentEl?.contains(e), M = {
			pointerover: (e) => e.pointerType !== "touch" && D(),
			pointerleave: (e) => {
				e.pointerType !== "touch" && (h = !1, _(), x());
			},
			focusin: (e) => e.target.matches(":focus-visible") && D(),
			focusout: (e) => {
				j(e.relatedTarget) || (h = !1, _(), x());
			},
			keydown: (e) => e.key === "Escape" && _()
		}, N = {
			onPointerenter: (e) => e.pointerType !== "touch" && T(),
			onPointerleave: (e) => {
				if (e.pointerType !== "touch") for (let e = g; e; e = e.parent) e.scheduleClose();
			},
			onFocusin: () => T(),
			onFocusout: (e) => j(e.relatedTarget) || x(),
			onEscapeKey: () => h = !0
		};
		return z(o, (e) => e || (g.opened = !1)), b(() => {
			for (l = s.$el.parentElement; l.classList.contains("q-anchor--skip");) l = l.parentElement;
			for (let [e, t] of Object.entries(M)) l.addEventListener(e, t);
			g.anchor = l, nr.add(g);
		}), y(() => {
			_(), v(), nr.delete(g);
			for (let [e, t] of Object.entries(M)) l?.removeEventListener(e, t);
		}), t({
			show: (e) => c.value?.show(e),
			hide: (e) => c.value?.hide(e),
			toggle: (e) => c.value?.toggle(e),
			updatePosition: () => c.value?.updatePosition()
		}), (t, n) => {
			let r = k("q-menu");
			return C(), Z(r, m({
				ref_key: "menu",
				ref: c,
				"data-slot": "hover-card",
				"model-value": o.value,
				"no-parent-event": "",
				"no-focus": "",
				"no-refocus": ""
			}, {
				...a[e.side](e.align),
				...N,
				...t.$attrs
			}, {
				"transition-show": "shadcn-menu",
				"transition-hide": "shadcn-menu",
				"transition-duration": 100,
				class: "sk:box-border sk:w-64 sk:rounded-lg sk:bg-popover sk:p-2.5 sk:text-sm sk:text-popover-foreground sk:shadow-md sk:ring-1 sk:ring-foreground/10 sk:outline-none"
			}), {
				default: B(() => [O(t.$slots, "default")]),
				_: 3
			}, 16, ["model-value"]);
		};
	}
}),
// src/field/props.mjs
ar = {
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
}, or = {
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
function sr(e) {
	return Object.fromEntries(Object.keys(ar).map((t) => [t, e[t]]));
}
// src/field/Field.vue
var cr = ["data-invalid", "data-disabled"], lr = ["for"], ur = {
	key: 0,
	class: "sk:ml-1 sk:text-destructive",
	"aria-hidden": "true"
}, dr = { class: "sk:flex sk:w-full sk:items-center sk:gap-2" }, ei = {
	key: 0,
	"data-slot": "input-addon"
}, ti = {
	key: 1,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, ni = {
	key: 2,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, ri = {
	key: 5,
	"data-slot": "input-addon"
}, ii = {
	key: 1,
	"data-slot": "field-description",
	class: "sk:flex sk:justify-between sk:gap-2 sk:text-sm sk:text-muted-foreground"
}, ai = ["id"], oi = ["id"], si = { key: 0 }, ci = {
	__name: "Field",
	props: {
		...ar,
		controlId: String,
		showClear: Boolean,
		counterText: String
	},
	emits: ["clear", "box-click"],
	setup(e) {
		let t = e, n = J(() => {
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
			let s = k("q-icon");
			return C(), a("div", {
				"data-slot": "field",
				"data-invalid": t.error || void 0,
				"data-disabled": t.disable ? "" : void 0,
				class: "sk:inline-flex sk:min-w-0 sk:flex-col sk:gap-2 sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50"
			}, [
				t.label || t.$slots.label ? (C(), a("label", {
					key: 0,
					"data-slot": "label",
					for: e.controlId,
					class: g(["sk:text-sm sk:leading-none sk:font-medium sk:select-none", t.labelColor && `text-${t.labelColor}`])
				}, [O(t.$slots, "label", {}, () => [c(j(t.label), 1)]), t.required ? (C(), a("span", ur, "*")) : i("", !0)], 10, lr)) : i("", !0),
				o("div", dr, [
					O(t.$slots, "before"),
					o("div", {
						"data-slot": "input-group",
						class: g([
							"sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:items-center sk:gap-1.5 sk:border sk:text-base sk:md:text-sm",
							"sk:transition-[color,box-shadow] sk:has-[[data-control]:focus-visible]:border-ring",
							"sk:has-[[data-control]:focus-visible]:ring-3 sk:has-[[data-control]:focus-visible]:ring-ring/50",
							t.error && "sk:border-destructive! sk:has-[[data-control]:focus-visible]:ring-destructive/20!",
							t.bgColor && `bg-${t.bgColor}`,
							n.value
						]),
						onClick: r[1] ||= (e) => t.$emit("box-click", e)
					}, [
						t.$slots.prepend ? (C(), a("span", ei, [O(t.$slots, "prepend")])) : i("", !0),
						t.prefix ? (C(), a("span", ti, j(t.prefix), 1)) : i("", !0),
						O(t.$slots, "control"),
						t.suffix ? (C(), a("span", ni, j(t.suffix), 1)) : i("", !0),
						e.showClear ? (C(), a("button", {
							key: 3,
							type: "button",
							"data-slot": "input-clear",
							"aria-label": "Clear",
							tabindex: "-1",
							onClick: r[0] ||= (e) => t.$emit("clear")
						}, [l(s, {
							name: t.clearIcon,
							"aria-hidden": "true"
						}, null, 8, ["name"])])) : i("", !0),
						t.loading ? O(t.$slots, "loading", {}, () => [r[2] ||= o("svg", {
							class: "sk:size-4 sk:shrink-0 sk:animate-spin sk:text-muted-foreground",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2"
						}, [o("path", {
							d: "M21 12a9 9 0 1 1-6.219-8.56",
							"stroke-linecap": "round"
						})], -1)], void 0, 4) : i("", !0),
						O(t.$slots, "indicator"),
						t.$slots.append ? (C(), a("span", ri, [O(t.$slots, "append")])) : i("", !0),
						O(t.$slots, "default")
					], 2),
					O(t.$slots, "after")
				]),
				t.error && (t.errorMessage || t.$slots.error) || t.hint || t.$slots.hint || e.counterText || t.$slots.counter ? (C(), a("div", ii, [t.error && (t.errorMessage || t.$slots.error) ? (C(), a("span", {
					key: 0,
					id: `${e.controlId}-description`,
					role: "alert",
					class: "sk:text-destructive"
				}, [O(t.$slots, "error", {}, () => [c(j(t.errorMessage), 1)])], 8, ai)) : (C(), a("span", {
					key: 1,
					id: `${e.controlId}-description`,
					class: g(t.hideHint && "sk:invisible sk:in-focus-within:visible")
				}, [O(t.$slots, "hint", {}, () => [c(j(t.hint), 1)])], 10, oi)), O(t.$slots, "counter", {}, () => [e.counterText ? (C(), a("span", si, j(e.counterText), 1)) : i("", !0)])])) : i("", !0)
			], 8, cr);
		};
	}
},
// src/input/Input.vue
li = {
	key: 0,
	class: "sk:pointer-events-none sk:absolute sk:inset-0 sk:flex sk:items-center sk:overflow-hidden sk:whitespace-pre",
	"aria-hidden": "true"
}, ui = { class: "sk:invisible" }, di = { class: "sk:text-muted-foreground" }, ea = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Input",
	props: {
		...ar,
		...or,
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
		let r = e, c = n, l = F(), u = J(() => {
			let { class: e, style: t, ...n } = l;
			return n;
		}), f = E(null), p = I(), h = J(() => r.for || p), v = E(null), x = J(() => r.type === "textarea" || r.autogrow), S = J(() => {
			let e = String(r.modelValue ?? "");
			return x.value ? e.replace(/\r\n?/g, "\n") : e;
		}), w = J(() => {
			if (r.counter) return r.maxlength === void 0 ? String(S.value.length) : `${S.value.length} / ${r.maxlength}`;
		}), T = /[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}\p{scx=Hangul}]/u;
		function k(e) {
			e.isComposing && (v.value !== null || T.test(e.data)) ? v.value = e.target.value : M(e);
		}
		function M(e) {
			v.value = null, c("update:modelValue", e.target.value);
		}
		function N() {
			c("update:modelValue", null), c("clear", r.modelValue), f.value?.focus();
		}
		let L = J(() => [
			"sk:box-border sk:self-stretch sk:max-h-full",
			r.dense ? "sk:min-h-6.5 sk:py-[3px]" : "sk:min-h-7.5 sk:py-[5px]",
			r.autogrow ? "sk:resize-none sk:field-sizing-content sk:[contain:inline-size] sk:[contain-intrinsic-inline-size:10em]" : r.disable ? "sk:resize-none" : "sk:resize-y sk:pointer-coarse:resize-none"
		]), R = J(() => [
			"sk:[&>div:has(>[data-slot=input-group])]:min-h-0 sk:[&>div:has(>[data-slot=input-group])]:grow",
			"sk:[&>div:has(>[data-slot=input-group])]:items-start",
			"sk:[&>div>[data-slot=input-group]]:self-stretch sk:[&>div>[data-slot=input-group]]:items-start",
			"sk:[&>div>[data-slot=input-group]>svg]:my-1.5",
			r.rounded && "sk:[&>div>[data-slot=input-group]]:rounded-[1rem]",
			r.dense ? "sk:[&>div>[data-slot=input-group]>:is(span,button)]:min-h-6.5 sk:[&>div>[data-slot=input-group]>span:not([data-slot])]:py-[3px]" : "sk:[&>div>[data-slot=input-group]>:is(span,button)]:min-h-7.5 sk:[&>div>[data-slot=input-group]>span:not([data-slot])]:py-[5px]"
		]);
		if (!CSS.supports("field-sizing", "content")) {
			let e, t = () => {
				f.value && r.autogrow && (f.value.style.height = "0", f.value.style.height = `${f.value.scrollHeight}px`);
			}, n = new ResizeObserver(([n]) => {
				n.contentRect.width !== e && t(), e = n.contentRect.width;
			});
			z([
				S,
				v,
				() => r.autogrow,
				() => r.dense
			], t, { flush: "post" }), z(f, (e, t) => {
				t && n.unobserve(t), e && n.observe(e);
			}), y(() => n.disconnect());
		}
		return t({
			focus: () => f.value?.focus(),
			blur: () => f.value?.blur(),
			select: () => f.value?.select(),
			getNativeElement: () => f.value,
			nativeEl: f
		}), b(() => {
			r.autofocus && f.value?.focus();
		}), (t, n) => (C(), Z(ci, m(P(sr)(r), {
			"control-id": h.value,
			"show-clear": e.clearable && S.value !== "" && !t.disable && !e.readonly,
			"counter-text": w.value,
			class: [x.value && R.value, P(l).class],
			style: P(l).style,
			onClear: N
		}), s({
			control: B(() => [o("span", {
				"data-slot": "input-wrapper",
				class: g(["sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:self-stretch", x.value && "sk:last:-mr-2.5 sk:last:*:pr-2.5"])
			}, [(C(), Z(A(x.value ? "textarea" : "input"), m({
				ref_key: "native",
				ref: f,
				"data-slot": "input",
				"data-control": "",
				"aria-label": t.label,
				"aria-invalid": t.error || void 0,
				"aria-describedby": t.error || t.hint ? `${h.value}-description` : void 0,
				"data-autofocus": e.autofocus || void 0
			}, u.value, {
				id: h.value,
				type: x.value ? void 0 : e.type,
				rows: x.value ? e.autogrow ? 1 : e.rows : void 0,
				value: v.value ?? S.value,
				maxlength: e.maxlength,
				required: t.required,
				disabled: t.disable,
				readonly: e.readonly,
				class: [
					"sk:w-full sk:min-w-0 sk:placeholder:text-muted-foreground",
					x.value && L.value,
					e.inputClass
				],
				style: e.inputStyle,
				onInput: k,
				onCompositionend: M,
				onChange: n[0] ||= (e) => c("change", e.target.value)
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
			])), e.shadowText ? (C(), a("span", li, [o("span", ui, j(S.value), 1), o("span", di, j(e.shadowText), 1)])) : i("", !0)], 2)]),
			_: 2
		}, [D(t.$slots, (e, n) => ({
			name: n,
			fn: B((e) => [O(t.$slots, n, _(d(e || {})))])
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
ta = {
	key: 0,
	"data-slot": "input-otp-separator",
	class: "sk:size-4 sk:shrink-0",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"aria-hidden": "true"
}, na = ["data-active"], ra = {
	key: 0,
	"data-slot": "input-otp-caret",
	class: "sk:pointer-events-none sk:absolute sk:h-4 sk:w-px sk:bg-foreground"
}, ia = [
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
], aa = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "InputOtp",
	props: {
		...ar,
		...or,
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
		let r = e, l = n, u = F(), f = J(() => {
			let { class: e, style: t, id: n, ...r } = u;
			return r;
		}), p = I(), h = E(null), x = E(null), S = E(String(r.modelValue ?? "")), w = E(!1), T = E([0, 0]), k = J(() => RegExp(`^(?:${r.pattern})$`, "u")), A = (e) => [...e].filter((e) => k.value.test(e)).join("").slice(0, r.length), M = J(() => {
			let e = 0;
			return (r.groups ?? [r.length]).map((t) => Array.from({ length: t }, () => e++));
		});
		function N(e) {
			let [t, n] = T.value;
			return w.value && (t === n ? e === t : e >= t && e < n);
		}
		function L(e, t) {
			h.value.setSelectionRange(e, t), T.value = [e, t];
		}
		function R(e) {
			let t = Math.max(0, Math.min(e, S.value.length, r.length - 1));
			L(t, Math.min(t + 1, S.value.length));
		}
		function V() {
			let e = h.value;
			if (!e || document.activeElement !== e) return;
			let { selectionStart: t, selectionEnd: n } = e;
			t === n ? R(t) : T.value = [t, n];
		}
		function H(e) {
			let t = S.value;
			e !== t && (S.value = e, l("update:modelValue", e), t.length < r.length && e.length === r.length && l("complete", {
				value: e,
				previous: t
			}));
		}
		function U(e) {
			let t = e.target;
			if (e.inputType?.startsWith("insert") && e.data && !A(e.data)) {
				t.value = S.value, L(...T.value);
				return;
			}
			let n = A(t.value);
			if (n !== t.value) {
				let e = A(t.value.slice(0, t.selectionStart)).length;
				t.value = n, t.setSelectionRange(e, e);
			}
			H(n), V();
		}
		function G(e) {
			e.preventDefault();
			let t = A(e.clipboardData.getData("text"));
			if (!t || r.readonly) return;
			let n = h.value, { selectionStart: i, selectionEnd: a } = n, o = t.length === r.length, s = A(o ? t : S.value.slice(0, i) + t + S.value.slice(a));
			n.value = s;
			let c = o ? s.length : i + t.length;
			n.setSelectionRange(c, c), H(s), V();
		}
		function K(e) {
			if (e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
			let [t, n] = T.value, i = n - t > 1, a = {
				ArrowLeft: i ? t : t - 1,
				ArrowRight: i ? n - 1 : t + 1,
				Home: 0,
				End: r.length
			};
			e.key in a && (e.preventDefault(), R(a[e.key]));
		}
		function ee(e) {
			if (e.button !== 0 || r.disable) return;
			e.preventDefault(), h.value.focus();
			let t = [...x.value.querySelectorAll("[data-slot=input-otp-slot]")].map((t) => {
				let { left: n, width: r } = t.getBoundingClientRect();
				return Math.abs(e.clientX - n - r / 2);
			});
			R(t.indexOf(Math.min(...t)));
		}
		function q() {
			w.value = !0, R(S.value.length);
		}
		z(() => r.modelValue, (e) => {
			let t = String(e ?? "");
			S.value = t, h.value && h.value.value !== t && (h.value.value = t, w.value && R(t.length));
		}), b(() => {
			h.value.value = S.value, document.addEventListener("selectionchange", V), r.autofocus && h.value.focus();
		}), y(() => document.removeEventListener("selectionchange", V));
		let Y = J(() => [
			"sk:relative sk:box-border sk:flex sk:grow sk:items-center sk:justify-center sk:border-y sk:border-r sk:border-solid",
			"sk:text-sm sk:transition-all sk:first:border-l sk:data-active:z-10 sk:data-active:ring-3",
			r.dense ? "sk:size-7" : "sk:size-8",
			r.rounded ? "sk:first:rounded-l-full sk:last:rounded-r-full" : !r.square && "sk:first:rounded-l-lg sk:last:rounded-r-lg",
			r.error ? "sk:border-destructive sk:data-active:ring-destructive/20 sk:dark:data-active:ring-destructive/40" : "sk:border-input sk:data-active:border-ring sk:data-active:ring-ring/50",
			r.bgColor ? `bg-${r.bgColor}` : r.filled || r.standout ? "sk:bg-muted" : r.disable ? "sk:dark:bg-input/80" : "sk:dark:bg-input/30"
		]);
		return t({
			focus: () => h.value?.focus(),
			blur: () => h.value?.blur(),
			select: () => h.value?.select(),
			getNativeElement: () => h.value,
			nativeEl: h
		}), (t, n) => (C(), Z(ci, m(P(sr)(r), {
			"bg-color": void 0,
			"control-id": P(p),
			"data-input-otp": "",
			id: P(u).id,
			class: P(u).class,
			style: P(u).style
		}), s({
			control: B(() => [o("div", {
				ref_key: "slotsContainer",
				ref: x,
				"data-slot": "input-otp",
				dir: "ltr",
				class: "sk:relative sk:flex sk:grow sk:items-center sk:gap-2"
			}, [(C(!0), a(W, null, D(M.value, (s, l) => (C(), a(W, { key: l }, [l ? (C(), a("svg", ta, [...n[1] ||= [o("path", { d: "M5 12h14" }, null, -1)]])) : i("", !0), o("div", {
				"data-slot": "input-otp-group",
				style: v({ flexGrow: s.length }),
				class: g([
					"sk:flex sk:items-center",
					r.rounded ? "sk:rounded-full" : !r.square && "sk:rounded-lg",
					t.error && "sk:ring-3 sk:ring-destructive/20 sk:dark:ring-destructive/40"
				]),
				"aria-hidden": "true"
			}, [(C(!0), a(W, null, D(s, (t) => (C(), a("div", {
				key: t,
				"data-slot": "input-otp-slot",
				"data-active": N(t) ? "" : void 0,
				class: g(Y.value)
			}, [c(j(S.value[t]) + " ", 1), N(t) && T.value[0] === T.value[1] && !e.readonly ? (C(), a("span", ra)) : i("", !0)], 10, na))), 128))], 6)], 64))), 128)), o("input", m({
				ref_key: "native",
				ref: h,
				"data-slot": "input-otp-input",
				type: "text",
				inputmode: e.inputmode,
				autocomplete: "one-time-code",
				autocorrect: "off",
				autocapitalize: "off",
				spellcheck: "false",
				"aria-label": t.label || "One-time code",
				"aria-invalid": t.error || void 0,
				"aria-describedby": t.error || t.hint ? `${P(p)}-description` : void 0,
				"data-autofocus": e.autofocus || void 0
			}, f.value, {
				id: P(p),
				maxlength: e.length,
				required: t.required,
				disabled: t.disable,
				readonly: e.readonly,
				class: "sk:absolute sk:inset-0 sk:z-20 sk:size-full sk:cursor-text sk:disabled:cursor-not-allowed",
				onInput: U,
				onPaste: G,
				onKeydown: K,
				onMousedown: ee,
				onFocus: q,
				onBlur: n[0] ||= (e) => w.value = !1
			}), null, 16, ia)], 512)]),
			default: B(() => [O(t.$slots, "default")]),
			_: 2
		}, [D(Object.keys(t.$slots).filter((e) => e !== "default"), (e) => ({
			name: e,
			fn: B((n) => [O(t.$slots, e, _(d(n || {})))])
		}))]), 1040, [
			"control-id",
			"id",
			"class",
			"style"
		]));
	}
}),
// src/menu/Menu.vue
oa = ".q-item--clickable", sa = "a[href], button, input, select, textarea, [tabindex='0']", ca = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Menu",
	setup(e, { expose: t }) {
		let n = F(), { proxy: r } = u(), i = E(null), a = E();
		w("_q_li_", a);
		let o = (...e) => e.some((e) => ![
			void 0,
			null,
			!1
		].includes(n[e])), s = J(() => m({
			role: a.value,
			offset: o("anchor", "self", "cover", "touch-position", "touchPosition") ? void 0 : [0, 4],
			transitionShow: "shadcn-menu",
			transitionHide: "shadcn-menu",
			transitionDuration: 100,
			class: et,
			"data-slot": "popover",
			"data-menu": "",
			onBeforeShow: c,
			onKeydown: l,
			onPointermove: d
		}, n));
		async function c() {
			await h();
			let e = [...i.value?.contentEl?.querySelectorAll(sa) ?? []];
			a.value = e.length && e.every((e) => e.matches(oa)) ? "menu" : void 0;
		}
		function l(e) {
			let { currentTarget: t, target: n, key: a } = e;
			if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || n !== t && !n.matches(oa)) return;
			let o = getComputedStyle(t).direction === "rtl", s = [...t.querySelectorAll(oa)].filter((e) => e.getClientRects().length), c = s.indexOf(n);
			if (a === "ArrowDown") s[c + 1]?.focus();
			else if (a === "ArrowUp") s.at(c < 0 ? -1 : Math.max(c - 1, 0))?.focus();
			else if (a === "Home") s[0]?.focus();
			else if (a === "End") s.at(-1)?.focus();
			else if (a === (o ? "ArrowLeft" : "ArrowRight") && n.ariaExpanded === "false") n.click();
			else if (a === (o ? "ArrowRight" : "ArrowLeft") && r.$el.parentElement?.closest("[data-slot=\"popover\"]")) i.value.hide(e);
			else return;
			s.length && e.preventDefault();
		}
		function d(e) {
			let t = document.activeElement, n = e.target.closest(oa);
			n && n !== t && e.pointerType !== "touch" && (t === e.currentTarget || e.currentTarget.contains(t) && t.matches(oa)) && n.focus({ preventScroll: !0 });
		}
		return t({
			show: (e) => i.value?.show(e),
			hide: (e) => i.value?.hide(e),
			toggle: (e) => i.value?.toggle(e),
			focus: () => i.value?.focus(),
			updatePosition: () => i.value?.updatePosition()
		}), (e, t) => {
			let n = k("q-menu");
			return C(), Z(n, m({
				ref_key: "menu",
				ref: i
			}, s.value), {
				default: B(() => [O(e.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
}),
// src/native-select/NativeSelect.vue
la = [
	"data-size",
	"data-plain",
	"data-pill"
], ua = [
	"aria-label",
	"aria-invalid",
	"aria-describedby",
	"data-autofocus",
	"id",
	"required",
	"disabled"
], da = {
	key: 0,
	value: "",
	disabled: "",
	hidden: ""
}, eo = ["label"], to = ["value"], no = ["value"], ro = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "NativeSelect",
	props: {
		...ar,
		...or,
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
		let r = e, c = n, l = F(), u = J(() => {
			let { class: e, style: t, ...n } = l;
			return n;
		}), f = E(null), p = I(), h = J(() => r.for || p), v = J(() => r.size === "sm" || r.dense), y = J(() => !(r.borderless || r.filled || r.standout || r.bgColor));
		function x() {
			f.value.value = String(r.modelValue ?? "");
		}
		return S(x), b(() => {
			x(), r.autofocus && f.value.focus();
		}), t({
			focus: () => f.value?.focus(),
			blur: () => f.value?.blur(),
			showPopup: () => f.value?.showPicker(),
			nativeEl: f
		}), (t, n) => (C(), Z(ci, m(P(sr)(r), {
			dense: v.value,
			"control-id": h.value,
			class: P(l).class,
			style: P(l).style
		}), s({
			control: B(() => [o("span", {
				"data-slot": "native-select-wrapper",
				"data-size": v.value ? "sm" : "default",
				"data-plain": y.value && !t.disable || void 0,
				"data-pill": t.rounded || t.square || void 0,
				class: g(["sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:self-stretch", t.rounded ? "sk:first:-ml-3 sk:first:[&>select]:pl-3 sk:last:-mr-3" : "sk:first:-ml-2.5 sk:first:[&>select]:pl-2.5 sk:last:-mr-2.5"])
			}, [o("select", m({
				ref_key: "native",
				ref: f,
				"data-slot": "native-select",
				"data-control": "",
				"aria-label": t.label,
				"aria-invalid": t.error || void 0,
				"aria-describedby": t.error || t.hint ? `${h.value}-description` : void 0,
				"data-autofocus": e.autofocus || void 0
			}, u.value, {
				id: h.value,
				required: t.required,
				disabled: t.disable,
				class: ["sk:w-full sk:min-w-0 sk:truncate sk:pr-8", e.modelValue === null && "sk:text-muted-foreground"],
				onChange: n[0] ||= (e) => c("update:modelValue", Number(e.target.value))
			}), [e.modelValue === null ? (C(), a("option", da, j(e.placeholder), 1)) : i("", !0), (C(!0), a(W, null, D(e.options, (e, t) => (C(), a(W, { key: t }, [e.options ? (C(), a("optgroup", {
				key: 0,
				label: e.group,
				class: "sk:bg-[Canvas] sk:text-[CanvasText]"
			}, [(C(!0), a(W, null, D(e.options, (e) => (C(), a("option", {
				key: e.value,
				value: e.value,
				class: "sk:bg-[Canvas] sk:text-[CanvasText]"
			}, j(e.label), 9, to))), 128))], 8, eo)) : (C(), a("option", {
				key: 1,
				value: e.value,
				class: "sk:bg-[Canvas] sk:text-[CanvasText]"
			}, j(e.label), 9, no))], 64))), 128))], 16, ua), n[1] ||= o("svg", {
				class: "sk:pointer-events-none sk:absolute sk:top-1/2 sk:right-2.5 sk:size-4 sk:-translate-y-1/2 sk:text-muted-foreground",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "2",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true"
			}, [o("path", { d: "m6 9 6 6 6-6" })], -1)], 10, la)]),
			_: 2
		}, [D(t.$slots, (e, n) => ({
			name: n,
			fn: B((e) => [O(t.$slots, n, _(d(e || {})))])
		}))]), 1040, [
			"dense",
			"control-id",
			"class",
			"style"
		]));
	}
}),
// src/number/Number.vue
io = [
	"aria-label",
	"aria-disabled",
	"onPointerdown",
	"onClick"
], ao = {
	class: "sk:size-3",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, oo = ["d"], so = 400, co = 60, lo = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		}], i = E(null), c = (e) => e == null || e === "" ? NaN : Number(e), l = J(() => {
			let e = c(n.modelValue), t = !n.disable && !n.readonly;
			return {
				1: t && !(e >= c(n.max)),
				"-1": t && !(e <= c(n.min))
			};
		});
		function u(e) {
			let t = i.value?.getNativeElement();
			if (!t || !l.value[e]) return !1;
			let r = t.value;
			if (t.step.toLowerCase() === "any") {
				let r = Number(((t.valueAsNumber || 0) + e).toPrecision(15));
				t.value = (e > 0 ? r > c(n.max) : r < c(n.min)) ? e > 0 ? n.max : n.min : r;
			} else e > 0 ? t.stepUp() : t.stepDown();
			return t.value !== r && (t.dispatchEvent(new Event("input", { bubbles: !0 })), !0);
		}
		let f, p = !1, h = !1;
		function v() {
			clearTimeout(f), p && i.value?.getNativeElement()?.dispatchEvent(new Event("change", { bubbles: !0 })), p = !1;
		}
		function b({ target: e }) {
			e.value = e.value;
		}
		y(() => clearTimeout(f));
		let x = (e) => (...t) => i.value?.[e](...t);
		return t({
			focus: x("focus"),
			blur: x("blur"),
			select: x("select"),
			getNativeElement: x("getNativeElement"),
			nativeEl: J(() => i.value?.nativeEl)
		}), (t, c) => (C(), Z(ea, m({
			ref_key: "input",
			ref: i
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
			onBlur: b
		}), s({ _: 2 }, [D(t.$slots, (e, n) => ({
			name: n,
			fn: B((e) => [O(t.$slots, n, _(d(e || {})))])
		})), e.type === "number" && !e.hideControls ? {
			name: "indicator",
			fn: B(() => [o("span", {
				"data-slot": "number-controls",
				class: "sk:-mr-1 sk:flex sk:shrink-0 sk:flex-col",
				onMousedown: c[0] ||= U(() => {}, ["prevent"])
			}, [(C(), a(W, null, D(r, ({ direction: t, label: r, path: s }) => o("span", {
				key: t,
				role: "button",
				"aria-label": r,
				"aria-disabled": !l.value[t] || void 0,
				class: g([
					"sk:flex sk:w-5 sk:items-center sk:justify-center sk:rounded-sm sk:select-none",
					e.dense ? "sk:h-3" : "sk:h-3.5",
					"sk:text-muted-foreground sk:transition-colors",
					l.value[t] ? "sk:cursor-pointer sk:hover:bg-accent sk:hover:text-accent-foreground" : "sk:opacity-40"
				]),
				onPointerdown: (e) => function(e, t) {
					if (!(h = e.pointerType === "mouse") || e.button !== 0 || n.disable || (e.currentTarget.setPointerCapture(e.pointerId), i.value?.focus(), clearTimeout(f), !u(t))) return;
					p = !0;
					let r = () => {
						u(t) && (f = setTimeout(r, co));
					};
					f = setTimeout(r, so);
				}(e, t),
				onLostpointercapture: v,
				onClick: (e) => function(e, t) {
					if (h && e.detail !== 0) return;
					p = u(t);
					let n = i.value?.getNativeElement(), r = p && document.activeElement !== n;
					v(), r && n.dispatchEvent(new FocusEvent("blur"));
				}(e, t)
			}, [(C(), a("svg", ao, [o("path", { d: s }, null, 8, oo)]))], 42, io)), 64))], 32)]),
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
uo = ["aria-label", "aria-disabled"], es = [
	"min",
	"max",
	"placeholder",
	"aria-label",
	"disabled"
], ts = {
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
		let r = e, i = n, s = u().proxy.$q, c = E(null), l = J(() => parseInt(r.min, 10)), d = J(() => parseInt(r.max, 10)), f = J(() => r.boundaryLinks ?? r.input), p = J(() => r.boundaryNumbers ?? !r.input), _ = J(() => r.directionLinks ?? r.input), y = J(() => r.ellipses ?? !r.input);
		function b(e) {
			let t = parseInt(e, 10);
			if (r.disable || !Number.isFinite(t)) return;
			let n = d.value <= l.value ? l.value : Math.min(d.value, Math.max(l.value, t));
			r.modelValue !== n && i("update:modelValue", n);
		}
		t({
			set: b,
			setByOffset: (e) => b(r.modelValue + e)
		}), z([l, d], () => b(r.modelValue)), z(() => [r.modelValue, r.disable], () => {
			c.value?.contains(document.activeElement) && h(() => {
				let e = document.activeElement;
				(!c.value?.contains(e) || e.disabled) && c.value?.querySelector("[aria-current=\"page\"]")?.focus();
			});
		});
		let x = J(() => {
			let e = parseInt(r.maxPages, 10), t = {
				from: l.value,
				to: d.value
			}, n = Math.max(e, 1 + (y.value ? 2 : 0) + (p.value ? 2 : 0));
			return !e || n >= d.value - l.value + 1 || (n = 1 + Math.floor(n / 2) * 2, t.from = Math.max(l.value, Math.min(d.value - n + 1, r.modelValue - Math.floor(n / 2))), t.to = Math.min(d.value, t.from + n - 1), p.value && (t.boundaryStart = !0, t.from++), y.value && t.from > l.value + +!!p.value && (t.ellipsisStart = !0, t.from++), p.value && (t.boundaryEnd = !0, t.to--), y.value && t.to < d.value - +!!p.value && (t.ellipsisEnd = !0, t.to--)), t;
		}), S = (e) => s.lang.formatNumber?.(String(e)) ?? String(e), w = J(() => {
			let { from: e, to: t, boundaryStart: n, boundaryEnd: i, ellipsisStart: a, ellipsisEnd: o } = x.value, c = s.lang.pagination, u = [
				"first",
				"prev",
				"next",
				"last"
			].map((e) => r[`icon${e[0].toUpperCase()}${e.slice(1)}`] || s.iconSet.pagination[e]);
			s.lang.rtl && u.reverse();
			let p = r.modelValue <= l.value, m = r.modelValue >= d.value, h = (e, t, n, r, i) => ({
				key: e,
				page: t,
				icon: n,
				ariaLabel: r,
				disable: i
			}), g = (e, t) => ({
				key: e,
				page: t,
				label: S(t),
				ariaLabel: S(t),
				active: t === r.modelValue
			}), v = (e, t) => ({
				key: e,
				page: t,
				icon: "more_horiz",
				ariaLabel: S(t)
			}), y = [];
			if (f.value && y.push(h("bls", l.value, u[0], c.first, p)), _.value && y.push(h("bdp", r.modelValue - 1, u[1], c.prev, p)), r.input) y.push({
				key: "input",
				input: !0
			});
			else {
				n && y.push(g("bns", l.value)), a && y.push(v("bes", e - 1));
				for (let n = e; n <= t; n++) y.push(g(`bpg${n}`, n));
				o && y.push(v("bee", t + 1)), i && y.push(g("bne", d.value));
			}
			return _.value && y.push(h("bdn", r.modelValue + 1, u[2], c.next, m)), f.value && y.push(h("ble", d.value, u[3], c.last, m)), y;
		}), T = J(() => [
			"flat",
			"outline",
			"push",
			"unelevated"
		].find((e) => r[e]) ?? "flat"), O = J(() => r.activeColor || r.color), k = J(() => r.size ? [
			"xs",
			"sm",
			"md",
			"lg",
			"xl"
		].includes(r.size) ? `icon-${r.size}` : r.size : "icon"), A = J(() => {
			let e = String(d.value).length;
			return e > 2 ? { minWidth: `calc(${e}ch + 0.75rem)` } : void 0;
		}), j = {
			none: 0,
			xs: 4,
			sm: 8,
			md: 16,
			lg: 24,
			xl: 32
		}, M = J(() => r.gutter in j ? `${j[r.gutter]}px` : r.gutter), N = E(""), F = J(() => `${r.modelValue} / ${d.value}`);
		function I() {
			b(N.value), N.value = "", s.platform.is.mobile && document.activeElement.blur();
		}
		return (t, n) => (C(), a("nav", {
			ref_key: "root",
			ref: c,
			"data-slot": "pagination",
			"aria-label": P(s).lang.pagination.label,
			"aria-disabled": e.disable || void 0,
			class: "sk:flex sk:max-w-full sk:min-w-0"
		}, [o("ul", {
			"data-slot": "pagination-content",
			class: "sk:m-0 sk:flex sk:min-w-0 sk:list-none sk:flex-wrap sk:items-center sk:gap-0.5 sk:p-0",
			style: v({ gap: M.value })
		}, [(C(!0), a(W, null, D(w.value, (t) => (C(), a("li", {
			key: t.key,
			"data-slot": "pagination-item",
			class: "sk:flex"
		}, [t.input ? V((C(), a("input", {
			key: 0,
			"onUpdate:modelValue": n[0] ||= (e) => N.value = e,
			type: "number",
			"data-slot": "pagination-input",
			min: l.value,
			max: d.value,
			placeholder: F.value,
			"aria-label": P(s).lang.pagination.label,
			disabled: e.disable,
			class: g([
				"sk:m-0 sk:box-content sk:h-7.5 sk:appearance-none sk:rounded-lg sk:border sk:border-solid sk:border-input",
				"sk:bg-transparent sk:px-1.5 sk:py-0 sk:text-center sk:text-sm sk:text-foreground sk:tabular-nums",
				"sk:outline-none sk:placeholder:text-muted-foreground sk:dark:bg-input/30",
				"sk:[appearance:textfield] sk:[&::-webkit-inner-spin-button]:appearance-none",
				"sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50",
				"sk:disabled:cursor-not-allowed! sk:disabled:opacity-50!",
				e.inputClass
			]),
			style: v([{ width: `${F.value.length + 1}ch` }, e.inputStyle]),
			onKeyup: H(I, ["enter"]),
			onBlur: I
		}, null, 46, es)), [[R, N.value]]) : (C(), Z(de, m({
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
						}[T.value] ?? e,
						color: r.color,
						textColor: r.textColor
					};
				}
				let t = O.value || T.value !== "flat" ? "default" : "outline", n = {
					flat: "ghost",
					outline: "outline",
					push: "default",
					unelevated: "default"
				}[r.activeDesign];
				return {
					variant: n ?? t,
					color: O.value,
					textColor: r.activeTextColor || r.textColor,
					class: n === "ghost" ? "sk:bg-muted" : void 0
				};
			}(t.active),
			...function(e) {
				if (!r.toFn) return { onClick: () => b(e) };
				let t = r.toFn(e);
				return { href: typeof t == "string" ? t : t?.path };
			}(t.page)
		}, {
			label: t.label,
			icon: t.icon,
			size: k.value,
			padding: e.padding,
			round: e.round,
			rounded: e.rounded,
			disable: e.disable || t.disable,
			"aria-label": t.ariaLabel,
			"aria-current": t.active ? "page" : void 0,
			style: t.label ? A.value : void 0,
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
		]))]))), 128))], 4)], 8, uo));
	}
},
// src/popup/Popup.vue
ns = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Popup",
	setup(e, { expose: t }) {
		let n = F(), r = E(null), i = () => r.value?.currentComponent.type === "dialog", o = J(() => {
			let e = (e) => ![
				void 0,
				null,
				!1
			].includes(n[e]);
			if (e("cover") || e("touch-position")) return;
			let [t, r] = (n.anchor || "bottom start").split(" "), [i, a] = (n.self || "top start").split(" ");
			return t === i ? r === a ? void 0 : [4, 0] : [0, 4];
		}), s = J(() => {
			let e = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "fade" : "shadcn-menu", t = m({
				role: "dialog",
				offset: o.value,
				transitionShow: e,
				transitionHide: e,
				transitionDuration: 100,
				"data-slot": "popup",
				onBeforeShow: () => c(!0),
				onBeforeHide: () => c(!1)
			}, n);
			return i() && (t.class = g(n.class).split(" ").includes("hidden") ? "hidden" : void 0, t.style = void 0), t;
		});
		function c(e) {
			let t = r.value?.$el.parentElement;
			i() && t?.matches("button, a[href]") && (t.setAttribute("aria-haspopup", "dialog"), t.setAttribute("aria-expanded", e));
		}
		return t({
			show: (e) => r.value?.show(e),
			hide: (e) => r.value?.hide(e),
			toggle: (e) => r.value?.toggle(e)
		}), (e, t) => {
			let o = k("q-popup-proxy");
			return C(), Z(o, m({
				ref_key: "popup",
				ref: r
			}, s.value), {
				default: B(() => [i() ? (C(), a("div", {
					key: 0,
					"data-slot": "popup-content",
					class: g(P(n).class),
					style: v(P(n).style)
				}, [O(e.$slots, "default")], 6)) : O(e.$slots, "default", {}, void 0, void 0, 1)]),
				_: 3
			}, 16);
		};
	}
}),
// src/progress/Progress.vue
rs = [
	"aria-valuenow",
	"data-state",
	"data-reversed",
	"data-instant",
	"data-theme"
], is = ["data-stripe"], as = {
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
		}, r = u().appContext.config.globalProperties.$q.lang, s = (e) => Math.max(0, Math.min(1, Number(e) || 0)), c = J(() => s(t.value)), l = J(() => t.indeterminate || t.query), d = J(() => (t.reverse || t.query) !== (r.rtl === !0)), f = J(() => d.value ? "sk:right-0" : "sk:left-0"), p = J(() => t.buffer !== void 0 && t.buffer !== null), m = J(() => ({
			fontSize: n[t.size] ?? t.size,
			"--progress-value": c.value,
			"--progress-duration": t.animationSpeed ? `${Number.parseFloat(t.animationSpeed)}ms` : void 0
		})), h = J(() => t.trackColor ? ["sk:opacity-40", t.trackColor === "primary" ? "sk:bg-primary" : `bg-${t.trackColor}`] : null);
		return (t, n) => (C(), a("div", {
			"data-slot": "progress",
			role: "progressbar",
			"aria-valuemin": "0",
			"aria-valuemax": "1",
			"aria-valuenow": l.value ? void 0 : c.value,
			"data-state": l.value ? "indeterminate" : "determinate",
			"data-reversed": d.value ? "" : void 0,
			"data-instant": e.instantFeedback ? "" : void 0,
			"data-theme": e.dark === null ? void 0 : e.dark ? "dark" : "light",
			class: g([
				"sk:relative sk:isolate sk:h-[1em] sk:w-full sk:overflow-hidden sk:text-[4px]",
				e.rounded && !e.square && "sk:rounded-full",
				e.color && e.color !== "primary" ? `text-${e.color}` : "sk:text-primary"
			]),
			style: v(m.value)
		}, [
			o("div", {
				"data-slot": "progress-track",
				class: g(["sk:absolute sk:inset-0", !p.value && h.value || "sk:bg-muted"]),
				"aria-hidden": "true"
			}, null, 2),
			p.value && !l.value ? (C(), a("div", {
				key: 0,
				"data-slot": "progress-buffer",
				class: g([
					"sk:absolute sk:inset-y-0",
					f.value,
					h.value || "sk:bg-current sk:opacity-25"
				]),
				style: v({ width: `${s(e.buffer) * 100}%` }),
				"aria-hidden": "true"
			}, null, 6)) : i("", !0),
			o("div", {
				"data-slot": "progress-indicator",
				"data-stripe": e.stripe && !l.value ? "" : void 0,
				class: g(["sk:absolute sk:inset-y-0 sk:bg-current", f.value]),
				"aria-hidden": "true"
			}, null, 10, is),
			O(t.$slots, "default")
		], 14, rs));
	}
},
// src/radio/Radio.vue
os = [
	"aria-disabled",
	"aria-required",
	"aria-invalid",
	"aria-describedby"
], ss = [
	"aria-checked",
	"aria-disabled",
	"data-state",
	"data-disabled",
	"tabindex",
	"onClick",
	"onKeydown",
	"onKeyup"
], cs = {
	key: 0,
	"data-slot": "radio-group-indicator",
	class: "sk:size-1/2 sk:rounded-full sk:bg-current"
}, ls = ["name", "value"], us = { class: "q-radio__label sk:min-w-0 sk:text-sm sk:font-medium sk:empty:hidden" }, ds = ["id"], ec = "sk:border-primary sk:bg-primary sk:text-primary-foreground", tc = {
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
		let n = e, r = t, s = {
			xs: "12px",
			sm: "14px",
			md: "16px",
			lg: "20px",
			xl: "24px"
		}, l = E(null), u = I(), d = (e, t, n) => typeof t == "function" ? t(e) : e[t ?? n], f = J(() => n.options.map((e) => {
			let t = d(e, n.optionValue, "value"), r = M(t) === M(n.modelValue), i = e.size ?? n.size;
			return {
				option: e,
				value: t,
				checked: r,
				label: d(e, n.optionLabel, "label"),
				disable: n.disable || !!d(e, n.optionDisable, "disable"),
				leftLabel: e.leftLabel ?? n.leftLabel,
				name: e.name ?? n.name,
				icon: r ? e.checkedIcon : e.uncheckedIcon,
				color: function(e, t, r) {
					let i = e && e !== "primary";
					return t ? i ? `sk:border-transparent bg-${e} text-white` : ec : i && r ? `sk:border-current text-${e}` : ["sk:dark:bg-input/30", n.error ? "sk:border-destructive" : "sk:border-input"];
				}(e.color ?? n.color, r, e.keepColor ?? n.keepColor),
				size: i && (s[i] ?? `calc(${i} / 2)`)
			};
		})), p = J(() => {
			let e = f.value.findIndex((e) => e.checked && !e.disable);
			return e > -1 ? e : f.value.findIndex((e) => !e.disable);
		});
		function h(e) {
			!e.disable && !e.checked && r("update:modelValue", e.value);
		}
		function _(e, t) {
			l.value.contains(t.relatedTarget) || r(e, t);
		}
		return (t, n) => {
			let r = k("q-icon");
			return C(), a("div", {
				ref_key: "root",
				ref: l,
				"data-slot": "radio-group",
				role: "radiogroup",
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? P(u) : void 0,
				class: g([
					"sk:flex",
					e.inline ? "sk:flex-wrap sk:items-center" : "sk:flex-col sk:items-start",
					e.inline ? e.dense ? "sk:gap-x-3 sk:gap-y-1.5" : "sk:gap-x-4 sk:gap-y-3" : e.dense ? "sk:gap-1" : "sk:gap-2"
				]),
				onFocusin: n[1] ||= (e) => _("focus", e),
				onFocusout: n[2] ||= (e) => _("blur", e)
			}, [(C(!0), a(W, null, D(f.value, (e, s) => (C(), a("div", {
				key: s,
				"data-slot": "radio-group-item",
				role: "radio",
				"aria-checked": e.checked,
				"aria-disabled": e.disable || void 0,
				"data-state": e.checked ? "checked" : "unchecked",
				"data-disabled": e.disable ? "" : void 0,
				tabindex: s === p.value ? 0 : -1,
				class: g([
					"sk:group/radio sk:inline-flex sk:max-w-full sk:items-center sk:gap-2 sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				]),
				onClick: U((t) => h(e), ["stop"]),
				onKeydown: [(e) => function(e, t) {
					if (e.altKey || e.ctrlKey || e.metaKey) return;
					let n = {
						ArrowUp: -1,
						ArrowLeft: -1,
						ArrowDown: 1,
						ArrowRight: 1
					}[e.key];
					if (!n) return;
					e.preventDefault(), e.stopPropagation(), ["ArrowLeft", "ArrowRight"].includes(e.key) && getComputedStyle(l.value).direction === "rtl" && (n = -n);
					let r = f.value.length, i = t;
					do
						i = (i + n + r) % r;
					while (i !== t && f.value[i].disable);
					i !== t && (l.value.querySelectorAll("[data-slot=\"radio-group-item\"]")[i].focus(), h(f.value[i]));
				}(e, s), n[0] ||= H(U(() => {}, ["prevent", "stop"]), ["enter", "space"])],
				onKeyup: H(U((t) => h(e), ["stop"]), ["enter", "space"])
			}, [
				e.icon ? (C(), Z(r, {
					key: 0,
					name: e.icon,
					class: g(["sk:rounded-full sk:text-xl sk:group-focus-visible/radio:ring-3 sk:group-focus-visible/radio:ring-ring/50", e.color]),
					style: v(e.size && { fontSize: e.size }),
					"aria-hidden": "true"
				}, null, 8, [
					"name",
					"class",
					"style"
				])) : (C(), a("span", {
					key: 1,
					"data-slot": "radio-group-circle",
					class: g([
						"sk:box-border sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-full sk:border",
						"sk:transition-colors sk:group-focus-visible/radio:border-ring",
						"sk:group-focus-visible/radio:ring-3 sk:group-focus-visible/radio:ring-ring/50",
						e.color
					]),
					style: v(e.size && {
						width: e.size,
						height: e.size
					}),
					"aria-hidden": "true"
				}, [e.checked ? (C(), a("span", cs)) : i("", !0)], 6)),
				e.name && e.checked && !e.disable ? (C(), a("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: e.value
				}, null, 8, ls)) : i("", !0),
				o("span", us, [t.$slots[`label-${s}`] ? O(t.$slots, `label-${s}`, m({ ref_for: !0 }, e.option), void 0, void 0, 0) : O(t.$slots, "label", m({ ref_for: !0 }, e.option), () => [c(j(e.label), 1)], void 0, 1)])
			], 42, ss))), 128)), e.error && e.errorMessage ? (C(), a("div", {
				key: 0,
				id: P(u),
				role: "alert",
				class: "sk:basis-full sk:text-sm sk:text-destructive"
			}, j(e.errorMessage), 9, ds)) : i("", !0)], 42, os);
		};
	}
},
// src/select/Select.vue
nc = [
	"aria-label",
	"aria-expanded",
	"aria-controls",
	"aria-activedescendant",
	"aria-required",
	"aria-invalid",
	"aria-disabled",
	"aria-readonly",
	"aria-describedby",
	"data-autofocus",
	"id",
	"tabindex"
], rc = {
	key: 0,
	class: "sk:flex sk:flex-wrap sk:gap-1 sk:py-1"
}, ic = {
	key: 1,
	class: "sk:truncate"
}, ac = {
	key: 2,
	class: "sk:truncate sk:text-muted-foreground"
}, oc = [
	"name",
	"value",
	"disabled"
], sc = [
	"id",
	"aria-label",
	"aria-multiselectable"
], cc = [
	"id",
	"aria-selected",
	"aria-disabled",
	"onMousemove",
	"onClick"
], lc = {
	key: 0,
	class: "sk:absolute sk:right-2 sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, uc = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Select",
	props: {
		...ar,
		...or,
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
		optionsDense: Boolean,
		optionsDark: {
			type: Boolean,
			default: null
		},
		optionsCover: Boolean,
		menuShrink: Boolean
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
		let r = e, u = n, f = F(), p = J(() => {
			let { class: e, style: t, ...n } = f;
			return n;
		}), y = E(null), x = E(null), S = E(!1), w = E(-1), T = I(), A = L(), M = J(() => Object.keys(A).filter((e) => e !== "default")), N = J(() => r.for || T), R = I(), V = (e) => typeof e == "object" && e ? e.value : e, H = (e) => String((typeof e == "object" && e ? e.label : e) ?? ""), G = (e) => !!e?.disable, K = J(() => r.multiple ? Array.isArray(r.modelValue) ? r.modelValue : [] : r.modelValue === null || r.modelValue === void 0 ? [] : [r.modelValue]), ee = J(() => new Set(K.value.map(V))), q = J(() => String(r.displayValue ?? K.value.map(H).join(", "))), Y = J(() => !r.disable && !r.readonly);
		function X() {
			Y.value && !S.value && r.options.length && (w.value = r.options.findIndex((e) => ee.value.has(V(e))), S.value = !0);
		}
		function Q() {
			S.value = !1;
		}
		z(S, (e) => u(e ? "popup-show" : "popup-hide")), z([S, w], async () => {
			await h(), S.value && x.value?.children[w.value]?.scrollIntoView({ block: "nearest" });
		}), z(() => r.options.length, (e) => {
			e || Q(), w.value >= e && (w.value = -1);
		});
		function te(e) {
			if (G(e)) return;
			let t = ee.value.has(V(e));
			r.multiple ? u("update:modelValue", t ? ne(e) : [...K.value, e]) : (t || u("update:modelValue", e), Q());
		}
		function ne(e) {
			return K.value.filter((t) => V(t) !== V(e));
		}
		function re() {
			u("update:modelValue", null), u("clear", r.modelValue), y.value?.focus();
		}
		function ie(e) {
			e.target.closest("[data-slot=input-addon], [data-slot=input-clear], [data-slot=chip-remove]") || (y.value?.focus(), S.value ? Q() : X());
		}
		function ae(e, t) {
			for (let n = e; n >= 0 && n < r.options.length; n += t) if (!G(r.options[n])) {
				w.value = n;
				return;
			}
		}
		let oe = "", se;
		function ce(e) {
			if (!Y.value || e.ctrlKey || e.metaKey) return;
			let t = r.options.length - 1;
			if (e.key === "Tab") return Q();
			if (e.key === "ArrowDown") S.value && !e.altKey ? ae(w.value + 1, 1) : X();
			else if (e.key === "ArrowUp") S.value ? e.altKey ? Q() : ae(w.value < 0 ? t : w.value - 1, -1) : X();
			else if (e.key === "Home" && S.value) ae(0, 1);
			else if (e.key === "End" && S.value) ae(t, -1);
			else if (e.key === "Enter" || e.key === " " && !oe) S.value ? w.value >= 0 && te(r.options[w.value]) : X();
			else if (e.key.length === 1 && !e.altKey) {
				let t = e.key;
				clearTimeout(se), se = setTimeout(() => oe = "", 500), oe += t.toLocaleLowerCase();
				let n = (e) => !G(e) && H(e).toLocaleLowerCase().startsWith(oe), i = oe.length === 1 ? w.value + 1 : Math.max(w.value, 0), a = r.options.findIndex((e, t) => t >= i && n(e));
				X();
				let o = a >= 0 ? a : r.options.findIndex(n);
				o >= 0 && (w.value = o);
			} else return;
			e.preventDefault();
		}
		return t({
			focus: () => y.value?.focus(),
			blur: () => y.value?.blur(),
			showPopup: X,
			hidePopup: Q
		}), b(() => {
			r.autofocus && y.value?.focus();
		}), (t, n) => {
			let h = k("q-icon"), b = k("q-menu");
			return C(), Z(ci, m(P(sr)(r), {
				for: N.value,
				"control-id": N.value,
				"show-clear": e.clearable && K.value.length > 0 && Y.value,
				class: P(f).class,
				style: P(f).style,
				onClear: re,
				onBoxClick: ie
			}), s({
				control: B(() => [o("div", m({
					ref_key: "control",
					ref: y,
					"data-slot": "select-trigger",
					"data-control": "",
					role: "combobox",
					"aria-haspopup": "listbox",
					"aria-label": t.label,
					"aria-expanded": S.value,
					"aria-controls": S.value ? P(R) : void 0,
					"aria-activedescendant": S.value && w.value >= 0 ? `${P(R)}-${w.value}` : void 0,
					"aria-required": t.required || void 0,
					"aria-invalid": t.error || void 0,
					"aria-disabled": t.disable || void 0,
					"aria-readonly": e.readonly || void 0,
					"aria-describedby": t.error || t.hint ? `${N.value}-description` : void 0,
					"data-autofocus": e.autofocus || void 0
				}, p.value, {
					id: N.value,
					tabindex: t.disable ? -1 : e.tabindex,
					class: ["sk:flex sk:min-h-5 sk:min-w-8 sk:flex-1 sk:items-center sk:outline-none sk:select-none", Y.value && "sk:cursor-pointer"],
					onKeydown: ce
				}), [e.useChips && K.value.length ? (C(), a("span", rc, [(C(!0), a(W, null, D(K.value, (t) => (C(), a("span", {
					key: V(t),
					class: "sk:inline-flex sk:items-center sk:gap-1 sk:rounded-sm sk:bg-secondary sk:px-1.5 sk:py-0.5 sk:text-xs sk:font-medium sk:text-secondary-foreground"
				}, [o("span", null, j(H(t)), 1), Y.value ? (C(), Z(h, {
					key: 0,
					name: "cancel",
					"data-slot": "chip-remove",
					class: "sk:cursor-pointer sk:opacity-60 sk:hover:opacity-100",
					onClick: (n) => u("update:modelValue", e.multiple ? ne(t) : null)
				}, null, 8, ["onClick"])) : i("", !0)]))), 128))])) : q.value ? (C(), a("span", ic, j(q.value), 1)) : e.placeholder ? (C(), a("span", ac, j(e.placeholder), 1)) : i("", !0)], 16, nc), e.name ? (C(), a("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: q.value,
					disabled: t.disable
				}, null, 8, oc)) : i("", !0)]),
				default: B(() => [O(t.$slots, "default"), l(b, {
					modelValue: S.value,
					"onUpdate:modelValue": n[1] ||= (e) => S.value = e,
					fit: "",
					"no-parent-event": "",
					"no-focus": "",
					"no-refocus": "",
					offset: [0, 4],
					"transition-duration": 100,
					"data-slot": "popover",
					class: g([P(et), e.popupContentClass]),
					style: v(e.popupContentStyle)
				}, {
					default: B(() => [o("div", {
						id: P(R),
						ref_key: "list",
						ref: x,
						role: "listbox",
						"aria-label": t.label,
						"aria-multiselectable": e.multiple || void 0,
						onMousedown: n[0] ||= U(() => {}, ["prevent"])
					}, [(C(!0), a(W, null, D(e.options, (e, t) => (C(), a("div", {
						id: `${P(R)}-${t}`,
						key: V(e),
						role: "option",
						"aria-selected": ee.value.has(V(e)),
						"aria-disabled": G(e) || void 0,
						class: g([
							"sk:relative sk:flex sk:min-h-7 sk:cursor-default sk:items-center sk:rounded-md sk:py-1 sk:pr-8 sk:pl-1.5 sk:select-none",
							G(e) && "sk:opacity-50",
							t === w.value && "sk:bg-accent sk:text-accent-foreground"
						]),
						onMousemove: (n) => G(e) || (w.value = t),
						onClick: (t) => te(e)
					}, [c(j(H(e)) + " ", 1), ee.value.has(V(e)) ? (C(), a("svg", lc, [...n[3] ||= [o("path", { d: "M20 6 9 17l-5-5" }, null, -1)]])) : i("", !0)], 42, cc))), 128))], 40, sc)]),
					_: 1
				}, 8, [
					"modelValue",
					"class",
					"style"
				])]),
				_: 2
			}, [e.hideDropdownIcon ? void 0 : {
				name: "indicator",
				fn: B(() => [e.dropdownIcon ? (C(), Z(h, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-lg sk:text-muted-foreground",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (C(), a("svg", {
					key: 1,
					class: g(["sk:size-4 sk:shrink-0 sk:text-muted-foreground", Y.value && "sk:cursor-pointer"]),
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"aria-hidden": "true"
				}, [...n[2] ||= [o("path", { d: "m6 9 6 6 6-6" }, null, -1)]], 2))]),
				key: "0"
			}, D(M.value, (e) => ({
				name: e,
				fn: B((n) => [O(t.$slots, e, _(d(n || {})))])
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
dc = ["aria-orientation"], el = {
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
		}, i = J(() => t.vertical ? "vertical" : "horizontal"), o = J(() => t.color === "primary" ? "sk:bg-primary" : t.color ? `bg-${t.color}` : t.dark ? "sk:bg-white/10" : "sk:bg-border"), s = J(() => {
			let e = {};
			if (t.size !== void 0 && (e[t.vertical ? "width" : "height"] = t.size), t.spaced) {
				let r = t.spaced === !0 ? n.md : n[t.spaced] ?? t.spaced;
				for (let n of t.vertical ? ["Left", "Right"] : ["Top", "Bottom"]) e[`margin${n}`] = r;
			}
			return e;
		});
		return (t, n) => (C(), a("hr", {
			"data-slot": "separator",
			class: g([
				`q-separator q-separator--${i.value}`,
				e.inset && `q-separator--${i.value}-${r[e.inset]}`,
				o.value
			]),
			style: v(s.value),
			"aria-orientation": i.value
		}, null, 14, dc));
	}
},
// src/sheet/Sheet.vue
tl = ["data-swiping"], nl = "input, textarea, select, canvas, [contenteditable], [role=slider], [data-no-swipe]", rl = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let t = e, n = F(), r = u().proxy.$q, s = E(null), c = E(null), l = J(() => {
			let { class: e, style: t, ...r } = n;
			return r;
		}), d = J(() => [n.class].flat(1e400).some((e) => /(^|\s)hidden(\s|$)/.test(e))), f = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "fade" : void 0, p = () => document.documentElement.classList.remove("nicegui-dialog-open"), h = () => document.documentElement.classList.add("nicegui-dialog-open");
		x(p);
		let _ = J(() => !t.persistent && !t.noSwipe), y = J(() => ["top", "bottom"].includes(t.side)), b = J(() => y.value ? t.side === "bottom" ? 1 : -1 : t.side === "right" == (r.lang.rtl === !0) ? -1 : 1), S = E(0), w = E(!1), T = null, D = (e) => y.value ? e.clientY : e.clientX, A = () => y.value ? c.value.offsetHeight : c.value.offsetWidth, j = J(() => S.value && c.value ? Math.min(1, S.value / A()) : 0), M = J(() => {
			if (!S.value) return;
			let e = `${S.value * b.value}px`;
			return { transform: y.value ? `translateY(${e})` : `translateX(${e})` };
		});
		function N(e, t) {
			T = {
				x: e.clientX,
				y: e.clientY,
				start: D(e),
				last: D(e),
				time: t,
				speed: 0
			};
		}
		function I(e, t) {
			w.value = !0;
			let n = D(e);
			t > T.time && (T.speed = (n - T.last) * b.value / (t - T.time)), T.last = n, T.time = t, S.value = Math.max(0, (n - T.start) * b.value);
		}
		function L(e) {
			w.value && (S.value > A() * .35 || S.value > 10 && T.speed > .5) ? s.value.hide(e) : S.value = 0, R();
		}
		function R() {
			T = null, w.value = !1;
		}
		function z(e) {
			e.button === 0 && (e.currentTarget.setPointerCapture(e.pointerId), N(e, e.timeStamp));
		}
		function V(e) {
			T && I(e, e.timeStamp);
		}
		function H(e) {
			if (!_.value || e.touches.length !== 1 || e.target.closest(nl)) return R();
			N(e.touches[0], e.timeStamp);
		}
		function W(e) {
			if (!T) return;
			let t = e.touches[0];
			if (!w.value) {
				let n = t.clientX - T.x, r = t.clientY - T.y;
				if (Math.max(Math.abs(n), Math.abs(r)) < 8) return;
				let i = y.value ? Math.abs(r) > Math.abs(n) : Math.abs(n) > Math.abs(r), a = (y.value ? r : n) * b.value > 0;
				if (!e.cancelable || !i || !a || function(e) {
					for (; e && e !== c.value; e = e.parentElement) {
						let { overflowX: t, overflowY: n } = getComputedStyle(e);
						if (!/auto|scroll/.test(y.value ? n : t)) continue;
						let r = Math.abs(y.value ? e.scrollTop : e.scrollLeft), i = y.value ? e.scrollHeight - e.clientHeight : e.scrollWidth - e.clientWidth;
						if (b.value > 0 ? r > 0 : r < i - 1) return !0;
					}
					return !1;
				}(e.target)) return R();
				T.start = D(t);
			}
			e.preventDefault(), I(t, e.timeStamp);
		}
		return (t, r) => {
			let u = k("q-dialog");
			return C(), Z(u, m({
				ref_key: "qRef",
				ref: s
			}, l.value, {
				"data-slot": "sheet",
				class: { hidden: d.value },
				position: e.side,
				persistent: e.persistent,
				"transition-show": e.transitionShow ?? f(),
				"transition-hide": e.transitionHide ?? f(),
				"transition-duration": e.transitionDuration,
				style: { "--sheet-progress": j.value },
				onBeforeShow: r[5] ||= (e) => S.value = 0,
				onShow: h,
				onHide: p
			}), {
				default: B(() => [o("div", {
					ref_key: "frame",
					ref: c,
					"data-slot": "sheet-frame",
					"data-swiping": w.value ? "" : void 0,
					style: v(M.value),
					onTouchstart: H,
					onTouchmove: W,
					onTouchend: r[3] ||= (e) => P(T) && L(e),
					onTouchcancel: r[4] ||= (e) => P(T) && L(e)
				}, [o("div", {
					"data-slot": "sheet-content",
					class: g(P(n).class),
					style: v(P(n).style)
				}, [O(t.$slots, "default")], 6), e.side === "bottom" && _.value ? (C(), a("div", {
					key: 0,
					"data-slot": "sheet-handle",
					"aria-hidden": "true",
					onTouchstart: r[0] ||= U(() => {}, ["stop"]),
					onPointerdown: z,
					onPointermove: V,
					onPointerup: r[1] ||= (e) => P(T) && L(e),
					onPointercancel: r[2] ||= (e) => P(T) && L(e)
				}, null, 32)) : i("", !0)], 44, tl)]),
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
il = {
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
		let t = e, n = J(() => ({
			"--skeleton-speed": `${t.animationSpeed}ms`,
			width: t.size ?? t.width,
			height: t.size ?? t.height
		}));
		return (t, r) => (C(), Z(A(e.tag), {
			"data-slot": "skeleton",
			"data-type": e.type,
			"data-animation": e.animation,
			"data-square": e.square ? "" : void 0,
			"data-bordered": e.bordered ? "" : void 0,
			"data-dark": e.dark ? "" : void 0,
			"data-sized": e.size || e.height ? "" : void 0,
			style: v(n.value)
		}, {
			default: B(() => [O(t.$slots, "default")]),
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
al = [
	"width",
	"height",
	"stroke-width"
], ol = {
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
		}, r = J(() => n[t.size] ?? t.size);
		return (t, n) => (C(), a("svg", {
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
			class: g(["sk:shrink-0 sk:animate-spin sk:align-middle sk:motion-reduce:[animation-duration:3s]", e.color && (e.color === "primary" ? "sk:text-primary" : `text-${e.color}`)])
		}, [...n[0] ||= [o("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }, null, -1)]], 10, al));
	}
},
// src/switch/Switch.vue
sl = ["id"], cl = [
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
], ll = ["name", "value"], ul = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, dl = {
	key: 1,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, eu = ["id"], tu = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, s = n, l = F(), u = J(() => {
			let { id: e, class: t, style: n, ...r } = l;
			return r;
		}), d = I(), f = E(null), p = J(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), h = J(() => r.val !== void 0 && Array.isArray(r.modelValue)), _ = J(() => h.value ? p.value > -1 : r.modelValue === r.trueValue), y = J(() => h.value ? p.value === -1 : r.modelValue === r.falseValue), b = J(() => _.value ? "checked" : y.value ? "unchecked" : "indeterminate"), x = J(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[b.value] || r.icon), S = {
			xs: "30px",
			sm: "35px",
			md: "40px",
			lg: "50px",
			xl: "60px"
		}, w = J(() => `calc(${S[r.size] ?? (r.size || S.md)} * 0.4)`), T = J(() => r.color && r.color !== "primary" ? r.color : null), D = J(() => _.value ? T.value ? `bg-${T.value}` : "sk:bg-primary" : "sk:bg-input sk:dark:bg-input/80"), A = J(() => _.value ? T.value ? `sk:bg-white text-${T.value}` : "sk:bg-background sk:text-primary sk:dark:bg-primary-foreground" : r.keepColor && T.value ? `bg-${T.value} text-white` : r.keepColor && r.color ? "sk:bg-primary sk:text-primary-foreground" : "sk:bg-background sk:text-muted-foreground sk:dark:bg-foreground sk:dark:text-background"), M = J(() => ({
			checked: "sk:translate-x-[calc(100%-2px)] sk:rtl:translate-x-[calc(2px-100%)]",
			unchecked: "sk:translate-x-0",
			indeterminate: "sk:translate-x-[calc(50%-1px)] sk:rtl:translate-x-[calc(1px-50%)]"
		})[b.value]);
		function N(e) {
			r.disable || s("update:modelValue", function() {
				if (h.value) return _.value ? r.modelValue.filter((e, t) => t !== p.value) : [...r.modelValue, r.val];
				let e = r.toggleOrder === "ft";
				if (_.value) {
					if (!e || !r.toggleIndeterminate) return r.falseValue;
				} else if (y.value) {
					if (e || !r.toggleIndeterminate) return r.trueValue;
				} else return e ? r.falseValue : r.trueValue;
				return r.indeterminateValue;
			}(), e);
		}
		return t({
			toggle: N,
			focus: () => f.value?.focus(),
			blur: () => f.value?.blur()
		}), (t, n) => {
			let r = k("q-icon");
			return C(), a("div", {
				id: P(l).id,
				"data-slot": "switch-field",
				class: g(["sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle", P(l).class]),
				style: v(P(l).style)
			}, [o("div", m({
				ref_key: "control",
				ref: f,
				"data-slot": "switch",
				role: "switch",
				"aria-label": e.label || void 0,
				"aria-checked": _.value,
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? P(d) : void 0,
				onClick: U(N, ["stop", "prevent"]),
				onKeydown: n[0] ||= H(U(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: H(U(N, ["stop", "prevent"]), ["enter", "space"])
			}, u.value, {
				"data-state": b.value,
				"data-disabled": e.disable ? "" : void 0,
				tabindex: e.disable ? -1 : e.tabindex,
				class: [
					"sk:group/switch sk:inline-flex sk:items-center sk:gap-2 sk:align-middle sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				]
			}), [
				o("span", {
					"data-slot": "switch-track",
					"aria-hidden": "true",
					style: v({ fontSize: w.value }),
					class: g([
						"sk:box-border sk:inline-flex sk:h-[1.15em] sk:w-[2em] sk:shrink-0 sk:items-center sk:rounded-full sk:border",
						"sk:transition-all sk:group-focus-visible/switch:border-ring",
						"sk:group-focus-visible/switch:ring-3 sk:group-focus-visible/switch:ring-ring/50",
						e.error && !_.value ? "sk:border-destructive" : "sk:border-transparent",
						D.value
					])
				}, [o("span", {
					"data-slot": "switch-thumb",
					class: g([
						"sk:pointer-events-none sk:flex sk:size-[1em] sk:items-center sk:justify-center sk:rounded-full",
						"sk:transition-transform",
						A.value,
						M.value
					])
				}, [x.value ? (C(), Z(r, {
					key: 0,
					name: x.value,
					size: "0.75em",
					color: _.value ? e.iconColor : void 0
				}, null, 8, ["name", "color"])) : i("", !0)], 2)], 6),
				e.name && _.value && !e.disable ? (C(), a("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: h.value ? e.val : e.trueValue
				}, null, 8, ll)) : i("", !0),
				o("span", ul, [c(j(e.label), 1), O(t.$slots, "default")]),
				e.required ? (C(), a("span", dl, "*")) : i("", !0)
			], 16, cl), e.error && e.errorMessage ? (C(), a("span", {
				key: 0,
				id: P(d),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, j(e.errorMessage), 9, eu)) : i("", !0)], 14, sl);
		};
	}
}),
// src/slider/Slider.vue
nu = [
	"role",
	"data-disabled",
	"data-orientation"
], ru = [
	"tabindex",
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], iu = ["onKeydown"], au = ["name", "value"], ou = 2, su = 4, cu = "var(--slider-thumb) / 2", lu = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, s = n, c = F(), l = (e) => Object.fromEntries(Object.entries(c).filter(([t]) => (!r.range && ![
			"id",
			"class",
			"style"
		].includes(t) && !/^on[A-Z]/.test(t)) === e)), d = u().appContext.config.globalProperties.$q.lang, f = (e, t, n) => Math.max(t, Math.min(n, e)), p = (e, t) => e == null || e === "" || !Number.isFinite(Number(e)) ? t : Number(e);
		function _(e) {
			let [t, n] = String(e).split("e");
			return f((t.split(".")[1] || "").length - (Number(n) || 0), 0, 100);
		}
		let b = J(() => p(r.min, 0)), x = J(() => p(r.max, 100)), S = J(() => p(r.step, 1)), w = J(() => Math.max(b.value, p(r.innerMin, b.value))), T = J(() => Math.min(x.value, p(r.innerMax, x.value))), O = J(() => !r.disable && !r.readonly && w.value < T.value), k = J(() => r.range && (r.dragRange || r.dragOnlyRange)), A = J(() => O.value ? r.tabindex || 0 : -1), M = J(() => r.vertical ? r.reverse : r.reverse !== (d.rtl === !0)), N = J(() => (r.vertical ? ["top", "bottom"] : ["left", "right"])[Number(M.value)]), I = J(() => (r.vertical ? ["bottom", "top"] : ["right", "left"])[Number(M.value)]);
		function L(e) {
			return S.value === 0 ? e : Number.parseFloat(e.toFixed(Math.max(_(S.value), _(w.value))));
		}
		function R(e) {
			return x.value === b.value ? 0 : (e - b.value) / (x.value - b.value);
		}
		function B(e) {
			let t = b.value + e * (x.value - b.value);
			return S.value > 0 && (t = w.value + Math.round((t - w.value) / S.value) * S.value), f(L(t), w.value, T.value);
		}
		let V = J(() => {
			let e = T.value - w.value, t = f(p(r.minRange, 0), 0, e);
			return {
				min: t,
				max: f(p(r.maxRange, e), t, e)
			};
		});
		function H(e, t) {
			return r.range ? e === 0 ? [Math.max(w.value, t - V.value.max), t - V.value.min] : [t + V.value.min, Math.min(T.value, t + V.value.max)] : [w.value, T.value];
		}
		let G = J(() => (r.range ? [r.modelValue?.min, r.modelValue?.max] : [r.modelValue]).map((e) => p(e, null))), K = J(() => G.value.includes(null)), ee = (e) => e.join("|"), q = J(() => G.value.map(String).join("|"));
		function Y([e, t]) {
			let n = f(e ?? w.value, w.value, T.value);
			if (!r.range) return [n];
			let i = f(t ?? T.value, w.value, T.value);
			return (r.minRange !== void 0 || r.maxRange !== void 0) && (i = f(i, n + V.value.min, n + V.value.max)) > T.value && (i = T.value, n = i - V.value.min), [n, i];
		}
		let X = E(Y(G.value)), Z = q.value, Q = [], te = null;
		function ne() {
			clearTimeout(te), Q = [], Z = q.value, X.value = Y(G.value);
		}
		function re() {
			return $ !== null || ae !== null;
		}
		z(q, (e) => {
			clearTimeout(te);
			let t = Q.indexOf(e);
			Q = t < 0 ? [] : Q.slice(t + 1), Q.length === 0 ? re() || ne() : te = setTimeout(() => {
				Q = [], re() || ne();
			}, 2e3);
		}), z([
			w,
			T,
			V
		], () => {
			X.value = Y(Q.length || re() ? X.value : G.value);
		}), y(() => clearTimeout(te));
		let ie = () => r.range ? {
			min: X.value[0],
			max: X.value[1]
		} : X.value[0], ae = null;
		function oe() {
			ae ??= Z;
		}
		function se() {
			let e = ee(X.value);
			e !== Z && (Z = e, Q.push(e), s("update:modelValue", ie()));
		}
		function ce() {
			if (ae === null || $) return;
			let e = ie(), t = ae !== ee(X.value);
			ae = null, Q.length === 0 && ne(), t && s("change", e);
		}
		let le = E(null), ue = E([]), de = E(null), et = E(null), tt = E(null), $ = null, nt = null, rt = J(() => et.value ?? X.value.map(R));
		function it(e) {
			let t = le.value.getBoundingClientRect(), n = ue.value[0].getBoundingClientRect(), [i, a] = r.vertical ? [e.clientY - t.top - n.height / 2, t.height - n.height] : [e.clientX - t.left - n.width / 2, t.width - n.width], o = a > 0 ? f(i / a, 0, 1) : 0, s = [R(w.value), R(T.value)];
			return {
				ratio: f(M.value ? 1 - o : o, ...s),
				sensitivity: n.width / 2 / a
			};
		}
		function at({ ratio: e, sensitivity: t }) {
			if (!r.range) return 0;
			if (r.dragOnlyRange) return ou;
			let [n, i] = X.value.map(R);
			return e < n + t ? 0 : e >= i - t ? 1 : r.dragRange ? ou : +(i - e < e - n);
		}
		function ot(e) {
			let t = it(e);
			oe(), $ = {
				pointerId: e.pointerId,
				index: at(t),
				ratio: t.ratio,
				values: [...X.value]
			}, le.value.setPointerCapture?.(e.pointerId), s("pan", "start");
		}
		function st(e) {
			let { ratio: t } = it(e), n = $.index, i;
			if (n === ou) {
				let e = $.values[1] - $.values[0], n = B(t) - B($.ratio), r = L(f($.values[0] + n, w.value, T.value - e));
				X.value = [r, L(r + e)];
				let [a, o] = $.values.map(R), s = f(t - $.ratio, R(w.value) - a, R(T.value) - o);
				i = [a + s, o + s];
			} else {
				let e = $.values[1 - n];
				r.range && V.value.min === 0 && (n === 0 && t > R(e) ? n = 1 : n === 1 && t < R(e) && (n = 0));
				let a = H(n, e), o = f(B(t), ...a), s = f(t, ...a.map(R));
				X.value = r.range ? n === 0 ? [o, e] : [e, o] : [o], i = X.value.map((e, t) => t === n ? s : R(e));
			}
			et.value = r.snap && S.value > 0 ? X.value.map(R) : i, tt.value !== n && (tt.value = n, (n === ou ? de.value : ue.value[n])?.focus({ preventScroll: !0 })), se();
		}
		function ct() {
			nt = null, $ && ($ = null, et.value = null, tt.value = null, ce(), s("pan", "end"));
		}
		function lt(e) {
			O.value && !$ && e.isPrimary && e.button === 0 && (e.pointerType === "mouse" ? (ot(e), st(e)) : nt = e);
		}
		function ut(e) {
			if (nt?.pointerId === e.pointerId) {
				let t = r.vertical ? e.clientY - nt.clientY : e.clientX - nt.clientX;
				if (Math.abs(t) < su) return;
				ot(nt), nt = null;
			}
			$?.pointerId === e.pointerId && (O.value ? st(e) : ct());
		}
		function dt(e) {
			nt?.pointerId === e.pointerId && ot(nt), $?.pointerId === e.pointerId && (O.value && st(e), ct());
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
			if (!(e.key in en) || !O.value || $ || e.altKey || e.ctrlKey || e.metaKey) return;
			e.preventDefault(), e.stopPropagation(), oe();
			let n = en[e.key];
			Number.isFinite(n) && M.value !== r.vertical && (n = -n);
			let i = n * (S.value || 1), a = (e, t, n) => f(Number.isFinite(i) ? L(e + i) : i, t, n), [o, s] = X.value;
			if (t === ou) {
				let e = a(o, w.value, T.value - (s - o));
				X.value = [e, L(e + s - o)];
			} else {
				let e = a(X.value[t], ...H(t, X.value[1 - t]));
				X.value = X.value.map((n, r) => r === t ? e : n);
			}
			se();
		}
		function nn(e) {
			e.key in en && ce();
		}
		let rn = (e) => `${e} * (100% - var(--slider-thumb)) + ${cu}`;
		function an(e, t) {
			let n = e <= 0 ? "0px" : rn(e), i = t >= 1 ? "100%" : rn(t);
			return {
				[N.value]: `calc(${n})`,
				[r.vertical ? "height" : "width"]: `calc(${i} - (${n}))`
			};
		}
		let on = J(() => r.innerTrackColor !== "transparent" && (r.innerTrackColor || w.value > b.value || T.value < x.value)), sn = J(() => an(R(w.value), R(T.value))), cn = J(() => r.range ? an(...rt.value) : an(R(w.value), rt.value[0])), ln = J(() => {
			let e = r.selectionColor || r.color;
			return e && e !== "primary" ? `sk:bg-current text-${e}` : "sk:bg-primary";
		}), un = J(() => {
			let e = p(r.markers === !0 ? null : r.markers, 0) || S.value || 1, [t, n] = [R(w.value), R(T.value)], i = `calc(${e / (T.value - w.value || 1)} * (100% - 2px))`, [a, o] = r.vertical ? [`100% ${i}`, "100% 2px"] : [`${i} 100%`, "2px 100%"];
			return {
				[N.value]: `calc(${rn(t)} - 1px)`,
				[r.vertical ? "height" : "width"]: `calc(${n - t} * (100% - var(--slider-thumb)) + 2px)`,
				backgroundImage: `linear-gradient(to ${I.value}, currentColor 2px, transparent 2px), linear-gradient(currentColor, currentColor)`,
				backgroundPosition: `${N.value}, ${I.value}`,
				backgroundRepeat: "repeat, no-repeat",
				backgroundSize: `${a}, ${o}`
			};
		}), dn = J(() => r.vertical ? `sk:inset-y-0 sk:flex sk:items-center ${r.switchLabelSide ? "sk:end-full sk:me-2" : "sk:start-full sk:ms-2"}` : `sk:inset-x-0 sk:flex sk:justify-center ${r.switchLabelSide ? "sk:top-full sk:mt-1.5" : "sk:bottom-full sk:mb-1.5"}`), er = J(() => X.value.map((e, t) => {
			let n = r.range ? ["left", "right"][t] : "", i = (e) => r[n + e] ?? r[e[0].toLowerCase() + e.slice(1)], a = i("ThumbColor") || r.color, o = i("LabelColor") || a, s = i("LabelTextColor"), l = r.range ? r[`${n}LabelValue`] : r.labelValue, u = H(t, X.value[1 - t]), f = o && o !== "primary";
			return {
				label: l ?? e,
				thumbClass: a && a !== "primary" ? `sk:border-current text-${a}` : "sk:border-ring",
				labelClass: [f ? `bg-${o}` : "sk:bg-primary", s ? `text-${s}` : f ? "text-white" : "sk:text-primary-foreground"],
				aria: {
					role: "slider",
					tabindex: A.value,
					"aria-label": r.range ? r[`${n}ThumbAriaLabel`] || d.label[t === 0 ? "minimum" : "maximum"] : c["aria-labelledby"] ? void 0 : "Slider",
					"aria-valuemin": u[0],
					"aria-valuemax": u[1],
					"aria-valuenow": e,
					"aria-valuetext": l ?? (G.value[t] === null ? d.label.noValue : void 0),
					...tr.value
				}
			};
		})), tr = J(() => ({
			"aria-orientation": r.vertical ? "vertical" : "horizontal",
			"aria-disabled": r.disable || void 0,
			"aria-readonly": r.readonly || void 0
		}));
		return t({ focus: function() {
			h(() => (ue.value[0]?.tabIndex >= 0 ? ue.value[0] : de.value)?.focus());
		} }), (t, n) => (C(), a("div", m({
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
			onMousedown: n[2] ||= U(() => {}, ["stop"]),
			onTouchstartPassive: n[3] ||= U(() => {}, ["stop"])
		}), [o("div", {
			ref_key: "control",
			ref: le,
			"data-slot": "slider-control",
			class: g([
				"sk:group/slider sk:relative sk:flex sk:size-full sk:items-center sk:justify-center",
				e.vertical ? "sk:touch-pan-x" : "sk:touch-pan-y",
				e.disable ? "sk:cursor-not-allowed" : O.value ? tt.value === null ? "sk:cursor-grab" : "sk:cursor-grabbing" : "sk:cursor-default"
			]),
			style: v({ "--slider-thumb": e.thumbSize || "0.75rem" }),
			onMousedown: n[1] ||= U(() => {}, ["prevent"]),
			onPointerdown: lt,
			onPointermove: ut,
			onPointerup: dt,
			onPointercancel: ct,
			onLostpointercapture: U(ct, ["self"])
		}, [
			o("div", {
				"data-slot": "slider-track",
				class: g([
					"sk:relative sk:shrink-0 sk:overflow-hidden sk:rounded-full",
					e.vertical ? "sk:h-full sk:w-1" : "sk:h-1 sk:w-full",
					e.trackColor ? `bg-${e.trackColor}` : "sk:bg-muted"
				]),
				style: v({ [e.vertical ? "width" : "height"]: e.trackSize })
			}, [
				on.value ? (C(), a("div", {
					key: 0,
					"data-slot": "slider-inner-track",
					class: g([
						"sk:absolute",
						e.vertical ? "sk:w-full" : "sk:h-full",
						e.innerTrackColor ? `bg-${e.innerTrackColor}` : "sk:bg-muted-foreground/25"
					]),
					style: v(sn.value)
				}, null, 6)) : i("", !0),
				e.selectionColor !== "transparent" && (!K.value || et.value) ? (C(), a("div", {
					key: 1,
					"data-slot": "slider-range",
					class: g([
						"sk:absolute",
						e.vertical ? "sk:w-full" : "sk:h-full",
						ln.value
					]),
					style: v(cn.value)
				}, null, 6)) : i("", !0),
				e.markers === !1 ? i("", !0) : (C(), a("div", {
					key: 2,
					"data-slot": "slider-markers",
					class: g(["sk:absolute sk:text-muted-foreground/60", e.vertical ? "sk:w-full" : "sk:h-full"]),
					style: v(un.value)
				}, null, 6))
			], 6),
			k.value ? (C(), a("div", m({
				key: 0,
				ref_key: "rangeHandle",
				ref: de,
				"data-slot": "slider-range-handle",
				role: "slider",
				tabindex: A.value,
				"aria-label": P(d).label.range,
				"aria-valuemin": w.value,
				"aria-valuemax": T.value,
				"aria-valuenow": X.value[0],
				"aria-valuetext": `${er.value[0].label}–${er.value[1].label}`
			}, tr.value, {
				class: ["sk:absolute sk:rounded-full sk:outline-none sk:ring-ring/50 sk:focus-visible:ring-3", e.vertical ? "sk:w-1" : "sk:h-1"],
				style: cn.value,
				onKeydown: n[0] ||= (e) => tn(e, ou),
				onKeyup: nn,
				onBlur: ce
			}), null, 16, ru)) : i("", !0),
			(C(!0), a(W, null, D(er.value, (t, n) => (C(), a("div", m({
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
					O.value && "sk:hover:ring-3",
					(tt.value === n || tt.value === ou) && "sk:ring-3",
					tt.value === n && "sk:z-1",
					K.value && !et.value && "sk:not-focus-visible:not-group-hover/slider:opacity-0",
					t.thumbClass
				],
				style: { [N.value]: `calc(${rt.value[n]} * (100% - var(--slider-thumb)))` },
				onKeydown: (e) => tn(e, n),
				onKeyup: nn,
				onBlur: ce
			}), [e.label || e.labelAlways ? (C(), a("div", {
				key: 0,
				"data-slot": "slider-label",
				class: g([
					"sk:pointer-events-none sk:absolute sk:transition-opacity",
					dn.value,
					!e.labelAlways && tt.value !== n && tt.value !== ou && "sk:not-group-hover/slider:not-group-focus-visible/thumb:opacity-0"
				]),
				"aria-hidden": "true"
			}, [o("span", {
				class: g(["sk:rounded-md sk:px-1.5 sk:py-0.5 sk:text-xs sk:whitespace-nowrap", t.labelClass]),
				style: v(function(e) {
					if (r.vertical) return;
					let t = M.value ? 1 - e : e;
					return { transform: `translateX(calc(${t - .5} * var(--slider-thumb) + ${50 - 100 * t}%))` };
				}(rt.value[n]))
			}, j(t.label), 7)], 2)) : i("", !0)], 16, iu))), 128)),
			e.name && !e.disable ? (C(), a("input", {
				key: 1,
				type: "hidden",
				name: e.name,
				value: ee(G.value)
			}, null, 8, au)) : i("", !0)
		], 38)], 16, nu));
	}
}),
// src/slider/index.mjs
uu = [
	"markerLabels",
	"trackImg",
	"innerTrackImg",
	"selectionImg",
	"thumbPath"
], du = ["marker-label", "marker-label-group"], ed = (e) => e != null && e !== !1, td = (e) => e.replace(/-(\w)/g, (e, t) => t.toUpperCase());
function nd(e, t) {
	return {
		inheritAttrs: !1,
		setup(n, { attrs: r, slots: i }) {
			return () => Object.entries(r).some(([e, t]) => uu.includes(td(e)) && ed(t)) || du.some((e) => e in i) ? f(k(e), r, i) : f(lu, {
				...r,
				range: t
			});
		}
	};
}
var rd = nd("q-slider", !1), id = nd("q-range", !0),
// src/tabs/Tab.vue
ad = {
	__name: "Tab",
	props: { ripple: {
		type: [Boolean, Object],
		default: !1
	} },
	setup(e) {
		return (t, n) => {
			let r = k("q-tab");
			return C(), Z(r, {
				"data-slot": "tab",
				ripple: e.ripple
			}, {
				default: B(() => [O(t.$slots, "default")]),
				_: 3
			}, 8, ["ripple"]);
		};
	}
},
// src/tabs/Tabs.vue
od = {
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
		let t = e, n = J(() => t.switchIndicator || t.narrowIndicator || t.indicatorColor && t.indicatorColor !== "transparent"), r = J(() => t.variant || (n.value ? "line" : "default"));
		return (t, n) => {
			let i = k("q-tabs");
			return C(), Z(i, {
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
				default: B(() => [O(t.$slots, "default")]),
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
sd = T({ hidden: document.hidden });
document.addEventListener("visibilitychange", () => sd.hidden = document.hidden);
var cd = {}, ld = (e, t) => e.contains(t) && t.matches(":focus-visible"),
// src/toast/Toast.vue
ud = [
	"data-type",
	"data-behind",
	"data-limited",
	"data-leaving",
	"data-swiping",
	"role",
	"tabindex",
	"inert",
	"onKeydown"
], dd = { "data-slot": "toast-clip" }, ef = {
	key: 4,
	d: "M21 12a9 9 0 1 1-6.219-8.56"
}, tf = { class: "sk:flex sk:min-w-0 sk:flex-1 sk:flex-col sk:gap-1 sk:text-sm sk:[overflow-wrap:anywhere]" }, nf = {
	"data-slot": "toast-title",
	class: "sk:font-medium"
}, rf = {
	key: 0,
	"data-slot": "toast-description",
	class: "sk:text-current/60"
}, af = 12, of = 12, sf = 3, cf = 500, lf = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, s = n, c = E(null), l = E(null), u = T({
			height: 0,
			leaving: !1
		}), d = J(() => {
			var e = r.position;
			return cd[e] ??= function(e) {
				let t = document.createElement("div");
				t.dataset.slot = "toast-viewport", t.dataset.position = e, t.setAttribute("role", "region"), t.setAttribute("aria-label", `Notifications ${e.replace("-", " ")}`);
				let n = T({
					viewport: t,
					items: [],
					hovered: !1,
					focused: !1,
					update() {
						n.hovered &&= t.matches(":hover"), n.focused &&= ld(t, document.activeElement);
					}
				});
				return t.addEventListener("pointerenter", () => n.hovered = !0), t.addEventListener("pointerleave", () => n.hovered = !1), t.addEventListener("focusin", (e) => {
					e.stopPropagation(), n.focused = ld(t, e.target);
				}), t.addEventListener("focusout", (e) => n.focused &&= t.contains(e.relatedTarget)), document.body.append(t), n;
			}(e);
		}), f = E(!0), p = T({
			x: 0,
			y: 0,
			active: !1,
			out: null
		}), _ = J(() => r.position.startsWith("top")), v = J(() => d.value.items.filter((e) => !e.leaving)), x = {
			index: 0,
			offset: 0,
			frontHeight: 0
		}, S = J(() => {
			let e = v.value.indexOf(u);
			return e < 0 ? x : x = {
				index: e,
				offset: v.value.slice(0, e).reduce((e, t) => e + t.height + af, 0),
				frontHeight: v.value[0].height
			};
		}), w = J(() => S.value.index >= sf), D = J(() => d.value.hovered || d.value.focused), O = J(() => {
			let e = _.value ? -1 : 1, { index: t, offset: n, frontHeight: r } = S.value, i = D.value ? n : t * of, a = D.value ? 1 : Math.max(0, 1 - t * .1);
			if (f.value) return `translateY(${150 * e}%)`;
			if (p.out) {
				let [t, n] = p.out;
				return `translate(calc(${p.x}px + ${t * 150}%), calc(${-i * e + p.y}px + ${n * 150}%))`;
			}
			if (u.leaving) return `translateY(${150 * e}%)`;
			let o = D.value ? 0 : (1 - a) * r;
			return `translate(${p.x}px, ${p.y - (i + o) * e}px) scale(${a})`;
		}), k = J(() => {
			let e = D.value ? u.height : S.value.frontHeight;
			return {
				transform: O.value,
				height: u.height ? `${e}px` : void 0,
				zIndex: 1e3 - S.value.index
			};
		}), A = null, M = 0, N = 0, P = J(() => D.value || sd.hidden || p.active);
		function F() {
			A !== null && (clearTimeout(A), A = null, M -= performance.now() - N);
		}
		function I() {
			A !== null || P.value || u.leaving || !r.timeout || (N = performance.now(), A = setTimeout(R, M));
		}
		z(() => [
			r.title,
			r.description,
			r.type,
			r.timeout
		], () => {
			F(), M = r.timeout * 1e3, I();
		}, { immediate: !0 }), z(P, (e) => e ? F() : I());
		let L = null;
		function R() {
			u.leaving || (u.leaving = !0, F(), function() {
				if (!c.value?.contains(document.activeElement)) return;
				let e = [...d.value.viewport.children].filter((e) => e !== c.value && !e.inert).find((e) => !e.hasAttribute("data-leaving"));
				e ? e.focus() : V?.isConnected ? V.focus() : document.activeElement.blur();
			}(), L = setTimeout(() => {
				d.value.update(), s("dismiss");
			}, cf));
		}
		let V = null;
		function G(e) {
			d.value.viewport.contains(e.relatedTarget) || (V = e.relatedTarget);
		}
		function ee() {
			u.leaving || (s("action"), R());
		}
		let q = null, Y = J(() => ({
			left: !r.position.endsWith("right"),
			right: !r.position.endsWith("left"),
			up: _.value,
			down: !_.value
		}));
		function X(e) {
			e.button !== 0 || u.leaving || e.target.closest("button, a, input, textarea, select") || (q = {
				x: e.clientX,
				y: e.clientY,
				id: e.pointerId
			});
		}
		function Q(e) {
			if (!q || e.pointerId !== q.id) return;
			let t = e.clientX - q.x, n = e.clientY - q.y;
			if (!p.active) {
				if (Math.max(Math.abs(t), Math.abs(n)) < 5) return;
				p.active = !0, c.value.setPointerCapture(e.pointerId);
			}
			let { left: r, right: i, up: a, down: o } = Y.value, s = Math.abs(t) > Math.abs(n);
			p.x = s && (t < 0 ? r : i) ? t : 0, p.y = !s && (n < 0 ? a : o) ? n : 0;
		}
		function te(e) {
			q && e.pointerId === q.id && (q = null, p.active = !1, e.type === "pointerup" && Math.max(Math.abs(p.x), Math.abs(p.y)) > 40 ? (p.out = [Math.sign(p.x), Math.sign(p.y)], R()) : p.x = p.y = 0);
		}
		let ne = null, re = () => u.height = l.value.offsetHeight + c.value.offsetHeight - c.value.clientHeight;
		function ie(e) {
			let t = e.items.indexOf(u);
			t >= 0 && e.items.splice(t, 1), h(() => e.update());
		}
		return b(() => {
			d.value.items.unshift(u), re(), ne = new ResizeObserver(re), ne.observe(l.value), h(() => {
				c.value.offsetHeight, f.value = !1;
			});
		}), z(d, (e, t) => {
			ie(t), e.items.unshift(u);
		}), y(() => {
			F(), clearTimeout(L), ne?.disconnect(), ie(d.value);
		}), t({
			dismiss: R,
			focus: () => c.value?.focus()
		}), (t, n) => (C(), Z(K, { to: d.value.viewport }, [o("div", m({
			ref_key: "root",
			ref: c
		}, t.$attrs, {
			"data-slot": "toast",
			"data-type": e.type || void 0,
			"data-behind": !D.value && S.value.index > 0 ? "" : void 0,
			"data-limited": w.value ? "" : void 0,
			"data-leaving": u.leaving ? "" : void 0,
			"data-swiping": p.active ? "" : void 0,
			role: e.type === "error" ? "alert" : "status",
			"aria-atomic": "true",
			tabindex: w.value || u.leaving ? -1 : 0,
			inert: w.value || u.leaving,
			class: [
				"sk:box-border sk:rounded-[calc(var(--radius)*1.8)] sk:border sk:border-solid sk:border-border sk:bg-popover",
				"sk:text-popover-foreground sk:shadow-lg sk:outline-none",
				"sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50"
			],
			style: [k.value, t.$attrs.style],
			onKeydown: H(U(R, ["stop", "prevent"]), ["esc"]),
			onKeyup: n[0] ||= H(U(() => {}, ["stop"]), ["esc"]),
			onFocusin: G,
			onPointerdown: X,
			onPointermove: Q,
			onPointerup: te,
			onPointercancel: te
		}), [o("div", dd, [o("div", {
			ref_key: "body",
			ref: l,
			"data-slot": "toast-content",
			class: "sk:flex sk:items-center sk:gap-3 sk:p-4"
		}, [
			e.type ? (C(), a("span", {
				key: 0,
				"data-slot": "toast-icon",
				class: g(["sk:flex sk:shrink-0", e.type === "error" && "sk:text-destructive"])
			}, [(C(), a("svg", {
				class: g(["sk:size-4", e.type === "loading" && "sk:animate-spin sk:motion-reduce:[animation-duration:3s]"]),
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "2",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true"
			}, [e.type === "success" ? (C(), a(W, { key: 0 }, [n[1] ||= o("circle", {
				cx: "12",
				cy: "12",
				r: "10"
			}, null, -1), n[2] ||= o("path", { d: "m9 12 2 2 4-4" }, null, -1)], 64)) : e.type === "info" ? (C(), a(W, { key: 1 }, [
				n[3] ||= o("circle", {
					cx: "12",
					cy: "12",
					r: "10"
				}, null, -1),
				n[4] ||= o("path", { d: "M12 16v-4" }, null, -1),
				n[5] ||= o("path", { d: "M12 8h.01" }, null, -1)
			], 64)) : e.type === "warning" ? (C(), a(W, { key: 2 }, [
				n[6] ||= o("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }, null, -1),
				n[7] ||= o("path", { d: "M12 9v4" }, null, -1),
				n[8] ||= o("path", { d: "M12 17h.01" }, null, -1)
			], 64)) : e.type === "error" ? (C(), a(W, { key: 3 }, [
				n[9] ||= o("path", { d: "m15 9-6 6" }, null, -1),
				n[10] ||= o("path", { d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" }, null, -1),
				n[11] ||= o("path", { d: "m9 9 6 6" }, null, -1)
			], 64)) : (C(), a("path", ef))], 2))], 2)) : i("", !0),
			o("div", tf, [o("div", nf, j(e.title), 1), e.description ? (C(), a("div", rf, j(e.description), 1)) : i("", !0)]),
			e.action ? (C(), Z(de, {
				key: 1,
				variant: "outline",
				size: "sm",
				label: e.action,
				class: "sk:shrink-0",
				onClick: ee
			}, null, 8, ["label"])) : i("", !0),
			e.closeButton ? (C(), Z(de, {
				key: 2,
				variant: "ghost",
				size: "icon-sm",
				"aria-label": "Close toast",
				class: "sk:shrink-0 sk:text-current/60",
				onClick: R
			}, {
				default: B(() => [...n[12] ||= [o("svg", {
					class: "sk:size-4",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"aria-hidden": "true"
				}, [o("path", {
					d: "M18 6 6 18M6 6l12 12",
					"stroke-linecap": "round"
				})], -1)]]),
				_: 1
			})) : i("", !0)
		], 512)])], 16, ud)], 8, ["to"]));
	}
}),
// src/toggle/Toggle.vue
uf = [
	"data-variant",
	"aria-disabled",
	"aria-readonly"
], df = [
	"aria-checked",
	"data-state",
	"disabled",
	"tabindex",
	"onFocus",
	"onClick",
	"onKeydown"
], ep = ["name", "value"], tp = "sk:bg-muted sk:text-foreground", np = "sk:not-disabled:hover:bg-muted sk:not-disabled:hover:text-foreground", rp = {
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
		let n = e, r = t, o = E(null), s = E(-1), c = J(() => n.variant ? n.variant === "default" ? "default" : "outline" : n.flat ? "default" : "outline"), l = J(() => c.value === "outline"), u = /* @__PURE__ */ "value.label.icon.iconRight.slot.attrs.disable.color.textColor.toggleColor.toggleTextColor.size.padding.align.stack.noWrap.noCaps.ripple.stretch.dense.rounded.square.flat.outline.push.glossy.unelevated.href.to.loading".split("."), d = (e) => e.replace(/-(\w)/g, (e, t) => t.toUpperCase()), f = J(() => n.options.map((e) => {
			var t;
			let r = Object.fromEntries(Object.entries(e).map(([e, t]) => [d(e), t])), i = (e) => r[e] ?? n[e], a = r.value === n.modelValue, o = y(i("size"));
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
					...Object.fromEntries(Object.entries(e).filter(([e]) => !u.includes(d(e))))
				},
				classes: [
					l.value ? o.joined : o.separate,
					b[i("align")] ?? "sk:justify-center",
					i("stack") && "sk:flex-col",
					a ? p(i("toggleColor"), i("toggleTextColor"), tp) : p(i("color"), i("textColor"), np)
				],
				style: {
					fontSize: o.fontSize,
					...(t = i("padding")) ? {
						padding: t.split(/\s+/).map((e) => x[e] ?? e).join(" "),
						minWidth: "0",
						minHeight: "0"
					} : {}
				}
			};
		}));
		function p(e, t, r) {
			if (!e) return t ? `${r} text-${t}` : r;
			if (n.flat || n.outline) {
				let n = t || e;
				return [r === tp ? "sk:bg-muted" : "sk:not-disabled:hover:bg-muted", n === "primary" ? "sk:text-primary" : `text-${n}`];
			}
			let i = t ? `text-${t}` : e === "primary" ? "sk:text-primary-foreground" : "text-white";
			return `sk:not-disabled:hover:brightness-90 ${e === "primary" ? "sk:bg-primary" : `bg-${e}`} ${i}`;
		}
		let h = {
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
		}, _ = {
			default: "md",
			xl: "lg"
		}, v = {
			lg: "md",
			md: "sm",
			sm: "xs",
			xs: "xs"
		};
		function y(e = "md") {
			let t = _[e] ?? e;
			if (!(t in h)) return {
				joined: "sk:px-[1em] sk:py-[0.4em]",
				separate: "sk:px-[1em] sk:py-[0.4em]",
				fontSize: e
			};
			let { joined: r, separate: i, text: a } = h[n.dense ? v[t] : t];
			return {
				joined: `${r} ${a} sk:py-0.5`,
				separate: `${i} ${a} sk:py-0.5`
			};
		}
		let b = {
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
		}, S = J(() => n.square || n.stretch ? "sk:rounded-none" : n.rounded ? "sk:rounded-[1.75rem]" : "sk:rounded-lg"), w = J(() => {
			if (f.value[s.value] && !f.value[s.value].disable) return s.value;
			let e = f.value.findIndex((e) => e.checked && !e.disable);
			return e > -1 ? e : f.value.findIndex((e) => !e.disable);
		});
		function T(e) {
			o.value.contains(e.relatedTarget) || (s.value = -1);
		}
		return (t, u) => {
			let d = k("q-icon");
			return C(), a("div", {
				ref_key: "root",
				ref: o,
				"data-slot": "toggle-group",
				"data-variant": c.value,
				role: "radiogroup",
				"aria-disabled": e.disable || void 0,
				"aria-readonly": e.readonly || void 0,
				class: g([
					"sk:max-w-full sk:align-middle",
					e.spread ? "sk:flex sk:w-full" : "sk:inline-flex sk:w-fit",
					e.vertical ? "sk:flex-col" : "sk:flex-wrap",
					e.stretch && "sk:self-stretch",
					S.value,
					l.value ? [
						"sk:border sk:border-input sk:transition-[border-color,box-shadow]",
						"sk:has-focus-visible:border-ring sk:has-focus-visible:ring-3 sk:has-focus-visible:ring-ring/50",
						"sk:not-has-[.q-badge--floating]:overflow-clip"
					] : "sk:gap-1"
				]),
				onFocusout: T
			}, [
				(C(!0), a(W, null, D(f.value, (c, u) => (C(), a("button", m({
					key: u,
					type: "button"
				}, { ref_for: !0 }, c.attributes, {
					"data-slot": "toggle-group-item",
					role: "radio",
					"aria-checked": c.checked,
					"data-state": c.checked ? "on" : "off",
					disabled: c.disable,
					tabindex: u === w.value ? 0 : -1,
					class: [
						"sk:relative sk:inline-flex sk:items-center sk:gap-1 sk:font-medium",
						"sk:cursor-pointer sk:transition-colors sk:select-none",
						"sk:disabled:cursor-not-allowed! sk:disabled:opacity-50!",
						e.spread && !e.vertical && "sk:flex-[1_1_0%]",
						l.value ? ["sk:-ms-px sk:-mt-px sk:max-w-[calc(100%+1px)] sk:border-s sk:border-t sk:border-input", "sk:focus-visible:outline-2 sk:focus-visible:-outline-offset-2 sk:focus-visible:outline-ring"] : [S.value, "sk:max-w-full sk:outline-none sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50"],
						c.classes
					],
					style: c.style,
					onFocus: (e) => s.value = u,
					onClick: (e) => function(e, t) {
						n.readonly || (e.checked ? n.clearable && (r("update:modelValue", null, null), r("clear")) : r("update:modelValue", e.value, e.original), r("click", t));
					}(c, e),
					onKeydown: (e) => function(e, t) {
						if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
						let n = f.value.flatMap((e, t) => e.disable ? [] : [t]), r = n.indexOf(t), i = {
							ArrowUp: -1,
							ArrowLeft: -1,
							ArrowDown: 1,
							ArrowRight: 1
						}[e.key], a;
						if (e.key.match(/^Arrow(Left|Right)$/) && getComputedStyle(o.value).direction === "rtl" && (i = -i), i) a = n.at((r + i) % n.length);
						else if (e.key === "Home") a = n[0];
						else if (e.key === "End") a = n.at(-1);
						else return;
						e.preventDefault(), e.stopPropagation(), o.value.querySelectorAll(":scope > [data-slot=\"toggle-group-item\"]")[a]?.focus();
					}(e, u)
				}), [
					c.icon ? (C(), Z(d, {
						key: 0,
						name: c.icon,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : i("", !0),
					c.hasLabel ? (C(), a("span", {
						key: 1,
						class: g(c.noWrap ? "sk:min-w-0 sk:truncate" : "sk:min-w-0")
					}, j(c.label), 3)) : i("", !0),
					c.slot ? O(t.$slots, c.slot, {}, void 0, void 0, 2) : i("", !0),
					c.iconRight ? (C(), Z(d, {
						key: 3,
						name: c.iconRight,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : i("", !0)
				], 16, df))), 128)),
				e.name && !e.disable && f.value.some((e) => e.checked) ? (C(), a("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: e.modelValue
				}, null, 8, ep)) : i("", !0),
				O(t.$slots, "default")
			], 42, uf);
		};
	}
},
// src/tooltip/Tooltip.vue
ip = 10, ap = {
	__name: "Tooltip",
	setup(e, { expose: t }) {
		let n = E(null), r = E(null), i = null, a = null;
		function s() {
			(function() {
				let e = r.value, t = e.parentElement;
				if (a?.isConnected || (a = document.querySelector(`[aria-describedby~="${CSS.escape(t.id)}"]`)), !a) return;
				let n = t.getBoundingClientRect(), i = a.getBoundingClientRect(), o = n.top >= i.bottom ? "top" : n.bottom <= i.top ? "bottom" : n.left >= i.right ? "left" : n.right <= i.left ? "right" : null;
				if (o) {
					let [r, a, s, c] = ["top", "bottom"].includes(o) ? [
						"left",
						"right",
						"offsetWidth",
						"clientLeft"
					] : [
						"top",
						"bottom",
						"offsetHeight",
						"clientTop"
					], l = (n[a] - n[r]) / t[s] || 1, u = Math.min(ip * l, (n[a] - n[r]) / 2), d = (i[r] + i[a]) / 2, f = Math.min(Math.max(d, n[r] + u), n[a] - u);
					(f < i[r] || f > i[a]) && (o = null), e.style.setProperty("--arrow-position", `${(f - n[r]) / l - t[c]}px`);
				}
				e.dataset.side = o ?? "none";
			})(), i = requestAnimationFrame(s);
		}
		function c() {
			cancelAnimationFrame(i), a = null;
		}
		return t({
			show: (e) => n.value?.show(e),
			hide: (e) => n.value?.hide(e),
			toggle: (e) => n.value?.toggle(e),
			updatePosition: () => n.value?.updatePosition()
		}), z(r, (e) => {
			c(), e && s();
		}), y(c), (e, t) => {
			let i = k("q-tooltip");
			return C(), Z(i, {
				ref_key: "tooltip",
				ref: n,
				"data-slot": "tooltip",
				offset: [8, 8],
				"transition-show": "shadcn-tooltip",
				"transition-hide": "shadcn-tooltip",
				"transition-duration": 150,
				class: "sk:rounded-md sk:bg-foreground sk:px-3 sk:py-1.5 sk:text-xs sk:text-balance sk:text-background"
			}, {
				default: B(() => [o("span", {
					ref_key: "arrow",
					ref: r,
					"data-slot": "tooltip-arrow",
					"data-side": "none",
					"aria-hidden": "true"
				}, null, 512), O(e.$slots, "default")]),
				_: 3
			}, 512);
		};
	}
};
export { e as Avatar, t as Badge, n as Breadcrumb, r as BreadcrumbItem, de as Button, it as Card, at as CardActions, ot as CardSection, er as Checkbox, nn as CircularProgress, tr as Dialog, rt as DropdownButton, ir as HoverCard, ea as Input, aa as InputOtp, ca as Menu, ro as NativeSelect, lo as Number, ts as Pagination, ns as Popup, as as Progress, tc as Radio, id as Range, uc as Select, el as Separator, rl as Sheet, il as Skeleton, rd as Slider, ol as Spinner, tu as Switch, ad as Tab, od as Tabs, lf as Toast, rp as Toggle, ap as Tooltip };

//# sourceMappingURL=index.js.map
