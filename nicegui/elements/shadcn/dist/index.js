import { Fragment as ne, computed as R, createBlock as J, createCommentVNode as Y, createElementBlock as i, createElementVNode as a, createSlots as o, createTextVNode as s, createVNode as c, getCurrentInstance as l, guardReactiveProps as u, h as d, mergeProps as f, nextTick as p, normalizeClass as m, normalizeProps as h, normalizeStyle as g, onBeforeUnmount as _, onMounted as v, onUnmounted as y, openBlock as b, provide as x, ref as S, renderList as C, renderSlot as w, resolveComponent as T, resolveDynamicComponent as E, toDisplayString as D, toRaw as O, unref as k, useAttrs as A, useId as ee, useSlots as te, watch as j, withCtx as M, withKeys as N, withModifiers as P } from "vue";
// src/badge/Badge.vue
var F = ["data-variant"], e = {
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
		}, a = R(() => t.variant ? t.variant in r ? t.variant : "default" : t.outline ? "outline" : "default"), o = R(() => [n.class].flat(1e400).some((e) => /(^|\s)bg-/.test(e)) || Object.keys(n.style ?? {}).some((e) => e.startsWith("background"))), c = R(() => {
			let e = t.textColor ? ` text-${t.textColor}` : "";
			if (t.color && t.color !== "primary") {
				let n = t.textColor || t.color;
				return a.value === "outline" ? `sk:border-current sk:bg-transparent text-${n}` : a.value === "ghost" ? `sk:border-transparent sk:bg-transparent sk:hover:bg-current/10 text-${n}` : a.value === "link" ? `${r.link} text-${n}` : `sk:border-transparent bg-${t.color} sk:text-white${e}`;
			}
			return !t.color && o.value ? `sk:border-transparent sk:text-white${e}` : r[a.value] + e;
		}), l = R(() => t.multiLine ? `${t.rounded ? "sk:rounded-2xl" : "sk:rounded-lg"} sk:whitespace-normal sk:wrap-anywhere` : "sk:rounded-4xl sk:whitespace-nowrap");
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
		}, [s(D(e.label), 1), w(t.$slots, "default")], 14, F));
	}
},
// src/button/variants.mjs
I = "sk:inline-flex sk:items-center sk:justify-center sk:gap-1.5 sk:shrink-0 sk:relative sk:align-middle sk:text-sm sk:font-medium sk:whitespace-nowrap sk:outline-none sk:cursor-pointer sk:select-none sk:active:not-data-disabled:not-aria-[haspopup]:translate-y-px sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50 sk:data-disabled:opacity-50! sk:data-disabled:cursor-not-allowed", L = {
	default: "sk:bg-primary sk:text-primary-foreground sk:not-data-disabled:hover:bg-primary/80",
	destructive: "sk:bg-destructive/10 sk:text-destructive sk:not-data-disabled:hover:bg-destructive/20 sk:dark:bg-destructive/20 sk:dark:not-data-disabled:hover:bg-destructive/30 sk:focus-visible:border-destructive/40 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40",
	outline: "sk:border sk:border-border sk:bg-background sk:text-foreground sk:not-data-disabled:hover:bg-muted sk:aria-expanded:bg-muted sk:dark:bg-input/30 sk:dark:border-input sk:dark:not-data-disabled:hover:bg-input/50",
	secondary: "sk:bg-secondary sk:text-secondary-foreground sk:not-data-disabled:hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
	ghost: "sk:not-data-disabled:hover:bg-muted sk:not-data-disabled:hover:text-foreground sk:aria-expanded:bg-muted sk:dark:not-data-disabled:hover:bg-muted/50",
	link: "sk:text-primary sk:underline-offset-4 sk:not-data-disabled:hover:underline"
}, t = "sk:transition-[box-shadow,translate,filter]", z = t + " sk:not-data-disabled:hover:brightness-90", B = t + " sk:border sk:border-current sk:not-data-disabled:hover:bg-current/10", V = t + " sk:not-data-disabled:hover:bg-current/10", H = {
	xs: "sk:min-h-6 sk:min-w-6 sk:gap-1 sk:px-2 sk:text-xs",
	sm: "sk:min-h-7 sk:min-w-7 sk:gap-1 sk:px-2.5 sk:text-[0.8rem]",
	default: "sk:min-h-8 sk:min-w-8 sk:px-2.5 sk:py-1",
	lg: "sk:min-h-9 sk:min-w-9 sk:px-2.5 sk:py-1"
}, U = {
	xs: "sk:min-h-6 sk:min-w-6 sk:p-0.5 sk:text-xs",
	sm: "sk:min-h-7 sk:min-w-7 sk:p-1",
	default: "sk:min-h-8 sk:min-w-8 sk:p-1",
	lg: "sk:min-h-9 sk:min-w-9 sk:p-1"
}, W = {
	md: "default",
	xl: "lg"
}, re = {
	lg: "default",
	default: "sm",
	sm: "xs",
	xs: "xs"
},
// src/button/Button.vue
G = { key: 2 }, K = {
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
		let o = R(() => n.tag === "a" || n.href !== void 0), s = R(() => n.disable || n.loading), c = R(() => n.label !== void 0 && n.label !== null && n.label !== ""), l = R(() => o.value ? {
			href: s.value ? void 0 : n.href,
			target: n.target,
			role: n.href === void 0 ? "button" : void 0,
			tabindex: s.value ? -1 : 0,
			"aria-disabled": s.value || void 0
		} : {
			type: n.type,
			disabled: s.value
		}), u = R(() => n.variant ? n.variant in L ? n.variant : "default" : n.flat ? "ghost" : n.outline ? "outline" : "default"), d = R(() => {
			let e = n.textColor ? ` text-${n.textColor}` : "";
			return n.color && n.color !== "primary" ? u.value === "outline" ? `${B} text-${n.textColor || n.color}` : ["ghost", "link"].includes(u.value) ? `${V} text-${n.textColor || n.color}` : `${z} bg-${n.color} text-${n.textColor || "white"}` : !n.color && u.value === "default" && !n.variant ? z + e : `sk:transition-all ${L[u.value]}${e}`;
		}), p = R(() => {
			if (!n.size) return "default";
			let e = n.size.replace(/^icon-/, "").replace(/^icon$/, "default"), t = W[e] || e;
			return t in H ? t : null;
		}), m = R(() => n.size?.startsWith("icon") || n.round || n.icon && !c.value && !n.iconRight), h = R(() => n.dense ? re[p.value] : p.value), g = R(() => n.fab ? "sk:min-h-14 sk:min-w-14 sk:p-4 sk:shadow-lg" : n.fabMini ? "sk:min-h-10 sk:min-w-10 sk:p-2 sk:shadow-lg" : p.value ? (m.value ? U : H)[h.value] : m.value ? "sk:p-[0.4em]" : "sk:px-[1em] sk:py-[0.4em]"), _ = R(() => n.round || n.rounded || n.fab || n.fabMini ? "sk:rounded-full" : n.square ? "sk:rounded-none" : ["xs", "sm"].includes(h.value) ? "sk:rounded-md" : "sk:rounded-lg"), v = {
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
		}, x = R(() => ({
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
					k(I),
					g.value,
					d.value,
					_.value,
					v[e.align],
					e.stack && "sk:flex-col"
				],
				style: x.value,
				onClickCapture: C
			}), {
				default: M(() => [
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
					c.value ? (b(), i("span", G, D(e.label), 1)) : Y("", !0),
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
ie = "sk:min-w-32 sk:rounded-lg sk:bg-popover sk:p-1 sk:text-sm sk:text-popover-foreground sk:shadow-md sk:ring-1 sk:ring-foreground/10",
// src/button/DropdownButton.vue
q = ["id"], ae = {
	key: 1,
	class: "sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"aria-hidden": "true"
}, oe = {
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
		j(() => r.modelValue, (e) => l.value = e);
		let u = [
			"variant",
			"color",
			"size",
			"flat",
			"outline",
			"dense",
			"square",
			"rounded"
		], d = ["textColor", "text-color"], p = R(() => Object.fromEntries(Object.entries(s).filter(([e]) => [...u, ...d].includes(e)))), h = R(() => {
			let { id: e, class: t, style: n, ...r } = s;
			return r;
		}), _ = R(() => ({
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
			class: [ie, r.contentClass],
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
			}, [c(K, f(h.value, {
				disable: e.disable || e.disableMainBtn,
				onClick: n[0] ||= (e) => l.value = !1
			}), {
				default: M(() => [w(t.$slots, "label")]),
				_: 3
			}, 16, ["disable"]), c(K, f(p.value, {
				disable: e.disable || e.disableDropdown,
				"aria-label": e.toggleAriaLabel || k(s).label,
				"aria-expanded": l.value,
				"aria-haspopup": "true",
				class: "sk:px-1.5!"
			}), {
				default: M(() => [a("span", { class: m(["sk:inline-flex sk:transition-transform", l.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (b(), J(r, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-[1.15em]",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (b(), i("svg", ae, [...n[7] ||= [a("path", {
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
					default: M(() => [w(t.$slots, "default")]),
					_: 3
				}, 16, ["modelValue"]))]),
				_: 3
			}, 16, [
				"disable",
				"aria-label",
				"aria-expanded"
			])], 14, q)) : (b(), J(K, f({ key: 1 }, k(s), {
				disable: e.disable || e.disableMainBtn,
				"aria-label": e.toggleAriaLabel,
				"aria-expanded": l.value,
				"aria-haspopup": "true"
			}), {
				default: M(() => [
					w(t.$slots, "label"),
					a("span", { class: m(["sk:inline-flex sk:transition-transform", l.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (b(), J(r, {
						key: 0,
						name: e.dropdownIcon,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : (b(), i("svg", oe, [...n[8] ||= [a("path", {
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
						default: M(() => [w(t.$slots, "default")]),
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
			default: M(() => [w(t.$slots, "default")]),
			_: 3
		}, 8, ["data-theme", "class"]));
	}
},
// src/card/CardActions.vue
se = {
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
		}, a = R(() => t.vertical ? ["sk:flex-col", r[t.align] || r.stretch] : ["sk:flex-wrap sk:items-center", n[t.align] || n.left]);
		return (e, t) => (b(), i("div", {
			"data-slot": "card-footer",
			class: m(["q-card__actions sk:flex sk:gap-2", a.value])
		}, [w(e.$slots, "default")], 2));
	}
},
// src/card/CardSection.vue
ce = {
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
			default: M(() => [w(t.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
},
// src/checkbox/Checkbox.vue
le = ["id"], X = [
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
], ue = {
	key: 0,
	class: "sk:size-3.5",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.5",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, de = ["d"], et = ["name", "value"], tt = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, nt = {
	key: 3,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, Z = ["id"], Q = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, c = A(), l = R(() => {
			let { id: e, class: t, style: n, ...r } = c;
			return r;
		}), u = ee(), d = S(null), p = R(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), h = R(() => r.val !== void 0 && Array.isArray(r.modelValue)), _ = R(() => h.value ? p.value > -1 : r.modelValue === r.trueValue), v = R(() => h.value ? p.value === -1 : r.modelValue === r.falseValue), y = R(() => _.value ? "checked" : v.value ? "unchecked" : "indeterminate"), x = R(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[y.value]), C = R(() => y.value === "unchecked" && r.error ? "sk:border-destructive sk:dark:bg-input/30" : y.value === "unchecked" ? "sk:border-input sk:dark:bg-input/30" : r.color && r.color !== "primary" ? `sk:border-transparent bg-${r.color} text-white` : "sk:border-primary sk:bg-primary sk:text-primary-foreground");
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
				onClick: P(E, ["stop", "prevent"]),
				onKeydown: n[0] ||= N(P(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: N(P(E, ["stop", "prevent"]), ["enter", "space"])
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
				}, [y.value === "unchecked" ? Y("", !0) : (b(), i("svg", ue, [a("path", { d: _.value ? "M20 6 9 17l-5-5" : "M5 12h14" }, null, 8, de)]))], 2)),
				e.name && _.value && !e.disable ? (b(), i("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: h.value ? e.val : e.trueValue
				}, null, 8, et)) : Y("", !0),
				a("span", tt, [s(D(e.label), 1), w(t.$slots, "default")]),
				e.required ? (b(), i("span", nt, "*")) : Y("", !0)
			], 16, X), e.error && e.errorMessage ? (b(), i("span", {
				key: 0,
				id: k(u),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, D(e.errorMessage), 9, Z)) : Y("", !0)], 14, le);
		};
	}
}),
// src/dialog/Dialog.vue
$ = {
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
				default: M(() => [w(t.$slots, "default")]),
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
rt = {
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
}, it = {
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
function at(e) {
	return Object.fromEntries(Object.keys(rt).map((t) => [t, e[t]]));
}
// src/field/Field.vue
var ot = ["data-invalid", "data-disabled"], st = ["for"], ct = {
	key: 0,
	class: "sk:ml-1 sk:text-destructive",
	"aria-hidden": "true"
}, lt = { class: "sk:flex sk:w-full sk:items-center sk:gap-2" }, ut = {
	key: 0,
	"data-slot": "input-addon"
}, dt = {
	key: 1,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, en = {
	key: 2,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, tn = {
	key: 5,
	"data-slot": "input-addon"
}, nn = {
	key: 1,
	class: "sk:flex sk:justify-between sk:gap-2 sk:text-sm sk:text-muted-foreground"
}, rn = ["id"], an = ["id"], on = { key: 0 }, sn = {
	__name: "Field",
	props: {
		...rt,
		controlId: String,
		showClear: Boolean,
		counterText: String
	},
	emits: ["clear", "box-click"],
	setup(e) {
		let t = e, n = R(() => {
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
				}, [w(t.$slots, "label", {}, () => [s(D(t.label), 1)]), t.required ? (b(), i("span", ct, "*")) : Y("", !0)], 10, st)) : Y("", !0),
				a("div", lt, [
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
						t.$slots.prepend ? (b(), i("span", ut, [w(t.$slots, "prepend")])) : Y("", !0),
						t.prefix ? (b(), i("span", dt, D(t.prefix), 1)) : Y("", !0),
						w(t.$slots, "control"),
						t.suffix ? (b(), i("span", en, D(t.suffix), 1)) : Y("", !0),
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
						t.$slots.append ? (b(), i("span", tn, [w(t.$slots, "append")])) : Y("", !0),
						w(t.$slots, "default")
					], 2),
					w(t.$slots, "after")
				]),
				t.error && (t.errorMessage || t.$slots.error) || t.hint || t.$slots.hint || e.counterText || t.$slots.counter ? (b(), i("div", nn, [t.error && (t.errorMessage || t.$slots.error) ? (b(), i("span", {
					key: 0,
					id: `${e.controlId}-description`,
					role: "alert",
					class: "sk:text-destructive"
				}, [w(t.$slots, "error", {}, () => [s(D(t.errorMessage), 1)])], 8, rn)) : (b(), i("span", {
					key: 1,
					id: `${e.controlId}-description`,
					class: m(t.hideHint && "sk:invisible sk:in-focus-within:visible")
				}, [w(t.$slots, "hint", {}, () => [s(D(t.hint), 1)])], 10, an)), w(t.$slots, "counter", {}, () => [e.counterText ? (b(), i("span", on, D(e.counterText), 1)) : Y("", !0)])])) : Y("", !0)
			], 8, ot);
		};
	}
},
// src/input/Input.vue
cn = {
	key: 0,
	class: "sk:pointer-events-none sk:absolute sk:inset-0 sk:flex sk:items-center sk:overflow-hidden sk:whitespace-pre",
	"aria-hidden": "true"
}, ln = { class: "sk:invisible" }, un = { class: "sk:text-muted-foreground" }, dn = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Input",
	props: {
		...rt,
		...it,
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
		let r = e, s = n, c = A(), l = R(() => {
			let { class: e, style: t, ...n } = c;
			return n;
		}), d = S(null), p = ee(), g = R(() => r.for || p), y = S(null), x = R(() => r.type === "textarea" || r.autogrow), T = R(() => {
			let e = String(r.modelValue ?? "");
			return x.value ? e.replace(/\r\n?/g, "\n") : e;
		}), O = R(() => {
			if (r.counter) return r.maxlength === void 0 ? String(T.value.length) : `${T.value.length} / ${r.maxlength}`;
		}), te = /[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}\p{scx=Hangul}]/u;
		function N(e) {
			e.isComposing && (y.value !== null || te.test(e.data)) ? y.value = e.target.value : P(e);
		}
		function P(e) {
			y.value = null, s("update:modelValue", e.target.value);
		}
		function F() {
			s("update:modelValue", null), s("clear", r.modelValue), d.value?.focus();
		}
		let ne = R(() => [
			"sk:box-border sk:self-stretch sk:max-h-full",
			r.dense ? "sk:min-h-6.5 sk:py-[3px]" : "sk:min-h-7.5 sk:py-[5px]",
			r.autogrow ? "sk:resize-none sk:field-sizing-content sk:[contain:inline-size] sk:[contain-intrinsic-inline-size:10em]" : r.disable ? "sk:resize-none" : "sk:resize-y sk:pointer-coarse:resize-none"
		]), I = R(() => [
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
			j([
				T,
				y,
				() => r.autogrow,
				() => r.dense
			], t, { flush: "post" }), j(d, (e, t) => {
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
		}), (t, n) => (b(), J(sn, f(k(at)(r), {
			"control-id": g.value,
			"show-clear": e.clearable && T.value !== "" && !t.disable && !e.readonly,
			"counter-text": O.value,
			class: [x.value && I.value, k(c).class],
			style: k(c).style,
			onClear: F
		}), o({
			control: M(() => [a("span", {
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
					x.value && ne.value,
					e.inputClass
				],
				style: e.inputStyle,
				onInput: N,
				onCompositionend: P,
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
			])), e.shadowText ? (b(), i("span", cn, [a("span", ln, D(T.value), 1), a("span", un, D(e.shadowText), 1)])) : Y("", !0)], 2)]),
			_: 2
		}, [C(t.$slots, (e, n) => ({
			name: n,
			fn: M((e) => [w(t.$slots, n, h(u(e || {})))])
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
er = ".q-item--clickable", tr = "a[href], button, input, select, textarea, [tabindex='0']", nr = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Menu",
	setup(e, { expose: t }) {
		let n = A(), { proxy: r } = l(), i = S(null), a = S();
		x("_q_li_", a);
		let o = (...e) => e.some((e) => ![
			void 0,
			null,
			!1
		].includes(n[e])), s = R(() => f({
			role: a.value,
			offset: o("anchor", "self", "cover", "touch-position", "touchPosition") ? void 0 : [0, 4],
			transitionShow: "shadcn-menu",
			transitionHide: "shadcn-menu",
			transitionDuration: 100,
			class: ie,
			"data-slot": "popover",
			"data-menu": "",
			onBeforeShow: c,
			onKeydown: u,
			onPointermove: d
		}, n));
		async function c() {
			await p();
			let e = [...i.value?.contentEl?.querySelectorAll(tr) ?? []];
			a.value = e.length && e.every((e) => e.matches(er)) ? "menu" : void 0;
		}
		function u(e) {
			let { currentTarget: t, target: n, key: a } = e;
			if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || n !== t && !n.matches(er)) return;
			let o = getComputedStyle(t).direction === "rtl", s = [...t.querySelectorAll(er)].filter((e) => e.getClientRects().length), c = s.indexOf(n);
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
			let t = document.activeElement, n = e.target.closest(er);
			n && n !== t && e.pointerType !== "touch" && (t === e.currentTarget || e.currentTarget.contains(t) && t.matches(er)) && n.focus({ preventScroll: !0 });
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
				default: M(() => [w(e.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
}),
// src/number/Number.vue
rr = [
	"aria-label",
	"aria-disabled",
	"onPointerdown",
	"onClick"
], ir = {
	class: "sk:size-3",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, ar = ["d"], or = 400, sr = 60, cr = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		}], s = S(null), c = (e) => e == null || e === "" ? NaN : Number(e), l = R(() => {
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
			nativeEl: R(() => s.value?.nativeEl)
		}), (t, c) => (b(), J(dn, f({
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
			fn: M((e) => [w(t.$slots, n, h(u(e || {})))])
		})), e.type === "number" && !e.hideControls ? {
			name: "indicator",
			fn: M(() => [a("span", {
				"data-slot": "number-controls",
				class: "sk:-mr-1 sk:flex sk:shrink-0 sk:flex-col",
				onMousedown: c[0] ||= P(() => {}, ["prevent"])
			}, [(b(), i(ne, null, C(r, ({ direction: t, label: r, path: o }) => a("span", {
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
						d(t) && (p = setTimeout(r, sr));
					};
					p = setTimeout(r, or);
				}(e, t),
				onLostpointercapture: y,
				onClick: (e) => function(e, t) {
					if (v && e.detail !== 0) return;
					g = d(t);
					let n = s.value?.getNativeElement(), r = g && document.activeElement !== n;
					y(), r && n.dispatchEvent(new FocusEvent("blur"));
				}(e, t)
			}, [(b(), i("svg", ir, [a("path", { d: o }, null, 8, ar)]))], 42, rr)), 64))], 32)]),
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
// src/progress/Progress.vue
lr = [
	"aria-valuenow",
	"data-state",
	"data-reversed",
	"data-instant",
	"data-theme"
], ur = ["data-stripe"], dr = {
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
		}, r = l().appContext.config.globalProperties.$q.lang, o = (e) => Math.max(0, Math.min(1, Number(e) || 0)), s = R(() => o(t.value)), c = R(() => t.indeterminate || t.query), u = R(() => (t.reverse || t.query) !== (r.rtl === !0)), d = R(() => u.value ? "sk:right-0" : "sk:left-0"), f = R(() => t.buffer !== void 0 && t.buffer !== null), p = R(() => ({
			fontSize: n[t.size] ?? t.size,
			"--progress-value": s.value,
			"--progress-duration": t.animationSpeed ? `${Number.parseFloat(t.animationSpeed)}ms` : void 0
		})), h = R(() => t.trackColor ? ["sk:opacity-40", t.trackColor === "primary" ? "sk:bg-primary" : `bg-${t.trackColor}`] : null);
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
			}, null, 10, ur),
			w(t.$slots, "default")
		], 14, lr));
	}
},
// src/radio/Radio.vue
ei = [
	"aria-disabled",
	"aria-required",
	"aria-invalid",
	"aria-describedby"
], ti = [
	"aria-checked",
	"aria-disabled",
	"data-state",
	"data-disabled",
	"tabindex",
	"onClick",
	"onKeydown",
	"onKeyup"
], ni = {
	key: 0,
	"data-slot": "radio-group-indicator",
	class: "sk:size-1/2 sk:rounded-full sk:bg-current"
}, ri = ["name", "value"], ii = { class: "q-radio__label sk:min-w-0 sk:text-sm sk:font-medium sk:empty:hidden" }, ai = ["id"], oi = "sk:border-primary sk:bg-primary sk:text-primary-foreground", si = {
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
		}, c = S(null), l = ee(), u = (e, t, n) => typeof t == "function" ? t(e) : e[t ?? n], d = R(() => n.options.map((e) => {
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
					return t ? i ? `sk:border-transparent bg-${e} text-white` : oi : i && r ? `sk:border-current text-${e}` : ["sk:dark:bg-input/30", n.error ? "sk:border-destructive" : "sk:border-input"];
				}(e.color ?? n.color, r, e.keepColor ?? n.keepColor),
				size: i && (o[i] ?? `calc(${i} / 2)`)
			};
		})), p = R(() => {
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
			}, [(b(!0), i(ne, null, C(d.value, (e, o) => (b(), i("div", {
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
				onClick: P((t) => h(e), ["stop"]),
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
				}(e, o), n[0] ||= N(P(() => {}, ["prevent", "stop"]), ["enter", "space"])],
				onKeyup: N(P((t) => h(e), ["stop"]), ["enter", "space"])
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
				}, [e.checked ? (b(), i("span", ni)) : Y("", !0)], 6)),
				e.name && e.checked && !e.disable ? (b(), i("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: e.value
				}, null, 8, ri)) : Y("", !0),
				a("span", ii, [t.$slots[`label-${o}`] ? w(t.$slots, `label-${o}`, f({ ref_for: !0 }, e.option), void 0, void 0, 0) : w(t.$slots, "label", f({ ref_for: !0 }, e.option), () => [s(D(e.label), 1)], void 0, 1)])
			], 42, ti))), 128)), e.error && e.errorMessage ? (b(), i("div", {
				key: 0,
				id: k(l),
				role: "alert",
				class: "sk:basis-full sk:text-sm sk:text-destructive"
			}, D(e.errorMessage), 9, ai)) : Y("", !0)], 42, ei);
		};
	}
},
// src/select/Select.vue
ci = [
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
], li = {
	key: 0,
	class: "sk:flex sk:flex-wrap sk:gap-1 sk:py-1"
}, ui = {
	key: 1,
	class: "sk:truncate"
}, di = {
	key: 2,
	class: "sk:truncate sk:text-muted-foreground"
}, ea = [
	"name",
	"value",
	"disabled"
], ta = [
	"id",
	"aria-label",
	"aria-multiselectable"
], na = [
	"id",
	"aria-selected",
	"aria-disabled",
	"onMousemove",
	"onClick"
], ra = {
	key: 0,
	class: "sk:absolute sk:right-2 sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, ia = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Select",
	props: {
		...rt,
		...it,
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
		let r = e, l = n, d = A(), _ = R(() => {
			let { class: e, style: t, ...n } = d;
			return n;
		}), y = S(null), x = S(null), E = S(!1), O = S(-1), N = ee(), F = te(), I = R(() => Object.keys(F).filter((e) => e !== "default")), L = R(() => r.for || N), z = ee(), B = (e) => typeof e == "object" && e ? e.value : e, V = (e) => String((typeof e == "object" && e ? e.label : e) ?? ""), H = (e) => !!e?.disable, U = R(() => r.multiple ? Array.isArray(r.modelValue) ? r.modelValue : [] : r.modelValue === null || r.modelValue === void 0 ? [] : [r.modelValue]), W = R(() => new Set(U.value.map(B))), re = R(() => String(r.displayValue ?? U.value.map(V).join(", "))), G = R(() => !r.disable && !r.readonly);
		function K() {
			G.value && !E.value && r.options.length && (O.value = r.options.findIndex((e) => W.value.has(B(e))), E.value = !0);
		}
		function q() {
			E.value = !1;
		}
		j(E, (e) => l(e ? "popup-show" : "popup-hide")), j([E, O], async () => {
			await p(), E.value && x.value?.children[O.value]?.scrollIntoView({ block: "nearest" });
		}), j(() => r.options.length, (e) => {
			e || q(), O.value >= e && (O.value = -1);
		});
		function ae(e) {
			if (H(e)) return;
			let t = W.value.has(B(e));
			r.multiple ? l("update:modelValue", t ? oe(e) : [...U.value, e]) : (t || l("update:modelValue", e), q());
		}
		function oe(e) {
			return U.value.filter((t) => B(t) !== B(e));
		}
		function se() {
			l("update:modelValue", null), l("clear", r.modelValue), y.value?.focus();
		}
		function ce(e) {
			e.target.closest("[data-slot=input-addon], [data-slot=input-clear], [data-slot=chip-remove]") || (y.value?.focus(), E.value ? q() : K());
		}
		function le(e, t) {
			for (let n = e; n >= 0 && n < r.options.length; n += t) if (!H(r.options[n])) {
				O.value = n;
				return;
			}
		}
		let X = "", ue;
		function de(e) {
			if (!G.value || e.ctrlKey || e.metaKey) return;
			let t = r.options.length - 1;
			if (e.key === "Tab") return q();
			if (e.key === "ArrowDown") E.value && !e.altKey ? le(O.value + 1, 1) : K();
			else if (e.key === "ArrowUp") E.value ? e.altKey ? q() : le(O.value < 0 ? t : O.value - 1, -1) : K();
			else if (e.key === "Home" && E.value) le(0, 1);
			else if (e.key === "End" && E.value) le(t, -1);
			else if (e.key === "Enter" || e.key === " " && !X) E.value ? O.value >= 0 && ae(r.options[O.value]) : K();
			else if (e.key.length === 1 && !e.altKey) {
				let t = e.key;
				clearTimeout(ue), ue = setTimeout(() => X = "", 500), X += t.toLocaleLowerCase();
				let n = (e) => !H(e) && V(e).toLocaleLowerCase().startsWith(X), i = X.length === 1 ? O.value + 1 : Math.max(O.value, 0), a = r.options.findIndex((e, t) => t >= i && n(e));
				K();
				let o = a >= 0 ? a : r.options.findIndex(n);
				o >= 0 && (O.value = o);
			} else return;
			e.preventDefault();
		}
		return t({
			focus: () => y.value?.focus(),
			blur: () => y.value?.blur(),
			showPopup: K,
			hidePopup: q
		}), v(() => {
			r.autofocus && y.value?.focus();
		}), (t, n) => {
			let p = T("q-icon"), v = T("q-menu");
			return b(), J(sn, f(k(at)(r), {
				for: L.value,
				"control-id": L.value,
				"show-clear": e.clearable && U.value.length > 0 && G.value,
				class: k(d).class,
				style: k(d).style,
				onClear: se,
				onBoxClick: ce
			}), o({
				control: M(() => [a("div", f({
					ref_key: "control",
					ref: y,
					"data-slot": "select-trigger",
					"data-control": "",
					role: "combobox",
					"aria-haspopup": "listbox",
					"aria-label": t.label,
					"aria-expanded": E.value,
					"aria-controls": E.value ? k(z) : void 0,
					"aria-activedescendant": E.value && O.value >= 0 ? `${k(z)}-${O.value}` : void 0,
					"aria-required": t.required || void 0,
					"aria-invalid": t.error || void 0,
					"aria-disabled": t.disable || void 0,
					"aria-readonly": e.readonly || void 0,
					"aria-describedby": t.error || t.hint ? `${L.value}-description` : void 0,
					"data-autofocus": e.autofocus || void 0
				}, _.value, {
					id: L.value,
					tabindex: t.disable ? -1 : e.tabindex,
					class: ["sk:flex sk:min-h-5 sk:min-w-8 sk:flex-1 sk:items-center sk:outline-none sk:select-none", G.value && "sk:cursor-pointer"],
					onKeydown: de
				}), [e.useChips && U.value.length ? (b(), i("span", li, [(b(!0), i(ne, null, C(U.value, (t) => (b(), i("span", {
					key: B(t),
					class: "sk:inline-flex sk:items-center sk:gap-1 sk:rounded-sm sk:bg-secondary sk:px-1.5 sk:py-0.5 sk:text-xs sk:font-medium sk:text-secondary-foreground"
				}, [a("span", null, D(V(t)), 1), G.value ? (b(), J(p, {
					key: 0,
					name: "cancel",
					"data-slot": "chip-remove",
					class: "sk:cursor-pointer sk:opacity-60 sk:hover:opacity-100",
					onClick: (n) => l("update:modelValue", e.multiple ? oe(t) : null)
				}, null, 8, ["onClick"])) : Y("", !0)]))), 128))])) : re.value ? (b(), i("span", ui, D(re.value), 1)) : e.placeholder ? (b(), i("span", di, D(e.placeholder), 1)) : Y("", !0)], 16, ci), e.name ? (b(), i("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: re.value,
					disabled: t.disable
				}, null, 8, ea)) : Y("", !0)]),
				default: M(() => [w(t.$slots, "default"), c(v, {
					modelValue: E.value,
					"onUpdate:modelValue": n[1] ||= (e) => E.value = e,
					fit: "",
					"no-parent-event": "",
					"no-focus": "",
					"no-refocus": "",
					offset: [0, 4],
					"transition-duration": 100,
					"data-slot": "popover",
					class: m([k(ie), e.popupContentClass]),
					style: g(e.popupContentStyle)
				}, {
					default: M(() => [a("div", {
						id: k(z),
						ref_key: "list",
						ref: x,
						role: "listbox",
						"aria-label": t.label,
						"aria-multiselectable": e.multiple || void 0,
						onMousedown: n[0] ||= P(() => {}, ["prevent"])
					}, [(b(!0), i(ne, null, C(e.options, (e, t) => (b(), i("div", {
						id: `${k(z)}-${t}`,
						key: B(e),
						role: "option",
						"aria-selected": W.value.has(B(e)),
						"aria-disabled": H(e) || void 0,
						class: m([
							"sk:relative sk:flex sk:min-h-7 sk:cursor-default sk:items-center sk:rounded-md sk:py-1 sk:pr-8 sk:pl-1.5 sk:select-none",
							H(e) && "sk:opacity-50",
							t === O.value && "sk:bg-accent sk:text-accent-foreground"
						]),
						onMousemove: (n) => H(e) || (O.value = t),
						onClick: (t) => ae(e)
					}, [s(D(V(e)) + " ", 1), W.value.has(B(e)) ? (b(), i("svg", ra, [...n[3] ||= [a("path", { d: "M20 6 9 17l-5-5" }, null, -1)]])) : Y("", !0)], 42, na))), 128))], 40, ta)]),
					_: 1
				}, 8, [
					"modelValue",
					"class",
					"style"
				])]),
				_: 2
			}, [e.hideDropdownIcon ? void 0 : {
				name: "indicator",
				fn: M(() => [e.dropdownIcon ? (b(), J(p, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-lg sk:text-muted-foreground",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (b(), i("svg", {
					key: 1,
					class: m(["sk:size-4 sk:shrink-0 sk:text-muted-foreground", G.value && "sk:cursor-pointer"]),
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"aria-hidden": "true"
				}, [...n[2] ||= [a("path", { d: "m6 9 6 6 6-6" }, null, -1)]], 2))]),
				key: "0"
			}, C(I.value, (e) => ({
				name: e,
				fn: M((n) => [w(t.$slots, e, h(u(n || {})))])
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
aa = ["id"], oa = [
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
], sa = ["name", "value"], ca = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, la = {
	key: 1,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, ua = ["id"], da = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, c = A(), l = R(() => {
			let { id: e, class: t, style: n, ...r } = c;
			return r;
		}), u = ee(), d = S(null), p = R(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), h = R(() => r.val !== void 0 && Array.isArray(r.modelValue)), _ = R(() => h.value ? p.value > -1 : r.modelValue === r.trueValue), v = R(() => h.value ? p.value === -1 : r.modelValue === r.falseValue), y = R(() => _.value ? "checked" : v.value ? "unchecked" : "indeterminate"), x = R(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[y.value] || r.icon), C = {
			xs: "30px",
			sm: "35px",
			md: "40px",
			lg: "50px",
			xl: "60px"
		}, E = R(() => `calc(${C[r.size] ?? (r.size || C.md)} * 0.4)`), O = R(() => r.color && r.color !== "primary" ? r.color : null), te = R(() => _.value ? O.value ? `bg-${O.value}` : "sk:bg-primary" : "sk:bg-input sk:dark:bg-input/80"), j = R(() => _.value ? O.value ? `sk:bg-white text-${O.value}` : "sk:bg-background sk:text-primary sk:dark:bg-primary-foreground" : r.keepColor && O.value ? `bg-${O.value} text-white` : r.keepColor && r.color ? "sk:bg-primary sk:text-primary-foreground" : "sk:bg-background sk:text-muted-foreground sk:dark:bg-foreground sk:dark:text-background"), M = R(() => ({
			checked: "sk:translate-x-[calc(100%-2px)] sk:rtl:translate-x-[calc(2px-100%)]",
			unchecked: "sk:translate-x-0",
			indeterminate: "sk:translate-x-[calc(50%-1px)] sk:rtl:translate-x-[calc(1px-50%)]"
		})[y.value]);
		function F(e) {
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
			toggle: F,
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
				onClick: P(F, ["stop", "prevent"]),
				onKeydown: n[0] ||= N(P(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: N(P(F, ["stop", "prevent"]), ["enter", "space"])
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
				}, null, 8, sa)) : Y("", !0),
				a("span", ca, [s(D(e.label), 1), w(t.$slots, "default")]),
				e.required ? (b(), i("span", la, "*")) : Y("", !0)
			], 16, oa), e.error && e.errorMessage ? (b(), i("span", {
				key: 0,
				id: k(u),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, D(e.errorMessage), 9, ua)) : Y("", !0)], 14, aa);
		};
	}
}),
// src/slider/Slider.vue
eo = [
	"role",
	"data-disabled",
	"data-orientation"
], to = [
	"tabindex",
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], no = ["onKeydown"], ro = ["name", "value"], io = 2, ao = 4, oo = "var(--slider-thumb) / 2", so = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let y = R(() => h(r.min, 0)), x = R(() => h(r.max, 100)), w = R(() => h(r.step, 1)), T = R(() => Math.max(y.value, h(r.innerMin, y.value))), E = R(() => Math.min(x.value, h(r.innerMax, x.value))), O = R(() => !r.disable && !r.readonly && T.value < E.value), ee = R(() => r.range && (r.dragRange || r.dragOnlyRange)), te = R(() => O.value ? r.tabindex || 0 : -1), M = R(() => r.vertical ? r.reverse : r.reverse !== (u.rtl === !0)), N = R(() => (r.vertical ? ["top", "bottom"] : ["left", "right"])[Number(M.value)]), F = R(() => (r.vertical ? ["bottom", "top"] : ["right", "left"])[Number(M.value)]);
		function I(e) {
			return w.value === 0 ? e : Number.parseFloat(e.toFixed(Math.max(v(w.value), v(T.value))));
		}
		function L(e) {
			return x.value === y.value ? 0 : (e - y.value) / (x.value - y.value);
		}
		function z(e) {
			let t = y.value + e * (x.value - y.value);
			return w.value > 0 && (t = T.value + Math.round((t - T.value) / w.value) * w.value), d(I(t), T.value, E.value);
		}
		let B = R(() => {
			let e = E.value - T.value, t = d(h(r.minRange, 0), 0, e);
			return {
				min: t,
				max: d(h(r.maxRange, e), t, e)
			};
		});
		function V(e, t) {
			return r.range ? e === 0 ? [Math.max(T.value, t - B.value.max), t - B.value.min] : [t + B.value.min, Math.min(E.value, t + B.value.max)] : [T.value, E.value];
		}
		let H = R(() => (r.range ? [r.modelValue?.min, r.modelValue?.max] : [r.modelValue]).map((e) => h(e, null))), U = R(() => H.value.includes(null)), W = (e) => e.join("|"), re = R(() => H.value.map(String).join("|"));
		function G([e, t]) {
			let n = d(e ?? T.value, T.value, E.value);
			if (!r.range) return [n];
			let i = d(t ?? E.value, T.value, E.value);
			return (r.minRange !== void 0 || r.maxRange !== void 0) && (i = d(i, n + B.value.min, n + B.value.max)) > E.value && (i = E.value, n = i - B.value.min), [n, i];
		}
		let K = S(G(H.value)), ie = re.value, q = [], ae = null;
		function oe() {
			clearTimeout(ae), q = [], ie = re.value, K.value = G(H.value);
		}
		function J() {
			return Q !== null || ce !== null;
		}
		j(re, (e) => {
			clearTimeout(ae);
			let t = q.indexOf(e);
			q = t < 0 ? [] : q.slice(t + 1), q.length === 0 ? J() || oe() : ae = setTimeout(() => {
				q = [], J() || oe();
			}, 2e3);
		}), j([
			T,
			E,
			B
		], () => {
			K.value = G(q.length || J() ? K.value : H.value);
		}), _(() => clearTimeout(ae));
		let se = () => r.range ? {
			min: K.value[0],
			max: K.value[1]
		} : K.value[0], ce = null;
		function le() {
			ce ??= ie;
		}
		function X() {
			let e = W(K.value);
			e !== ie && (ie = e, q.push(e), o("update:modelValue", se()));
		}
		function ue() {
			if (ce === null || Q) return;
			let e = se(), t = ce !== W(K.value);
			ce = null, q.length === 0 && oe(), t && o("change", e);
		}
		let de = S(null), et = S([]), tt = S(null), nt = S(null), Z = S(null), Q = null, $ = null, rt = R(() => nt.value ?? K.value.map(L));
		function it(e) {
			let t = de.value.getBoundingClientRect(), n = et.value[0].getBoundingClientRect(), [i, a] = r.vertical ? [e.clientY - t.top - n.height / 2, t.height - n.height] : [e.clientX - t.left - n.width / 2, t.width - n.width], o = a > 0 ? d(i / a, 0, 1) : 0, s = [L(T.value), L(E.value)];
			return {
				ratio: d(M.value ? 1 - o : o, ...s),
				sensitivity: n.width / 2 / a
			};
		}
		function at({ ratio: e, sensitivity: t }) {
			if (!r.range) return 0;
			if (r.dragOnlyRange) return io;
			let [n, i] = K.value.map(L);
			return e < n + t ? 0 : e >= i - t ? 1 : r.dragRange ? io : +(i - e < e - n);
		}
		function ot(e) {
			let t = it(e);
			le(), Q = {
				pointerId: e.pointerId,
				index: at(t),
				ratio: t.ratio,
				values: [...K.value]
			}, de.value.setPointerCapture?.(e.pointerId), o("pan", "start");
		}
		function st(e) {
			let { ratio: t } = it(e), n = Q.index, i;
			if (n === io) {
				let e = Q.values[1] - Q.values[0], n = z(t) - z(Q.ratio), r = I(d(Q.values[0] + n, T.value, E.value - e));
				K.value = [r, I(r + e)];
				let [a, o] = Q.values.map(L), s = d(t - Q.ratio, L(T.value) - a, L(E.value) - o);
				i = [a + s, o + s];
			} else {
				let e = Q.values[1 - n];
				r.range && B.value.min === 0 && (n === 0 && t > L(e) ? n = 1 : n === 1 && t < L(e) && (n = 0));
				let a = V(n, e), o = d(z(t), ...a), s = d(t, ...a.map(L));
				K.value = r.range ? n === 0 ? [o, e] : [e, o] : [o], i = K.value.map((e, t) => t === n ? s : L(e));
			}
			nt.value = r.snap && w.value > 0 ? K.value.map(L) : i, Z.value !== n && (Z.value = n, (n === io ? tt.value : et.value[n])?.focus({ preventScroll: !0 })), X();
		}
		function ct() {
			$ = null, Q && (Q = null, nt.value = null, Z.value = null, ue(), o("pan", "end"));
		}
		function lt(e) {
			O.value && !Q && e.isPrimary && e.button === 0 && (e.pointerType === "mouse" ? (ot(e), st(e)) : $ = e);
		}
		function ut(e) {
			if ($?.pointerId === e.pointerId) {
				let t = r.vertical ? e.clientY - $.clientY : e.clientX - $.clientX;
				if (Math.abs(t) < ao) return;
				ot($), $ = null;
			}
			Q?.pointerId === e.pointerId && (O.value ? st(e) : ct());
		}
		function dt(e) {
			$?.pointerId === e.pointerId && ot($), Q?.pointerId === e.pointerId && (O.value && st(e), ct());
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
			if (!(e.key in en) || !O.value || Q || e.altKey || e.ctrlKey || e.metaKey) return;
			e.preventDefault(), e.stopPropagation(), le();
			let n = en[e.key];
			Number.isFinite(n) && M.value !== r.vertical && (n = -n);
			let i = n * (w.value || 1), a = (e, t, n) => d(Number.isFinite(i) ? I(e + i) : i, t, n), [o, s] = K.value;
			if (t === io) {
				let e = a(o, T.value, E.value - (s - o));
				K.value = [e, I(e + s - o)];
			} else {
				let e = a(K.value[t], ...V(t, K.value[1 - t]));
				K.value = K.value.map((n, r) => r === t ? e : n);
			}
			X();
		}
		function nn(e) {
			e.key in en && ue();
		}
		let rn = (e) => `${e} * (100% - var(--slider-thumb)) + ${oo}`;
		function an(e, t) {
			let n = e <= 0 ? "0px" : rn(e), i = t >= 1 ? "100%" : rn(t);
			return {
				[N.value]: `calc(${n})`,
				[r.vertical ? "height" : "width"]: `calc(${i} - (${n}))`
			};
		}
		let on = R(() => r.innerTrackColor !== "transparent" && (r.innerTrackColor || T.value > y.value || E.value < x.value)), sn = R(() => an(L(T.value), L(E.value))), cn = R(() => r.range ? an(...rt.value) : an(L(T.value), rt.value[0])), ln = R(() => {
			let e = r.selectionColor || r.color;
			return e && e !== "primary" ? `sk:bg-current text-${e}` : "sk:bg-primary";
		}), un = R(() => {
			let e = h(r.markers === !0 ? null : r.markers, 0) || w.value || 1, [t, n] = [L(T.value), L(E.value)], i = `calc(${e / (E.value - T.value || 1)} * (100% - 2px))`, [a, o] = r.vertical ? [`100% ${i}`, "100% 2px"] : [`${i} 100%`, "2px 100%"];
			return {
				[N.value]: `calc(${rn(t)} - 1px)`,
				[r.vertical ? "height" : "width"]: `calc(${n - t} * (100% - var(--slider-thumb)) + 2px)`,
				backgroundImage: `linear-gradient(to ${F.value}, currentColor 2px, transparent 2px), linear-gradient(currentColor, currentColor)`,
				backgroundPosition: `${N.value}, ${F.value}`,
				backgroundRepeat: "repeat, no-repeat",
				backgroundSize: `${a}, ${o}`
			};
		}), dn = R(() => r.vertical ? `sk:inset-y-0 sk:flex sk:items-center ${r.switchLabelSide ? "sk:end-full sk:me-2" : "sk:start-full sk:ms-2"}` : `sk:inset-x-0 sk:flex sk:justify-center ${r.switchLabelSide ? "sk:top-full sk:mt-1.5" : "sk:bottom-full sk:mb-1.5"}`), er = R(() => K.value.map((e, t) => {
			let n = r.range ? ["left", "right"][t] : "", i = (e) => r[n + e] ?? r[e[0].toLowerCase() + e.slice(1)], a = i("ThumbColor") || r.color, o = i("LabelColor") || a, c = i("LabelTextColor"), l = r.range ? r[`${n}LabelValue`] : r.labelValue, d = V(t, K.value[1 - t]), f = o && o !== "primary";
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
					"aria-valuetext": l ?? (H.value[t] === null ? u.label.noValue : void 0),
					...tr.value
				}
			};
		})), tr = R(() => ({
			"aria-orientation": r.vertical ? "vertical" : "horizontal",
			"aria-disabled": r.disable || void 0,
			"aria-readonly": r.readonly || void 0
		}));
		return t({ focus: function() {
			p(() => (et.value[0]?.tabIndex >= 0 ? et.value[0] : tt.value)?.focus());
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
			onMousedown: n[2] ||= P(() => {}, ["stop"]),
			onTouchstartPassive: n[3] ||= P(() => {}, ["stop"])
		}), [a("div", {
			ref_key: "control",
			ref: de,
			"data-slot": "slider-control",
			class: m([
				"sk:group/slider sk:relative sk:flex sk:size-full sk:items-center sk:justify-center",
				e.vertical ? "sk:touch-pan-x" : "sk:touch-pan-y",
				e.disable ? "sk:cursor-not-allowed" : O.value ? Z.value === null ? "sk:cursor-grab" : "sk:cursor-grabbing" : "sk:cursor-default"
			]),
			style: g({ "--slider-thumb": e.thumbSize || "0.75rem" }),
			onMousedown: n[1] ||= P(() => {}, ["prevent"]),
			onPointerdown: lt,
			onPointermove: ut,
			onPointerup: dt,
			onPointercancel: ct,
			onLostpointercapture: P(ct, ["self"])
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
				on.value ? (b(), i("div", {
					key: 0,
					"data-slot": "slider-inner-track",
					class: m([
						"sk:absolute",
						e.vertical ? "sk:w-full" : "sk:h-full",
						e.innerTrackColor ? `bg-${e.innerTrackColor}` : "sk:bg-muted-foreground/25"
					]),
					style: g(sn.value)
				}, null, 6)) : Y("", !0),
				e.selectionColor !== "transparent" && (!U.value || nt.value) ? (b(), i("div", {
					key: 1,
					"data-slot": "slider-range",
					class: m([
						"sk:absolute",
						e.vertical ? "sk:w-full" : "sk:h-full",
						ln.value
					]),
					style: g(cn.value)
				}, null, 6)) : Y("", !0),
				e.markers === !1 ? Y("", !0) : (b(), i("div", {
					key: 2,
					"data-slot": "slider-markers",
					class: m(["sk:absolute sk:text-muted-foreground/60", e.vertical ? "sk:w-full" : "sk:h-full"]),
					style: g(un.value)
				}, null, 6))
			], 6),
			ee.value ? (b(), i("div", f({
				key: 0,
				ref_key: "rangeHandle",
				ref: tt,
				"data-slot": "slider-range-handle",
				role: "slider",
				tabindex: te.value,
				"aria-label": k(u).label.range,
				"aria-valuemin": T.value,
				"aria-valuemax": E.value,
				"aria-valuenow": K.value[0],
				"aria-valuetext": `${er.value[0].label}–${er.value[1].label}`
			}, tr.value, {
				class: ["sk:absolute sk:rounded-full sk:outline-none sk:ring-ring/50 sk:focus-visible:ring-3", e.vertical ? "sk:w-1" : "sk:h-1"],
				style: cn.value,
				onKeydown: n[0] ||= (e) => tn(e, io),
				onKeyup: nn,
				onBlur: ue
			}), null, 16, to)) : Y("", !0),
			(b(!0), i(ne, null, C(er.value, (t, n) => (b(), i("div", f({
				key: n,
				ref_for: !0,
				ref_key: "thumbs",
				ref: et,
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
					(Z.value === n || Z.value === io) && "sk:ring-3",
					Z.value === n && "sk:z-1",
					U.value && !nt.value && "sk:not-focus-visible:not-group-hover/slider:opacity-0",
					t.thumbClass
				],
				style: { [N.value]: `calc(${rt.value[n]} * (100% - var(--slider-thumb)))` },
				onKeydown: (e) => tn(e, n),
				onKeyup: nn,
				onBlur: ue
			}), [e.label || e.labelAlways ? (b(), i("div", {
				key: 0,
				"data-slot": "slider-label",
				class: m([
					"sk:pointer-events-none sk:absolute sk:transition-opacity",
					dn.value,
					!e.labelAlways && Z.value !== n && Z.value !== io && "sk:not-group-hover/slider:not-group-focus-visible/thumb:opacity-0"
				]),
				"aria-hidden": "true"
			}, [a("span", {
				class: m(["sk:rounded-md sk:px-1.5 sk:py-0.5 sk:text-xs sk:whitespace-nowrap", t.labelClass]),
				style: g(function(e) {
					if (r.vertical) return;
					let t = M.value ? 1 - e : e;
					return { transform: `translateX(calc(${t - .5} * var(--slider-thumb) + ${50 - 100 * t}%))` };
				}(rt.value[n]))
			}, D(t.label), 7)], 2)) : Y("", !0)], 16, no))), 128)),
			e.name && !e.disable ? (b(), i("input", {
				key: 1,
				type: "hidden",
				name: e.name,
				value: W(H.value)
			}, null, 8, ro)) : Y("", !0)
		], 38)], 16, eo));
	}
}),
// src/slider/index.mjs
co = [
	"markerLabels",
	"trackImg",
	"innerTrackImg",
	"selectionImg",
	"thumbPath"
], lo = ["marker-label", "marker-label-group"], uo = (e) => e != null && e !== !1, es = (e) => e.replace(/-(\w)/g, (e, t) => t.toUpperCase());
function ts(e, t) {
	return {
		inheritAttrs: !1,
		setup(n, { attrs: r, slots: i }) {
			return () => Object.entries(r).some(([e, t]) => co.includes(es(e)) && uo(t)) || lo.some((e) => e in i) ? d(T(e), r, i) : d(so, {
				...r,
				range: t
			});
		}
	};
}
var ns = ts("q-slider", !1), rs = ts("q-range", !0),
// src/tabs/Tab.vue
is = {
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
				default: M(() => [w(t.$slots, "default")]),
				_: 3
			}, 8, ["ripple"]);
		};
	}
},
// src/tabs/Tabs.vue
as = {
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
		let t = e, n = R(() => t.switchIndicator || t.narrowIndicator || t.indicatorColor && t.indicatorColor !== "transparent"), r = R(() => t.variant || (n.value ? "line" : "default"));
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
				default: M(() => [w(t.$slots, "default")]),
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
os = [
	"data-variant",
	"aria-disabled",
	"aria-readonly"
], ss = [
	"aria-checked",
	"data-state",
	"disabled",
	"tabindex",
	"onFocus",
	"onClick",
	"onKeydown"
], cs = ["name", "value"], ls = "sk:bg-muted sk:text-foreground", us = "sk:not-disabled:hover:bg-muted sk:not-disabled:hover:text-foreground", ds = {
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
		let n = e, r = t, a = S(null), o = S(-1), s = R(() => n.variant ? n.variant === "default" ? "default" : "outline" : n.flat ? "default" : "outline"), c = R(() => s.value === "outline"), l = /* @__PURE__ */ "value.label.icon.iconRight.slot.attrs.disable.color.textColor.toggleColor.toggleTextColor.size.padding.align.stack.noWrap.noCaps.ripple.stretch.dense.rounded.square.flat.outline.push.glossy.unelevated.href.to.loading".split("."), u = (e) => e.replace(/-(\w)/g, (e, t) => t.toUpperCase()), d = R(() => n.options.map((e) => {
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
					a ? p(i("toggleColor"), i("toggleTextColor"), ls) : p(i("color"), i("textColor"), us)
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
				return [r === ls ? "sk:bg-muted" : "sk:not-disabled:hover:bg-muted", n === "primary" ? "sk:text-primary" : `text-${n}`];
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
		}, E = R(() => n.square || n.stretch ? "sk:rounded-none" : n.rounded ? "sk:rounded-[1.75rem]" : "sk:rounded-lg"), O = R(() => {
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
				(b(!0), i(ne, null, C(d.value, (s, l) => (b(), i("button", f({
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
				], 16, ss))), 128)),
				e.name && !e.disable && d.value.some((e) => e.checked) ? (b(), i("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: e.modelValue
				}, null, 8, cs)) : Y("", !0),
				w(t.$slots, "default")
			], 42, os);
		};
	}
},
// src/tooltip/Tooltip.vue
ec = 10, tc = {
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
					], l = (n[o] - n[r]) / t[s] || 1, u = Math.min(ec * l, (n[o] - n[r]) / 2), d = (i[r] + i[o]) / 2, f = Math.min(Math.max(d, n[r] + u), n[o] - u);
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
		}), j(r, (e) => {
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
				default: M(() => [a("span", {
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
export { e as Badge, K as Button, r as Card, se as CardActions, ce as CardSection, Q as Checkbox, $ as Dialog, n as DropdownButton, dn as Input, nr as Menu, cr as Number, dr as Progress, si as Radio, rs as Range, ia as Select, ns as Slider, da as Switch, is as Tab, as as Tabs, ds as Toggle, tc as Tooltip };

//# sourceMappingURL=index.js.map
