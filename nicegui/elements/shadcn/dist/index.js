import { Fragment as ne, computed as X, createBlock as Q, createCommentVNode as $, createElementBlock as i, createElementVNode as a, createSlots as o, createTextVNode as s, createVNode as c, guardReactiveProps as l, mergeProps as u, nextTick as d, normalizeClass as f, normalizeProps as p, normalizeStyle as m, onBeforeUnmount as h, onMounted as g, openBlock as _, ref as v, renderList as y, renderSlot as b, resolveComponent as x, resolveDynamicComponent as S, toDisplayString as C, toRaw as w, unref as T, useAttrs as E, useId as D, useSlots as O, watch as k, withCtx as A, withKeys as j, withModifiers as M } from "vue";
// src/button/variants.mjs
var N = "sk:inline-flex sk:items-center sk:justify-center sk:gap-2 sk:shrink-0 sk:relative sk:align-middle sk:text-sm sk:font-medium sk:whitespace-nowrap sk:transition-all sk:outline-none sk:cursor-pointer sk:select-none sk:active:not-data-disabled:not-aria-[haspopup]:translate-y-px sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50 sk:data-disabled:opacity-50! sk:data-disabled:cursor-not-allowed", P = {
	default: "sk:bg-primary sk:text-primary-foreground sk:not-data-disabled:hover:bg-primary/90",
	destructive: "sk:bg-destructive sk:text-white sk:not-data-disabled:hover:bg-destructive/90 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40 sk:dark:bg-destructive/60",
	outline: "sk:border sk:border-border sk:bg-background sk:text-foreground sk:shadow-xs sk:not-data-disabled:hover:bg-accent sk:not-data-disabled:hover:text-accent-foreground sk:dark:bg-input/30 sk:dark:border-input sk:dark:not-data-disabled:hover:bg-input/50",
	secondary: "sk:bg-secondary sk:text-secondary-foreground sk:not-data-disabled:hover:bg-secondary/80",
	ghost: "sk:not-data-disabled:hover:bg-accent sk:not-data-disabled:hover:text-accent-foreground sk:dark:not-data-disabled:hover:bg-accent/50",
	link: "sk:text-primary sk:underline-offset-4 sk:not-data-disabled:hover:underline"
}, F = "sk:not-data-disabled:hover:brightness-90", I = "sk:border sk:border-current sk:not-data-disabled:hover:bg-current/10", L = "sk:not-data-disabled:hover:bg-current/10", ee = {
	xs: "sk:min-h-6 sk:min-w-6 sk:gap-1 sk:px-2 sk:text-xs",
	sm: "sk:min-h-8 sk:min-w-8 sk:gap-1.5 sk:px-3",
	default: "sk:min-h-9 sk:min-w-9 sk:px-4 sk:py-2",
	lg: "sk:min-h-10 sk:min-w-10 sk:px-6"
}, R = {
	xs: "sk:min-h-6 sk:min-w-6 sk:p-0.5 sk:text-xs",
	sm: "sk:min-h-8 sk:min-w-8 sk:p-1",
	default: "sk:min-h-9 sk:min-w-9 sk:p-1",
	lg: "sk:min-h-10 sk:min-w-10 sk:p-1"
}, z = {
	md: "default",
	xl: "lg"
}, B = {
	lg: "default",
	default: "sm",
	sm: "xs",
	xs: "xs"
},
// src/button/Button.vue
V = { key: 2 }, H = {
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
		let n = e, r = v(null);
		t({
			click: () => r.value?.click(),
			focus: () => r.value?.focus(),
			blur: () => r.value?.blur()
		});
		let o = X(() => n.tag === "a" || n.href !== void 0), s = X(() => n.disable || n.loading), c = X(() => n.label !== void 0 && n.label !== null && n.label !== ""), l = X(() => o.value ? {
			href: s.value ? void 0 : n.href,
			target: n.target,
			role: n.href === void 0 ? "button" : void 0,
			tabindex: s.value ? -1 : 0,
			"aria-disabled": s.value || void 0
		} : {
			type: n.type,
			disabled: s.value
		}), d = X(() => n.variant ? n.variant in P ? n.variant : "default" : n.flat ? "ghost" : n.outline ? "outline" : "default"), f = X(() => {
			let e = n.textColor ? ` text-${n.textColor}` : "";
			return n.color && n.color !== "primary" ? d.value === "outline" ? `${I} text-${n.textColor || n.color}` : ["ghost", "link"].includes(d.value) ? `${L} text-${n.textColor || n.color}` : `${F} bg-${n.color} text-${n.textColor || "white"}` : !n.color && d.value === "default" && !n.variant ? F + e : P[d.value] + e;
		}), p = X(() => {
			if (!n.size) return "default";
			let e = n.size.replace(/^icon-/, "").replace(/^icon$/, "default"), t = z[e] || e;
			return t in ee ? t : null;
		}), m = X(() => n.size?.startsWith("icon") || n.round || n.icon && !c.value && !n.iconRight), h = X(() => {
			if (n.fab) return "sk:min-h-14 sk:min-w-14 sk:p-4 sk:shadow-lg";
			if (n.fabMini) return "sk:min-h-10 sk:min-w-10 sk:p-2 sk:shadow-lg";
			if (!p.value) return m.value ? "sk:p-[0.4em]" : "sk:px-[1em] sk:py-[0.4em]";
			let e = n.dense ? B[p.value] : p.value;
			return (m.value ? R : ee)[e];
		}), g = X(() => n.round || n.rounded || n.fab || n.fabMini ? "sk:rounded-full" : n.square ? "sk:rounded-none" : "sk:rounded-md"), y = {
			left: "sk:justify-start",
			right: "sk:justify-end",
			between: "sk:justify-between",
			around: "sk:justify-around",
			evenly: "sk:justify-evenly"
		}, w = {
			none: "0",
			xs: "4px",
			sm: "8px",
			md: "16px",
			lg: "24px",
			xl: "32px"
		}, E = X(() => ({
			fontSize: p.value ? void 0 : n.size,
			...n.padding && {
				padding: n.padding.split(/\s+/).map((e) => w[e] || e).join(" "),
				minWidth: "0",
				minHeight: "0"
			}
		}));
		function D(e) {
			s.value && (e.preventDefault(), e.stopImmediatePropagation());
		}
		return (t, n) => {
			let m = x("q-icon");
			return _(), Q(S(o.value ? "a" : "button"), u({
				ref_key: "root",
				ref: r,
				"data-slot": "button",
				"data-variant": d.value,
				"data-size": p.value || e.size,
				"data-disabled": s.value ? "" : void 0,
				"aria-busy": e.loading || void 0
			}, l.value, {
				class: [
					T(N),
					h.value,
					f.value,
					g.value,
					y[e.align],
					e.stack && "sk:flex-col"
				],
				style: E.value,
				onClickCapture: D
			}), {
				default: A(() => [
					e.loading ? b(t.$slots, "loading", {}, () => [n[0] ||= a("svg", {
						class: "sk:size-4 sk:animate-spin",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2"
					}, [a("path", {
						d: "M21 12a9 9 0 1 1-6.219-8.56",
						"stroke-linecap": "round"
					})], -1)], void 0, 0) : $("", !0),
					e.icon && !e.loading ? (_(), Q(m, {
						key: 1,
						name: e.icon,
						class: "sk:text-[1.3em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : $("", !0),
					c.value ? (_(), i("span", V, C(e.label), 1)) : $("", !0),
					e.iconRight ? (_(), Q(m, {
						key: 3,
						name: e.iconRight,
						class: "sk:text-[1.3em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : $("", !0),
					b(t.$slots, "default")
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
te = "sk:min-w-32 sk:rounded-md sk:border sk:border-border sk:bg-popover sk:p-1 sk:text-sm sk:text-popover-foreground sk:shadow-md",
// src/button/DropdownButton.vue
U = ["id"], W = {
	key: 1,
	class: "sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"aria-hidden": "true"
}, G = {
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
		let r = e, o = n, s = E(), l = v(r.modelValue);
		k(() => r.modelValue, (e) => l.value = e);
		let d = [
			"variant",
			"color",
			"size",
			"flat",
			"outline",
			"dense",
			"square",
			"rounded"
		], p = ["textColor", "text-color"], h = X(() => Object.fromEntries(Object.entries(s).filter(([e]) => [...d, ...p].includes(e)))), g = X(() => {
			let { id: e, class: t, style: n, ...r } = s;
			return r;
		}), y = X(() => ({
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
			class: [te, r.contentClass],
			style: r.contentStyle
		}));
		function S(e) {
			o("show", e), o("update:modelValue", !0);
		}
		function C(e) {
			o("hide", e), o("update:modelValue", !1);
		}
		return t({
			show: () => l.value = !0,
			hide: () => l.value = !1,
			toggle: () => l.value = !l.value
		}), (t, n) => {
			let r = x("q-icon"), d = x("q-menu");
			return e.split ? (_(), i("div", {
				key: 0,
				id: T(s).id,
				"data-slot": "button-group",
				class: f(["sk:inline-flex sk:rounded-md sk:align-middle", T(s).class]),
				style: m(T(s).style)
			}, [c(H, u(g.value, {
				disable: e.disable || e.disableMainBtn,
				onClick: n[0] ||= (e) => l.value = !1
			}), {
				default: A(() => [b(t.$slots, "label")]),
				_: 3
			}, 16, ["disable"]), c(H, u(h.value, {
				disable: e.disable || e.disableDropdown,
				"aria-label": e.toggleAriaLabel || T(s).label,
				"aria-expanded": l.value,
				"aria-haspopup": "true",
				class: "sk:px-2!"
			}), {
				default: A(() => [a("span", { class: f(["sk:inline-flex sk:transition-transform", l.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (_(), Q(r, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-[1.3em]",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (_(), i("svg", W, [...n[7] ||= [a("path", {
					d: "m6 9 6 6 6-6",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, null, -1)]]))], 2), e.disableDropdown ? $("", !0) : (_(), Q(d, u({
					key: 0,
					modelValue: l.value,
					"onUpdate:modelValue": n[1] ||= (e) => l.value = e
				}, y.value, {
					"data-slot": "popover",
					onBeforeShow: n[2] ||= (e) => o("before-show", e),
					onBeforeHide: n[3] ||= (e) => o("before-hide", e),
					onShow: S,
					onHide: C
				}), {
					default: A(() => [b(t.$slots, "default")]),
					_: 3
				}, 16, ["modelValue"]))]),
				_: 3
			}, 16, [
				"disable",
				"aria-label",
				"aria-expanded"
			])], 14, U)) : (_(), Q(H, u({ key: 1 }, T(s), {
				disable: e.disable || e.disableMainBtn,
				"aria-label": e.toggleAriaLabel,
				"aria-expanded": l.value,
				"aria-haspopup": "true"
			}), {
				default: A(() => [
					b(t.$slots, "label"),
					a("span", { class: f(["sk:inline-flex sk:transition-transform", l.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (_(), Q(r, {
						key: 0,
						name: e.dropdownIcon,
						class: "sk:text-[1.3em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : (_(), i("svg", G, [...n[8] ||= [a("path", {
						d: "m6 9 6 6 6-6",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, null, -1)]]))], 2),
					e.disableDropdown ? $("", !0) : (_(), Q(d, u({
						key: 0,
						modelValue: l.value,
						"onUpdate:modelValue": n[4] ||= (e) => l.value = e
					}, y.value, {
						"data-slot": "popover",
						onBeforeShow: n[5] ||= (e) => o("before-show", e),
						onBeforeHide: n[6] ||= (e) => o("before-hide", e),
						onShow: S,
						onHide: C
					}), {
						default: A(() => [b(t.$slots, "default")]),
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
K = ["id"], q = [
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
], J = {
	key: 0,
	class: "sk:size-3.5",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.5",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, re = ["d"], ie = ["name", "value"], ae = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, oe = {
	key: 3,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, Y = ["id"], t = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, c = E(), l = X(() => {
			let { id: e, class: t, style: n, ...r } = c;
			return r;
		}), d = D(), p = v(null), h = X(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), g = X(() => r.val !== void 0 && Array.isArray(r.modelValue)), y = X(() => g.value ? h.value > -1 : r.modelValue === r.trueValue), S = X(() => g.value ? h.value === -1 : r.modelValue === r.falseValue), w = X(() => y.value ? "checked" : S.value ? "unchecked" : "indeterminate"), O = X(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[w.value]), k = X(() => w.value === "unchecked" && r.error ? "sk:border-destructive sk:dark:bg-input/30" : w.value === "unchecked" ? "sk:border-input sk:dark:bg-input/30" : r.color && r.color !== "primary" ? `sk:border-transparent bg-${r.color} text-white` : "sk:border-primary sk:bg-primary sk:text-primary-foreground");
		function A(e) {
			r.disable || o("update:modelValue", function() {
				if (g.value) return y.value ? r.modelValue.filter((e, t) => t !== h.value) : [...r.modelValue, r.val];
				let e = r.toggleOrder === "ft";
				if (y.value) {
					if (!e || !r.toggleIndeterminate) return r.falseValue;
				} else if (S.value) {
					if (e || !r.toggleIndeterminate) return r.trueValue;
				} else return e ? r.falseValue : r.trueValue;
				return r.indeterminateValue;
			}(), e);
		}
		return t({
			toggle: A,
			focus: () => p.value?.focus(),
			blur: () => p.value?.blur()
		}), (t, n) => {
			let r = x("q-icon");
			return _(), i("div", {
				id: T(c).id,
				"data-slot": "checkbox-field",
				class: f(["sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle", T(c).class]),
				style: m(T(c).style)
			}, [a("div", u({
				ref_key: "control",
				ref: p,
				"data-slot": "checkbox",
				role: "checkbox",
				"aria-label": e.label,
				"aria-checked": w.value === "indeterminate" ? "mixed" : y.value,
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? T(d) : void 0,
				onClick: M(A, ["stop", "prevent"]),
				onKeydown: n[0] ||= j(M(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: j(M(A, ["stop", "prevent"]), ["enter", "space"])
			}, l.value, {
				"data-state": w.value,
				"data-disabled": e.disable ? "" : void 0,
				tabindex: e.disable ? -1 : e.tabindex,
				class: [
					"sk:group/checkbox sk:inline-flex sk:items-center sk:gap-2 sk:align-middle sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				]
			}), [
				O.value ? (_(), Q(r, {
					key: 0,
					name: O.value,
					class: f(["sk:text-xl", y.value && e.color && `text-${e.color}`]),
					"aria-hidden": "true"
				}, null, 8, ["name", "class"])) : (_(), i("span", {
					key: 1,
					"data-slot": "checkbox-box",
					class: f([
						"sk:relative sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-[4px] sk:border",
						"sk:shadow-xs sk:transition-shadow sk:group-focus-visible/checkbox:border-ring",
						"sk:group-focus-visible/checkbox:ring-3 sk:group-focus-visible/checkbox:ring-ring/50",
						k.value
					])
				}, [w.value === "unchecked" ? $("", !0) : (_(), i("svg", J, [a("path", { d: y.value ? "M20 6 9 17l-5-5" : "M5 12h14" }, null, 8, re)]))], 2)),
				e.name && y.value && !e.disable ? (_(), i("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: g.value ? e.val : e.trueValue
				}, null, 8, ie)) : $("", !0),
				a("span", ae, [s(C(e.label), 1), b(t.$slots, "default")]),
				e.required ? (_(), i("span", oe, "*")) : $("", !0)
			], 16, q), e.error && e.errorMessage ? (_(), i("span", {
				key: 0,
				id: T(d),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, C(e.errorMessage), 9, Y)) : $("", !0)], 14, K);
		};
	}
}),
// src/field/props.mjs
Z = {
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
	return Object.fromEntries(Object.keys(Z).map((t) => [t, e[t]]));
}
// src/field/Field.vue
var ce = ["data-invalid", "data-disabled"], le = ["for"], ue = {
	key: 0,
	class: "sk:ml-1 sk:text-destructive",
	"aria-hidden": "true"
}, de = { class: "sk:flex sk:w-full sk:items-center sk:gap-2" }, et = {
	key: 0,
	"data-slot": "input-addon"
}, tt = {
	key: 1,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, nt = {
	key: 2,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, rt = {
	key: 5,
	"data-slot": "input-addon"
}, it = {
	key: 1,
	class: "sk:flex sk:justify-between sk:gap-2 sk:text-sm sk:text-muted-foreground"
}, at = ["id"], ot = ["id"], st = { key: 0 }, ct = {
	__name: "Field",
	props: {
		...Z,
		controlId: String,
		showClear: Boolean,
		counterText: String
	},
	emits: ["clear", "box-click"],
	setup(e) {
		let t = e, n = X(() => {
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
			let o = x("q-icon");
			return _(), i("div", {
				"data-slot": "field",
				"data-invalid": t.error || void 0,
				"data-disabled": t.disable ? "" : void 0,
				class: "sk:inline-flex sk:min-w-0 sk:flex-col sk:gap-2 sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50"
			}, [
				t.label || t.$slots.label ? (_(), i("label", {
					key: 0,
					"data-slot": "label",
					for: e.controlId,
					class: f(["sk:text-sm sk:leading-none sk:font-medium sk:select-none", t.labelColor && `text-${t.labelColor}`])
				}, [b(t.$slots, "label", {}, () => [s(C(t.label), 1)]), t.required ? (_(), i("span", ue, "*")) : $("", !0)], 10, le)) : $("", !0),
				a("div", de, [
					b(t.$slots, "before"),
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
						t.$slots.prepend ? (_(), i("span", et, [b(t.$slots, "prepend")])) : $("", !0),
						t.prefix ? (_(), i("span", tt, C(t.prefix), 1)) : $("", !0),
						b(t.$slots, "control"),
						t.suffix ? (_(), i("span", nt, C(t.suffix), 1)) : $("", !0),
						e.showClear ? (_(), i("button", {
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
						t.loading ? b(t.$slots, "loading", {}, () => [r[2] ||= a("svg", {
							class: "sk:size-4 sk:shrink-0 sk:animate-spin sk:text-muted-foreground",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2"
						}, [a("path", {
							d: "M21 12a9 9 0 1 1-6.219-8.56",
							"stroke-linecap": "round"
						})], -1)], void 0, 4) : $("", !0),
						b(t.$slots, "indicator"),
						t.$slots.append ? (_(), i("span", rt, [b(t.$slots, "append")])) : $("", !0),
						b(t.$slots, "default")
					], 2),
					b(t.$slots, "after")
				]),
				t.error && (t.errorMessage || t.$slots.error) || t.hint || t.$slots.hint || e.counterText || t.$slots.counter ? (_(), i("div", it, [t.error && (t.errorMessage || t.$slots.error) ? (_(), i("span", {
					key: 0,
					id: `${e.controlId}-description`,
					role: "alert",
					class: "sk:text-destructive"
				}, [b(t.$slots, "error", {}, () => [s(C(t.errorMessage), 1)])], 8, at)) : (_(), i("span", {
					key: 1,
					id: `${e.controlId}-description`,
					class: f(t.hideHint && "sk:invisible sk:in-focus-within:visible")
				}, [b(t.$slots, "hint", {}, () => [s(C(t.hint), 1)])], 10, ot)), b(t.$slots, "counter", {}, () => [e.counterText ? (_(), i("span", st, C(e.counterText), 1)) : $("", !0)])])) : $("", !0)
			], 8, ce);
		};
	}
},
// src/input/Input.vue
lt = {
	key: 0,
	class: "sk:pointer-events-none sk:absolute sk:inset-0 sk:flex sk:items-center sk:overflow-hidden sk:whitespace-pre",
	"aria-hidden": "true"
}, ut = { class: "sk:invisible" }, dt = { class: "sk:text-muted-foreground" }, en = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Input",
	props: {
		...Z,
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
		let r = e, s = n, c = E(), d = X(() => {
			let { class: e, style: t, ...n } = c;
			return n;
		}), m = v(null), x = D(), w = X(() => r.for || x), O = v(null), j = X(() => r.type === "textarea" || r.autogrow), M = X(() => {
			let e = String(r.modelValue ?? "");
			return j.value ? e.replace(/\r\n?/g, "\n") : e;
		}), N = X(() => {
			if (r.counter) return r.maxlength === void 0 ? String(M.value.length) : `${M.value.length} / ${r.maxlength}`;
		}), P = /[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}\p{scx=Hangul}]/u;
		function F(e) {
			e.isComposing && (O.value !== null || P.test(e.data)) ? O.value = e.target.value : I(e);
		}
		function I(e) {
			O.value = null, s("update:modelValue", e.target.value);
		}
		function L() {
			s("update:modelValue", null), s("clear", r.modelValue), m.value?.focus();
		}
		let ee = X(() => [
			"sk:box-border sk:self-stretch sk:max-h-full",
			r.dense ? "sk:min-h-7.5 sk:py-[5px]" : "sk:min-h-8.5 sk:py-[7px]",
			r.autogrow ? "sk:resize-none sk:field-sizing-content sk:[contain:inline-size] sk:[contain-intrinsic-inline-size:10em]" : r.disable ? "sk:resize-none" : "sk:resize-y sk:pointer-coarse:resize-none"
		]), R = X(() => [
			"sk:[&>div:has(>[data-slot=input-group])]:min-h-0 sk:[&>div:has(>[data-slot=input-group])]:grow",
			"sk:[&>div:has(>[data-slot=input-group])]:items-start",
			"sk:[&>div>[data-slot=input-group]]:self-stretch sk:[&>div>[data-slot=input-group]]:items-start",
			"sk:[&>div>[data-slot=input-group]>svg]:my-2",
			r.rounded && "sk:[&>div>[data-slot=input-group]]:rounded-[1.125rem]",
			r.dense ? "sk:[&>div>[data-slot=input-group]>:is(span,button)]:min-h-7.5 sk:[&>div>[data-slot=input-group]>span:not([data-slot])]:py-[5px]" : "sk:[&>div>[data-slot=input-group]>:is(span,button)]:min-h-8.5 sk:[&>div>[data-slot=input-group]>span:not([data-slot])]:py-[7px]"
		]);
		if (!CSS.supports("field-sizing", "content")) {
			let e, t = () => {
				m.value && r.autogrow && (m.value.style.height = "0", m.value.style.height = `${m.value.scrollHeight}px`);
			}, n = new ResizeObserver(([n]) => {
				n.contentRect.width !== e && t(), e = n.contentRect.width;
			});
			k([
				M,
				O,
				() => r.autogrow,
				() => r.dense
			], t, { flush: "post" }), k(m, (e, t) => {
				t && n.unobserve(t), e && n.observe(e);
			}), h(() => n.disconnect());
		}
		return t({
			focus: () => m.value?.focus(),
			blur: () => m.value?.blur(),
			select: () => m.value?.select(),
			getNativeElement: () => m.value,
			nativeEl: m
		}), g(() => {
			r.autofocus && m.value?.focus();
		}), (t, n) => (_(), Q(ct, u(T(se)(r), {
			"control-id": w.value,
			"show-clear": e.clearable && M.value !== "" && !t.disable && !e.readonly,
			"counter-text": N.value,
			class: [j.value && R.value, T(c).class],
			style: T(c).style,
			onClear: L
		}), o({
			control: A(() => [a("span", {
				"data-slot": "input-wrapper",
				class: f(["sk:relative sk:flex sk:min-w-0 sk:flex-1", j.value ? "sk:self-stretch sk:last:-mr-3 sk:last:*:pr-3" : "sk:items-center"])
			}, [(_(), Q(S(j.value ? "textarea" : "input"), u({
				ref_key: "native",
				ref: m,
				"data-slot": "input",
				"data-control": "",
				"aria-label": t.label,
				"aria-invalid": t.error || void 0,
				"aria-describedby": t.error || t.hint ? `${w.value}-description` : void 0,
				"data-autofocus": e.autofocus || void 0
			}, d.value, {
				id: w.value,
				type: j.value ? void 0 : e.type,
				rows: j.value ? e.autogrow ? 1 : e.rows : void 0,
				value: O.value ?? M.value,
				maxlength: e.maxlength,
				required: t.required,
				disabled: t.disable,
				readonly: e.readonly,
				class: [
					"sk:w-full sk:min-w-0 sk:placeholder:text-muted-foreground",
					j.value && ee.value,
					e.inputClass
				],
				style: e.inputStyle,
				onInput: F,
				onCompositionend: I,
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
			])), e.shadowText ? (_(), i("span", lt, [a("span", ut, C(M.value), 1), a("span", dt, C(e.shadowText), 1)])) : $("", !0)], 2)]),
			_: 2
		}, [y(t.$slots, (e, n) => ({
			name: n,
			fn: A((e) => [b(t.$slots, n, p(l(e || {})))])
		}))]), 1040, [
			"control-id",
			"show-clear",
			"counter-text",
			"class",
			"style"
		]));
	}
}),
// src/number/Number.vue
tn = [
	"aria-label",
	"aria-disabled",
	"onPointerdown",
	"onClick"
], nn = {
	class: "sk:size-3",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, rn = ["d"], an = 400, on = 60, r = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		}], s = v(null), c = (e) => e == null || e === "" ? NaN : Number(e), d = X(() => {
			let e = c(n.modelValue), t = !n.disable && !n.readonly;
			return {
				1: t && !(e >= c(n.max)),
				"-1": t && !(e <= c(n.min))
			};
		});
		function m(e) {
			let t = s.value?.getNativeElement();
			if (!t || !d.value[e]) return !1;
			let r = t.value;
			if (t.step.toLowerCase() === "any") {
				let r = Number(((t.valueAsNumber || 0) + e).toPrecision(15));
				t.value = (e > 0 ? r > c(n.max) : r < c(n.min)) ? e > 0 ? n.max : n.min : r;
			} else e > 0 ? t.stepUp() : t.stepDown();
			return t.value !== r && (t.dispatchEvent(new Event("input", { bubbles: !0 })), !0);
		}
		let g, x = !1, S = !1;
		function C() {
			clearTimeout(g), x && s.value?.getNativeElement()?.dispatchEvent(new Event("change", { bubbles: !0 })), x = !1;
		}
		function w({ target: e }) {
			e.value = e.value;
		}
		h(() => clearTimeout(g));
		let T = (e) => (...t) => s.value?.[e](...t);
		return t({
			focus: T("focus"),
			blur: T("blur"),
			select: T("select"),
			getNativeElement: T("getNativeElement"),
			nativeEl: X(() => s.value?.nativeEl)
		}), (t, c) => (_(), Q(en, u({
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
			"input-class": ["sk:[appearance:textfield] sk:[&::-webkit-inner-spin-button]:hidden sk:[&::-webkit-outer-spin-button]:hidden", e.inputClass],
			onBlur: w
		}), o({ _: 2 }, [y(t.$slots, (e, n) => ({
			name: n,
			fn: A((e) => [b(t.$slots, n, p(l(e || {})))])
		})), e.type === "number" && !e.hideControls ? {
			name: "indicator",
			fn: A(() => [a("span", {
				"data-slot": "number-controls",
				class: "sk:-mr-1.5 sk:flex sk:shrink-0 sk:flex-col",
				onMousedown: c[0] ||= M(() => {}, ["prevent"])
			}, [(_(), i(ne, null, y(r, ({ direction: e, label: t, path: r }) => a("span", {
				key: e,
				role: "button",
				"aria-label": t,
				"aria-disabled": !d.value[e] || void 0,
				class: f([
					"sk:flex sk:h-3.5 sk:w-5 sk:items-center sk:justify-center sk:rounded-sm sk:select-none",
					"sk:text-muted-foreground sk:transition-colors",
					d.value[e] ? "sk:cursor-pointer sk:hover:bg-accent sk:hover:text-accent-foreground" : "sk:opacity-40"
				]),
				onPointerdown: (t) => function(e, t) {
					if (!(S = e.pointerType === "mouse") || e.button !== 0 || n.disable || (e.currentTarget.setPointerCapture(e.pointerId), s.value?.focus(), clearTimeout(g), !m(t))) return;
					x = !0;
					let r = () => {
						m(t) && (g = setTimeout(r, on));
					};
					g = setTimeout(r, an);
				}(t, e),
				onLostpointercapture: C,
				onClick: (t) => function(e, t) {
					if (S && e.detail !== 0) return;
					x = m(t);
					let n = s.value?.getNativeElement(), r = x && document.activeElement !== n;
					C(), r && n.dispatchEvent(new FocusEvent("blur"));
				}(t, e)
			}, [(_(), i("svg", nn, [a("path", { d: r }, null, 8, rn)]))], 42, tn)), 64))], 32)]),
			key: "0"
		} : void 0]), 1040, [
			"model-value",
			"type",
			"min",
			"max",
			"step",
			"disable",
			"readonly",
			"input-class"
		]));
	}
}),
// src/radio/Radio.vue
sn = [
	"aria-disabled",
	"aria-required",
	"aria-invalid",
	"aria-describedby"
], cn = [
	"aria-checked",
	"aria-disabled",
	"data-state",
	"data-disabled",
	"tabindex",
	"onClick",
	"onKeydown",
	"onKeyup"
], ln = {
	key: 0,
	"data-slot": "radio-group-indicator",
	class: "sk:size-1/2 sk:rounded-full sk:bg-current"
}, un = ["name", "value"], dn = { class: "q-radio__label sk:min-w-0 sk:text-sm sk:font-medium sk:empty:hidden" }, er = ["id"], tr = {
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
		}, c = v(null), l = D(), d = (e, t, n) => typeof t == "function" ? t(e) : e[t ?? n], p = X(() => n.options.map((e) => {
			let t = d(e, n.optionValue, "value"), r = w(t) === w(n.modelValue), i = e.size ?? n.size;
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
					return e && e !== "primary" && (t || r) ? `sk:border-current text-${e}` : ["sk:text-primary", n.error ? "sk:border-destructive" : "sk:border-input"];
				}(e.color ?? n.color, r, e.keepColor ?? n.keepColor),
				size: i && (o[i] ?? `calc(${i} / 2)`)
			};
		})), h = X(() => {
			let e = p.value.findIndex((e) => e.checked && !e.disable);
			return e > -1 ? e : p.value.findIndex((e) => !e.disable);
		});
		function g(e) {
			!e.disable && !e.checked && r("update:modelValue", e.value);
		}
		function S(e, t) {
			c.value.contains(t.relatedTarget) || r(e, t);
		}
		return (t, n) => {
			let r = x("q-icon");
			return _(), i("div", {
				ref_key: "root",
				ref: c,
				"data-slot": "radio-group",
				role: "radiogroup",
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? T(l) : void 0,
				class: f([
					"sk:flex",
					e.inline ? "sk:flex-wrap sk:items-center" : "sk:flex-col sk:items-start",
					e.inline ? e.dense ? "sk:gap-x-3 sk:gap-y-1.5" : "sk:gap-x-4 sk:gap-y-3" : e.dense ? "sk:gap-1.5" : "sk:gap-3"
				]),
				onFocusin: n[1] ||= (e) => S("focus", e),
				onFocusout: n[2] ||= (e) => S("blur", e)
			}, [(_(!0), i(ne, null, y(p.value, (e, o) => (_(), i("div", {
				key: o,
				"data-slot": "radio-group-item",
				role: "radio",
				"aria-checked": e.checked,
				"aria-disabled": e.disable || void 0,
				"data-state": e.checked ? "checked" : "unchecked",
				"data-disabled": e.disable ? "" : void 0,
				tabindex: o === h.value ? 0 : -1,
				class: f([
					"sk:group/radio sk:inline-flex sk:max-w-full sk:items-center sk:gap-2 sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				]),
				onClick: M((t) => g(e), ["stop"]),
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
					let r = p.value.length, i = t;
					do
						i = (i + n + r) % r;
					while (i !== t && p.value[i].disable);
					i !== t && (c.value.querySelectorAll("[data-slot=\"radio-group-item\"]")[i].focus(), g(p.value[i]));
				}(e, o), n[0] ||= j(M(() => {}, ["prevent", "stop"]), ["enter", "space"])],
				onKeyup: j(M((t) => g(e), ["stop"]), ["enter", "space"])
			}, [
				e.icon ? (_(), Q(r, {
					key: 0,
					name: e.icon,
					class: f(["sk:rounded-full sk:text-xl sk:group-focus-visible/radio:ring-3 sk:group-focus-visible/radio:ring-ring/50", e.color]),
					style: m(e.size && { fontSize: e.size }),
					"aria-hidden": "true"
				}, null, 8, [
					"name",
					"class",
					"style"
				])) : (_(), i("span", {
					key: 1,
					"data-slot": "radio-group-circle",
					class: f([
						"sk:box-border sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-full sk:border",
						"sk:shadow-xs sk:transition-shadow sk:dark:bg-input/30 sk:group-focus-visible/radio:border-ring",
						"sk:group-focus-visible/radio:ring-3 sk:group-focus-visible/radio:ring-ring/50",
						e.color
					]),
					style: m(e.size && {
						width: e.size,
						height: e.size
					}),
					"aria-hidden": "true"
				}, [e.checked ? (_(), i("span", ln)) : $("", !0)], 6)),
				e.name && e.checked && !e.disable ? (_(), i("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: e.value
				}, null, 8, un)) : $("", !0),
				a("span", dn, [t.$slots[`label-${o}`] ? b(t.$slots, `label-${o}`, u({ ref_for: !0 }, e.option), void 0, void 0, 0) : b(t.$slots, "label", u({ ref_for: !0 }, e.option), () => [s(C(e.label), 1)], void 0, 1)])
			], 42, cn))), 128)), e.error && e.errorMessage ? (_(), i("div", {
				key: 0,
				id: T(l),
				role: "alert",
				class: "sk:basis-full sk:text-sm sk:text-destructive"
			}, C(e.errorMessage), 9, er)) : $("", !0)], 42, sn);
		};
	}
},
// src/select/Select.vue
nr = [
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
], rr = {
	key: 0,
	class: "sk:flex sk:flex-wrap sk:gap-1 sk:py-1"
}, ir = {
	key: 1,
	class: "sk:truncate"
}, ar = {
	key: 2,
	class: "sk:truncate sk:text-muted-foreground"
}, or = [
	"name",
	"value",
	"disabled"
], sr = [
	"id",
	"aria-label",
	"aria-multiselectable"
], cr = [
	"id",
	"aria-selected",
	"aria-disabled",
	"onMousemove",
	"onClick"
], lr = {
	key: 0,
	class: "sk:absolute sk:right-2 sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, ur = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Select",
	props: {
		...Z,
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
		let r = e, h = n, S = E(), w = X(() => {
			let { class: e, style: t, ...n } = S;
			return n;
		}), j = v(null), N = v(null), P = v(!1), F = v(-1), I = D(), L = O(), ee = X(() => Object.keys(L).filter((e) => e !== "default")), R = X(() => r.for || I), z = D(), B = (e) => typeof e == "object" && e ? e.value : e, V = (e) => String((typeof e == "object" && e ? e.label : e) ?? ""), H = (e) => !!e?.disable, U = X(() => r.multiple ? Array.isArray(r.modelValue) ? r.modelValue : [] : r.modelValue === null || r.modelValue === void 0 ? [] : [r.modelValue]), W = X(() => new Set(U.value.map(B))), G = X(() => String(r.displayValue ?? U.value.map(V).join(", "))), K = X(() => !r.disable && !r.readonly);
		function q() {
			K.value && !P.value && r.options.length && (F.value = r.options.findIndex((e) => W.value.has(B(e))), P.value = !0);
		}
		function J() {
			P.value = !1;
		}
		k(P, (e) => h(e ? "popup-show" : "popup-hide")), k([P, F], async () => {
			await d(), P.value && N.value?.children[F.value]?.scrollIntoView({ block: "nearest" });
		}), k(() => r.options.length, (e) => {
			e || J(), F.value >= e && (F.value = -1);
		});
		function re(e) {
			if (H(e)) return;
			let t = W.value.has(B(e));
			r.multiple ? h("update:modelValue", t ? ie(e) : [...U.value, e]) : (t || h("update:modelValue", e), J());
		}
		function ie(e) {
			return U.value.filter((t) => B(t) !== B(e));
		}
		function ae() {
			h("update:modelValue", null), h("clear", r.modelValue), j.value?.focus();
		}
		function oe(e) {
			e.target.closest("[data-slot=input-addon], [data-slot=input-clear], [data-slot=chip-remove]") || (j.value?.focus(), P.value ? J() : q());
		}
		function Y(e, t) {
			for (let n = e; n >= 0 && n < r.options.length; n += t) if (!H(r.options[n])) {
				F.value = n;
				return;
			}
		}
		let Z = "", ce;
		function le(e) {
			if (!K.value || e.ctrlKey || e.metaKey) return;
			let t = r.options.length - 1;
			if (e.key === "Tab") return J();
			if (e.key === "ArrowDown") P.value && !e.altKey ? Y(F.value + 1, 1) : q();
			else if (e.key === "ArrowUp") P.value ? e.altKey ? J() : Y(F.value < 0 ? t : F.value - 1, -1) : q();
			else if (e.key === "Home" && P.value) Y(0, 1);
			else if (e.key === "End" && P.value) Y(t, -1);
			else if (e.key === "Enter" || e.key === " " && !Z) P.value ? F.value >= 0 && re(r.options[F.value]) : q();
			else if (e.key.length === 1 && !e.altKey) {
				let t = e.key;
				clearTimeout(ce), ce = setTimeout(() => Z = "", 500), Z += t.toLocaleLowerCase();
				let n = (e) => !H(e) && V(e).toLocaleLowerCase().startsWith(Z), i = Z.length === 1 ? F.value + 1 : Math.max(F.value, 0), a = r.options.findIndex((e, t) => t >= i && n(e));
				q();
				let o = a >= 0 ? a : r.options.findIndex(n);
				o >= 0 && (F.value = o);
			} else return;
			e.preventDefault();
		}
		return t({
			focus: () => j.value?.focus(),
			blur: () => j.value?.blur(),
			showPopup: q,
			hidePopup: J
		}), g(() => {
			r.autofocus && j.value?.focus();
		}), (t, n) => {
			let d = x("q-icon"), g = x("q-menu");
			return _(), Q(ct, u(T(se)(r), {
				for: R.value,
				"control-id": R.value,
				"show-clear": e.clearable && U.value.length > 0 && K.value,
				class: T(S).class,
				style: T(S).style,
				onClear: ae,
				onBoxClick: oe
			}), o({
				control: A(() => [a("div", u({
					ref_key: "control",
					ref: j,
					"data-slot": "select-trigger",
					"data-control": "",
					role: "combobox",
					"aria-haspopup": "listbox",
					"aria-label": t.label,
					"aria-expanded": P.value,
					"aria-controls": P.value ? T(z) : void 0,
					"aria-activedescendant": P.value && F.value >= 0 ? `${T(z)}-${F.value}` : void 0,
					"aria-required": t.required || void 0,
					"aria-invalid": t.error || void 0,
					"aria-disabled": t.disable || void 0,
					"aria-readonly": e.readonly || void 0,
					"aria-describedby": t.error || t.hint ? `${R.value}-description` : void 0,
					"data-autofocus": e.autofocus || void 0
				}, w.value, {
					id: R.value,
					tabindex: t.disable ? -1 : e.tabindex,
					class: ["sk:flex sk:min-h-5 sk:min-w-8 sk:flex-1 sk:items-center sk:outline-none sk:select-none", K.value && "sk:cursor-pointer"],
					onKeydown: le
				}), [e.useChips && U.value.length ? (_(), i("span", rr, [(_(!0), i(ne, null, y(U.value, (t) => (_(), i("span", {
					key: B(t),
					class: "sk:inline-flex sk:items-center sk:gap-1 sk:rounded-sm sk:bg-secondary sk:px-1.5 sk:py-0.5 sk:text-xs sk:font-medium sk:text-secondary-foreground"
				}, [a("span", null, C(V(t)), 1), K.value ? (_(), Q(d, {
					key: 0,
					name: "cancel",
					"data-slot": "chip-remove",
					class: "sk:cursor-pointer sk:opacity-60 sk:hover:opacity-100",
					onClick: (n) => h("update:modelValue", e.multiple ? ie(t) : null)
				}, null, 8, ["onClick"])) : $("", !0)]))), 128))])) : G.value ? (_(), i("span", ir, C(G.value), 1)) : e.placeholder ? (_(), i("span", ar, C(e.placeholder), 1)) : $("", !0)], 16, nr), e.name ? (_(), i("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: G.value,
					disabled: t.disable
				}, null, 8, or)) : $("", !0)]),
				default: A(() => [b(t.$slots, "default"), c(g, {
					modelValue: P.value,
					"onUpdate:modelValue": n[1] ||= (e) => P.value = e,
					fit: "",
					"no-parent-event": "",
					"no-focus": "",
					"no-refocus": "",
					offset: [0, 4],
					"transition-duration": 100,
					"data-slot": "popover",
					class: f([T(te), e.popupContentClass]),
					style: m(e.popupContentStyle)
				}, {
					default: A(() => [a("div", {
						id: T(z),
						ref_key: "list",
						ref: N,
						role: "listbox",
						"aria-label": t.label,
						"aria-multiselectable": e.multiple || void 0,
						onMousedown: n[0] ||= M(() => {}, ["prevent"])
					}, [(_(!0), i(ne, null, y(e.options, (e, t) => (_(), i("div", {
						id: `${T(z)}-${t}`,
						key: B(e),
						role: "option",
						"aria-selected": W.value.has(B(e)),
						"aria-disabled": H(e) || void 0,
						class: f([
							"sk:relative sk:flex sk:min-h-8 sk:cursor-default sk:items-center sk:rounded-sm sk:py-1.5 sk:pr-8 sk:pl-2 sk:select-none",
							H(e) && "sk:opacity-50",
							t === F.value && "sk:bg-accent sk:text-accent-foreground"
						]),
						onMousemove: (n) => H(e) || (F.value = t),
						onClick: (t) => re(e)
					}, [s(C(V(e)) + " ", 1), W.value.has(B(e)) ? (_(), i("svg", lr, [...n[3] ||= [a("path", { d: "M20 6 9 17l-5-5" }, null, -1)]])) : $("", !0)], 42, cr))), 128))], 40, sr)]),
					_: 1
				}, 8, [
					"modelValue",
					"class",
					"style"
				])]),
				_: 2
			}, [e.hideDropdownIcon ? void 0 : {
				name: "indicator",
				fn: A(() => [e.dropdownIcon ? (_(), Q(d, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-lg sk:opacity-50",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (_(), i("svg", {
					key: 1,
					class: f(["sk:size-4 sk:shrink-0 sk:opacity-50", K.value && "sk:cursor-pointer"]),
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"aria-hidden": "true"
				}, [...n[2] ||= [a("path", { d: "m6 9 6 6 6-6" }, null, -1)]], 2))]),
				key: "0"
			}, y(ee.value, (e) => ({
				name: e,
				fn: A((n) => [b(t.$slots, e, p(l(n || {})))])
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
dr = ["id"], ei = [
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
], ti = ["name", "value"], ni = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, ri = {
	key: 1,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, ii = ["id"], ai = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, c = E(), l = X(() => {
			let { id: e, class: t, style: n, ...r } = c;
			return r;
		}), d = D(), p = v(null), h = X(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), g = X(() => r.val !== void 0 && Array.isArray(r.modelValue)), y = X(() => g.value ? h.value > -1 : r.modelValue === r.trueValue), S = X(() => g.value ? h.value === -1 : r.modelValue === r.falseValue), w = X(() => y.value ? "checked" : S.value ? "unchecked" : "indeterminate"), O = X(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[w.value] || r.icon), k = {
			xs: "30px",
			sm: "35px",
			md: "40px",
			lg: "50px",
			xl: "60px"
		}, A = X(() => `calc(${k[r.size] ?? (r.size || k.md)} * 0.4)`), N = X(() => r.color && r.color !== "primary" ? r.color : null), P = X(() => y.value ? N.value ? `bg-${N.value}` : "sk:bg-primary" : "sk:bg-input sk:dark:bg-input/80"), F = X(() => y.value ? N.value ? `sk:bg-white text-${N.value}` : "sk:bg-background sk:text-primary sk:dark:bg-primary-foreground" : r.keepColor && N.value ? `bg-${N.value} text-white` : r.keepColor && r.color ? "sk:bg-primary sk:text-primary-foreground" : "sk:bg-background sk:text-muted-foreground sk:dark:bg-foreground sk:dark:text-background"), I = X(() => ({
			checked: "sk:translate-x-[calc(100%-2px)] sk:rtl:translate-x-[calc(2px-100%)]",
			unchecked: "sk:translate-x-0",
			indeterminate: "sk:translate-x-[calc(50%-1px)] sk:rtl:translate-x-[calc(1px-50%)]"
		})[w.value]);
		function L(e) {
			r.disable || o("update:modelValue", function() {
				if (g.value) return y.value ? r.modelValue.filter((e, t) => t !== h.value) : [...r.modelValue, r.val];
				let e = r.toggleOrder === "ft";
				if (y.value) {
					if (!e || !r.toggleIndeterminate) return r.falseValue;
				} else if (S.value) {
					if (e || !r.toggleIndeterminate) return r.trueValue;
				} else return e ? r.falseValue : r.trueValue;
				return r.indeterminateValue;
			}(), e);
		}
		return t({
			toggle: L,
			focus: () => p.value?.focus(),
			blur: () => p.value?.blur()
		}), (t, n) => {
			let r = x("q-icon");
			return _(), i("div", {
				id: T(c).id,
				"data-slot": "switch-field",
				class: f(["sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle", T(c).class]),
				style: m(T(c).style)
			}, [a("div", u({
				ref_key: "control",
				ref: p,
				"data-slot": "switch",
				role: "switch",
				"aria-label": e.label || void 0,
				"aria-checked": y.value,
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? T(d) : void 0,
				onClick: M(L, ["stop", "prevent"]),
				onKeydown: n[0] ||= j(M(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: j(M(L, ["stop", "prevent"]), ["enter", "space"])
			}, l.value, {
				"data-state": w.value,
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
					style: m({ fontSize: A.value }),
					class: f([
						"sk:box-border sk:inline-flex sk:h-[1.15em] sk:w-[2em] sk:shrink-0 sk:items-center sk:rounded-full sk:border",
						"sk:shadow-xs sk:transition-all sk:group-focus-visible/switch:border-ring",
						"sk:group-focus-visible/switch:ring-3 sk:group-focus-visible/switch:ring-ring/50",
						e.error && !y.value ? "sk:border-destructive" : "sk:border-transparent",
						P.value
					])
				}, [a("span", {
					"data-slot": "switch-thumb",
					class: f([
						"sk:pointer-events-none sk:flex sk:size-[1em] sk:items-center sk:justify-center sk:rounded-full",
						"sk:transition-transform",
						F.value,
						I.value
					])
				}, [O.value ? (_(), Q(r, {
					key: 0,
					name: O.value,
					size: "0.75em",
					color: y.value ? e.iconColor : void 0
				}, null, 8, ["name", "color"])) : $("", !0)], 2)], 6),
				e.name && y.value && !e.disable ? (_(), i("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: g.value ? e.val : e.trueValue
				}, null, 8, ti)) : $("", !0),
				a("span", ni, [s(C(e.label), 1), b(t.$slots, "default")]),
				e.required ? (_(), i("span", ri, "*")) : $("", !0)
			], 16, ei), e.error && e.errorMessage ? (_(), i("span", {
				key: 0,
				id: T(d),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, C(e.errorMessage), 9, ii)) : $("", !0)], 14, dr);
		};
	}
});
export { H as Button, t as Checkbox, e as DropdownButton, en as Input, r as Number, tr as Radio, ur as Select, ai as Switch };

//# sourceMappingURL=index.js.map
