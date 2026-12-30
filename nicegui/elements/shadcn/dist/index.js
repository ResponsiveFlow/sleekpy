import { Fragment as re, computed as J, createBlock as X, createCommentVNode as $, createElementBlock as i, createElementVNode as a, createSlots as o, createTextVNode as s, createVNode as c, guardReactiveProps as l, mergeProps as u, nextTick as d, normalizeClass as f, normalizeProps as p, normalizeStyle as m, onMounted as h, openBlock as g, ref as _, renderList as v, renderSlot as y, resolveComponent as b, resolveDynamicComponent as x, toDisplayString as S, unref as C, useAttrs as w, useId as T, useSlots as E, watch as D, withCtx as O, withKeys as k, withModifiers as A } from "vue";
// src/button/variants.mjs
var j = "sk:inline-flex sk:items-center sk:justify-center sk:gap-2 sk:shrink-0 sk:relative sk:align-middle sk:text-sm sk:font-medium sk:whitespace-nowrap sk:transition-all sk:outline-none sk:cursor-pointer sk:select-none sk:active:not-data-disabled:not-aria-[haspopup]:translate-y-px sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50 sk:data-disabled:opacity-50! sk:data-disabled:cursor-not-allowed", M = {
	default: "sk:bg-primary sk:text-primary-foreground sk:not-data-disabled:hover:bg-primary/90",
	destructive: "sk:bg-destructive sk:text-white sk:not-data-disabled:hover:bg-destructive/90 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40 sk:dark:bg-destructive/60",
	outline: "sk:border sk:border-border sk:bg-background sk:text-foreground sk:shadow-xs sk:not-data-disabled:hover:bg-accent sk:not-data-disabled:hover:text-accent-foreground sk:dark:bg-input/30 sk:dark:border-input sk:dark:not-data-disabled:hover:bg-input/50",
	secondary: "sk:bg-secondary sk:text-secondary-foreground sk:not-data-disabled:hover:bg-secondary/80",
	ghost: "sk:not-data-disabled:hover:bg-accent sk:not-data-disabled:hover:text-accent-foreground sk:dark:not-data-disabled:hover:bg-accent/50",
	link: "sk:text-primary sk:underline-offset-4 sk:not-data-disabled:hover:underline"
}, N = "sk:not-data-disabled:hover:brightness-90", P = "sk:border sk:border-current sk:not-data-disabled:hover:bg-current/10", F = "sk:not-data-disabled:hover:bg-current/10", I = {
	xs: "sk:min-h-6 sk:min-w-6 sk:gap-1 sk:px-2 sk:text-xs",
	sm: "sk:min-h-8 sk:min-w-8 sk:gap-1.5 sk:px-3",
	default: "sk:min-h-9 sk:min-w-9 sk:px-4 sk:py-2",
	lg: "sk:min-h-10 sk:min-w-10 sk:px-6"
}, ee = {
	xs: "sk:min-h-6 sk:min-w-6 sk:p-0.5 sk:text-xs",
	sm: "sk:min-h-8 sk:min-w-8 sk:p-1",
	default: "sk:min-h-9 sk:min-w-9 sk:p-1",
	lg: "sk:min-h-10 sk:min-w-10 sk:p-1"
}, te = {
	md: "default",
	xl: "lg"
}, L = {
	lg: "default",
	default: "sm",
	sm: "xs",
	xs: "xs"
},
// src/button/Button.vue
R = { key: 2 }, z = {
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
		let n = e, r = _(null);
		t({
			click: () => r.value?.click(),
			focus: () => r.value?.focus(),
			blur: () => r.value?.blur()
		});
		let o = J(() => n.tag === "a" || n.href !== void 0), s = J(() => n.disable || n.loading), c = J(() => n.label !== void 0 && n.label !== null && n.label !== ""), l = J(() => o.value ? {
			href: s.value ? void 0 : n.href,
			target: n.target,
			role: n.href === void 0 ? "button" : void 0,
			tabindex: s.value ? -1 : 0,
			"aria-disabled": s.value || void 0
		} : {
			type: n.type,
			disabled: s.value
		}), d = J(() => n.variant ? n.variant in M ? n.variant : "default" : n.flat ? "ghost" : n.outline ? "outline" : "default"), f = J(() => {
			let e = n.textColor ? ` text-${n.textColor}` : "";
			return n.color && n.color !== "primary" ? d.value === "outline" ? `${P} text-${n.textColor || n.color}` : ["ghost", "link"].includes(d.value) ? `${F} text-${n.textColor || n.color}` : `${N} bg-${n.color} text-${n.textColor || "white"}` : !n.color && d.value === "default" && !n.variant ? N + e : M[d.value] + e;
		}), p = J(() => {
			if (!n.size) return "default";
			let e = n.size.replace(/^icon-/, "").replace(/^icon$/, "default"), t = te[e] || e;
			return t in I ? t : null;
		}), m = J(() => n.size?.startsWith("icon") || n.round || n.icon && !c.value && !n.iconRight), h = J(() => {
			if (n.fab) return "sk:min-h-14 sk:min-w-14 sk:p-4 sk:shadow-lg";
			if (n.fabMini) return "sk:min-h-10 sk:min-w-10 sk:p-2 sk:shadow-lg";
			if (!p.value) return m.value ? "sk:p-[0.4em]" : "sk:px-[1em] sk:py-[0.4em]";
			let e = n.dense ? L[p.value] : p.value;
			return (m.value ? ee : I)[e];
		}), v = J(() => n.round || n.rounded || n.fab || n.fabMini ? "sk:rounded-full" : n.square ? "sk:rounded-none" : "sk:rounded-md"), w = {
			left: "sk:justify-start",
			right: "sk:justify-end",
			between: "sk:justify-between",
			around: "sk:justify-around",
			evenly: "sk:justify-evenly"
		}, T = {
			none: "0",
			xs: "4px",
			sm: "8px",
			md: "16px",
			lg: "24px",
			xl: "32px"
		}, E = J(() => ({
			fontSize: p.value ? void 0 : n.size,
			...n.padding && {
				padding: n.padding.split(/\s+/).map((e) => T[e] || e).join(" "),
				minWidth: "0",
				minHeight: "0"
			}
		}));
		function D(e) {
			s.value && (e.preventDefault(), e.stopImmediatePropagation());
		}
		return (t, n) => {
			let m = b("q-icon");
			return g(), X(x(o.value ? "a" : "button"), u({
				ref_key: "root",
				ref: r,
				"data-slot": "button",
				"data-variant": d.value,
				"data-size": p.value || e.size,
				"data-disabled": s.value ? "" : void 0,
				"aria-busy": e.loading || void 0
			}, l.value, {
				class: [
					C(j),
					h.value,
					f.value,
					v.value,
					w[e.align],
					e.stack && "sk:flex-col"
				],
				style: E.value,
				onClickCapture: D
			}), {
				default: O(() => [
					e.loading ? y(t.$slots, "loading", {}, () => [n[0] ||= a("svg", {
						class: "sk:size-4 sk:animate-spin",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2"
					}, [a("path", {
						d: "M21 12a9 9 0 1 1-6.219-8.56",
						"stroke-linecap": "round"
					})], -1)], void 0, 0) : $("", !0),
					e.icon && !e.loading ? (g(), X(m, {
						key: 1,
						name: e.icon,
						class: "sk:text-[1.3em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : $("", !0),
					c.value ? (g(), i("span", R, S(e.label), 1)) : $("", !0),
					e.iconRight ? (g(), X(m, {
						key: 3,
						name: e.iconRight,
						class: "sk:text-[1.3em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : $("", !0),
					y(t.$slots, "default")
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
ne = "sk:min-w-32 sk:rounded-md sk:border sk:border-border sk:bg-popover sk:p-1 sk:text-sm sk:text-popover-foreground sk:shadow-md",
// src/button/DropdownButton.vue
B = ["id"], V = {
	key: 1,
	class: "sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"aria-hidden": "true"
}, H = {
	key: 1,
	class: "sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"aria-hidden": "true"
}, e = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, s = w(), l = _(r.modelValue);
		D(() => r.modelValue, (e) => l.value = e);
		let d = [
			"variant",
			"color",
			"size",
			"flat",
			"outline",
			"dense",
			"square",
			"rounded"
		], p = ["textColor", "text-color"], h = J(() => Object.fromEntries(Object.entries(s).filter(([e]) => [...d, ...p].includes(e)))), v = J(() => {
			let { id: e, class: t, style: n, ...r } = s;
			return r;
		}), x = J(() => ({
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
			class: [ne, r.contentClass],
			style: r.contentStyle
		}));
		function S(e) {
			o("show", e), o("update:modelValue", !0);
		}
		function T(e) {
			o("hide", e), o("update:modelValue", !1);
		}
		return t({
			show: () => l.value = !0,
			hide: () => l.value = !1,
			toggle: () => l.value = !l.value
		}), (t, n) => {
			let r = b("q-icon"), d = b("q-menu");
			return e.split ? (g(), i("div", {
				key: 0,
				id: C(s).id,
				"data-slot": "button-group",
				class: f(["sk:inline-flex sk:rounded-md sk:align-middle", C(s).class]),
				style: m(C(s).style)
			}, [c(z, u(v.value, {
				disable: e.disable || e.disableMainBtn,
				onClick: n[0] ||= (e) => l.value = !1
			}), {
				default: O(() => [y(t.$slots, "label")]),
				_: 3
			}, 16, ["disable"]), c(z, u(h.value, {
				disable: e.disable || e.disableDropdown,
				"aria-label": e.toggleAriaLabel || C(s).label,
				"aria-expanded": l.value,
				"aria-haspopup": "true",
				class: "sk:px-2!"
			}), {
				default: O(() => [a("span", { class: f(["sk:inline-flex sk:transition-transform", l.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (g(), X(r, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-[1.3em]",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (g(), i("svg", V, [...n[7] ||= [a("path", {
					d: "m6 9 6 6 6-6",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, null, -1)]]))], 2), e.disableDropdown ? $("", !0) : (g(), X(d, u({
					key: 0,
					modelValue: l.value,
					"onUpdate:modelValue": n[1] ||= (e) => l.value = e
				}, x.value, {
					"data-slot": "popover",
					onBeforeShow: n[2] ||= (e) => o("before-show", e),
					onBeforeHide: n[3] ||= (e) => o("before-hide", e),
					onShow: S,
					onHide: T
				}), {
					default: O(() => [y(t.$slots, "default")]),
					_: 3
				}, 16, ["modelValue"]))]),
				_: 3
			}, 16, [
				"disable",
				"aria-label",
				"aria-expanded"
			])], 14, B)) : (g(), X(z, u({ key: 1 }, C(s), {
				disable: e.disable || e.disableMainBtn,
				"aria-label": e.toggleAriaLabel,
				"aria-expanded": l.value,
				"aria-haspopup": "true"
			}), {
				default: O(() => [
					y(t.$slots, "label"),
					a("span", { class: f(["sk:inline-flex sk:transition-transform", l.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (g(), X(r, {
						key: 0,
						name: e.dropdownIcon,
						class: "sk:text-[1.3em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : (g(), i("svg", H, [...n[8] ||= [a("path", {
						d: "m6 9 6 6 6-6",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, null, -1)]]))], 2),
					e.disableDropdown ? $("", !0) : (g(), X(d, u({
						key: 0,
						modelValue: l.value,
						"onUpdate:modelValue": n[4] ||= (e) => l.value = e
					}, x.value, {
						"data-slot": "popover",
						onBeforeShow: n[5] ||= (e) => o("before-show", e),
						onBeforeHide: n[6] ||= (e) => o("before-hide", e),
						onShow: S,
						onHide: T
					}), {
						default: O(() => [y(t.$slots, "default")]),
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
// src/checkbox/Checkbox.vue
U = ["id"], W = [
	"aria-label",
	"aria-checked",
	"aria-disabled",
	"aria-required",
	"aria-invalid",
	"aria-describedby",
	"data-state",
	"data-disabled",
	"tabindex"
], G = {
	key: 0,
	class: "sk:size-3.5",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.5",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, K = ["d"], q = ["name", "value"], ie = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, ae = {
	key: 3,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, oe = ["id"], t = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, c = w(), l = J(() => {
			let { id: e, class: t, style: n, ...r } = c;
			return r;
		}), d = T(), p = _(null), h = J(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), v = J(() => r.val !== void 0 && Array.isArray(r.modelValue)), x = J(() => v.value ? h.value > -1 : r.modelValue === r.trueValue), E = J(() => v.value ? h.value === -1 : r.modelValue === r.falseValue), D = J(() => x.value ? "checked" : E.value ? "unchecked" : "indeterminate"), O = J(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[D.value]), j = J(() => D.value === "unchecked" && r.error ? "sk:border-destructive sk:dark:bg-input/30" : D.value === "unchecked" ? "sk:border-input sk:dark:bg-input/30" : r.color && r.color !== "primary" ? `sk:border-transparent bg-${r.color} text-white` : "sk:border-primary sk:bg-primary sk:text-primary-foreground");
		function M() {
			r.disable || o("update:modelValue", function() {
				if (v.value) return x.value ? r.modelValue.filter((e, t) => t !== h.value) : [...r.modelValue, r.val];
				let e = r.toggleOrder === "ft";
				if (x.value) {
					if (!e || !r.toggleIndeterminate) return r.falseValue;
				} else if (E.value) {
					if (e || !r.toggleIndeterminate) return r.trueValue;
				} else return e ? r.falseValue : r.trueValue;
				return r.indeterminateValue;
			}());
		}
		return t({
			toggle: M,
			focus: () => p.value?.focus(),
			blur: () => p.value?.blur()
		}), (t, n) => {
			let r = b("q-icon");
			return g(), i("div", {
				id: C(c).id,
				"data-slot": "checkbox-field",
				class: f(["sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle", C(c).class]),
				style: m(C(c).style)
			}, [a("div", u({
				ref_key: "control",
				ref: p,
				"data-slot": "checkbox",
				role: "checkbox",
				"aria-label": e.label,
				"aria-checked": D.value === "indeterminate" ? "mixed" : x.value,
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? C(d) : void 0
			}, l.value, {
				"data-state": D.value,
				"data-disabled": e.disable ? "" : void 0,
				tabindex: e.disable ? -1 : e.tabindex,
				class: [
					"sk:group/checkbox sk:inline-flex sk:items-center sk:gap-2 sk:align-middle sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				],
				onClick: M,
				onKeydown: n[0] ||= k(A(() => {}, ["prevent"]), ["enter", "space"]),
				onKeyup: k(M, ["enter", "space"])
			}), [
				O.value ? (g(), X(r, {
					key: 0,
					name: O.value,
					class: f(["sk:text-xl", x.value && e.color && `text-${e.color}`]),
					"aria-hidden": "true"
				}, null, 8, ["name", "class"])) : (g(), i("span", {
					key: 1,
					"data-slot": "checkbox-box",
					class: f([
						"sk:relative sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-[4px] sk:border",
						"sk:shadow-xs sk:transition-shadow sk:group-focus-visible/checkbox:border-ring",
						"sk:group-focus-visible/checkbox:ring-3 sk:group-focus-visible/checkbox:ring-ring/50",
						j.value
					])
				}, [D.value === "unchecked" ? $("", !0) : (g(), i("svg", G, [a("path", { d: x.value ? "M20 6 9 17l-5-5" : "M5 12h14" }, null, 8, K)]))], 2)),
				e.name && x.value && !e.disable ? (g(), i("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: v.value ? e.val : e.trueValue
				}, null, 8, q)) : $("", !0),
				a("span", ie, [s(S(e.label), 1), y(t.$slots, "default")]),
				e.required ? (g(), i("span", ae, "*")) : $("", !0)
			], 16, W), e.error && e.errorMessage ? (g(), i("span", {
				key: 0,
				id: C(d),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, S(e.errorMessage), 9, oe)) : $("", !0)], 14, U);
		};
	}
}),
// src/field/props.mjs
Y = {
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
}, n = {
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
function se(e) {
	return Object.fromEntries(Object.keys(Y).map((t) => [t, e[t]]));
}
// src/field/Field.vue
var Z = ["data-invalid", "data-disabled"], Q = ["for"], ce = {
	key: 0,
	class: "sk:ml-1 sk:text-destructive",
	"aria-hidden": "true"
}, le = { class: "sk:flex sk:w-full sk:items-center sk:gap-2" }, ue = {
	key: 0,
	"data-slot": "input-addon"
}, de = {
	key: 1,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, et = {
	key: 2,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, tt = {
	key: 5,
	"data-slot": "input-addon"
}, nt = {
	key: 1,
	class: "sk:flex sk:justify-between sk:gap-2 sk:text-sm sk:text-muted-foreground"
}, rt = ["id"], it = ["id"], at = { key: 0 }, ot = {
	__name: "Field",
	props: {
		...Y,
		controlId: String,
		showClear: Boolean,
		counterText: String
	},
	emits: ["clear", "box-click"],
	setup(e) {
		let t = e, n = J(() => {
			let e = t.rounded ? "sk:rounded-full sk:px-4" : t.square ? "sk:px-3" : "sk:rounded-md sk:px-3", n = t.dense ? "sk:min-h-8" : "sk:min-h-9";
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
				"sk:border-input sk:shadow-xs sk:dark:bg-input/30"
			];
		});
		return (t, r) => {
			let o = b("q-icon");
			return g(), i("div", {
				"data-slot": "field",
				"data-invalid": t.error || void 0,
				"data-disabled": t.disable ? "" : void 0,
				class: "sk:inline-flex sk:min-w-0 sk:flex-col sk:gap-2 sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50"
			}, [
				t.label || t.$slots.label ? (g(), i("label", {
					key: 0,
					"data-slot": "label",
					for: e.controlId,
					class: f(["sk:text-sm sk:leading-none sk:font-medium sk:select-none", t.labelColor && `text-${t.labelColor}`])
				}, [y(t.$slots, "label", {}, () => [s(S(t.label), 1)]), t.required ? (g(), i("span", ce, "*")) : $("", !0)], 10, Q)) : $("", !0),
				a("div", le, [
					y(t.$slots, "before"),
					a("div", {
						"data-slot": "input-group",
						class: f([
							"sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:items-center sk:gap-2 sk:border sk:text-base sk:md:text-sm",
							"sk:transition-[color,box-shadow] sk:has-[[data-control]:focus-visible]:border-ring",
							"sk:has-[[data-control]:focus-visible]:ring-3 sk:has-[[data-control]:focus-visible]:ring-ring/50",
							t.error && "sk:border-destructive! sk:has-[[data-control]:focus-visible]:ring-destructive/20!",
							t.bgColor && `bg-${t.bgColor}`,
							n.value
						]),
						onClick: r[1] ||= (e) => t.$emit("box-click", e)
					}, [
						t.$slots.prepend ? (g(), i("span", ue, [y(t.$slots, "prepend")])) : $("", !0),
						t.prefix ? (g(), i("span", de, S(t.prefix), 1)) : $("", !0),
						y(t.$slots, "control"),
						t.suffix ? (g(), i("span", et, S(t.suffix), 1)) : $("", !0),
						e.showClear ? (g(), i("button", {
							key: 3,
							type: "button",
							"data-slot": "input-clear",
							"aria-label": "Clear",
							tabindex: "-1",
							onClick: r[0] ||= (e) => t.$emit("clear")
						}, [c(o, {
							name: t.clearIcon,
							"aria-hidden": "true"
						}, null, 8, ["name"])])) : $("", !0),
						t.loading ? y(t.$slots, "loading", {}, () => [r[2] ||= a("svg", {
							class: "sk:size-4 sk:shrink-0 sk:animate-spin sk:text-muted-foreground",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2"
						}, [a("path", {
							d: "M21 12a9 9 0 1 1-6.219-8.56",
							"stroke-linecap": "round"
						})], -1)], void 0, 4) : $("", !0),
						y(t.$slots, "indicator"),
						t.$slots.append ? (g(), i("span", tt, [y(t.$slots, "append")])) : $("", !0),
						y(t.$slots, "default")
					], 2),
					y(t.$slots, "after")
				]),
				t.error && (t.errorMessage || t.$slots.error) || t.hint || t.$slots.hint || e.counterText || t.$slots.counter ? (g(), i("div", nt, [t.error && (t.errorMessage || t.$slots.error) ? (g(), i("span", {
					key: 0,
					id: `${e.controlId}-description`,
					role: "alert",
					class: "sk:text-destructive"
				}, [y(t.$slots, "error", {}, () => [s(S(t.errorMessage), 1)])], 8, rt)) : (g(), i("span", {
					key: 1,
					id: `${e.controlId}-description`,
					class: f(t.hideHint && "sk:invisible sk:in-focus-within:visible")
				}, [y(t.$slots, "hint", {}, () => [s(S(t.hint), 1)])], 10, it)), y(t.$slots, "counter", {}, () => [e.counterText ? (g(), i("span", at, S(e.counterText), 1)) : $("", !0)])])) : $("", !0)
			], 8, Z);
		};
	}
},
// src/input/Input.vue
st = { class: "sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:items-center" }, ct = [
	"aria-label",
	"aria-invalid",
	"aria-describedby",
	"data-autofocus",
	"id",
	"type",
	"value",
	"maxlength",
	"required",
	"disabled",
	"readonly"
], lt = {
	key: 0,
	class: "sk:pointer-events-none sk:absolute sk:inset-0 sk:flex sk:items-center sk:overflow-hidden sk:whitespace-pre",
	"aria-hidden": "true"
}, ut = { class: "sk:invisible" }, dt = { class: "sk:text-muted-foreground" }, r = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Input",
	props: {
		...Y,
		...n,
		modelValue: {
			type: [String, Number],
			default: ""
		},
		shadowText: String,
		type: {
			type: String,
			default: "text"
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
	emits: ["update:modelValue", "clear"],
	setup(e, { expose: t, emit: n }) {
		let r = e, s = n, c = w(), d = J(() => {
			let { class: e, style: t, ...n } = c;
			return n;
		}), f = _(null), m = T(), b = J(() => r.for || m), x = _(null), E = J(() => String(r.modelValue ?? "")), D = J(() => {
			if (r.counter) return r.maxlength === void 0 ? String(E.value.length) : `${E.value.length} / ${r.maxlength}`;
		});
		function k(e) {
			e.isComposing ? x.value = e.target.value : A(e);
		}
		function A(e) {
			x.value = null, s("update:modelValue", e.target.value);
		}
		function j() {
			s("update:modelValue", null), s("clear", r.modelValue), f.value?.focus();
		}
		return t({
			focus: () => f.value?.focus(),
			blur: () => f.value?.blur(),
			select: () => f.value?.select(),
			getNativeElement: () => f.value,
			nativeEl: f
		}), h(() => {
			r.autofocus && f.value?.focus();
		}), (t, n) => (g(), X(ot, u(C(se)(r), {
			"control-id": b.value,
			"show-clear": e.clearable && E.value !== "" && !t.disable && !e.readonly,
			"counter-text": D.value,
			class: C(c).class,
			style: C(c).style,
			onClear: j
		}), o({
			control: O(() => [a("span", st, [a("input", u({
				ref_key: "native",
				ref: f,
				"data-slot": "input",
				"data-control": "",
				"aria-label": t.label,
				"aria-invalid": t.error || void 0,
				"aria-describedby": t.error || t.hint ? `${b.value}-description` : void 0,
				"data-autofocus": e.autofocus || void 0
			}, d.value, {
				id: b.value,
				type: e.type,
				value: x.value ?? E.value,
				maxlength: e.maxlength,
				required: t.required,
				disabled: t.disable,
				readonly: e.readonly,
				class: ["sk:w-full sk:min-w-0 sk:placeholder:text-muted-foreground", e.inputClass],
				style: e.inputStyle,
				onInput: k,
				onCompositionend: A
			}), null, 16, ct), e.shadowText ? (g(), i("span", lt, [a("span", ut, S(E.value), 1), a("span", dt, S(e.shadowText), 1)])) : $("", !0)])]),
			_: 2
		}, [v(t.$slots, (e, n) => ({
			name: n,
			fn: O((e) => [y(t.$slots, n, p(l(e || {})))])
		}))]), 1040, [
			"control-id",
			"show-clear",
			"counter-text",
			"class",
			"style"
		]));
	}
}),
// src/select/Select.vue
en = [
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
], tn = {
	key: 0,
	class: "sk:flex sk:flex-wrap sk:gap-1 sk:py-1"
}, nn = {
	key: 1,
	class: "sk:truncate"
}, rn = {
	key: 2,
	class: "sk:truncate sk:text-muted-foreground"
}, an = [
	"name",
	"value",
	"disabled"
], on = [
	"id",
	"aria-label",
	"aria-multiselectable"
], sn = [
	"id",
	"aria-selected",
	"aria-disabled",
	"onMousemove",
	"onClick"
], cn = {
	key: 0,
	class: "sk:absolute sk:right-2 sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, ln = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Select",
	props: {
		...Y,
		...n,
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
		let r = e, x = n, k = w(), j = J(() => {
			let { class: e, style: t, ...n } = k;
			return n;
		}), M = _(null), N = _(null), P = _(!1), F = _(-1), I = T(), ee = E(), te = J(() => Object.keys(ee).filter((e) => e !== "default")), L = J(() => r.for || I), R = T(), z = (e) => typeof e == "object" && e ? e.value : e, B = (e) => String((typeof e == "object" && e ? e.label : e) ?? ""), V = (e) => !!e?.disable, H = J(() => r.multiple ? Array.isArray(r.modelValue) ? r.modelValue : [] : r.modelValue === null || r.modelValue === void 0 ? [] : [r.modelValue]), U = J(() => new Set(H.value.map(z))), W = J(() => String(r.displayValue ?? H.value.map(B).join(", "))), G = J(() => !r.disable && !r.readonly);
		function K() {
			G.value && !P.value && r.options.length && (F.value = r.options.findIndex((e) => U.value.has(z(e))), P.value = !0);
		}
		function q() {
			P.value = !1;
		}
		D(P, (e) => x(e ? "popup-show" : "popup-hide")), D([P, F], async () => {
			await d(), P.value && N.value?.children[F.value]?.scrollIntoView({ block: "nearest" });
		}), D(() => r.options.length, (e) => {
			e || q(), F.value >= e && (F.value = -1);
		});
		function ie(e) {
			if (V(e)) return;
			let t = U.value.has(z(e));
			r.multiple ? x("update:modelValue", t ? ae(e) : [...H.value, e]) : (t || x("update:modelValue", e), q());
		}
		function ae(e) {
			return H.value.filter((t) => z(t) !== z(e));
		}
		function oe() {
			x("update:modelValue", null), x("clear", r.modelValue), M.value?.focus();
		}
		function Y(e) {
			e.target.closest("[data-slot=input-addon], [data-slot=input-clear], [data-slot=chip-remove]") || (M.value?.focus(), P.value ? q() : K());
		}
		function Z(e, t) {
			for (let n = e; n >= 0 && n < r.options.length; n += t) if (!V(r.options[n])) {
				F.value = n;
				return;
			}
		}
		let Q = "", ce;
		function le(e) {
			if (!G.value || e.ctrlKey || e.metaKey) return;
			let t = r.options.length - 1;
			if (e.key === "Tab") return q();
			if (e.key === "ArrowDown") P.value && !e.altKey ? Z(F.value + 1, 1) : K();
			else if (e.key === "ArrowUp") P.value ? e.altKey ? q() : Z(F.value < 0 ? t : F.value - 1, -1) : K();
			else if (e.key === "Home" && P.value) Z(0, 1);
			else if (e.key === "End" && P.value) Z(t, -1);
			else if (e.key === "Enter" || e.key === " " && !Q) P.value ? F.value >= 0 && ie(r.options[F.value]) : K();
			else if (e.key.length === 1 && !e.altKey) {
				let t = e.key;
				clearTimeout(ce), ce = setTimeout(() => Q = "", 500), Q += t.toLocaleLowerCase();
				let n = (e) => !V(e) && B(e).toLocaleLowerCase().startsWith(Q), i = Q.length === 1 ? F.value + 1 : Math.max(F.value, 0), a = r.options.findIndex((e, t) => t >= i && n(e));
				K();
				let o = a >= 0 ? a : r.options.findIndex(n);
				o >= 0 && (F.value = o);
			} else return;
			e.preventDefault();
		}
		return t({
			focus: () => M.value?.focus(),
			blur: () => M.value?.blur(),
			showPopup: K,
			hidePopup: q
		}), h(() => {
			r.autofocus && M.value?.focus();
		}), (t, n) => {
			let d = b("q-icon"), h = b("q-menu");
			return g(), X(ot, u(C(se)(r), {
				for: L.value,
				"control-id": L.value,
				"show-clear": e.clearable && H.value.length > 0 && G.value,
				class: C(k).class,
				style: C(k).style,
				onClear: oe,
				onBoxClick: Y
			}), o({
				control: O(() => [a("div", u({
					ref_key: "control",
					ref: M,
					"data-slot": "select-trigger",
					"data-control": "",
					role: "combobox",
					"aria-haspopup": "listbox",
					"aria-label": t.label,
					"aria-expanded": P.value,
					"aria-controls": P.value ? C(R) : void 0,
					"aria-activedescendant": P.value && F.value >= 0 ? `${C(R)}-${F.value}` : void 0,
					"aria-required": t.required || void 0,
					"aria-invalid": t.error || void 0,
					"aria-disabled": t.disable || void 0,
					"aria-readonly": e.readonly || void 0,
					"aria-describedby": t.error || t.hint ? `${L.value}-description` : void 0,
					"data-autofocus": e.autofocus || void 0
				}, j.value, {
					id: L.value,
					tabindex: t.disable ? -1 : e.tabindex,
					class: ["sk:flex sk:min-h-5 sk:min-w-8 sk:flex-1 sk:items-center sk:outline-none sk:select-none", G.value && "sk:cursor-pointer"],
					onKeydown: le
				}), [e.useChips && H.value.length ? (g(), i("span", tn, [(g(!0), i(re, null, v(H.value, (t) => (g(), i("span", {
					key: z(t),
					class: "sk:inline-flex sk:items-center sk:gap-1 sk:rounded-sm sk:bg-secondary sk:px-1.5 sk:py-0.5 sk:text-xs sk:font-medium sk:text-secondary-foreground"
				}, [a("span", null, S(B(t)), 1), G.value ? (g(), X(d, {
					key: 0,
					name: "cancel",
					"data-slot": "chip-remove",
					class: "sk:cursor-pointer sk:opacity-60 sk:hover:opacity-100",
					onClick: (n) => x("update:modelValue", e.multiple ? ae(t) : null)
				}, null, 8, ["onClick"])) : $("", !0)]))), 128))])) : W.value ? (g(), i("span", nn, S(W.value), 1)) : e.placeholder ? (g(), i("span", rn, S(e.placeholder), 1)) : $("", !0)], 16, en), e.name ? (g(), i("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: W.value,
					disabled: t.disable
				}, null, 8, an)) : $("", !0)]),
				default: O(() => [y(t.$slots, "default"), c(h, {
					modelValue: P.value,
					"onUpdate:modelValue": n[1] ||= (e) => P.value = e,
					fit: "",
					"no-parent-event": "",
					"no-focus": "",
					"no-refocus": "",
					offset: [0, 4],
					"transition-duration": 100,
					"data-slot": "popover",
					class: f([C(ne), e.popupContentClass]),
					style: m(e.popupContentStyle)
				}, {
					default: O(() => [a("div", {
						id: C(R),
						ref_key: "list",
						ref: N,
						role: "listbox",
						"aria-label": t.label,
						"aria-multiselectable": e.multiple || void 0,
						onMousedown: n[0] ||= A(() => {}, ["prevent"])
					}, [(g(!0), i(re, null, v(e.options, (e, t) => (g(), i("div", {
						id: `${C(R)}-${t}`,
						key: z(e),
						role: "option",
						"aria-selected": U.value.has(z(e)),
						"aria-disabled": V(e) || void 0,
						class: f([
							"sk:relative sk:flex sk:min-h-8 sk:cursor-default sk:items-center sk:rounded-sm sk:py-1.5 sk:pr-8 sk:pl-2 sk:select-none",
							V(e) && "sk:opacity-50",
							t === F.value && "sk:bg-accent sk:text-accent-foreground"
						]),
						onMousemove: (n) => V(e) || (F.value = t),
						onClick: (t) => ie(e)
					}, [s(S(B(e)) + " ", 1), U.value.has(z(e)) ? (g(), i("svg", cn, [...n[3] ||= [a("path", { d: "M20 6 9 17l-5-5" }, null, -1)]])) : $("", !0)], 42, sn))), 128))], 40, on)]),
					_: 1
				}, 8, [
					"modelValue",
					"class",
					"style"
				])]),
				_: 2
			}, [e.hideDropdownIcon ? void 0 : {
				name: "indicator",
				fn: O(() => [e.dropdownIcon ? (g(), X(d, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-lg sk:opacity-50",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (g(), i("svg", {
					key: 1,
					class: f(["sk:size-4 sk:shrink-0 sk:opacity-50", G.value && "sk:cursor-pointer"]),
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"aria-hidden": "true"
				}, [...n[2] ||= [a("path", { d: "m6 9 6 6 6-6" }, null, -1)]], 2))]),
				key: "0"
			}, v(te.value, (e) => ({
				name: e,
				fn: O((n) => [y(t.$slots, e, p(l(n || {})))])
			}))]), 1040, [
				"for",
				"control-id",
				"show-clear",
				"class",
				"style"
			]);
		};
	}
});
export { z as Button, t as Checkbox, e as DropdownButton, r as Input, ln as Select };

//# sourceMappingURL=index.js.map
