import { Fragment as re, computed as q, createBlock as J, createCommentVNode as Y, createElementBlock as i, createElementVNode as a, createSlots as o, createTextVNode as s, createVNode as c, getCurrentInstance as l, guardReactiveProps as u, h as d, mergeProps as f, nextTick as p, normalizeClass as m, normalizeProps as h, normalizeStyle as g, onBeforeUnmount as _, onMounted as v, onUnmounted as y, openBlock as b, provide as x, ref as S, renderList as C, renderSlot as w, resolveComponent as T, resolveDynamicComponent as E, toDisplayString as D, toRaw as O, unref as k, useAttrs as ee, useId as te, useSlots as ne, watch as A, withCtx as j, withKeys as M, withModifiers as N } from "vue";
// src/button/variants.mjs
var P = "sk:inline-flex sk:items-center sk:justify-center sk:gap-1.5 sk:shrink-0 sk:relative sk:align-middle sk:text-sm sk:font-medium sk:whitespace-nowrap sk:outline-none sk:cursor-pointer sk:select-none sk:active:not-data-disabled:not-aria-[haspopup]:translate-y-px sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50 sk:data-disabled:opacity-50! sk:data-disabled:cursor-not-allowed", F = {
	default: "sk:bg-primary sk:text-primary-foreground sk:not-data-disabled:hover:bg-primary/80",
	destructive: "sk:bg-destructive/10 sk:text-destructive sk:not-data-disabled:hover:bg-destructive/20 sk:dark:bg-destructive/20 sk:dark:not-data-disabled:hover:bg-destructive/30 sk:focus-visible:border-destructive/40 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40",
	outline: "sk:border sk:border-border sk:bg-background sk:text-foreground sk:not-data-disabled:hover:bg-muted sk:aria-expanded:bg-muted sk:dark:bg-input/30 sk:dark:border-input sk:dark:not-data-disabled:hover:bg-input/50",
	secondary: "sk:bg-secondary sk:text-secondary-foreground sk:not-data-disabled:hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
	ghost: "sk:not-data-disabled:hover:bg-muted sk:not-data-disabled:hover:text-foreground sk:aria-expanded:bg-muted sk:dark:not-data-disabled:hover:bg-muted/50",
	link: "sk:text-primary sk:underline-offset-4 sk:not-data-disabled:hover:underline"
}, e = "sk:transition-[box-shadow,translate,filter]", I = e + " sk:not-data-disabled:hover:brightness-90", L = e + " sk:border sk:border-current sk:not-data-disabled:hover:bg-current/10", R = e + " sk:not-data-disabled:hover:bg-current/10", z = {
	xs: "sk:min-h-6 sk:min-w-6 sk:gap-1 sk:px-2 sk:text-xs",
	sm: "sk:min-h-7 sk:min-w-7 sk:gap-1 sk:px-2.5 sk:text-[0.8rem]",
	default: "sk:min-h-8 sk:min-w-8 sk:px-2.5 sk:py-1",
	lg: "sk:min-h-9 sk:min-w-9 sk:px-2.5 sk:py-1"
}, B = {
	xs: "sk:min-h-6 sk:min-w-6 sk:p-0.5 sk:text-xs",
	sm: "sk:min-h-7 sk:min-w-7 sk:p-1",
	default: "sk:min-h-8 sk:min-w-8 sk:p-1",
	lg: "sk:min-h-9 sk:min-w-9 sk:p-1"
}, V = {
	md: "default",
	xl: "lg"
}, H = {
	lg: "default",
	default: "sm",
	sm: "xs",
	xs: "xs"
},
// src/button/Button.vue
ie = { key: 2 }, U = {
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
		let o = q(() => n.tag === "a" || n.href !== void 0), s = q(() => n.disable || n.loading), c = q(() => n.label !== void 0 && n.label !== null && n.label !== ""), l = q(() => o.value ? {
			href: s.value ? void 0 : n.href,
			target: n.target,
			role: n.href === void 0 ? "button" : void 0,
			tabindex: s.value ? -1 : 0,
			"aria-disabled": s.value || void 0
		} : {
			type: n.type,
			disabled: s.value
		}), u = q(() => n.variant ? n.variant in F ? n.variant : "default" : n.flat ? "ghost" : n.outline ? "outline" : "default"), d = q(() => {
			let e = n.textColor ? ` text-${n.textColor}` : "";
			return n.color && n.color !== "primary" ? u.value === "outline" ? `${L} text-${n.textColor || n.color}` : ["ghost", "link"].includes(u.value) ? `${R} text-${n.textColor || n.color}` : `${I} bg-${n.color} text-${n.textColor || "white"}` : !n.color && u.value === "default" && !n.variant ? I + e : `sk:transition-all ${F[u.value]}${e}`;
		}), p = q(() => {
			if (!n.size) return "default";
			let e = n.size.replace(/^icon-/, "").replace(/^icon$/, "default"), t = V[e] || e;
			return t in z ? t : null;
		}), m = q(() => n.size?.startsWith("icon") || n.round || n.icon && !c.value && !n.iconRight), h = q(() => n.dense ? H[p.value] : p.value), g = q(() => n.fab ? "sk:min-h-14 sk:min-w-14 sk:p-4 sk:shadow-lg" : n.fabMini ? "sk:min-h-10 sk:min-w-10 sk:p-2 sk:shadow-lg" : p.value ? (m.value ? B : z)[h.value] : m.value ? "sk:p-[0.4em]" : "sk:px-[1em] sk:py-[0.4em]"), _ = q(() => n.round || n.rounded || n.fab || n.fabMini ? "sk:rounded-full" : n.square ? "sk:rounded-none" : ["xs", "sm"].includes(h.value) ? "sk:rounded-md" : "sk:rounded-lg"), v = {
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
		}, x = q(() => ({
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
					k(P),
					g.value,
					d.value,
					_.value,
					v[e.align],
					e.stack && "sk:flex-col"
				],
				style: x.value,
				onClickCapture: C
			}), {
				default: j(() => [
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
					c.value ? (b(), i("span", ie, D(e.label), 1)) : Y("", !0),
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
W = "sk:min-w-32 sk:rounded-lg sk:bg-popover sk:p-1 sk:text-sm sk:text-popover-foreground sk:shadow-md sk:ring-1 sk:ring-foreground/10",
// src/button/DropdownButton.vue
G = ["id"], K = {
	key: 1,
	class: "sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"aria-hidden": "true"
}, ae = {
	key: 1,
	class: "sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"aria-hidden": "true"
}, t = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, s = ee(), l = S(r.modelValue);
		A(() => r.modelValue, (e) => l.value = e);
		let u = [
			"variant",
			"color",
			"size",
			"flat",
			"outline",
			"dense",
			"square",
			"rounded"
		], d = ["textColor", "text-color"], p = q(() => Object.fromEntries(Object.entries(s).filter(([e]) => [...u, ...d].includes(e)))), h = q(() => {
			let { id: e, class: t, style: n, ...r } = s;
			return r;
		}), _ = q(() => ({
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
			class: [W, r.contentClass],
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
			}, [c(U, f(h.value, {
				disable: e.disable || e.disableMainBtn,
				onClick: n[0] ||= (e) => l.value = !1
			}), {
				default: j(() => [w(t.$slots, "label")]),
				_: 3
			}, 16, ["disable"]), c(U, f(p.value, {
				disable: e.disable || e.disableDropdown,
				"aria-label": e.toggleAriaLabel || k(s).label,
				"aria-expanded": l.value,
				"aria-haspopup": "true",
				class: "sk:px-1.5!"
			}), {
				default: j(() => [a("span", { class: m(["sk:inline-flex sk:transition-transform", l.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (b(), J(r, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-[1.15em]",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (b(), i("svg", K, [...n[7] ||= [a("path", {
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
					default: j(() => [w(t.$slots, "default")]),
					_: 3
				}, 16, ["modelValue"]))]),
				_: 3
			}, 16, [
				"disable",
				"aria-label",
				"aria-expanded"
			])], 14, G)) : (b(), J(U, f({ key: 1 }, k(s), {
				disable: e.disable || e.disableMainBtn,
				"aria-label": e.toggleAriaLabel,
				"aria-expanded": l.value,
				"aria-haspopup": "true"
			}), {
				default: j(() => [
					w(t.$slots, "label"),
					a("span", { class: m(["sk:inline-flex sk:transition-transform", l.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (b(), J(r, {
						key: 0,
						name: e.dropdownIcon,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : (b(), i("svg", ae, [...n[8] ||= [a("path", {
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
						default: j(() => [w(t.$slots, "default")]),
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
n = {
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
			default: j(() => [w(t.$slots, "default")]),
			_: 3
		}, 8, ["data-theme", "class"]));
	}
},
// src/card/CardActions.vue
r = {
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
		}, a = q(() => t.vertical ? ["sk:flex-col", r[t.align] || r.stretch] : ["sk:flex-wrap sk:items-center", n[t.align] || n.left]);
		return (e, t) => (b(), i("div", {
			"data-slot": "card-footer",
			class: m(["q-card__actions sk:flex sk:gap-2", a.value])
		}, [w(e.$slots, "default")], 2));
	}
},
// src/card/CardSection.vue
oe = {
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
			default: j(() => [w(t.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
},
// src/checkbox/Checkbox.vue
se = ["id"], ce = [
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
], le = {
	key: 0,
	class: "sk:size-3.5",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.5",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, X = ["d"], ue = ["name", "value"], de = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, et = {
	key: 3,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, tt = ["id"], nt = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, c = ee(), l = q(() => {
			let { id: e, class: t, style: n, ...r } = c;
			return r;
		}), u = te(), d = S(null), p = q(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), h = q(() => r.val !== void 0 && Array.isArray(r.modelValue)), _ = q(() => h.value ? p.value > -1 : r.modelValue === r.trueValue), v = q(() => h.value ? p.value === -1 : r.modelValue === r.falseValue), y = q(() => _.value ? "checked" : v.value ? "unchecked" : "indeterminate"), x = q(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[y.value]), C = q(() => y.value === "unchecked" && r.error ? "sk:border-destructive sk:dark:bg-input/30" : y.value === "unchecked" ? "sk:border-input sk:dark:bg-input/30" : r.color && r.color !== "primary" ? `sk:border-transparent bg-${r.color} text-white` : "sk:border-primary sk:bg-primary sk:text-primary-foreground");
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
				onClick: N(E, ["stop", "prevent"]),
				onKeydown: n[0] ||= M(N(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: M(N(E, ["stop", "prevent"]), ["enter", "space"])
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
				}, [y.value === "unchecked" ? Y("", !0) : (b(), i("svg", le, [a("path", { d: _.value ? "M20 6 9 17l-5-5" : "M5 12h14" }, null, 8, X)]))], 2)),
				e.name && _.value && !e.disable ? (b(), i("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: h.value ? e.val : e.trueValue
				}, null, 8, ue)) : Y("", !0),
				a("span", de, [s(D(e.label), 1), w(t.$slots, "default")]),
				e.required ? (b(), i("span", et, "*")) : Y("", !0)
			], 16, ce), e.error && e.errorMessage ? (b(), i("span", {
				key: 0,
				id: k(u),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, D(e.errorMessage), 9, tt)) : Y("", !0)], 14, se);
		};
	}
}),
// src/dialog/Dialog.vue
Z = {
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
				default: j(() => [w(t.$slots, "default")]),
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
Q = {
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
}, $ = {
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
function rt(e) {
	return Object.fromEntries(Object.keys(Q).map((t) => [t, e[t]]));
}
// src/field/Field.vue
var it = ["data-invalid", "data-disabled"], at = ["for"], ot = {
	key: 0,
	class: "sk:ml-1 sk:text-destructive",
	"aria-hidden": "true"
}, st = { class: "sk:flex sk:w-full sk:items-center sk:gap-2" }, ct = {
	key: 0,
	"data-slot": "input-addon"
}, lt = {
	key: 1,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, ut = {
	key: 2,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, dt = {
	key: 5,
	"data-slot": "input-addon"
}, en = {
	key: 1,
	class: "sk:flex sk:justify-between sk:gap-2 sk:text-sm sk:text-muted-foreground"
}, tn = ["id"], nn = ["id"], rn = { key: 0 }, an = {
	__name: "Field",
	props: {
		...Q,
		controlId: String,
		showClear: Boolean,
		counterText: String
	},
	emits: ["clear", "box-click"],
	setup(e) {
		let t = e, n = q(() => {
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
				}, [w(t.$slots, "label", {}, () => [s(D(t.label), 1)]), t.required ? (b(), i("span", ot, "*")) : Y("", !0)], 10, at)) : Y("", !0),
				a("div", st, [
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
						t.$slots.prepend ? (b(), i("span", ct, [w(t.$slots, "prepend")])) : Y("", !0),
						t.prefix ? (b(), i("span", lt, D(t.prefix), 1)) : Y("", !0),
						w(t.$slots, "control"),
						t.suffix ? (b(), i("span", ut, D(t.suffix), 1)) : Y("", !0),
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
						t.$slots.append ? (b(), i("span", dt, [w(t.$slots, "append")])) : Y("", !0),
						w(t.$slots, "default")
					], 2),
					w(t.$slots, "after")
				]),
				t.error && (t.errorMessage || t.$slots.error) || t.hint || t.$slots.hint || e.counterText || t.$slots.counter ? (b(), i("div", en, [t.error && (t.errorMessage || t.$slots.error) ? (b(), i("span", {
					key: 0,
					id: `${e.controlId}-description`,
					role: "alert",
					class: "sk:text-destructive"
				}, [w(t.$slots, "error", {}, () => [s(D(t.errorMessage), 1)])], 8, tn)) : (b(), i("span", {
					key: 1,
					id: `${e.controlId}-description`,
					class: m(t.hideHint && "sk:invisible sk:in-focus-within:visible")
				}, [w(t.$slots, "hint", {}, () => [s(D(t.hint), 1)])], 10, nn)), w(t.$slots, "counter", {}, () => [e.counterText ? (b(), i("span", rn, D(e.counterText), 1)) : Y("", !0)])])) : Y("", !0)
			], 8, it);
		};
	}
},
// src/input/Input.vue
on = {
	key: 0,
	class: "sk:pointer-events-none sk:absolute sk:inset-0 sk:flex sk:items-center sk:overflow-hidden sk:whitespace-pre",
	"aria-hidden": "true"
}, sn = { class: "sk:invisible" }, cn = { class: "sk:text-muted-foreground" }, ln = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Input",
	props: {
		...Q,
		...$,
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
		let r = e, s = n, c = ee(), l = q(() => {
			let { class: e, style: t, ...n } = c;
			return n;
		}), d = S(null), p = te(), g = q(() => r.for || p), y = S(null), x = q(() => r.type === "textarea" || r.autogrow), T = q(() => {
			let e = String(r.modelValue ?? "");
			return x.value ? e.replace(/\r\n?/g, "\n") : e;
		}), O = q(() => {
			if (r.counter) return r.maxlength === void 0 ? String(T.value.length) : `${T.value.length} / ${r.maxlength}`;
		}), ne = /[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}\p{scx=Hangul}]/u;
		function M(e) {
			e.isComposing && (y.value !== null || ne.test(e.data)) ? y.value = e.target.value : N(e);
		}
		function N(e) {
			y.value = null, s("update:modelValue", e.target.value);
		}
		function P() {
			s("update:modelValue", null), s("clear", r.modelValue), d.value?.focus();
		}
		let F = q(() => [
			"sk:box-border sk:self-stretch sk:max-h-full",
			r.dense ? "sk:min-h-6.5 sk:py-[3px]" : "sk:min-h-7.5 sk:py-[5px]",
			r.autogrow ? "sk:resize-none sk:field-sizing-content sk:[contain:inline-size] sk:[contain-intrinsic-inline-size:10em]" : r.disable ? "sk:resize-none" : "sk:resize-y sk:pointer-coarse:resize-none"
		]), re = q(() => [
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
			A([
				T,
				y,
				() => r.autogrow,
				() => r.dense
			], t, { flush: "post" }), A(d, (e, t) => {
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
		}), (t, n) => (b(), J(an, f(k(rt)(r), {
			"control-id": g.value,
			"show-clear": e.clearable && T.value !== "" && !t.disable && !e.readonly,
			"counter-text": O.value,
			class: [x.value && re.value, k(c).class],
			style: k(c).style,
			onClear: P
		}), o({
			control: j(() => [a("span", {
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
				onInput: M,
				onCompositionend: N,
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
			])), e.shadowText ? (b(), i("span", on, [a("span", sn, D(T.value), 1), a("span", cn, D(e.shadowText), 1)])) : Y("", !0)], 2)]),
			_: 2
		}, [C(t.$slots, (e, n) => ({
			name: n,
			fn: j((e) => [w(t.$slots, n, h(u(e || {})))])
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
un = ".q-item--clickable", dn = "a[href], button, input, select, textarea, [tabindex='0']", er = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Menu",
	setup(e, { expose: t }) {
		let n = ee(), { proxy: r } = l(), i = S(null), a = S();
		x("_q_li_", a);
		let o = (...e) => e.some((e) => ![
			void 0,
			null,
			!1
		].includes(n[e])), s = q(() => f({
			role: a.value,
			offset: o("anchor", "self", "cover", "touch-position", "touchPosition") ? void 0 : [0, 4],
			transitionShow: "shadcn-menu",
			transitionHide: "shadcn-menu",
			transitionDuration: 100,
			class: W,
			"data-slot": "popover",
			"data-menu": "",
			onBeforeShow: c,
			onKeydown: u,
			onPointermove: d
		}, n));
		async function c() {
			await p();
			let e = [...i.value?.contentEl?.querySelectorAll(dn) ?? []];
			a.value = e.length && e.every((e) => e.matches(un)) ? "menu" : void 0;
		}
		function u(e) {
			let { currentTarget: t, target: n, key: a } = e;
			if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || n !== t && !n.matches(un)) return;
			let o = getComputedStyle(t).direction === "rtl", s = [...t.querySelectorAll(un)].filter((e) => e.getClientRects().length), c = s.indexOf(n);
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
			let t = document.activeElement, n = e.target.closest(un);
			n && n !== t && e.pointerType !== "touch" && (t === e.currentTarget || e.currentTarget.contains(t) && t.matches(un)) && n.focus({ preventScroll: !0 });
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
				default: j(() => [w(e.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
}),
// src/number/Number.vue
tr = [
	"aria-label",
	"aria-disabled",
	"onPointerdown",
	"onClick"
], nr = {
	class: "sk:size-3",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, rr = ["d"], ir = 400, ar = 60, or = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		}], s = S(null), c = (e) => e == null || e === "" ? NaN : Number(e), l = q(() => {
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
			nativeEl: q(() => s.value?.nativeEl)
		}), (t, c) => (b(), J(ln, f({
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
			fn: j((e) => [w(t.$slots, n, h(u(e || {})))])
		})), e.type === "number" && !e.hideControls ? {
			name: "indicator",
			fn: j(() => [a("span", {
				"data-slot": "number-controls",
				class: "sk:-mr-1 sk:flex sk:shrink-0 sk:flex-col",
				onMousedown: c[0] ||= N(() => {}, ["prevent"])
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
						d(t) && (p = setTimeout(r, ar));
					};
					p = setTimeout(r, ir);
				}(e, t),
				onLostpointercapture: y,
				onClick: (e) => function(e, t) {
					if (v && e.detail !== 0) return;
					g = d(t);
					let n = s.value?.getNativeElement(), r = g && document.activeElement !== n;
					y(), r && n.dispatchEvent(new FocusEvent("blur"));
				}(e, t)
			}, [(b(), i("svg", nr, [a("path", { d: o }, null, 8, rr)]))], 42, tr)), 64))], 32)]),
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
// src/radio/Radio.vue
sr = [
	"aria-disabled",
	"aria-required",
	"aria-invalid",
	"aria-describedby"
], cr = [
	"aria-checked",
	"aria-disabled",
	"data-state",
	"data-disabled",
	"tabindex",
	"onClick",
	"onKeydown",
	"onKeyup"
], lr = {
	key: 0,
	"data-slot": "radio-group-indicator",
	class: "sk:size-1/2 sk:rounded-full sk:bg-current"
}, ur = ["name", "value"], dr = { class: "q-radio__label sk:min-w-0 sk:text-sm sk:font-medium sk:empty:hidden" }, ei = ["id"], ti = "sk:border-primary sk:bg-primary sk:text-primary-foreground", ni = {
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
		}, c = S(null), l = te(), u = (e, t, n) => typeof t == "function" ? t(e) : e[t ?? n], d = q(() => n.options.map((e) => {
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
					return t ? i ? `sk:border-transparent bg-${e} text-white` : ti : i && r ? `sk:border-current text-${e}` : ["sk:dark:bg-input/30", n.error ? "sk:border-destructive" : "sk:border-input"];
				}(e.color ?? n.color, r, e.keepColor ?? n.keepColor),
				size: i && (o[i] ?? `calc(${i} / 2)`)
			};
		})), p = q(() => {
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
				onClick: N((t) => h(e), ["stop"]),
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
				}(e, o), n[0] ||= M(N(() => {}, ["prevent", "stop"]), ["enter", "space"])],
				onKeyup: M(N((t) => h(e), ["stop"]), ["enter", "space"])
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
				}, [e.checked ? (b(), i("span", lr)) : Y("", !0)], 6)),
				e.name && e.checked && !e.disable ? (b(), i("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: e.value
				}, null, 8, ur)) : Y("", !0),
				a("span", dr, [t.$slots[`label-${o}`] ? w(t.$slots, `label-${o}`, f({ ref_for: !0 }, e.option), void 0, void 0, 0) : w(t.$slots, "label", f({ ref_for: !0 }, e.option), () => [s(D(e.label), 1)], void 0, 1)])
			], 42, cr))), 128)), e.error && e.errorMessage ? (b(), i("div", {
				key: 0,
				id: k(l),
				role: "alert",
				class: "sk:basis-full sk:text-sm sk:text-destructive"
			}, D(e.errorMessage), 9, ei)) : Y("", !0)], 42, sr);
		};
	}
},
// src/select/Select.vue
ri = [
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
], ii = {
	key: 0,
	class: "sk:flex sk:flex-wrap sk:gap-1 sk:py-1"
}, ai = {
	key: 1,
	class: "sk:truncate"
}, oi = {
	key: 2,
	class: "sk:truncate sk:text-muted-foreground"
}, si = [
	"name",
	"value",
	"disabled"
], ci = [
	"id",
	"aria-label",
	"aria-multiselectable"
], li = [
	"id",
	"aria-selected",
	"aria-disabled",
	"onMousemove",
	"onClick"
], ui = {
	key: 0,
	class: "sk:absolute sk:right-2 sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, di = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Select",
	props: {
		...Q,
		...$,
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
		let r = e, l = n, d = ee(), _ = q(() => {
			let { class: e, style: t, ...n } = d;
			return n;
		}), y = S(null), x = S(null), E = S(!1), O = S(-1), M = te(), P = ne(), F = q(() => Object.keys(P).filter((e) => e !== "default")), I = q(() => r.for || M), L = te(), R = (e) => typeof e == "object" && e ? e.value : e, z = (e) => String((typeof e == "object" && e ? e.label : e) ?? ""), B = (e) => !!e?.disable, V = q(() => r.multiple ? Array.isArray(r.modelValue) ? r.modelValue : [] : r.modelValue === null || r.modelValue === void 0 ? [] : [r.modelValue]), H = q(() => new Set(V.value.map(R))), ie = q(() => String(r.displayValue ?? V.value.map(z).join(", "))), U = q(() => !r.disable && !r.readonly);
		function G() {
			U.value && !E.value && r.options.length && (O.value = r.options.findIndex((e) => H.value.has(R(e))), E.value = !0);
		}
		function K() {
			E.value = !1;
		}
		A(E, (e) => l(e ? "popup-show" : "popup-hide")), A([E, O], async () => {
			await p(), E.value && x.value?.children[O.value]?.scrollIntoView({ block: "nearest" });
		}), A(() => r.options.length, (e) => {
			e || K(), O.value >= e && (O.value = -1);
		});
		function ae(e) {
			if (B(e)) return;
			let t = H.value.has(R(e));
			r.multiple ? l("update:modelValue", t ? oe(e) : [...V.value, e]) : (t || l("update:modelValue", e), K());
		}
		function oe(e) {
			return V.value.filter((t) => R(t) !== R(e));
		}
		function se() {
			l("update:modelValue", null), l("clear", r.modelValue), y.value?.focus();
		}
		function ce(e) {
			e.target.closest("[data-slot=input-addon], [data-slot=input-clear], [data-slot=chip-remove]") || (y.value?.focus(), E.value ? K() : G());
		}
		function le(e, t) {
			for (let n = e; n >= 0 && n < r.options.length; n += t) if (!B(r.options[n])) {
				O.value = n;
				return;
			}
		}
		let X = "", ue;
		function de(e) {
			if (!U.value || e.ctrlKey || e.metaKey) return;
			let t = r.options.length - 1;
			if (e.key === "Tab") return K();
			if (e.key === "ArrowDown") E.value && !e.altKey ? le(O.value + 1, 1) : G();
			else if (e.key === "ArrowUp") E.value ? e.altKey ? K() : le(O.value < 0 ? t : O.value - 1, -1) : G();
			else if (e.key === "Home" && E.value) le(0, 1);
			else if (e.key === "End" && E.value) le(t, -1);
			else if (e.key === "Enter" || e.key === " " && !X) E.value ? O.value >= 0 && ae(r.options[O.value]) : G();
			else if (e.key.length === 1 && !e.altKey) {
				let t = e.key;
				clearTimeout(ue), ue = setTimeout(() => X = "", 500), X += t.toLocaleLowerCase();
				let n = (e) => !B(e) && z(e).toLocaleLowerCase().startsWith(X), i = X.length === 1 ? O.value + 1 : Math.max(O.value, 0), a = r.options.findIndex((e, t) => t >= i && n(e));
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
			return b(), J(an, f(k(rt)(r), {
				for: I.value,
				"control-id": I.value,
				"show-clear": e.clearable && V.value.length > 0 && U.value,
				class: k(d).class,
				style: k(d).style,
				onClear: se,
				onBoxClick: ce
			}), o({
				control: j(() => [a("div", f({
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
					class: ["sk:flex sk:min-h-5 sk:min-w-8 sk:flex-1 sk:items-center sk:outline-none sk:select-none", U.value && "sk:cursor-pointer"],
					onKeydown: de
				}), [e.useChips && V.value.length ? (b(), i("span", ii, [(b(!0), i(re, null, C(V.value, (t) => (b(), i("span", {
					key: R(t),
					class: "sk:inline-flex sk:items-center sk:gap-1 sk:rounded-sm sk:bg-secondary sk:px-1.5 sk:py-0.5 sk:text-xs sk:font-medium sk:text-secondary-foreground"
				}, [a("span", null, D(z(t)), 1), U.value ? (b(), J(p, {
					key: 0,
					name: "cancel",
					"data-slot": "chip-remove",
					class: "sk:cursor-pointer sk:opacity-60 sk:hover:opacity-100",
					onClick: (n) => l("update:modelValue", e.multiple ? oe(t) : null)
				}, null, 8, ["onClick"])) : Y("", !0)]))), 128))])) : ie.value ? (b(), i("span", ai, D(ie.value), 1)) : e.placeholder ? (b(), i("span", oi, D(e.placeholder), 1)) : Y("", !0)], 16, ri), e.name ? (b(), i("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: ie.value,
					disabled: t.disable
				}, null, 8, si)) : Y("", !0)]),
				default: j(() => [w(t.$slots, "default"), c(v, {
					modelValue: E.value,
					"onUpdate:modelValue": n[1] ||= (e) => E.value = e,
					fit: "",
					"no-parent-event": "",
					"no-focus": "",
					"no-refocus": "",
					offset: [0, 4],
					"transition-duration": 100,
					"data-slot": "popover",
					class: m([k(W), e.popupContentClass]),
					style: g(e.popupContentStyle)
				}, {
					default: j(() => [a("div", {
						id: k(L),
						ref_key: "list",
						ref: x,
						role: "listbox",
						"aria-label": t.label,
						"aria-multiselectable": e.multiple || void 0,
						onMousedown: n[0] ||= N(() => {}, ["prevent"])
					}, [(b(!0), i(re, null, C(e.options, (e, t) => (b(), i("div", {
						id: `${k(L)}-${t}`,
						key: R(e),
						role: "option",
						"aria-selected": H.value.has(R(e)),
						"aria-disabled": B(e) || void 0,
						class: m([
							"sk:relative sk:flex sk:min-h-7 sk:cursor-default sk:items-center sk:rounded-md sk:py-1 sk:pr-8 sk:pl-1.5 sk:select-none",
							B(e) && "sk:opacity-50",
							t === O.value && "sk:bg-accent sk:text-accent-foreground"
						]),
						onMousemove: (n) => B(e) || (O.value = t),
						onClick: (t) => ae(e)
					}, [s(D(z(e)) + " ", 1), H.value.has(R(e)) ? (b(), i("svg", ui, [...n[3] ||= [a("path", { d: "M20 6 9 17l-5-5" }, null, -1)]])) : Y("", !0)], 42, li))), 128))], 40, ci)]),
					_: 1
				}, 8, [
					"modelValue",
					"class",
					"style"
				])]),
				_: 2
			}, [e.hideDropdownIcon ? void 0 : {
				name: "indicator",
				fn: j(() => [e.dropdownIcon ? (b(), J(p, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-lg sk:text-muted-foreground",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (b(), i("svg", {
					key: 1,
					class: m(["sk:size-4 sk:shrink-0 sk:text-muted-foreground", U.value && "sk:cursor-pointer"]),
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"aria-hidden": "true"
				}, [...n[2] ||= [a("path", { d: "m6 9 6 6 6-6" }, null, -1)]], 2))]),
				key: "0"
			}, C(F.value, (e) => ({
				name: e,
				fn: j((n) => [w(t.$slots, e, h(u(n || {})))])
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
], na = ["name", "value"], ra = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, ia = {
	key: 1,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, aa = ["id"], oa = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, c = ee(), l = q(() => {
			let { id: e, class: t, style: n, ...r } = c;
			return r;
		}), u = te(), d = S(null), p = q(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), h = q(() => r.val !== void 0 && Array.isArray(r.modelValue)), _ = q(() => h.value ? p.value > -1 : r.modelValue === r.trueValue), v = q(() => h.value ? p.value === -1 : r.modelValue === r.falseValue), y = q(() => _.value ? "checked" : v.value ? "unchecked" : "indeterminate"), x = q(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[y.value] || r.icon), C = {
			xs: "30px",
			sm: "35px",
			md: "40px",
			lg: "50px",
			xl: "60px"
		}, E = q(() => `calc(${C[r.size] ?? (r.size || C.md)} * 0.4)`), O = q(() => r.color && r.color !== "primary" ? r.color : null), ne = q(() => _.value ? O.value ? `bg-${O.value}` : "sk:bg-primary" : "sk:bg-input sk:dark:bg-input/80"), A = q(() => _.value ? O.value ? `sk:bg-white text-${O.value}` : "sk:bg-background sk:text-primary sk:dark:bg-primary-foreground" : r.keepColor && O.value ? `bg-${O.value} text-white` : r.keepColor && r.color ? "sk:bg-primary sk:text-primary-foreground" : "sk:bg-background sk:text-muted-foreground sk:dark:bg-foreground sk:dark:text-background"), j = q(() => ({
			checked: "sk:translate-x-[calc(100%-2px)] sk:rtl:translate-x-[calc(2px-100%)]",
			unchecked: "sk:translate-x-0",
			indeterminate: "sk:translate-x-[calc(50%-1px)] sk:rtl:translate-x-[calc(1px-50%)]"
		})[y.value]);
		function P(e) {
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
			toggle: P,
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
				onClick: N(P, ["stop", "prevent"]),
				onKeydown: n[0] ||= M(N(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: M(N(P, ["stop", "prevent"]), ["enter", "space"])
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
						ne.value
					])
				}, [a("span", {
					"data-slot": "switch-thumb",
					class: m([
						"sk:pointer-events-none sk:flex sk:size-[1em] sk:items-center sk:justify-center sk:rounded-full",
						"sk:transition-transform",
						A.value,
						j.value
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
				}, null, 8, na)) : Y("", !0),
				a("span", ra, [s(D(e.label), 1), w(t.$slots, "default")]),
				e.required ? (b(), i("span", ia, "*")) : Y("", !0)
			], 16, ta), e.error && e.errorMessage ? (b(), i("span", {
				key: 0,
				id: k(u),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, D(e.errorMessage), 9, aa)) : Y("", !0)], 14, ea);
		};
	}
}),
// src/slider/Slider.vue
sa = [
	"role",
	"data-disabled",
	"data-orientation"
], ca = [
	"tabindex",
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], la = ["onKeydown"], ua = ["name", "value"], da = 2, eo = 4, to = "var(--slider-thumb) / 2", no = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, s = ee(), c = (e) => Object.fromEntries(Object.entries(s).filter(([t]) => (!r.range && ![
			"id",
			"class",
			"style"
		].includes(t) && !/^on[A-Z]/.test(t)) === e)), u = l().appContext.config.globalProperties.$q.lang, d = (e, t, n) => Math.max(t, Math.min(n, e)), h = (e, t) => e == null || e === "" || !Number.isFinite(Number(e)) ? t : Number(e);
		function v(e) {
			let [t, n] = String(e).split("e");
			return d((t.split(".")[1] || "").length - (Number(n) || 0), 0, 100);
		}
		let y = q(() => h(r.min, 0)), x = q(() => h(r.max, 100)), w = q(() => h(r.step, 1)), T = q(() => Math.max(y.value, h(r.innerMin, y.value))), E = q(() => Math.min(x.value, h(r.innerMax, x.value))), O = q(() => !r.disable && !r.readonly && T.value < E.value), te = q(() => r.range && (r.dragRange || r.dragOnlyRange)), ne = q(() => O.value ? r.tabindex || 0 : -1), j = q(() => r.vertical ? r.reverse : r.reverse !== (u.rtl === !0)), M = q(() => (r.vertical ? ["top", "bottom"] : ["left", "right"])[Number(j.value)]), P = q(() => (r.vertical ? ["bottom", "top"] : ["right", "left"])[Number(j.value)]);
		function F(e) {
			return w.value === 0 ? e : Number.parseFloat(e.toFixed(Math.max(v(w.value), v(T.value))));
		}
		function I(e) {
			return x.value === y.value ? 0 : (e - y.value) / (x.value - y.value);
		}
		function L(e) {
			let t = y.value + e * (x.value - y.value);
			return w.value > 0 && (t = T.value + Math.round((t - T.value) / w.value) * w.value), d(F(t), T.value, E.value);
		}
		let R = q(() => {
			let e = E.value - T.value, t = d(h(r.minRange, 0), 0, e);
			return {
				min: t,
				max: d(h(r.maxRange, e), t, e)
			};
		});
		function z(e, t) {
			return r.range ? e === 0 ? [Math.max(T.value, t - R.value.max), t - R.value.min] : [t + R.value.min, Math.min(E.value, t + R.value.max)] : [T.value, E.value];
		}
		let B = q(() => (r.range ? [r.modelValue?.min, r.modelValue?.max] : [r.modelValue]).map((e) => h(e, null))), V = q(() => B.value.includes(null)), H = (e) => e.join("|"), ie = q(() => B.value.map(String).join("|"));
		function U([e, t]) {
			let n = d(e ?? T.value, T.value, E.value);
			if (!r.range) return [n];
			let i = d(t ?? E.value, T.value, E.value);
			return (r.minRange !== void 0 || r.maxRange !== void 0) && (i = d(i, n + R.value.min, n + R.value.max)) > E.value && (i = E.value, n = i - R.value.min), [n, i];
		}
		let W = S(U(B.value)), G = ie.value, K = [], ae = null;
		function J() {
			clearTimeout(ae), K = [], G = ie.value, W.value = U(B.value);
		}
		function oe() {
			return Q !== null || ce !== null;
		}
		A(ie, (e) => {
			clearTimeout(ae);
			let t = K.indexOf(e);
			K = t < 0 ? [] : K.slice(t + 1), K.length === 0 ? oe() || J() : ae = setTimeout(() => {
				K = [], oe() || J();
			}, 2e3);
		}), A([
			T,
			E,
			R
		], () => {
			W.value = U(K.length || oe() ? W.value : B.value);
		}), _(() => clearTimeout(ae));
		let se = () => r.range ? {
			min: W.value[0],
			max: W.value[1]
		} : W.value[0], ce = null;
		function le() {
			ce ??= G;
		}
		function X() {
			let e = H(W.value);
			e !== G && (G = e, K.push(e), o("update:modelValue", se()));
		}
		function ue() {
			if (ce === null || Q) return;
			let e = se(), t = ce !== H(W.value);
			ce = null, K.length === 0 && J(), t && o("change", e);
		}
		let de = S(null), et = S([]), tt = S(null), nt = S(null), Z = S(null), Q = null, $ = null, rt = q(() => nt.value ?? W.value.map(I));
		function it(e) {
			let t = de.value.getBoundingClientRect(), n = et.value[0].getBoundingClientRect(), [i, a] = r.vertical ? [e.clientY - t.top - n.height / 2, t.height - n.height] : [e.clientX - t.left - n.width / 2, t.width - n.width], o = a > 0 ? d(i / a, 0, 1) : 0, s = [I(T.value), I(E.value)];
			return {
				ratio: d(j.value ? 1 - o : o, ...s),
				sensitivity: n.width / 2 / a
			};
		}
		function at({ ratio: e, sensitivity: t }) {
			if (!r.range) return 0;
			if (r.dragOnlyRange) return da;
			let [n, i] = W.value.map(I);
			return e < n + t ? 0 : e >= i - t ? 1 : r.dragRange ? da : +(i - e < e - n);
		}
		function ot(e) {
			let t = it(e);
			le(), Q = {
				pointerId: e.pointerId,
				index: at(t),
				ratio: t.ratio,
				values: [...W.value]
			}, de.value.setPointerCapture?.(e.pointerId), o("pan", "start");
		}
		function st(e) {
			let { ratio: t } = it(e), n = Q.index, i;
			if (n === da) {
				let e = Q.values[1] - Q.values[0], n = L(t) - L(Q.ratio), r = F(d(Q.values[0] + n, T.value, E.value - e));
				W.value = [r, F(r + e)];
				let [a, o] = Q.values.map(I), s = d(t - Q.ratio, I(T.value) - a, I(E.value) - o);
				i = [a + s, o + s];
			} else {
				let e = Q.values[1 - n];
				r.range && R.value.min === 0 && (n === 0 && t > I(e) ? n = 1 : n === 1 && t < I(e) && (n = 0));
				let a = z(n, e), o = d(L(t), ...a), s = d(t, ...a.map(I));
				W.value = r.range ? n === 0 ? [o, e] : [e, o] : [o], i = W.value.map((e, t) => t === n ? s : I(e));
			}
			nt.value = r.snap && w.value > 0 ? W.value.map(I) : i, Z.value !== n && (Z.value = n, (n === da ? tt.value : et.value[n])?.focus({ preventScroll: !0 })), X();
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
				if (Math.abs(t) < eo) return;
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
			Number.isFinite(n) && j.value !== r.vertical && (n = -n);
			let i = n * (w.value || 1), a = (e, t, n) => d(Number.isFinite(i) ? F(e + i) : i, t, n), [o, s] = W.value;
			if (t === da) {
				let e = a(o, T.value, E.value - (s - o));
				W.value = [e, F(e + s - o)];
			} else {
				let e = a(W.value[t], ...z(t, W.value[1 - t]));
				W.value = W.value.map((n, r) => r === t ? e : n);
			}
			X();
		}
		function nn(e) {
			e.key in en && ue();
		}
		let rn = (e) => `${e} * (100% - var(--slider-thumb)) + ${to}`;
		function an(e, t) {
			let n = e <= 0 ? "0px" : rn(e), i = t >= 1 ? "100%" : rn(t);
			return {
				[M.value]: `calc(${n})`,
				[r.vertical ? "height" : "width"]: `calc(${i} - (${n}))`
			};
		}
		let on = q(() => r.innerTrackColor !== "transparent" && (r.innerTrackColor || T.value > y.value || E.value < x.value)), sn = q(() => an(I(T.value), I(E.value))), cn = q(() => r.range ? an(...rt.value) : an(I(T.value), rt.value[0])), ln = q(() => {
			let e = r.selectionColor || r.color;
			return e && e !== "primary" ? `sk:bg-current text-${e}` : "sk:bg-primary";
		}), un = q(() => {
			let e = h(r.markers === !0 ? null : r.markers, 0) || w.value || 1, [t, n] = [I(T.value), I(E.value)], i = `calc(${e / (E.value - T.value || 1)} * (100% - 2px))`, [a, o] = r.vertical ? [`100% ${i}`, "100% 2px"] : [`${i} 100%`, "2px 100%"];
			return {
				[M.value]: `calc(${rn(t)} - 1px)`,
				[r.vertical ? "height" : "width"]: `calc(${n - t} * (100% - var(--slider-thumb)) + 2px)`,
				backgroundImage: `linear-gradient(to ${P.value}, currentColor 2px, transparent 2px), linear-gradient(currentColor, currentColor)`,
				backgroundPosition: `${M.value}, ${P.value}`,
				backgroundRepeat: "repeat, no-repeat",
				backgroundSize: `${a}, ${o}`
			};
		}), dn = q(() => r.vertical ? `sk:inset-y-0 sk:flex sk:items-center ${r.switchLabelSide ? "sk:end-full sk:me-2" : "sk:start-full sk:ms-2"}` : `sk:inset-x-0 sk:flex sk:justify-center ${r.switchLabelSide ? "sk:top-full sk:mt-1.5" : "sk:bottom-full sk:mb-1.5"}`), er = q(() => W.value.map((e, t) => {
			let n = r.range ? ["left", "right"][t] : "", i = (e) => r[n + e] ?? r[e[0].toLowerCase() + e.slice(1)], a = i("ThumbColor") || r.color, o = i("LabelColor") || a, c = i("LabelTextColor"), l = r.range ? r[`${n}LabelValue`] : r.labelValue, d = z(t, W.value[1 - t]), f = o && o !== "primary";
			return {
				label: l ?? e,
				thumbClass: a && a !== "primary" ? `sk:border-current text-${a}` : "sk:border-ring",
				labelClass: [f ? `bg-${o}` : "sk:bg-primary", c ? `text-${c}` : f ? "text-white" : "sk:text-primary-foreground"],
				aria: {
					role: "slider",
					tabindex: ne.value,
					"aria-label": r.range ? r[`${n}ThumbAriaLabel`] || u.label[t === 0 ? "minimum" : "maximum"] : s["aria-labelledby"] ? void 0 : "Slider",
					"aria-valuemin": d[0],
					"aria-valuemax": d[1],
					"aria-valuenow": e,
					"aria-valuetext": l ?? (B.value[t] === null ? u.label.noValue : void 0),
					...tr.value
				}
			};
		})), tr = q(() => ({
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
			onMousedown: n[2] ||= N(() => {}, ["stop"]),
			onTouchstartPassive: n[3] ||= N(() => {}, ["stop"])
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
			onMousedown: n[1] ||= N(() => {}, ["prevent"]),
			onPointerdown: lt,
			onPointermove: ut,
			onPointerup: dt,
			onPointercancel: ct,
			onLostpointercapture: N(ct, ["self"])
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
				e.selectionColor !== "transparent" && (!V.value || nt.value) ? (b(), i("div", {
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
			te.value ? (b(), i("div", f({
				key: 0,
				ref_key: "rangeHandle",
				ref: tt,
				"data-slot": "slider-range-handle",
				role: "slider",
				tabindex: ne.value,
				"aria-label": k(u).label.range,
				"aria-valuemin": T.value,
				"aria-valuemax": E.value,
				"aria-valuenow": W.value[0],
				"aria-valuetext": `${er.value[0].label}–${er.value[1].label}`
			}, tr.value, {
				class: ["sk:absolute sk:rounded-full sk:outline-none sk:ring-ring/50 sk:focus-visible:ring-3", e.vertical ? "sk:w-1" : "sk:h-1"],
				style: cn.value,
				onKeydown: n[0] ||= (e) => tn(e, da),
				onKeyup: nn,
				onBlur: ue
			}), null, 16, ca)) : Y("", !0),
			(b(!0), i(re, null, C(er.value, (t, n) => (b(), i("div", f({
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
					(Z.value === n || Z.value === da) && "sk:ring-3",
					Z.value === n && "sk:z-1",
					V.value && !nt.value && "sk:not-focus-visible:not-group-hover/slider:opacity-0",
					t.thumbClass
				],
				style: { [M.value]: `calc(${rt.value[n]} * (100% - var(--slider-thumb)))` },
				onKeydown: (e) => tn(e, n),
				onKeyup: nn,
				onBlur: ue
			}), [e.label || e.labelAlways ? (b(), i("div", {
				key: 0,
				"data-slot": "slider-label",
				class: m([
					"sk:pointer-events-none sk:absolute sk:transition-opacity",
					dn.value,
					!e.labelAlways && Z.value !== n && Z.value !== da && "sk:not-group-hover/slider:not-group-focus-visible/thumb:opacity-0"
				]),
				"aria-hidden": "true"
			}, [a("span", {
				class: m(["sk:rounded-md sk:px-1.5 sk:py-0.5 sk:text-xs sk:whitespace-nowrap", t.labelClass]),
				style: g(function(e) {
					if (r.vertical) return;
					let t = j.value ? 1 - e : e;
					return { transform: `translateX(calc(${t - .5} * var(--slider-thumb) + ${50 - 100 * t}%))` };
				}(rt.value[n]))
			}, D(t.label), 7)], 2)) : Y("", !0)], 16, la))), 128)),
			e.name && !e.disable ? (b(), i("input", {
				key: 1,
				type: "hidden",
				name: e.name,
				value: H(B.value)
			}, null, 8, ua)) : Y("", !0)
		], 38)], 16, sa));
	}
}),
// src/slider/index.mjs
ro = [
	"markerLabels",
	"trackImg",
	"innerTrackImg",
	"selectionImg",
	"thumbPath"
], io = ["marker-label", "marker-label-group"], ao = (e) => e != null && e !== !1, oo = (e) => e.replace(/-(\w)/g, (e, t) => t.toUpperCase());
function so(e, t) {
	return {
		inheritAttrs: !1,
		setup(n, { attrs: r, slots: i }) {
			return () => Object.entries(r).some(([e, t]) => ro.includes(oo(e)) && ao(t)) || io.some((e) => e in i) ? d(T(e), r, i) : d(no, {
				...r,
				range: t
			});
		}
	};
}
var co = so("q-slider", !1), lo = so("q-range", !0),
// src/tabs/Tab.vue
uo = {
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
				default: j(() => [w(t.$slots, "default")]),
				_: 3
			}, 8, ["ripple"]);
		};
	}
},
// src/tabs/Tabs.vue
es = {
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
		let t = e, n = q(() => t.switchIndicator || t.narrowIndicator || t.indicatorColor && t.indicatorColor !== "transparent"), r = q(() => t.variant || (n.value ? "line" : "default"));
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
				default: j(() => [w(t.$slots, "default")]),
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
// src/tooltip/Tooltip.vue
ts = 10, ns = {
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
					], l = (n[o] - n[r]) / t[s] || 1, u = Math.min(ts * l, (n[o] - n[r]) / 2), d = (i[r] + i[o]) / 2, f = Math.min(Math.max(d, n[r] + u), n[o] - u);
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
		}), A(r, (e) => {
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
				default: j(() => [a("span", {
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
export { U as Button, n as Card, r as CardActions, oe as CardSection, nt as Checkbox, Z as Dialog, t as DropdownButton, ln as Input, er as Menu, or as Number, ni as Radio, lo as Range, di as Select, co as Slider, oa as Switch, uo as Tab, es as Tabs, ns as Tooltip };

//# sourceMappingURL=index.js.map
