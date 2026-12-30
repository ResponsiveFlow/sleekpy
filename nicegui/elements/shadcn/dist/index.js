import { Fragment as re, computed as z, createBlock as J, createCommentVNode as Y, createElementBlock as i, createElementVNode as a, createSlots as o, createTextVNode as s, createVNode as c, getCurrentInstance as l, guardReactiveProps as u, h as d, mergeProps as f, nextTick as p, normalizeClass as m, normalizeProps as h, normalizeStyle as g, onBeforeUnmount as _, onMounted as v, onUnmounted as y, openBlock as b, provide as x, ref as S, renderList as C, renderSlot as w, resolveComponent as T, resolveDynamicComponent as E, toDisplayString as D, toRaw as O, unref as k, useAttrs as A, useId as ee, useSlots as te, vModelText as j, watch as M, withCtx as N, withDirectives as ne, withKeys as P, withModifiers as F } from "vue";
// src/badge/Badge.vue
var I = ["data-variant"], e = {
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
		let t = e, n = A(), r = {
			default: "sk:border-transparent sk:bg-primary sk:text-primary-foreground",
			secondary: "sk:border-transparent sk:bg-secondary sk:text-secondary-foreground",
			destructive: "sk:border-transparent sk:bg-destructive/10 sk:text-destructive sk:dark:bg-destructive/20 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40",
			outline: "sk:border-border sk:bg-transparent sk:text-foreground",
			ghost: "sk:border-transparent sk:bg-transparent sk:text-inherit sk:hover:bg-muted sk:hover:text-muted-foreground sk:dark:hover:bg-muted/50",
			link: "sk:border-transparent sk:bg-transparent sk:text-primary sk:underline-offset-4 sk:hover:underline"
		}, a = z(() => t.variant ? t.variant in r ? t.variant : "default" : t.outline ? "outline" : "default"), o = z(() => [n.class].flat(1e400).some((e) => /(^|\s)bg-/.test(e)) || Object.keys(n.style ?? {}).some((e) => e.startsWith("background"))), c = z(() => {
			let e = t.textColor ? ` text-${t.textColor}` : "";
			if (t.color && t.color !== "primary") {
				let n = t.textColor || t.color;
				return a.value === "outline" ? `sk:border-current sk:bg-transparent text-${n}` : a.value === "ghost" ? `sk:border-transparent sk:bg-transparent sk:hover:bg-current/10 text-${n}` : a.value === "link" ? `${r.link} text-${n}` : `sk:border-transparent bg-${t.color} sk:text-white${e}`;
			}
			return !t.color && o.value ? `sk:border-transparent sk:text-white${e}` : r[a.value] + e;
		}), l = z(() => t.multiLine ? `${t.rounded ? "sk:rounded-2xl" : "sk:rounded-lg"} sk:whitespace-normal sk:wrap-anywhere` : "sk:rounded-4xl sk:whitespace-nowrap");
		return (t, n) => (b(), i("span", {
			"data-slot": "badge",
			"data-variant": a.value,
			role: "status",
			class: m([
				"q-badge sk:box-border sk:inline-flex sk:items-center sk:justify-center sk:gap-1",
				"sk:border sk:text-xs sk:font-medium sk:outline-none",
				"sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50",
				"sk:[&>svg]:pointer-events-none sk:[&>svg]:size-3",
				"sk:empty:size-3 sk:empty:min-h-0 sk:empty:min-w-0 sk:empty:p-0",
				e.multiLine ? "sk:max-w-full" : "sk:w-fit sk:shrink-0",
				e.floating ? "q-badge--floating sk:min-h-4.5 sk:min-w-4.5 sk:px-1 sk:py-0" : "sk:min-h-5 sk:min-w-5 sk:px-2 sk:py-0.5",
				e.transparent && "sk:opacity-80",
				c.value,
				l.value
			]),
			style: g({ verticalAlign: e.align })
		}, [s(D(e.label), 1), w(t.$slots, "default")], 14, I));
	}
},
// src/button/variants.mjs
L = "sk:inline-flex sk:items-center sk:justify-center sk:gap-1.5 sk:shrink-0 sk:relative sk:align-middle sk:text-sm sk:font-medium sk:whitespace-nowrap sk:outline-none sk:cursor-pointer sk:select-none sk:active:not-data-disabled:not-aria-[haspopup]:translate-y-px sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50 sk:data-disabled:opacity-50! sk:data-disabled:cursor-not-allowed", R = {
	default: "sk:bg-primary sk:text-primary-foreground sk:not-data-disabled:hover:bg-primary/80",
	destructive: "sk:bg-destructive/10 sk:text-destructive sk:not-data-disabled:hover:bg-destructive/20 sk:dark:bg-destructive/20 sk:dark:not-data-disabled:hover:bg-destructive/30 sk:focus-visible:border-destructive/40 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40",
	outline: "sk:border sk:border-border sk:bg-background sk:text-foreground sk:not-data-disabled:hover:bg-muted sk:aria-expanded:bg-muted sk:dark:bg-input/30 sk:dark:border-input sk:dark:not-data-disabled:hover:bg-input/50",
	secondary: "sk:bg-secondary sk:text-secondary-foreground sk:not-data-disabled:hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
	ghost: "sk:not-data-disabled:hover:bg-muted sk:not-data-disabled:hover:text-foreground sk:aria-expanded:bg-muted sk:dark:not-data-disabled:hover:bg-muted/50",
	link: "sk:text-primary sk:underline-offset-4 sk:not-data-disabled:hover:underline"
}, t = "sk:transition-[box-shadow,translate,filter]", B = t + " sk:not-data-disabled:hover:brightness-90", V = t + " sk:border sk:border-current sk:not-data-disabled:hover:bg-current/10", H = t + " sk:not-data-disabled:hover:bg-current/10", U = {
	xs: "sk:min-h-6 sk:min-w-6 sk:gap-1 sk:px-2 sk:text-xs",
	sm: "sk:min-h-7 sk:min-w-7 sk:gap-1 sk:px-2.5 sk:text-[0.8rem]",
	default: "sk:min-h-8 sk:min-w-8 sk:px-2.5 sk:py-1",
	lg: "sk:min-h-9 sk:min-w-9 sk:px-2.5 sk:py-1"
}, ie = {
	xs: "sk:min-h-6 sk:min-w-6 sk:p-0.5 sk:text-xs",
	sm: "sk:min-h-7 sk:min-w-7 sk:p-1",
	default: "sk:min-h-8 sk:min-w-8 sk:p-1",
	lg: "sk:min-h-9 sk:min-w-9 sk:p-1"
}, W = {
	md: "default",
	xl: "lg"
}, G = {
	lg: "default",
	default: "sm",
	sm: "xs",
	xs: "xs"
},
// src/button/Button.vue
K = { key: 2 }, q = {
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
		let n = e, r = S(null);
		t({
			click: () => r.value?.click(),
			focus: () => r.value?.focus(),
			blur: () => r.value?.blur()
		});
		let o = z(() => n.tag === "a" || n.href !== void 0), s = z(() => n.disable || n.loading), c = z(() => n.label !== void 0 && n.label !== null && n.label !== ""), l = z(() => o.value ? {
			href: s.value ? void 0 : n.href,
			target: n.target,
			role: n.href === void 0 ? "button" : void 0,
			tabindex: s.value ? -1 : 0,
			"aria-disabled": s.value || void 0
		} : {
			type: n.type,
			disabled: s.value
		}), u = z(() => n.variant ? n.variant in R ? n.variant : "default" : n.flat ? "ghost" : n.outline ? "outline" : "default"), d = z(() => {
			let e = n.textColor ? ` text-${n.textColor}` : "";
			return n.color && n.color !== "primary" ? u.value === "outline" ? `${V} text-${n.textColor || n.color}` : ["ghost", "link"].includes(u.value) ? `${H} text-${n.textColor || n.color}` : `${B} bg-${n.color} text-${n.textColor || "white"}` : !n.color && u.value === "default" && !n.variant ? B + e : `sk:transition-all ${R[u.value]}${e}`;
		}), p = z(() => {
			if (!n.size) return "default";
			let e = n.size.replace(/^icon-/, "").replace(/^icon$/, "default"), t = W[e] || e;
			return t in U ? t : null;
		}), m = z(() => n.size?.startsWith("icon") || n.round || n.icon && !c.value && !n.iconRight), h = z(() => n.dense ? G[p.value] : p.value), g = z(() => n.fab ? "sk:min-h-14 sk:min-w-14 sk:p-4 sk:shadow-lg" : n.fabMini ? "sk:min-h-10 sk:min-w-10 sk:p-2 sk:shadow-lg" : p.value ? (m.value ? ie : U)[h.value] : m.value ? "sk:p-[0.4em]" : "sk:px-[1em] sk:py-[0.4em]"), _ = z(() => n.round || n.rounded || n.fab || n.fabMini ? "sk:rounded-full" : n.square ? "sk:rounded-none" : ["xs", "sm"].includes(h.value) ? "sk:rounded-md" : "sk:rounded-lg"), v = {
			left: "sk:justify-start",
			right: "sk:justify-end",
			between: "sk:justify-between",
			around: "sk:justify-around",
			evenly: "sk:justify-evenly"
		}, y = {
			none: "0",
			xs: "4px",
			sm: "8px",
			md: "16px",
			lg: "24px",
			xl: "32px"
		}, x = z(() => ({
			fontSize: p.value ? void 0 : n.size,
			...n.padding && {
				padding: n.padding.split(/\s+/).map((e) => y[e] || e).join(" "),
				minWidth: "0",
				minHeight: "0"
			}
		}));
		function C(e) {
			s.value && (e.preventDefault(), e.stopImmediatePropagation());
		}
		return (t, n) => {
			let m = T("q-icon");
			return b(), J(E(o.value ? "a" : "button"), f({
				ref_key: "root",
				ref: r,
				"data-slot": "button",
				"data-variant": u.value,
				"data-size": p.value || e.size,
				"data-disabled": s.value ? "" : void 0,
				"aria-busy": e.loading || void 0
			}, l.value, {
				class: [
					k(L),
					g.value,
					d.value,
					_.value,
					v[e.align],
					e.stack && "sk:flex-col"
				],
				style: x.value,
				onClickCapture: C
			}), {
				default: N(() => [
					e.loading ? w(t.$slots, "loading", {}, () => [n[0] ||= a("svg", {
						class: "sk:size-4 sk:animate-spin",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2"
					}, [a("path", {
						d: "M21 12a9 9 0 1 1-6.219-8.56",
						"stroke-linecap": "round"
					})], -1)], void 0, 0) : Y("", !0),
					e.icon && !e.loading ? (b(), J(m, {
						key: 1,
						name: e.icon,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : Y("", !0),
					c.value ? (b(), i("span", K, D(e.label), 1)) : Y("", !0),
					e.iconRight ? (b(), J(m, {
						key: 3,
						name: e.iconRight,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : Y("", !0),
					w(t.$slots, "default")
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
ae = "sk:min-w-32 sk:rounded-lg sk:bg-popover sk:p-1 sk:text-sm sk:text-popover-foreground sk:shadow-md sk:ring-1 sk:ring-foreground/10",
// src/button/DropdownButton.vue
oe = ["id"], se = {
	key: 1,
	class: "sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"aria-hidden": "true"
}, ce = {
	key: 1,
	class: "sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"aria-hidden": "true"
}, n = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, s = A(), l = S(r.modelValue);
		M(() => r.modelValue, (e) => l.value = e);
		let u = [
			"variant",
			"color",
			"size",
			"flat",
			"outline",
			"dense",
			"square",
			"rounded"
		], d = ["textColor", "text-color"], p = z(() => Object.fromEntries(Object.entries(s).filter(([e]) => [...u, ...d].includes(e)))), h = z(() => {
			let { id: e, class: t, style: n, ...r } = s;
			return r;
		}), _ = z(() => ({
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
			class: [ae, r.contentClass],
			style: r.contentStyle
		}));
		function v(e) {
			o("show", e), o("update:modelValue", !0);
		}
		function y(e) {
			o("hide", e), o("update:modelValue", !1);
		}
		return t({
			show: () => l.value = !0,
			hide: () => l.value = !1,
			toggle: () => l.value = !l.value
		}), (t, n) => {
			let r = T("q-icon"), u = T("q-menu");
			return e.split ? (b(), i("div", {
				key: 0,
				id: k(s).id,
				"data-slot": "button-group",
				class: m(["sk:inline-flex sk:rounded-lg sk:align-middle", k(s).class]),
				style: g(k(s).style)
			}, [c(q, f(h.value, {
				disable: e.disable || e.disableMainBtn,
				onClick: n[0] ||= (e) => l.value = !1
			}), {
				default: N(() => [w(t.$slots, "label")]),
				_: 3
			}, 16, ["disable"]), c(q, f(p.value, {
				disable: e.disable || e.disableDropdown,
				"aria-label": e.toggleAriaLabel || k(s).label,
				"aria-expanded": l.value,
				"aria-haspopup": "true",
				class: "sk:px-1.5!"
			}), {
				default: N(() => [a("span", { class: m(["sk:inline-flex sk:transition-transform", l.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (b(), J(r, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-[1.15em]",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (b(), i("svg", se, [...n[7] ||= [a("path", {
					d: "m6 9 6 6 6-6",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, null, -1)]]))], 2), e.disableDropdown ? Y("", !0) : (b(), J(u, f({
					key: 0,
					modelValue: l.value,
					"onUpdate:modelValue": n[1] ||= (e) => l.value = e
				}, _.value, {
					"data-slot": "popover",
					"data-menu": "",
					onBeforeShow: n[2] ||= (e) => o("before-show", e),
					onBeforeHide: n[3] ||= (e) => o("before-hide", e),
					onShow: v,
					onHide: y
				}), {
					default: N(() => [w(t.$slots, "default")]),
					_: 3
				}, 16, ["modelValue"]))]),
				_: 3
			}, 16, [
				"disable",
				"aria-label",
				"aria-expanded"
			])], 14, oe)) : (b(), J(q, f({ key: 1 }, k(s), {
				disable: e.disable || e.disableMainBtn,
				"aria-label": e.toggleAriaLabel,
				"aria-expanded": l.value,
				"aria-haspopup": "true"
			}), {
				default: N(() => [
					w(t.$slots, "label"),
					a("span", { class: m(["sk:inline-flex sk:transition-transform", l.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (b(), J(r, {
						key: 0,
						name: e.dropdownIcon,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : (b(), i("svg", ce, [...n[8] ||= [a("path", {
						d: "m6 9 6 6 6-6",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, null, -1)]]))], 2),
					e.disableDropdown ? Y("", !0) : (b(), J(u, f({
						key: 0,
						modelValue: l.value,
						"onUpdate:modelValue": n[4] ||= (e) => l.value = e
					}, _.value, {
						"data-slot": "popover",
						"data-menu": "",
						onBeforeShow: n[5] ||= (e) => o("before-show", e),
						onBeforeHide: n[6] ||= (e) => o("before-hide", e),
						onShow: v,
						onHide: y
					}), {
						default: N(() => [w(t.$slots, "default")]),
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
r = {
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
		return (t, n) => (b(), J(E(e.tag), {
			"data-slot": "card",
			"data-theme": e.dark === null ? void 0 : e.dark ? "dark" : "light",
			class: m([
				"q-card sk:bg-card sk:text-card-foreground",
				e.square ? "sk:rounded-none" : "sk:rounded-xl",
				e.bordered && "sk:border sk:border-border",
				!e.flat && !e.bordered && "sk:ring-1 sk:ring-foreground/10",
				(e.flat || e.bordered) && "sk:shadow-none"
			])
		}, {
			default: N(() => [w(t.$slots, "default")]),
			_: 3
		}, 8, ["data-theme", "class"]));
	}
},
// src/card/CardActions.vue
le = {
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
		}, a = z(() => t.vertical ? ["sk:flex-col", r[t.align] || r.stretch] : ["sk:flex-wrap sk:items-center", n[t.align] || n.left]);
		return (e, t) => (b(), i("div", {
			"data-slot": "card-footer",
			class: m(["q-card__actions sk:flex sk:gap-2", a.value])
		}, [w(e.$slots, "default")], 2));
	}
},
// src/card/CardSection.vue
ue = {
	__name: "CardSection",
	props: {
		tag: {
			type: String,
			default: "div"
		},
		horizontal: Boolean
	},
	setup(e) {
		return (t, n) => (b(), J(E(e.tag), {
			"data-slot": "card-content",
			class: m(["q-card__section", e.horizontal ? "q-card__section--horiz row no-wrap" : "q-card__section--vert"])
		}, {
			default: N(() => [w(t.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
},
// src/checkbox/Checkbox.vue
de = ["id"], et = [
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
], tt = {
	key: 0,
	class: "sk:size-3.5",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.5",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, nt = ["d"], rt = ["name", "value"], X = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, Z = {
	key: 3,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, Q = ["id"], it = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, c = A(), l = z(() => {
			let { id: e, class: t, style: n, ...r } = c;
			return r;
		}), u = ee(), d = S(null), p = z(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), h = z(() => r.val !== void 0 && Array.isArray(r.modelValue)), _ = z(() => h.value ? p.value > -1 : r.modelValue === r.trueValue), v = z(() => h.value ? p.value === -1 : r.modelValue === r.falseValue), y = z(() => _.value ? "checked" : v.value ? "unchecked" : "indeterminate"), x = z(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[y.value]), C = z(() => y.value === "unchecked" && r.error ? "sk:border-destructive sk:dark:bg-input/30" : y.value === "unchecked" ? "sk:border-input sk:dark:bg-input/30" : r.color && r.color !== "primary" ? `sk:border-transparent bg-${r.color} text-white` : "sk:border-primary sk:bg-primary sk:text-primary-foreground");
		function E(e) {
			r.disable || o("update:modelValue", function() {
				if (h.value) return _.value ? r.modelValue.filter((e, t) => t !== p.value) : [...r.modelValue, r.val];
				let e = r.toggleOrder === "ft";
				if (_.value) {
					if (!e || !r.toggleIndeterminate) return r.falseValue;
				} else if (v.value) {
					if (e || !r.toggleIndeterminate) return r.trueValue;
				} else return e ? r.falseValue : r.trueValue;
				return r.indeterminateValue;
			}(), e);
		}
		return t({
			toggle: E,
			focus: () => d.value?.focus(),
			blur: () => d.value?.blur()
		}), (t, n) => {
			let r = T("q-icon");
			return b(), i("div", {
				id: k(c).id,
				"data-slot": "checkbox-field",
				class: m(["sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle", k(c).class]),
				style: g(k(c).style)
			}, [a("div", f({
				ref_key: "control",
				ref: d,
				"data-slot": "checkbox",
				role: "checkbox",
				"aria-label": e.label,
				"aria-checked": y.value === "indeterminate" ? "mixed" : _.value,
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? k(u) : void 0,
				onClick: F(E, ["stop", "prevent"]),
				onKeydown: n[0] ||= P(F(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: P(F(E, ["stop", "prevent"]), ["enter", "space"])
			}, l.value, {
				"data-state": y.value,
				"data-disabled": e.disable ? "" : void 0,
				tabindex: e.disable ? -1 : e.tabindex,
				class: [
					"sk:group/checkbox sk:inline-flex sk:items-center sk:gap-2 sk:align-middle sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				]
			}), [
				x.value ? (b(), J(r, {
					key: 0,
					name: x.value,
					class: m(["sk:text-xl", _.value && e.color && `text-${e.color}`]),
					"aria-hidden": "true"
				}, null, 8, ["name", "class"])) : (b(), i("span", {
					key: 1,
					"data-slot": "checkbox-box",
					class: m([
						"sk:relative sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-[4px] sk:border",
						"sk:transition-colors sk:group-focus-visible/checkbox:border-ring",
						"sk:group-focus-visible/checkbox:ring-3 sk:group-focus-visible/checkbox:ring-ring/50",
						C.value
					])
				}, [y.value === "unchecked" ? Y("", !0) : (b(), i("svg", tt, [a("path", { d: _.value ? "M20 6 9 17l-5-5" : "M5 12h14" }, null, 8, nt)]))], 2)),
				e.name && _.value && !e.disable ? (b(), i("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: h.value ? e.val : e.trueValue
				}, null, 8, rt)) : Y("", !0),
				a("span", X, [s(D(e.label), 1), w(t.$slots, "default")]),
				e.required ? (b(), i("span", Z, "*")) : Y("", !0)
			], 16, et), e.error && e.errorMessage ? (b(), i("span", {
				key: 0,
				id: k(u),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, D(e.errorMessage), 9, Q)) : Y("", !0)], 14, de);
		};
	}
}),
// src/dialog/Dialog.vue
at = {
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
		return y(i), (t, a) => {
			let o = T("q-dialog");
			return b(), J(o, {
				ref: "qRef",
				"data-slot": "dialog",
				position: e.position,
				"transition-show": e.transitionShow ?? n(),
				"transition-hide": e.transitionHide ?? n(),
				"transition-duration": e.transitionDuration,
				onShow: r,
				onHide: i
			}, {
				default: N(() => [w(t.$slots, "default")]),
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
// src/field/props.mjs
ot = {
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
}, st = {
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
function ct(e) {
	return Object.fromEntries(Object.keys(ot).map((t) => [t, e[t]]));
}
// src/field/Field.vue
var lt = ["data-invalid", "data-disabled"], ut = ["for"], dt = {
	key: 0,
	class: "sk:ml-1 sk:text-destructive",
	"aria-hidden": "true"
}, en = { class: "sk:flex sk:w-full sk:items-center sk:gap-2" }, tn = {
	key: 0,
	"data-slot": "input-addon"
}, nn = {
	key: 1,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, rn = {
	key: 2,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, an = {
	key: 5,
	"data-slot": "input-addon"
}, on = {
	key: 1,
	class: "sk:flex sk:justify-between sk:gap-2 sk:text-sm sk:text-muted-foreground"
}, sn = ["id"], cn = ["id"], ln = { key: 0 }, un = {
	__name: "Field",
	props: {
		...ot,
		controlId: String,
		showClear: Boolean,
		counterText: String
	},
	emits: ["clear", "box-click"],
	setup(e) {
		let t = e, n = z(() => {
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
			let o = T("q-icon");
			return b(), i("div", {
				"data-slot": "field",
				"data-invalid": t.error || void 0,
				"data-disabled": t.disable ? "" : void 0,
				class: "sk:inline-flex sk:min-w-0 sk:flex-col sk:gap-2 sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50"
			}, [
				t.label || t.$slots.label ? (b(), i("label", {
					key: 0,
					"data-slot": "label",
					for: e.controlId,
					class: m(["sk:text-sm sk:leading-none sk:font-medium sk:select-none", t.labelColor && `text-${t.labelColor}`])
				}, [w(t.$slots, "label", {}, () => [s(D(t.label), 1)]), t.required ? (b(), i("span", dt, "*")) : Y("", !0)], 10, ut)) : Y("", !0),
				a("div", en, [
					w(t.$slots, "before"),
					a("div", {
						"data-slot": "input-group",
						class: m([
							"sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:items-center sk:gap-1.5 sk:border sk:text-base sk:md:text-sm",
							"sk:transition-[color,box-shadow] sk:has-[[data-control]:focus-visible]:border-ring",
							"sk:has-[[data-control]:focus-visible]:ring-3 sk:has-[[data-control]:focus-visible]:ring-ring/50",
							t.error && "sk:border-destructive! sk:has-[[data-control]:focus-visible]:ring-destructive/20!",
							t.bgColor && `bg-${t.bgColor}`,
							n.value
						]),
						onClick: r[1] ||= (e) => t.$emit("box-click", e)
					}, [
						t.$slots.prepend ? (b(), i("span", tn, [w(t.$slots, "prepend")])) : Y("", !0),
						t.prefix ? (b(), i("span", nn, D(t.prefix), 1)) : Y("", !0),
						w(t.$slots, "control"),
						t.suffix ? (b(), i("span", rn, D(t.suffix), 1)) : Y("", !0),
						e.showClear ? (b(), i("button", {
							key: 3,
							type: "button",
							"data-slot": "input-clear",
							"aria-label": "Clear",
							tabindex: "-1",
							onClick: r[0] ||= (e) => t.$emit("clear")
						}, [c(o, {
							name: t.clearIcon,
							"aria-hidden": "true"
						}, null, 8, ["name"])])) : Y("", !0),
						t.loading ? w(t.$slots, "loading", {}, () => [r[2] ||= a("svg", {
							class: "sk:size-4 sk:shrink-0 sk:animate-spin sk:text-muted-foreground",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2"
						}, [a("path", {
							d: "M21 12a9 9 0 1 1-6.219-8.56",
							"stroke-linecap": "round"
						})], -1)], void 0, 4) : Y("", !0),
						w(t.$slots, "indicator"),
						t.$slots.append ? (b(), i("span", an, [w(t.$slots, "append")])) : Y("", !0),
						w(t.$slots, "default")
					], 2),
					w(t.$slots, "after")
				]),
				t.error && (t.errorMessage || t.$slots.error) || t.hint || t.$slots.hint || e.counterText || t.$slots.counter ? (b(), i("div", on, [t.error && (t.errorMessage || t.$slots.error) ? (b(), i("span", {
					key: 0,
					id: `${e.controlId}-description`,
					role: "alert",
					class: "sk:text-destructive"
				}, [w(t.$slots, "error", {}, () => [s(D(t.errorMessage), 1)])], 8, sn)) : (b(), i("span", {
					key: 1,
					id: `${e.controlId}-description`,
					class: m(t.hideHint && "sk:invisible sk:in-focus-within:visible")
				}, [w(t.$slots, "hint", {}, () => [s(D(t.hint), 1)])], 10, cn)), w(t.$slots, "counter", {}, () => [e.counterText ? (b(), i("span", ln, D(e.counterText), 1)) : Y("", !0)])])) : Y("", !0)
			], 8, lt);
		};
	}
},
// src/input/Input.vue
dn = {
	key: 0,
	class: "sk:pointer-events-none sk:absolute sk:inset-0 sk:flex sk:items-center sk:overflow-hidden sk:whitespace-pre",
	"aria-hidden": "true"
}, er = { class: "sk:invisible" }, tr = { class: "sk:text-muted-foreground" }, nr = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Input",
	props: {
		...ot,
		...st,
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
		let r = e, s = n, c = A(), l = z(() => {
			let { class: e, style: t, ...n } = c;
			return n;
		}), d = S(null), p = ee(), g = z(() => r.for || p), y = S(null), x = z(() => r.type === "textarea" || r.autogrow), T = z(() => {
			let e = String(r.modelValue ?? "");
			return x.value ? e.replace(/\r\n?/g, "\n") : e;
		}), O = z(() => {
			if (r.counter) return r.maxlength === void 0 ? String(T.value.length) : `${T.value.length} / ${r.maxlength}`;
		}), te = /[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}\p{scx=Hangul}]/u;
		function j(e) {
			e.isComposing && (y.value !== null || te.test(e.data)) ? y.value = e.target.value : ne(e);
		}
		function ne(e) {
			y.value = null, s("update:modelValue", e.target.value);
		}
		function P() {
			s("update:modelValue", null), s("clear", r.modelValue), d.value?.focus();
		}
		let F = z(() => [
			"sk:box-border sk:self-stretch sk:max-h-full",
			r.dense ? "sk:min-h-6.5 sk:py-[3px]" : "sk:min-h-7.5 sk:py-[5px]",
			r.autogrow ? "sk:resize-none sk:field-sizing-content sk:[contain:inline-size] sk:[contain-intrinsic-inline-size:10em]" : r.disable ? "sk:resize-none" : "sk:resize-y sk:pointer-coarse:resize-none"
		]), I = z(() => [
			"sk:[&>div:has(>[data-slot=input-group])]:min-h-0 sk:[&>div:has(>[data-slot=input-group])]:grow",
			"sk:[&>div:has(>[data-slot=input-group])]:items-start",
			"sk:[&>div>[data-slot=input-group]]:self-stretch sk:[&>div>[data-slot=input-group]]:items-start",
			"sk:[&>div>[data-slot=input-group]>svg]:my-1.5",
			r.rounded && "sk:[&>div>[data-slot=input-group]]:rounded-[1rem]",
			r.dense ? "sk:[&>div>[data-slot=input-group]>:is(span,button)]:min-h-6.5 sk:[&>div>[data-slot=input-group]>span:not([data-slot])]:py-[3px]" : "sk:[&>div>[data-slot=input-group]>:is(span,button)]:min-h-7.5 sk:[&>div>[data-slot=input-group]>span:not([data-slot])]:py-[5px]"
		]);
		if (!CSS.supports("field-sizing", "content")) {
			let e, t = () => {
				d.value && r.autogrow && (d.value.style.height = "0", d.value.style.height = `${d.value.scrollHeight}px`);
			}, n = new ResizeObserver(([n]) => {
				n.contentRect.width !== e && t(), e = n.contentRect.width;
			});
			M([
				T,
				y,
				() => r.autogrow,
				() => r.dense
			], t, { flush: "post" }), M(d, (e, t) => {
				t && n.unobserve(t), e && n.observe(e);
			}), _(() => n.disconnect());
		}
		return t({
			focus: () => d.value?.focus(),
			blur: () => d.value?.blur(),
			select: () => d.value?.select(),
			getNativeElement: () => d.value,
			nativeEl: d
		}), v(() => {
			r.autofocus && d.value?.focus();
		}), (t, n) => (b(), J(un, f(k(ct)(r), {
			"control-id": g.value,
			"show-clear": e.clearable && T.value !== "" && !t.disable && !e.readonly,
			"counter-text": O.value,
			class: [x.value && I.value, k(c).class],
			style: k(c).style,
			onClear: P
		}), o({
			control: N(() => [a("span", {
				"data-slot": "input-wrapper",
				class: m(["sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:self-stretch", x.value && "sk:last:-mr-2.5 sk:last:*:pr-2.5"])
			}, [(b(), J(E(x.value ? "textarea" : "input"), f({
				ref_key: "native",
				ref: d,
				"data-slot": "input",
				"data-control": "",
				"aria-label": t.label,
				"aria-invalid": t.error || void 0,
				"aria-describedby": t.error || t.hint ? `${g.value}-description` : void 0,
				"data-autofocus": e.autofocus || void 0
			}, l.value, {
				id: g.value,
				type: x.value ? void 0 : e.type,
				rows: x.value ? e.autogrow ? 1 : e.rows : void 0,
				value: y.value ?? T.value,
				maxlength: e.maxlength,
				required: t.required,
				disabled: t.disable,
				readonly: e.readonly,
				class: [
					"sk:w-full sk:min-w-0 sk:placeholder:text-muted-foreground",
					x.value && F.value,
					e.inputClass
				],
				style: e.inputStyle,
				onInput: j,
				onCompositionend: ne,
				onChange: n[0] ||= (e) => s("change", e.target.value)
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
			])), e.shadowText ? (b(), i("span", dn, [a("span", er, D(T.value), 1), a("span", tr, D(e.shadowText), 1)])) : Y("", !0)], 2)]),
			_: 2
		}, [C(t.$slots, (e, n) => ({
			name: n,
			fn: N((e) => [w(t.$slots, n, h(u(e || {})))])
		}))]), 1040, [
			"control-id",
			"show-clear",
			"counter-text",
			"class",
			"style"
		]));
	}
}),
// src/menu/Menu.vue
rr = ".q-item--clickable", ir = "a[href], button, input, select, textarea, [tabindex='0']", ar = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Menu",
	setup(e, { expose: t }) {
		let n = A(), { proxy: r } = l(), i = S(null), a = S();
		x("_q_li_", a);
		let o = (...e) => e.some((e) => ![
			void 0,
			null,
			!1
		].includes(n[e])), s = z(() => f({
			role: a.value,
			offset: o("anchor", "self", "cover", "touch-position", "touchPosition") ? void 0 : [0, 4],
			transitionShow: "shadcn-menu",
			transitionHide: "shadcn-menu",
			transitionDuration: 100,
			class: ae,
			"data-slot": "popover",
			"data-menu": "",
			onBeforeShow: c,
			onKeydown: u,
			onPointermove: d
		}, n));
		async function c() {
			await p();
			let e = [...i.value?.contentEl?.querySelectorAll(ir) ?? []];
			a.value = e.length && e.every((e) => e.matches(rr)) ? "menu" : void 0;
		}
		function u(e) {
			let { currentTarget: t, target: n, key: a } = e;
			if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || n !== t && !n.matches(rr)) return;
			let o = getComputedStyle(t).direction === "rtl", s = [...t.querySelectorAll(rr)].filter((e) => e.getClientRects().length), c = s.indexOf(n);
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
			let t = document.activeElement, n = e.target.closest(rr);
			n && n !== t && e.pointerType !== "touch" && (t === e.currentTarget || e.currentTarget.contains(t) && t.matches(rr)) && n.focus({ preventScroll: !0 });
		}
		return t({
			show: (e) => i.value?.show(e),
			hide: (e) => i.value?.hide(e),
			toggle: (e) => i.value?.toggle(e),
			focus: () => i.value?.focus(),
			updatePosition: () => i.value?.updatePosition()
		}), (e, t) => {
			let n = T("q-menu");
			return b(), J(n, f({
				ref_key: "menu",
				ref: i
			}, s.value), {
				default: N(() => [w(e.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
}),
// src/number/Number.vue
or = [
	"aria-label",
	"aria-disabled",
	"onPointerdown",
	"onClick"
], sr = {
	class: "sk:size-3",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, cr = ["d"], lr = 400, ur = 60, dr = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		}], s = S(null), c = (e) => e == null || e === "" ? NaN : Number(e), l = z(() => {
			let e = c(n.modelValue), t = !n.disable && !n.readonly;
			return {
				1: t && !(e >= c(n.max)),
				"-1": t && !(e <= c(n.min))
			};
		});
		function d(e) {
			let t = s.value?.getNativeElement();
			if (!t || !l.value[e]) return !1;
			let r = t.value;
			if (t.step.toLowerCase() === "any") {
				let r = Number(((t.valueAsNumber || 0) + e).toPrecision(15));
				t.value = (e > 0 ? r > c(n.max) : r < c(n.min)) ? e > 0 ? n.max : n.min : r;
			} else e > 0 ? t.stepUp() : t.stepDown();
			return t.value !== r && (t.dispatchEvent(new Event("input", { bubbles: !0 })), !0);
		}
		let p, g = !1, v = !1;
		function y() {
			clearTimeout(p), g && s.value?.getNativeElement()?.dispatchEvent(new Event("change", { bubbles: !0 })), g = !1;
		}
		function x({ target: e }) {
			e.value = e.value;
		}
		_(() => clearTimeout(p));
		let T = (e) => (...t) => s.value?.[e](...t);
		return t({
			focus: T("focus"),
			blur: T("blur"),
			select: T("select"),
			getNativeElement: T("getNativeElement"),
			nativeEl: z(() => s.value?.nativeEl)
		}), (t, c) => (b(), J(nr, f({
			ref_key: "input",
			ref: s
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
		}), o({ _: 2 }, [C(t.$slots, (e, n) => ({
			name: n,
			fn: N((e) => [w(t.$slots, n, h(u(e || {})))])
		})), e.type === "number" && !e.hideControls ? {
			name: "indicator",
			fn: N(() => [a("span", {
				"data-slot": "number-controls",
				class: "sk:-mr-1 sk:flex sk:shrink-0 sk:flex-col",
				onMousedown: c[0] ||= F(() => {}, ["prevent"])
			}, [(b(), i(re, null, C(r, ({ direction: t, label: r, path: o }) => a("span", {
				key: t,
				role: "button",
				"aria-label": r,
				"aria-disabled": !l.value[t] || void 0,
				class: m([
					"sk:flex sk:w-5 sk:items-center sk:justify-center sk:rounded-sm sk:select-none",
					e.dense ? "sk:h-3" : "sk:h-3.5",
					"sk:text-muted-foreground sk:transition-colors",
					l.value[t] ? "sk:cursor-pointer sk:hover:bg-accent sk:hover:text-accent-foreground" : "sk:opacity-40"
				]),
				onPointerdown: (e) => function(e, t) {
					if (!(v = e.pointerType === "mouse") || e.button !== 0 || n.disable || (e.currentTarget.setPointerCapture(e.pointerId), s.value?.focus(), clearTimeout(p), !d(t))) return;
					g = !0;
					let r = () => {
						d(t) && (p = setTimeout(r, ur));
					};
					p = setTimeout(r, lr);
				}(e, t),
				onLostpointercapture: y,
				onClick: (e) => function(e, t) {
					if (v && e.detail !== 0) return;
					g = d(t);
					let n = s.value?.getNativeElement(), r = g && document.activeElement !== n;
					y(), r && n.dispatchEvent(new FocusEvent("blur"));
				}(e, t)
			}, [(b(), i("svg", sr, [a("path", { d: o }, null, 8, cr)]))], 42, or)), 64))], 32)]),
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
ei = ["aria-label", "aria-disabled"], ti = [
	"min",
	"max",
	"placeholder",
	"aria-label",
	"disabled"
], ni = {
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
		let r = e, o = n, s = l().proxy.$q, c = S(null), u = z(() => parseInt(r.min, 10)), d = z(() => parseInt(r.max, 10)), h = z(() => r.boundaryLinks ?? r.input), _ = z(() => r.boundaryNumbers ?? !r.input), v = z(() => r.directionLinks ?? r.input), y = z(() => r.ellipses ?? !r.input);
		function x(e) {
			let t = parseInt(e, 10);
			if (r.disable || !Number.isFinite(t)) return;
			let n = d.value <= u.value ? u.value : Math.min(d.value, Math.max(u.value, t));
			r.modelValue !== n && o("update:modelValue", n);
		}
		t({
			set: x,
			setByOffset: (e) => x(r.modelValue + e)
		}), M([u, d], () => x(r.modelValue)), M(() => [r.modelValue, r.disable], () => {
			c.value?.contains(document.activeElement) && p(() => {
				let e = document.activeElement;
				(!c.value?.contains(e) || e.disabled) && c.value?.querySelector("[aria-current=\"page\"]")?.focus();
			});
		});
		let w = z(() => {
			let e = parseInt(r.maxPages, 10), t = {
				from: u.value,
				to: d.value
			}, n = Math.max(e, 1 + (y.value ? 2 : 0) + (_.value ? 2 : 0));
			return !e || n >= d.value - u.value + 1 || (n = 1 + Math.floor(n / 2) * 2, t.from = Math.max(u.value, Math.min(d.value - n + 1, r.modelValue - Math.floor(n / 2))), t.to = Math.min(d.value, t.from + n - 1), _.value && (t.boundaryStart = !0, t.from++), y.value && t.from > u.value + +!!_.value && (t.ellipsisStart = !0, t.from++), _.value && (t.boundaryEnd = !0, t.to--), y.value && t.to < d.value - +!!_.value && (t.ellipsisEnd = !0, t.to--)), t;
		}), T = (e) => s.lang.formatNumber?.(String(e)) ?? String(e), E = z(() => {
			let { from: e, to: t, boundaryStart: n, boundaryEnd: i, ellipsisStart: a, ellipsisEnd: o } = w.value, c = s.lang.pagination, l = [
				"first",
				"prev",
				"next",
				"last"
			].map((e) => r[`icon${e[0].toUpperCase()}${e.slice(1)}`] || s.iconSet.pagination[e]);
			s.lang.rtl && l.reverse();
			let f = r.modelValue <= u.value, p = r.modelValue >= d.value, m = (e, t, n, r, i) => ({
				key: e,
				page: t,
				icon: n,
				ariaLabel: r,
				disable: i
			}), g = (e, t) => ({
				key: e,
				page: t,
				label: T(t),
				ariaLabel: T(t),
				active: t === r.modelValue
			}), _ = (e, t) => ({
				key: e,
				page: t,
				icon: "more_horiz",
				ariaLabel: T(t)
			}), y = [];
			if (h.value && y.push(m("bls", u.value, l[0], c.first, f)), v.value && y.push(m("bdp", r.modelValue - 1, l[1], c.prev, f)), r.input) y.push({
				key: "input",
				input: !0
			});
			else {
				n && y.push(g("bns", u.value)), a && y.push(_("bes", e - 1));
				for (let n = e; n <= t; n++) y.push(g(`bpg${n}`, n));
				o && y.push(_("bee", t + 1)), i && y.push(g("bne", d.value));
			}
			return v.value && y.push(m("bdn", r.modelValue + 1, l[2], c.next, p)), h.value && y.push(m("ble", d.value, l[3], c.last, p)), y;
		}), D = z(() => [
			"flat",
			"outline",
			"push",
			"unelevated"
		].find((e) => r[e]) ?? "flat"), O = z(() => r.activeColor || r.color), A = z(() => r.size ? [
			"xs",
			"sm",
			"md",
			"lg",
			"xl"
		].includes(r.size) ? `icon-${r.size}` : r.size : "icon"), ee = z(() => {
			let e = String(d.value).length;
			return e > 2 ? { minWidth: `calc(${e}ch + 0.75rem)` } : void 0;
		}), te = {
			none: 0,
			xs: 4,
			sm: 8,
			md: 16,
			lg: 24,
			xl: 32
		}, N = z(() => r.gutter in te ? `${te[r.gutter]}px` : r.gutter), F = S(""), I = z(() => `${r.modelValue} / ${d.value}`);
		function L() {
			x(F.value), F.value = "", s.platform.is.mobile && document.activeElement.blur();
		}
		return (t, n) => (b(), i("nav", {
			ref_key: "root",
			ref: c,
			"data-slot": "pagination",
			"aria-label": k(s).lang.pagination.label,
			"aria-disabled": e.disable || void 0,
			class: "sk:flex sk:max-w-full sk:min-w-0"
		}, [a("ul", {
			"data-slot": "pagination-content",
			class: "sk:m-0 sk:flex sk:min-w-0 sk:list-none sk:flex-wrap sk:items-center sk:gap-0.5 sk:p-0",
			style: g({ gap: N.value })
		}, [(b(!0), i(re, null, C(E.value, (t) => (b(), i("li", {
			key: t.key,
			"data-slot": "pagination-item",
			class: "sk:flex"
		}, [t.input ? ne((b(), i("input", {
			key: 0,
			"onUpdate:modelValue": n[0] ||= (e) => F.value = e,
			type: "number",
			"data-slot": "pagination-input",
			min: u.value,
			max: d.value,
			placeholder: I.value,
			"aria-label": k(s).lang.pagination.label,
			disabled: e.disable,
			class: m([
				"sk:m-0 sk:box-content sk:h-7.5 sk:appearance-none sk:rounded-lg sk:border sk:border-solid sk:border-input",
				"sk:bg-transparent sk:px-1.5 sk:py-0 sk:text-center sk:text-sm sk:text-foreground sk:tabular-nums",
				"sk:outline-none sk:placeholder:text-muted-foreground sk:dark:bg-input/30",
				"sk:[appearance:textfield] sk:[&::-webkit-inner-spin-button]:appearance-none",
				"sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50",
				"sk:disabled:cursor-not-allowed! sk:disabled:opacity-50!",
				e.inputClass
			]),
			style: g([{ width: `${I.value.length + 1}ch` }, e.inputStyle]),
			onKeyup: P(L, ["enter"]),
			onBlur: L
		}, null, 46, ti)), [[j, F.value]]) : (b(), J(q, f({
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
						}[D.value] ?? e,
						color: r.color,
						textColor: r.textColor
					};
				}
				let t = O.value || D.value !== "flat" ? "default" : "outline", n = {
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
			style: t.label ? ee.value : void 0,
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
		]))]))), 128))], 4)], 8, ei));
	}
},
// src/progress/Progress.vue
ri = [
	"aria-valuenow",
	"data-state",
	"data-reversed",
	"data-instant",
	"data-theme"
], ii = ["data-stripe"], ai = {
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
		}, r = l().appContext.config.globalProperties.$q.lang, o = (e) => Math.max(0, Math.min(1, Number(e) || 0)), s = z(() => o(t.value)), c = z(() => t.indeterminate || t.query), u = z(() => (t.reverse || t.query) !== (r.rtl === !0)), d = z(() => u.value ? "sk:right-0" : "sk:left-0"), f = z(() => t.buffer !== void 0 && t.buffer !== null), p = z(() => ({
			fontSize: n[t.size] ?? t.size,
			"--progress-value": s.value,
			"--progress-duration": t.animationSpeed ? `${Number.parseFloat(t.animationSpeed)}ms` : void 0
		})), h = z(() => t.trackColor ? ["sk:opacity-40", t.trackColor === "primary" ? "sk:bg-primary" : `bg-${t.trackColor}`] : null);
		return (t, n) => (b(), i("div", {
			"data-slot": "progress",
			role: "progressbar",
			"aria-valuemin": "0",
			"aria-valuemax": "1",
			"aria-valuenow": c.value ? void 0 : s.value,
			"data-state": c.value ? "indeterminate" : "determinate",
			"data-reversed": u.value ? "" : void 0,
			"data-instant": e.instantFeedback ? "" : void 0,
			"data-theme": e.dark === null ? void 0 : e.dark ? "dark" : "light",
			class: m([
				"sk:relative sk:isolate sk:h-[1em] sk:w-full sk:overflow-hidden sk:text-[4px]",
				e.rounded && !e.square && "sk:rounded-full",
				e.color && e.color !== "primary" ? `text-${e.color}` : "sk:text-primary"
			]),
			style: g(p.value)
		}, [
			a("div", {
				"data-slot": "progress-track",
				class: m(["sk:absolute sk:inset-0", !f.value && h.value || "sk:bg-muted"]),
				"aria-hidden": "true"
			}, null, 2),
			f.value && !c.value ? (b(), i("div", {
				key: 0,
				"data-slot": "progress-buffer",
				class: m([
					"sk:absolute sk:inset-y-0",
					d.value,
					h.value || "sk:bg-current sk:opacity-25"
				]),
				style: g({ width: `${o(e.buffer) * 100}%` }),
				"aria-hidden": "true"
			}, null, 6)) : Y("", !0),
			a("div", {
				"data-slot": "progress-indicator",
				"data-stripe": e.stripe && !c.value ? "" : void 0,
				class: m(["sk:absolute sk:inset-y-0 sk:bg-current", d.value]),
				"aria-hidden": "true"
			}, null, 10, ii),
			w(t.$slots, "default")
		], 14, ri));
	}
},
// src/radio/Radio.vue
oi = [
	"aria-disabled",
	"aria-required",
	"aria-invalid",
	"aria-describedby"
], si = [
	"aria-checked",
	"aria-disabled",
	"data-state",
	"data-disabled",
	"tabindex",
	"onClick",
	"onKeydown",
	"onKeyup"
], ci = {
	key: 0,
	"data-slot": "radio-group-indicator",
	class: "sk:size-1/2 sk:rounded-full sk:bg-current"
}, li = ["name", "value"], ui = { class: "q-radio__label sk:min-w-0 sk:text-sm sk:font-medium sk:empty:hidden" }, di = ["id"], ea = "sk:border-primary sk:bg-primary sk:text-primary-foreground", ta = {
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
		let n = e, r = t, o = {
			xs: "12px",
			sm: "14px",
			md: "16px",
			lg: "20px",
			xl: "24px"
		}, c = S(null), l = ee(), u = (e, t, n) => typeof t == "function" ? t(e) : e[t ?? n], d = z(() => n.options.map((e) => {
			let t = u(e, n.optionValue, "value"), r = O(t) === O(n.modelValue), i = e.size ?? n.size;
			return {
				option: e,
				value: t,
				checked: r,
				label: u(e, n.optionLabel, "label"),
				disable: n.disable || !!u(e, n.optionDisable, "disable"),
				leftLabel: e.leftLabel ?? n.leftLabel,
				name: e.name ?? n.name,
				icon: r ? e.checkedIcon : e.uncheckedIcon,
				color: function(e, t, r) {
					let i = e && e !== "primary";
					return t ? i ? `sk:border-transparent bg-${e} text-white` : ea : i && r ? `sk:border-current text-${e}` : ["sk:dark:bg-input/30", n.error ? "sk:border-destructive" : "sk:border-input"];
				}(e.color ?? n.color, r, e.keepColor ?? n.keepColor),
				size: i && (o[i] ?? `calc(${i} / 2)`)
			};
		})), p = z(() => {
			let e = d.value.findIndex((e) => e.checked && !e.disable);
			return e > -1 ? e : d.value.findIndex((e) => !e.disable);
		});
		function h(e) {
			!e.disable && !e.checked && r("update:modelValue", e.value);
		}
		function _(e, t) {
			c.value.contains(t.relatedTarget) || r(e, t);
		}
		return (t, n) => {
			let r = T("q-icon");
			return b(), i("div", {
				ref_key: "root",
				ref: c,
				"data-slot": "radio-group",
				role: "radiogroup",
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? k(l) : void 0,
				class: m([
					"sk:flex",
					e.inline ? "sk:flex-wrap sk:items-center" : "sk:flex-col sk:items-start",
					e.inline ? e.dense ? "sk:gap-x-3 sk:gap-y-1.5" : "sk:gap-x-4 sk:gap-y-3" : e.dense ? "sk:gap-1" : "sk:gap-2"
				]),
				onFocusin: n[1] ||= (e) => _("focus", e),
				onFocusout: n[2] ||= (e) => _("blur", e)
			}, [(b(!0), i(re, null, C(d.value, (e, o) => (b(), i("div", {
				key: o,
				"data-slot": "radio-group-item",
				role: "radio",
				"aria-checked": e.checked,
				"aria-disabled": e.disable || void 0,
				"data-state": e.checked ? "checked" : "unchecked",
				"data-disabled": e.disable ? "" : void 0,
				tabindex: o === p.value ? 0 : -1,
				class: m([
					"sk:group/radio sk:inline-flex sk:max-w-full sk:items-center sk:gap-2 sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				]),
				onClick: F((t) => h(e), ["stop"]),
				onKeydown: [(e) => function(e, t) {
					if (e.altKey || e.ctrlKey || e.metaKey) return;
					let n = {
						ArrowUp: -1,
						ArrowLeft: -1,
						ArrowDown: 1,
						ArrowRight: 1
					}[e.key];
					if (!n) return;
					e.preventDefault(), e.stopPropagation(), ["ArrowLeft", "ArrowRight"].includes(e.key) && getComputedStyle(c.value).direction === "rtl" && (n = -n);
					let r = d.value.length, i = t;
					do
						i = (i + n + r) % r;
					while (i !== t && d.value[i].disable);
					i !== t && (c.value.querySelectorAll("[data-slot=\"radio-group-item\"]")[i].focus(), h(d.value[i]));
				}(e, o), n[0] ||= P(F(() => {}, ["prevent", "stop"]), ["enter", "space"])],
				onKeyup: P(F((t) => h(e), ["stop"]), ["enter", "space"])
			}, [
				e.icon ? (b(), J(r, {
					key: 0,
					name: e.icon,
					class: m(["sk:rounded-full sk:text-xl sk:group-focus-visible/radio:ring-3 sk:group-focus-visible/radio:ring-ring/50", e.color]),
					style: g(e.size && { fontSize: e.size }),
					"aria-hidden": "true"
				}, null, 8, [
					"name",
					"class",
					"style"
				])) : (b(), i("span", {
					key: 1,
					"data-slot": "radio-group-circle",
					class: m([
						"sk:box-border sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-full sk:border",
						"sk:transition-colors sk:group-focus-visible/radio:border-ring",
						"sk:group-focus-visible/radio:ring-3 sk:group-focus-visible/radio:ring-ring/50",
						e.color
					]),
					style: g(e.size && {
						width: e.size,
						height: e.size
					}),
					"aria-hidden": "true"
				}, [e.checked ? (b(), i("span", ci)) : Y("", !0)], 6)),
				e.name && e.checked && !e.disable ? (b(), i("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: e.value
				}, null, 8, li)) : Y("", !0),
				a("span", ui, [t.$slots[`label-${o}`] ? w(t.$slots, `label-${o}`, f({ ref_for: !0 }, e.option), void 0, void 0, 0) : w(t.$slots, "label", f({ ref_for: !0 }, e.option), () => [s(D(e.label), 1)], void 0, 1)])
			], 42, si))), 128)), e.error && e.errorMessage ? (b(), i("div", {
				key: 0,
				id: k(l),
				role: "alert",
				class: "sk:basis-full sk:text-sm sk:text-destructive"
			}, D(e.errorMessage), 9, di)) : Y("", !0)], 42, oi);
		};
	}
},
// src/select/Select.vue
na = [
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
], ra = {
	key: 0,
	class: "sk:flex sk:flex-wrap sk:gap-1 sk:py-1"
}, ia = {
	key: 1,
	class: "sk:truncate"
}, aa = {
	key: 2,
	class: "sk:truncate sk:text-muted-foreground"
}, oa = [
	"name",
	"value",
	"disabled"
], sa = [
	"id",
	"aria-label",
	"aria-multiselectable"
], ca = [
	"id",
	"aria-selected",
	"aria-disabled",
	"onMousemove",
	"onClick"
], la = {
	key: 0,
	class: "sk:absolute sk:right-2 sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, ua = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Select",
	props: {
		...ot,
		...st,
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
		let r = e, l = n, d = A(), _ = z(() => {
			let { class: e, style: t, ...n } = d;
			return n;
		}), y = S(null), x = S(null), E = S(!1), O = S(-1), j = ee(), ne = te(), P = z(() => Object.keys(ne).filter((e) => e !== "default")), I = z(() => r.for || j), L = ee(), R = (e) => typeof e == "object" && e ? e.value : e, B = (e) => String((typeof e == "object" && e ? e.label : e) ?? ""), V = (e) => !!e?.disable, H = z(() => r.multiple ? Array.isArray(r.modelValue) ? r.modelValue : [] : r.modelValue === null || r.modelValue === void 0 ? [] : [r.modelValue]), U = z(() => new Set(H.value.map(R))), ie = z(() => String(r.displayValue ?? H.value.map(B).join(", "))), W = z(() => !r.disable && !r.readonly);
		function G() {
			W.value && !E.value && r.options.length && (O.value = r.options.findIndex((e) => U.value.has(R(e))), E.value = !0);
		}
		function K() {
			E.value = !1;
		}
		M(E, (e) => l(e ? "popup-show" : "popup-hide")), M([E, O], async () => {
			await p(), E.value && x.value?.children[O.value]?.scrollIntoView({ block: "nearest" });
		}), M(() => r.options.length, (e) => {
			e || K(), O.value >= e && (O.value = -1);
		});
		function q(e) {
			if (V(e)) return;
			let t = U.value.has(R(e));
			r.multiple ? l("update:modelValue", t ? oe(e) : [...H.value, e]) : (t || l("update:modelValue", e), K());
		}
		function oe(e) {
			return H.value.filter((t) => R(t) !== R(e));
		}
		function se() {
			l("update:modelValue", null), l("clear", r.modelValue), y.value?.focus();
		}
		function ce(e) {
			e.target.closest("[data-slot=input-addon], [data-slot=input-clear], [data-slot=chip-remove]") || (y.value?.focus(), E.value ? K() : G());
		}
		function le(e, t) {
			for (let n = e; n >= 0 && n < r.options.length; n += t) if (!V(r.options[n])) {
				O.value = n;
				return;
			}
		}
		let ue = "", de;
		function et(e) {
			if (!W.value || e.ctrlKey || e.metaKey) return;
			let t = r.options.length - 1;
			if (e.key === "Tab") return K();
			if (e.key === "ArrowDown") E.value && !e.altKey ? le(O.value + 1, 1) : G();
			else if (e.key === "ArrowUp") E.value ? e.altKey ? K() : le(O.value < 0 ? t : O.value - 1, -1) : G();
			else if (e.key === "Home" && E.value) le(0, 1);
			else if (e.key === "End" && E.value) le(t, -1);
			else if (e.key === "Enter" || e.key === " " && !ue) E.value ? O.value >= 0 && q(r.options[O.value]) : G();
			else if (e.key.length === 1 && !e.altKey) {
				let t = e.key;
				clearTimeout(de), de = setTimeout(() => ue = "", 500), ue += t.toLocaleLowerCase();
				let n = (e) => !V(e) && B(e).toLocaleLowerCase().startsWith(ue), i = ue.length === 1 ? O.value + 1 : Math.max(O.value, 0), a = r.options.findIndex((e, t) => t >= i && n(e));
				G();
				let o = a >= 0 ? a : r.options.findIndex(n);
				o >= 0 && (O.value = o);
			} else return;
			e.preventDefault();
		}
		return t({
			focus: () => y.value?.focus(),
			blur: () => y.value?.blur(),
			showPopup: G,
			hidePopup: K
		}), v(() => {
			r.autofocus && y.value?.focus();
		}), (t, n) => {
			let p = T("q-icon"), v = T("q-menu");
			return b(), J(un, f(k(ct)(r), {
				for: I.value,
				"control-id": I.value,
				"show-clear": e.clearable && H.value.length > 0 && W.value,
				class: k(d).class,
				style: k(d).style,
				onClear: se,
				onBoxClick: ce
			}), o({
				control: N(() => [a("div", f({
					ref_key: "control",
					ref: y,
					"data-slot": "select-trigger",
					"data-control": "",
					role: "combobox",
					"aria-haspopup": "listbox",
					"aria-label": t.label,
					"aria-expanded": E.value,
					"aria-controls": E.value ? k(L) : void 0,
					"aria-activedescendant": E.value && O.value >= 0 ? `${k(L)}-${O.value}` : void 0,
					"aria-required": t.required || void 0,
					"aria-invalid": t.error || void 0,
					"aria-disabled": t.disable || void 0,
					"aria-readonly": e.readonly || void 0,
					"aria-describedby": t.error || t.hint ? `${I.value}-description` : void 0,
					"data-autofocus": e.autofocus || void 0
				}, _.value, {
					id: I.value,
					tabindex: t.disable ? -1 : e.tabindex,
					class: ["sk:flex sk:min-h-5 sk:min-w-8 sk:flex-1 sk:items-center sk:outline-none sk:select-none", W.value && "sk:cursor-pointer"],
					onKeydown: et
				}), [e.useChips && H.value.length ? (b(), i("span", ra, [(b(!0), i(re, null, C(H.value, (t) => (b(), i("span", {
					key: R(t),
					class: "sk:inline-flex sk:items-center sk:gap-1 sk:rounded-sm sk:bg-secondary sk:px-1.5 sk:py-0.5 sk:text-xs sk:font-medium sk:text-secondary-foreground"
				}, [a("span", null, D(B(t)), 1), W.value ? (b(), J(p, {
					key: 0,
					name: "cancel",
					"data-slot": "chip-remove",
					class: "sk:cursor-pointer sk:opacity-60 sk:hover:opacity-100",
					onClick: (n) => l("update:modelValue", e.multiple ? oe(t) : null)
				}, null, 8, ["onClick"])) : Y("", !0)]))), 128))])) : ie.value ? (b(), i("span", ia, D(ie.value), 1)) : e.placeholder ? (b(), i("span", aa, D(e.placeholder), 1)) : Y("", !0)], 16, na), e.name ? (b(), i("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: ie.value,
					disabled: t.disable
				}, null, 8, oa)) : Y("", !0)]),
				default: N(() => [w(t.$slots, "default"), c(v, {
					modelValue: E.value,
					"onUpdate:modelValue": n[1] ||= (e) => E.value = e,
					fit: "",
					"no-parent-event": "",
					"no-focus": "",
					"no-refocus": "",
					offset: [0, 4],
					"transition-duration": 100,
					"data-slot": "popover",
					class: m([k(ae), e.popupContentClass]),
					style: g(e.popupContentStyle)
				}, {
					default: N(() => [a("div", {
						id: k(L),
						ref_key: "list",
						ref: x,
						role: "listbox",
						"aria-label": t.label,
						"aria-multiselectable": e.multiple || void 0,
						onMousedown: n[0] ||= F(() => {}, ["prevent"])
					}, [(b(!0), i(re, null, C(e.options, (e, t) => (b(), i("div", {
						id: `${k(L)}-${t}`,
						key: R(e),
						role: "option",
						"aria-selected": U.value.has(R(e)),
						"aria-disabled": V(e) || void 0,
						class: m([
							"sk:relative sk:flex sk:min-h-7 sk:cursor-default sk:items-center sk:rounded-md sk:py-1 sk:pr-8 sk:pl-1.5 sk:select-none",
							V(e) && "sk:opacity-50",
							t === O.value && "sk:bg-accent sk:text-accent-foreground"
						]),
						onMousemove: (n) => V(e) || (O.value = t),
						onClick: (t) => q(e)
					}, [s(D(B(e)) + " ", 1), U.value.has(R(e)) ? (b(), i("svg", la, [...n[3] ||= [a("path", { d: "M20 6 9 17l-5-5" }, null, -1)]])) : Y("", !0)], 42, ca))), 128))], 40, sa)]),
					_: 1
				}, 8, [
					"modelValue",
					"class",
					"style"
				])]),
				_: 2
			}, [e.hideDropdownIcon ? void 0 : {
				name: "indicator",
				fn: N(() => [e.dropdownIcon ? (b(), J(p, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-lg sk:text-muted-foreground",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (b(), i("svg", {
					key: 1,
					class: m(["sk:size-4 sk:shrink-0 sk:text-muted-foreground", W.value && "sk:cursor-pointer"]),
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"aria-hidden": "true"
				}, [...n[2] ||= [a("path", { d: "m6 9 6 6 6-6" }, null, -1)]], 2))]),
				key: "0"
			}, C(P.value, (e) => ({
				name: e,
				fn: N((n) => [w(t.$slots, e, h(u(n || {})))])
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
// src/switch/Switch.vue
da = ["id"], eo = [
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
], to = ["name", "value"], no = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, ro = {
	key: 1,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, io = ["id"], ao = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, c = A(), l = z(() => {
			let { id: e, class: t, style: n, ...r } = c;
			return r;
		}), u = ee(), d = S(null), p = z(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), h = z(() => r.val !== void 0 && Array.isArray(r.modelValue)), _ = z(() => h.value ? p.value > -1 : r.modelValue === r.trueValue), v = z(() => h.value ? p.value === -1 : r.modelValue === r.falseValue), y = z(() => _.value ? "checked" : v.value ? "unchecked" : "indeterminate"), x = z(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[y.value] || r.icon), C = {
			xs: "30px",
			sm: "35px",
			md: "40px",
			lg: "50px",
			xl: "60px"
		}, E = z(() => `calc(${C[r.size] ?? (r.size || C.md)} * 0.4)`), O = z(() => r.color && r.color !== "primary" ? r.color : null), te = z(() => _.value ? O.value ? `bg-${O.value}` : "sk:bg-primary" : "sk:bg-input sk:dark:bg-input/80"), j = z(() => _.value ? O.value ? `sk:bg-white text-${O.value}` : "sk:bg-background sk:text-primary sk:dark:bg-primary-foreground" : r.keepColor && O.value ? `bg-${O.value} text-white` : r.keepColor && r.color ? "sk:bg-primary sk:text-primary-foreground" : "sk:bg-background sk:text-muted-foreground sk:dark:bg-foreground sk:dark:text-background"), M = z(() => ({
			checked: "sk:translate-x-[calc(100%-2px)] sk:rtl:translate-x-[calc(2px-100%)]",
			unchecked: "sk:translate-x-0",
			indeterminate: "sk:translate-x-[calc(50%-1px)] sk:rtl:translate-x-[calc(1px-50%)]"
		})[y.value]);
		function N(e) {
			r.disable || o("update:modelValue", function() {
				if (h.value) return _.value ? r.modelValue.filter((e, t) => t !== p.value) : [...r.modelValue, r.val];
				let e = r.toggleOrder === "ft";
				if (_.value) {
					if (!e || !r.toggleIndeterminate) return r.falseValue;
				} else if (v.value) {
					if (e || !r.toggleIndeterminate) return r.trueValue;
				} else return e ? r.falseValue : r.trueValue;
				return r.indeterminateValue;
			}(), e);
		}
		return t({
			toggle: N,
			focus: () => d.value?.focus(),
			blur: () => d.value?.blur()
		}), (t, n) => {
			let r = T("q-icon");
			return b(), i("div", {
				id: k(c).id,
				"data-slot": "switch-field",
				class: m(["sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle", k(c).class]),
				style: g(k(c).style)
			}, [a("div", f({
				ref_key: "control",
				ref: d,
				"data-slot": "switch",
				role: "switch",
				"aria-label": e.label || void 0,
				"aria-checked": _.value,
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? k(u) : void 0,
				onClick: F(N, ["stop", "prevent"]),
				onKeydown: n[0] ||= P(F(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: P(F(N, ["stop", "prevent"]), ["enter", "space"])
			}, l.value, {
				"data-state": y.value,
				"data-disabled": e.disable ? "" : void 0,
				tabindex: e.disable ? -1 : e.tabindex,
				class: [
					"sk:group/switch sk:inline-flex sk:items-center sk:gap-2 sk:align-middle sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				]
			}), [
				a("span", {
					"data-slot": "switch-track",
					"aria-hidden": "true",
					style: g({ fontSize: E.value }),
					class: m([
						"sk:box-border sk:inline-flex sk:h-[1.15em] sk:w-[2em] sk:shrink-0 sk:items-center sk:rounded-full sk:border",
						"sk:transition-all sk:group-focus-visible/switch:border-ring",
						"sk:group-focus-visible/switch:ring-3 sk:group-focus-visible/switch:ring-ring/50",
						e.error && !_.value ? "sk:border-destructive" : "sk:border-transparent",
						te.value
					])
				}, [a("span", {
					"data-slot": "switch-thumb",
					class: m([
						"sk:pointer-events-none sk:flex sk:size-[1em] sk:items-center sk:justify-center sk:rounded-full",
						"sk:transition-transform",
						j.value,
						M.value
					])
				}, [x.value ? (b(), J(r, {
					key: 0,
					name: x.value,
					size: "0.75em",
					color: _.value ? e.iconColor : void 0
				}, null, 8, ["name", "color"])) : Y("", !0)], 2)], 6),
				e.name && _.value && !e.disable ? (b(), i("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: h.value ? e.val : e.trueValue
				}, null, 8, to)) : Y("", !0),
				a("span", no, [s(D(e.label), 1), w(t.$slots, "default")]),
				e.required ? (b(), i("span", ro, "*")) : Y("", !0)
			], 16, eo), e.error && e.errorMessage ? (b(), i("span", {
				key: 0,
				id: k(u),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, D(e.errorMessage), 9, io)) : Y("", !0)], 14, da);
		};
	}
}),
// src/slider/Slider.vue
oo = [
	"role",
	"data-disabled",
	"data-orientation"
], so = [
	"tabindex",
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], co = ["onKeydown"], lo = ["name", "value"], $ = 2, uo = 4, es = "var(--slider-thumb) / 2", ts = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, s = A(), c = (e) => Object.fromEntries(Object.entries(s).filter(([t]) => (!r.range && ![
			"id",
			"class",
			"style"
		].includes(t) && !/^on[A-Z]/.test(t)) === e)), u = l().appContext.config.globalProperties.$q.lang, d = (e, t, n) => Math.max(t, Math.min(n, e)), h = (e, t) => e == null || e === "" || !Number.isFinite(Number(e)) ? t : Number(e);
		function v(e) {
			let [t, n] = String(e).split("e");
			return d((t.split(".")[1] || "").length - (Number(n) || 0), 0, 100);
		}
		let y = z(() => h(r.min, 0)), x = z(() => h(r.max, 100)), w = z(() => h(r.step, 1)), T = z(() => Math.max(y.value, h(r.innerMin, y.value))), E = z(() => Math.min(x.value, h(r.innerMax, x.value))), O = z(() => !r.disable && !r.readonly && T.value < E.value), ee = z(() => r.range && (r.dragRange || r.dragOnlyRange)), te = z(() => O.value ? r.tabindex || 0 : -1), j = z(() => r.vertical ? r.reverse : r.reverse !== (u.rtl === !0)), N = z(() => (r.vertical ? ["top", "bottom"] : ["left", "right"])[Number(j.value)]), ne = z(() => (r.vertical ? ["bottom", "top"] : ["right", "left"])[Number(j.value)]);
		function P(e) {
			return w.value === 0 ? e : Number.parseFloat(e.toFixed(Math.max(v(w.value), v(T.value))));
		}
		function I(e) {
			return x.value === y.value ? 0 : (e - y.value) / (x.value - y.value);
		}
		function L(e) {
			let t = y.value + e * (x.value - y.value);
			return w.value > 0 && (t = T.value + Math.round((t - T.value) / w.value) * w.value), d(P(t), T.value, E.value);
		}
		let R = z(() => {
			let e = E.value - T.value, t = d(h(r.minRange, 0), 0, e);
			return {
				min: t,
				max: d(h(r.maxRange, e), t, e)
			};
		});
		function B(e, t) {
			return r.range ? e === 0 ? [Math.max(T.value, t - R.value.max), t - R.value.min] : [t + R.value.min, Math.min(E.value, t + R.value.max)] : [T.value, E.value];
		}
		let V = z(() => (r.range ? [r.modelValue?.min, r.modelValue?.max] : [r.modelValue]).map((e) => h(e, null))), H = z(() => V.value.includes(null)), U = (e) => e.join("|"), ie = z(() => V.value.map(String).join("|"));
		function W([e, t]) {
			let n = d(e ?? T.value, T.value, E.value);
			if (!r.range) return [n];
			let i = d(t ?? E.value, T.value, E.value);
			return (r.minRange !== void 0 || r.maxRange !== void 0) && (i = d(i, n + R.value.min, n + R.value.max)) > E.value && (i = E.value, n = i - R.value.min), [n, i];
		}
		let G = S(W(V.value)), K = ie.value, q = [], ae = null;
		function oe() {
			clearTimeout(ae), q = [], K = ie.value, G.value = W(V.value);
		}
		function se() {
			return Z !== null || J !== null;
		}
		M(ie, (e) => {
			clearTimeout(ae);
			let t = q.indexOf(e);
			q = t < 0 ? [] : q.slice(t + 1), q.length === 0 ? se() || oe() : ae = setTimeout(() => {
				q = [], se() || oe();
			}, 2e3);
		}), M([
			T,
			E,
			R
		], () => {
			G.value = W(q.length || se() ? G.value : V.value);
		}), _(() => clearTimeout(ae));
		let ce = () => r.range ? {
			min: G.value[0],
			max: G.value[1]
		} : G.value[0], J = null;
		function le() {
			J ??= K;
		}
		function ue() {
			let e = U(G.value);
			e !== K && (K = e, q.push(e), o("update:modelValue", ce()));
		}
		function de() {
			if (J === null || Z) return;
			let e = ce(), t = J !== U(G.value);
			J = null, q.length === 0 && oe(), t && o("change", e);
		}
		let et = S(null), tt = S([]), nt = S(null), rt = S(null), X = S(null), Z = null, Q = null, it = z(() => rt.value ?? G.value.map(I));
		function at(e) {
			let t = et.value.getBoundingClientRect(), n = tt.value[0].getBoundingClientRect(), [i, a] = r.vertical ? [e.clientY - t.top - n.height / 2, t.height - n.height] : [e.clientX - t.left - n.width / 2, t.width - n.width], o = a > 0 ? d(i / a, 0, 1) : 0, s = [I(T.value), I(E.value)];
			return {
				ratio: d(j.value ? 1 - o : o, ...s),
				sensitivity: n.width / 2 / a
			};
		}
		function ot({ ratio: e, sensitivity: t }) {
			if (!r.range) return 0;
			if (r.dragOnlyRange) return $;
			let [n, i] = G.value.map(I);
			return e < n + t ? 0 : e >= i - t ? 1 : r.dragRange ? $ : +(i - e < e - n);
		}
		function st(e) {
			let t = at(e);
			le(), Z = {
				pointerId: e.pointerId,
				index: ot(t),
				ratio: t.ratio,
				values: [...G.value]
			}, et.value.setPointerCapture?.(e.pointerId), o("pan", "start");
		}
		function ct(e) {
			let { ratio: t } = at(e), n = Z.index, i;
			if (n === $) {
				let e = Z.values[1] - Z.values[0], n = L(t) - L(Z.ratio), r = P(d(Z.values[0] + n, T.value, E.value - e));
				G.value = [r, P(r + e)];
				let [a, o] = Z.values.map(I), s = d(t - Z.ratio, I(T.value) - a, I(E.value) - o);
				i = [a + s, o + s];
			} else {
				let e = Z.values[1 - n];
				r.range && R.value.min === 0 && (n === 0 && t > I(e) ? n = 1 : n === 1 && t < I(e) && (n = 0));
				let a = B(n, e), o = d(L(t), ...a), s = d(t, ...a.map(I));
				G.value = r.range ? n === 0 ? [o, e] : [e, o] : [o], i = G.value.map((e, t) => t === n ? s : I(e));
			}
			rt.value = r.snap && w.value > 0 ? G.value.map(I) : i, X.value !== n && (X.value = n, (n === $ ? nt.value : tt.value[n])?.focus({ preventScroll: !0 })), ue();
		}
		function lt() {
			Q = null, Z && (Z = null, rt.value = null, X.value = null, de(), o("pan", "end"));
		}
		function ut(e) {
			O.value && !Z && e.isPrimary && e.button === 0 && (e.pointerType === "mouse" ? (st(e), ct(e)) : Q = e);
		}
		function dt(e) {
			if (Q?.pointerId === e.pointerId) {
				let t = r.vertical ? e.clientY - Q.clientY : e.clientX - Q.clientX;
				if (Math.abs(t) < uo) return;
				st(Q), Q = null;
			}
			Z?.pointerId === e.pointerId && (O.value ? ct(e) : lt());
		}
		function en(e) {
			Q?.pointerId === e.pointerId && st(Q), Z?.pointerId === e.pointerId && (O.value && ct(e), lt());
		}
		let tn = {
			ArrowLeft: -1,
			ArrowDown: -1,
			PageDown: -10,
			ArrowRight: 1,
			ArrowUp: 1,
			PageUp: 10,
			Home: -1e400,
			End: 1e400
		};
		function nn(e, t) {
			if (!(e.key in tn) || !O.value || Z || e.altKey || e.ctrlKey || e.metaKey) return;
			e.preventDefault(), e.stopPropagation(), le();
			let n = tn[e.key];
			Number.isFinite(n) && j.value !== r.vertical && (n = -n);
			let i = n * (w.value || 1), a = (e, t, n) => d(Number.isFinite(i) ? P(e + i) : i, t, n), [o, s] = G.value;
			if (t === $) {
				let e = a(o, T.value, E.value - (s - o));
				G.value = [e, P(e + s - o)];
			} else {
				let e = a(G.value[t], ...B(t, G.value[1 - t]));
				G.value = G.value.map((n, r) => r === t ? e : n);
			}
			ue();
		}
		function rn(e) {
			e.key in tn && de();
		}
		let an = (e) => `${e} * (100% - var(--slider-thumb)) + ${es}`;
		function on(e, t) {
			let n = e <= 0 ? "0px" : an(e), i = t >= 1 ? "100%" : an(t);
			return {
				[N.value]: `calc(${n})`,
				[r.vertical ? "height" : "width"]: `calc(${i} - (${n}))`
			};
		}
		let sn = z(() => r.innerTrackColor !== "transparent" && (r.innerTrackColor || T.value > y.value || E.value < x.value)), cn = z(() => on(I(T.value), I(E.value))), ln = z(() => r.range ? on(...it.value) : on(I(T.value), it.value[0])), un = z(() => {
			let e = r.selectionColor || r.color;
			return e && e !== "primary" ? `sk:bg-current text-${e}` : "sk:bg-primary";
		}), dn = z(() => {
			let e = h(r.markers === !0 ? null : r.markers, 0) || w.value || 1, [t, n] = [I(T.value), I(E.value)], i = `calc(${e / (E.value - T.value || 1)} * (100% - 2px))`, [a, o] = r.vertical ? [`100% ${i}`, "100% 2px"] : [`${i} 100%`, "2px 100%"];
			return {
				[N.value]: `calc(${an(t)} - 1px)`,
				[r.vertical ? "height" : "width"]: `calc(${n - t} * (100% - var(--slider-thumb)) + 2px)`,
				backgroundImage: `linear-gradient(to ${ne.value}, currentColor 2px, transparent 2px), linear-gradient(currentColor, currentColor)`,
				backgroundPosition: `${N.value}, ${ne.value}`,
				backgroundRepeat: "repeat, no-repeat",
				backgroundSize: `${a}, ${o}`
			};
		}), er = z(() => r.vertical ? `sk:inset-y-0 sk:flex sk:items-center ${r.switchLabelSide ? "sk:end-full sk:me-2" : "sk:start-full sk:ms-2"}` : `sk:inset-x-0 sk:flex sk:justify-center ${r.switchLabelSide ? "sk:top-full sk:mt-1.5" : "sk:bottom-full sk:mb-1.5"}`), tr = z(() => G.value.map((e, t) => {
			let n = r.range ? ["left", "right"][t] : "", i = (e) => r[n + e] ?? r[e[0].toLowerCase() + e.slice(1)], a = i("ThumbColor") || r.color, o = i("LabelColor") || a, c = i("LabelTextColor"), l = r.range ? r[`${n}LabelValue`] : r.labelValue, d = B(t, G.value[1 - t]), f = o && o !== "primary";
			return {
				label: l ?? e,
				thumbClass: a && a !== "primary" ? `sk:border-current text-${a}` : "sk:border-ring",
				labelClass: [f ? `bg-${o}` : "sk:bg-primary", c ? `text-${c}` : f ? "text-white" : "sk:text-primary-foreground"],
				aria: {
					role: "slider",
					tabindex: te.value,
					"aria-label": r.range ? r[`${n}ThumbAriaLabel`] || u.label[t === 0 ? "minimum" : "maximum"] : s["aria-labelledby"] ? void 0 : "Slider",
					"aria-valuemin": d[0],
					"aria-valuemax": d[1],
					"aria-valuenow": e,
					"aria-valuetext": l ?? (V.value[t] === null ? u.label.noValue : void 0),
					...nr.value
				}
			};
		})), nr = z(() => ({
			"aria-orientation": r.vertical ? "vertical" : "horizontal",
			"aria-disabled": r.disable || void 0,
			"aria-readonly": r.readonly || void 0
		}));
		return t({ focus: function() {
			p(() => (tt.value[0]?.tabIndex >= 0 ? tt.value[0] : nt.value)?.focus());
		} }), (t, n) => (b(), i("div", f({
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
		}, c(!1), {
			onMousedown: n[2] ||= F(() => {}, ["stop"]),
			onTouchstartPassive: n[3] ||= F(() => {}, ["stop"])
		}), [a("div", {
			ref_key: "control",
			ref: et,
			"data-slot": "slider-control",
			class: m([
				"sk:group/slider sk:relative sk:flex sk:size-full sk:items-center sk:justify-center",
				e.vertical ? "sk:touch-pan-x" : "sk:touch-pan-y",
				e.disable ? "sk:cursor-not-allowed" : O.value ? X.value === null ? "sk:cursor-grab" : "sk:cursor-grabbing" : "sk:cursor-default"
			]),
			style: g({ "--slider-thumb": e.thumbSize || "0.75rem" }),
			onMousedown: n[1] ||= F(() => {}, ["prevent"]),
			onPointerdown: ut,
			onPointermove: dt,
			onPointerup: en,
			onPointercancel: lt,
			onLostpointercapture: F(lt, ["self"])
		}, [
			a("div", {
				"data-slot": "slider-track",
				class: m([
					"sk:relative sk:shrink-0 sk:overflow-hidden sk:rounded-full",
					e.vertical ? "sk:h-full sk:w-1" : "sk:h-1 sk:w-full",
					e.trackColor ? `bg-${e.trackColor}` : "sk:bg-muted"
				]),
				style: g({ [e.vertical ? "width" : "height"]: e.trackSize })
			}, [
				sn.value ? (b(), i("div", {
					key: 0,
					"data-slot": "slider-inner-track",
					class: m([
						"sk:absolute",
						e.vertical ? "sk:w-full" : "sk:h-full",
						e.innerTrackColor ? `bg-${e.innerTrackColor}` : "sk:bg-muted-foreground/25"
					]),
					style: g(cn.value)
				}, null, 6)) : Y("", !0),
				e.selectionColor !== "transparent" && (!H.value || rt.value) ? (b(), i("div", {
					key: 1,
					"data-slot": "slider-range",
					class: m([
						"sk:absolute",
						e.vertical ? "sk:w-full" : "sk:h-full",
						un.value
					]),
					style: g(ln.value)
				}, null, 6)) : Y("", !0),
				e.markers === !1 ? Y("", !0) : (b(), i("div", {
					key: 2,
					"data-slot": "slider-markers",
					class: m(["sk:absolute sk:text-muted-foreground/60", e.vertical ? "sk:w-full" : "sk:h-full"]),
					style: g(dn.value)
				}, null, 6))
			], 6),
			ee.value ? (b(), i("div", f({
				key: 0,
				ref_key: "rangeHandle",
				ref: nt,
				"data-slot": "slider-range-handle",
				role: "slider",
				tabindex: te.value,
				"aria-label": k(u).label.range,
				"aria-valuemin": T.value,
				"aria-valuemax": E.value,
				"aria-valuenow": G.value[0],
				"aria-valuetext": `${tr.value[0].label}–${tr.value[1].label}`
			}, nr.value, {
				class: ["sk:absolute sk:rounded-full sk:outline-none sk:ring-ring/50 sk:focus-visible:ring-3", e.vertical ? "sk:w-1" : "sk:h-1"],
				style: ln.value,
				onKeydown: n[0] ||= (e) => nn(e, $),
				onKeyup: rn,
				onBlur: de
			}), null, 16, so)) : Y("", !0),
			(b(!0), i(re, null, C(tr.value, (t, n) => (b(), i("div", f({
				key: n,
				ref_for: !0,
				ref_key: "thumbs",
				ref: tt,
				"data-slot": "slider-thumb"
			}, { ref_for: !0 }, e.dragOnlyRange && e.range ? {} : {
				...t.aria,
				...c(!0)
			}, {
				class: [
					"sk:group/thumb sk:absolute sk:box-border sk:size-(--slider-thumb) sk:rounded-full sk:border sk:border-solid",
					"sk:bg-white sk:ring-ring/50 sk:outline-none sk:transition-[box-shadow,opacity]",
					"sk:focus-visible:ring-3 sk:after:absolute sk:after:-inset-2",
					O.value && "sk:hover:ring-3",
					(X.value === n || X.value === $) && "sk:ring-3",
					X.value === n && "sk:z-1",
					H.value && !rt.value && "sk:not-focus-visible:not-group-hover/slider:opacity-0",
					t.thumbClass
				],
				style: { [N.value]: `calc(${it.value[n]} * (100% - var(--slider-thumb)))` },
				onKeydown: (e) => nn(e, n),
				onKeyup: rn,
				onBlur: de
			}), [e.label || e.labelAlways ? (b(), i("div", {
				key: 0,
				"data-slot": "slider-label",
				class: m([
					"sk:pointer-events-none sk:absolute sk:transition-opacity",
					er.value,
					!e.labelAlways && X.value !== n && X.value !== $ && "sk:not-group-hover/slider:not-group-focus-visible/thumb:opacity-0"
				]),
				"aria-hidden": "true"
			}, [a("span", {
				class: m(["sk:rounded-md sk:px-1.5 sk:py-0.5 sk:text-xs sk:whitespace-nowrap", t.labelClass]),
				style: g(function(e) {
					if (r.vertical) return;
					let t = j.value ? 1 - e : e;
					return { transform: `translateX(calc(${t - .5} * var(--slider-thumb) + ${50 - 100 * t}%))` };
				}(it.value[n]))
			}, D(t.label), 7)], 2)) : Y("", !0)], 16, co))), 128)),
			e.name && !e.disable ? (b(), i("input", {
				key: 1,
				type: "hidden",
				name: e.name,
				value: U(V.value)
			}, null, 8, lo)) : Y("", !0)
		], 38)], 16, oo));
	}
}),
// src/slider/index.mjs
ns = [
	"markerLabels",
	"trackImg",
	"innerTrackImg",
	"selectionImg",
	"thumbPath"
], rs = ["marker-label", "marker-label-group"], is = (e) => e != null && e !== !1, as = (e) => e.replace(/-(\w)/g, (e, t) => t.toUpperCase());
function os(e, t) {
	return {
		inheritAttrs: !1,
		setup(n, { attrs: r, slots: i }) {
			return () => Object.entries(r).some(([e, t]) => ns.includes(as(e)) && is(t)) || rs.some((e) => e in i) ? d(T(e), r, i) : d(ts, {
				...r,
				range: t
			});
		}
	};
}
var ss = os("q-slider", !1), cs = os("q-range", !0),
// src/tabs/Tab.vue
ls = {
	__name: "Tab",
	props: { ripple: {
		type: [Boolean, Object],
		default: !1
	} },
	setup(e) {
		return (t, n) => {
			let r = T("q-tab");
			return b(), J(r, {
				"data-slot": "tab",
				ripple: e.ripple
			}, {
				default: N(() => [w(t.$slots, "default")]),
				_: 3
			}, 8, ["ripple"]);
		};
	}
},
// src/tabs/Tabs.vue
us = {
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
		let t = e, n = z(() => t.switchIndicator || t.narrowIndicator || t.indicatorColor && t.indicatorColor !== "transparent"), r = z(() => t.variant || (n.value ? "line" : "default"));
		return (t, n) => {
			let i = T("q-tabs");
			return b(), J(i, {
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
				default: N(() => [w(t.$slots, "default")]),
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
// src/toggle/Toggle.vue
ds = [
	"data-variant",
	"aria-disabled",
	"aria-readonly"
], ec = [
	"aria-checked",
	"data-state",
	"disabled",
	"tabindex",
	"onFocus",
	"onClick",
	"onKeydown"
], tc = ["name", "value"], nc = "sk:bg-muted sk:text-foreground", rc = "sk:not-disabled:hover:bg-muted sk:not-disabled:hover:text-foreground", ic = {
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
		let n = e, r = t, a = S(null), o = S(-1), s = z(() => n.variant ? n.variant === "default" ? "default" : "outline" : n.flat ? "default" : "outline"), c = z(() => s.value === "outline"), l = /* @__PURE__ */ "value.label.icon.iconRight.slot.attrs.disable.color.textColor.toggleColor.toggleTextColor.size.padding.align.stack.noWrap.noCaps.ripple.stretch.dense.rounded.square.flat.outline.push.glossy.unelevated.href.to.loading".split("."), u = (e) => e.replace(/-(\w)/g, (e, t) => t.toUpperCase()), d = z(() => n.options.map((e) => {
			var t;
			let r = Object.fromEntries(Object.entries(e).map(([e, t]) => [u(e), t])), i = (e) => r[e] ?? n[e], a = r.value === n.modelValue, o = v(i("size"));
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
					...Object.fromEntries(Object.entries(e).filter(([e]) => !l.includes(u(e))))
				},
				classes: [
					c.value ? o.joined : o.separate,
					y[i("align")] ?? "sk:justify-center",
					i("stack") && "sk:flex-col",
					a ? p(i("toggleColor"), i("toggleTextColor"), nc) : p(i("color"), i("textColor"), rc)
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
				return [r === nc ? "sk:bg-muted" : "sk:not-disabled:hover:bg-muted", n === "primary" ? "sk:text-primary" : `text-${n}`];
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
		}, g = {
			default: "md",
			xl: "lg"
		}, _ = {
			lg: "md",
			md: "sm",
			sm: "xs",
			xs: "xs"
		};
		function v(e = "md") {
			let t = g[e] ?? e;
			if (!(t in h)) return {
				joined: "sk:px-[1em] sk:py-[0.4em]",
				separate: "sk:px-[1em] sk:py-[0.4em]",
				fontSize: e
			};
			let { joined: r, separate: i, text: a } = h[n.dense ? _[t] : t];
			return {
				joined: `${r} ${a} sk:py-0.5`,
				separate: `${i} ${a} sk:py-0.5`
			};
		}
		let y = {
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
		}, E = z(() => n.square || n.stretch ? "sk:rounded-none" : n.rounded ? "sk:rounded-[1.75rem]" : "sk:rounded-lg"), O = z(() => {
			if (d.value[o.value] && !d.value[o.value].disable) return o.value;
			let e = d.value.findIndex((e) => e.checked && !e.disable);
			return e > -1 ? e : d.value.findIndex((e) => !e.disable);
		});
		function k(e) {
			a.value.contains(e.relatedTarget) || (o.value = -1);
		}
		return (t, l) => {
			let u = T("q-icon");
			return b(), i("div", {
				ref_key: "root",
				ref: a,
				"data-slot": "toggle-group",
				"data-variant": s.value,
				role: "radiogroup",
				"aria-disabled": e.disable || void 0,
				"aria-readonly": e.readonly || void 0,
				class: m([
					"sk:max-w-full sk:align-middle",
					e.spread ? "sk:flex sk:w-full" : "sk:inline-flex sk:w-fit",
					e.vertical ? "sk:flex-col" : "sk:flex-wrap",
					e.stretch && "sk:self-stretch",
					E.value,
					c.value ? [
						"sk:border sk:border-input sk:transition-[border-color,box-shadow]",
						"sk:has-focus-visible:border-ring sk:has-focus-visible:ring-3 sk:has-focus-visible:ring-ring/50",
						"sk:not-has-[.q-badge--floating]:overflow-clip"
					] : "sk:gap-1"
				]),
				onFocusout: k
			}, [
				(b(!0), i(re, null, C(d.value, (s, l) => (b(), i("button", f({
					key: l,
					type: "button"
				}, { ref_for: !0 }, s.attributes, {
					"data-slot": "toggle-group-item",
					role: "radio",
					"aria-checked": s.checked,
					"data-state": s.checked ? "on" : "off",
					disabled: s.disable,
					tabindex: l === O.value ? 0 : -1,
					class: [
						"sk:relative sk:inline-flex sk:items-center sk:gap-1 sk:font-medium",
						"sk:cursor-pointer sk:transition-colors sk:select-none",
						"sk:disabled:cursor-not-allowed! sk:disabled:opacity-50!",
						e.spread && !e.vertical && "sk:flex-[1_1_0%]",
						c.value ? ["sk:-ms-px sk:-mt-px sk:max-w-[calc(100%+1px)] sk:border-s sk:border-t sk:border-input", "sk:focus-visible:outline-2 sk:focus-visible:-outline-offset-2 sk:focus-visible:outline-ring"] : [E.value, "sk:max-w-full sk:outline-none sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50"],
						s.classes
					],
					style: s.style,
					onFocus: (e) => o.value = l,
					onClick: (e) => function(e, t) {
						n.readonly || (e.checked ? n.clearable && (r("update:modelValue", null, null), r("clear")) : r("update:modelValue", e.value, e.original), r("click", t));
					}(s, e),
					onKeydown: (e) => function(e, t) {
						if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
						let n = d.value.flatMap((e, t) => e.disable ? [] : [t]), r = n.indexOf(t), i = {
							ArrowUp: -1,
							ArrowLeft: -1,
							ArrowDown: 1,
							ArrowRight: 1
						}[e.key], o;
						if (e.key.match(/^Arrow(Left|Right)$/) && getComputedStyle(a.value).direction === "rtl" && (i = -i), i) o = n.at((r + i) % n.length);
						else if (e.key === "Home") o = n[0];
						else if (e.key === "End") o = n.at(-1);
						else return;
						e.preventDefault(), e.stopPropagation(), a.value.querySelectorAll(":scope > [data-slot=\"toggle-group-item\"]")[o]?.focus();
					}(e, l)
				}), [
					s.icon ? (b(), J(u, {
						key: 0,
						name: s.icon,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : Y("", !0),
					s.hasLabel ? (b(), i("span", {
						key: 1,
						class: m(s.noWrap ? "sk:min-w-0 sk:truncate" : "sk:min-w-0")
					}, D(s.label), 3)) : Y("", !0),
					s.slot ? w(t.$slots, s.slot, {}, void 0, void 0, 2) : Y("", !0),
					s.iconRight ? (b(), J(u, {
						key: 3,
						name: s.iconRight,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : Y("", !0)
				], 16, ec))), 128)),
				e.name && !e.disable && d.value.some((e) => e.checked) ? (b(), i("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: e.modelValue
				}, null, 8, tc)) : Y("", !0),
				w(t.$slots, "default")
			], 42, ds);
		};
	}
},
// src/tooltip/Tooltip.vue
ac = 10, oc = {
	__name: "Tooltip",
	setup(e, { expose: t }) {
		let n = S(null), r = S(null), i = null, o = null;
		function s() {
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
					], l = (n[o] - n[r]) / t[s] || 1, u = Math.min(ac * l, (n[o] - n[r]) / 2), d = (i[r] + i[o]) / 2, f = Math.min(Math.max(d, n[r] + u), n[o] - u);
					(f < i[r] || f > i[o]) && (a = null), e.style.setProperty("--arrow-position", `${(f - n[r]) / l - t[c]}px`);
				}
				e.dataset.side = a ?? "none";
			})(), i = requestAnimationFrame(s);
		}
		function c() {
			cancelAnimationFrame(i), o = null;
		}
		return t({
			show: (e) => n.value?.show(e),
			hide: (e) => n.value?.hide(e),
			toggle: (e) => n.value?.toggle(e),
			updatePosition: () => n.value?.updatePosition()
		}), M(r, (e) => {
			c(), e && s();
		}), _(c), (e, t) => {
			let i = T("q-tooltip");
			return b(), J(i, {
				ref_key: "tooltip",
				ref: n,
				"data-slot": "tooltip",
				offset: [8, 8],
				"transition-show": "shadcn-tooltip",
				"transition-hide": "shadcn-tooltip",
				"transition-duration": 150,
				class: "sk:rounded-md sk:bg-foreground sk:px-3 sk:py-1.5 sk:text-xs sk:text-balance sk:text-background"
			}, {
				default: N(() => [a("span", {
					ref_key: "arrow",
					ref: r,
					"data-slot": "tooltip-arrow",
					"data-side": "none",
					"aria-hidden": "true"
				}, null, 512), w(e.$slots, "default")]),
				_: 3
			}, 512);
		};
	}
};
export { e as Badge, q as Button, r as Card, le as CardActions, ue as CardSection, it as Checkbox, at as Dialog, n as DropdownButton, nr as Input, ar as Menu, dr as Number, ni as Pagination, ai as Progress, ta as Radio, cs as Range, ua as Select, ss as Slider, ao as Switch, ls as Tab, us as Tabs, ic as Toggle, oc as Tooltip };

//# sourceMappingURL=index.js.map
