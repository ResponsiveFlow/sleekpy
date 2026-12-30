import { Fragment as ae, computed as q, createBlock as Y, createCommentVNode as $, createElementBlock as i, createElementVNode as a, createSlots as o, createTextVNode as s, createVNode as c, getCurrentInstance as l, guardReactiveProps as u, h as d, mergeProps as f, nextTick as p, normalizeClass as m, normalizeProps as h, normalizeStyle as g, onBeforeUnmount as _, onMounted as v, openBlock as y, ref as b, renderList as x, renderSlot as S, resolveComponent as C, resolveDynamicComponent as w, toDisplayString as T, toRaw as E, unref as D, useAttrs as ee, useId as O, useSlots as k, watch as A, withCtx as j, withKeys as M, withModifiers as N } from "vue";
// src/button/variants.mjs
var P = "sk:inline-flex sk:items-center sk:justify-center sk:gap-2 sk:shrink-0 sk:relative sk:align-middle sk:text-sm sk:font-medium sk:whitespace-nowrap sk:transition-all sk:outline-none sk:cursor-pointer sk:select-none sk:active:not-data-disabled:not-aria-[haspopup]:translate-y-px sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50 sk:data-disabled:opacity-50! sk:data-disabled:cursor-not-allowed", F = {
	default: "sk:bg-primary sk:text-primary-foreground sk:not-data-disabled:hover:bg-primary/90",
	destructive: "sk:bg-destructive sk:text-white sk:not-data-disabled:hover:bg-destructive/90 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40 sk:dark:bg-destructive/60",
	outline: "sk:border sk:border-border sk:bg-background sk:text-foreground sk:shadow-xs sk:not-data-disabled:hover:bg-accent sk:not-data-disabled:hover:text-accent-foreground sk:dark:bg-input/30 sk:dark:border-input sk:dark:not-data-disabled:hover:bg-input/50",
	secondary: "sk:bg-secondary sk:text-secondary-foreground sk:not-data-disabled:hover:bg-secondary/80",
	ghost: "sk:not-data-disabled:hover:bg-accent sk:not-data-disabled:hover:text-accent-foreground sk:dark:not-data-disabled:hover:bg-accent/50",
	link: "sk:text-primary sk:underline-offset-4 sk:not-data-disabled:hover:underline"
}, I = "sk:not-data-disabled:hover:brightness-90", te = "sk:border sk:border-current sk:not-data-disabled:hover:bg-current/10", L = "sk:not-data-disabled:hover:bg-current/10", R = {
	xs: "sk:min-h-6 sk:min-w-6 sk:gap-1 sk:px-2 sk:text-xs",
	sm: "sk:min-h-8 sk:min-w-8 sk:gap-1.5 sk:px-3",
	default: "sk:min-h-9 sk:min-w-9 sk:px-4 sk:py-2",
	lg: "sk:min-h-10 sk:min-w-10 sk:px-6"
}, z = {
	xs: "sk:min-h-6 sk:min-w-6 sk:p-0.5 sk:text-xs",
	sm: "sk:min-h-8 sk:min-w-8 sk:p-1",
	default: "sk:min-h-9 sk:min-w-9 sk:p-1",
	lg: "sk:min-h-10 sk:min-w-10 sk:p-1"
}, ne = {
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
		let n = e, r = b(null);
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
			return n.color && n.color !== "primary" ? u.value === "outline" ? `${te} text-${n.textColor || n.color}` : ["ghost", "link"].includes(u.value) ? `${L} text-${n.textColor || n.color}` : `${I} bg-${n.color} text-${n.textColor || "white"}` : !n.color && u.value === "default" && !n.variant ? I + e : F[u.value] + e;
		}), p = q(() => {
			if (!n.size) return "default";
			let e = n.size.replace(/^icon-/, "").replace(/^icon$/, "default"), t = ne[e] || e;
			return t in R ? t : null;
		}), m = q(() => n.size?.startsWith("icon") || n.round || n.icon && !c.value && !n.iconRight), h = q(() => {
			if (n.fab) return "sk:min-h-14 sk:min-w-14 sk:p-4 sk:shadow-lg";
			if (n.fabMini) return "sk:min-h-10 sk:min-w-10 sk:p-2 sk:shadow-lg";
			if (!p.value) return m.value ? "sk:p-[0.4em]" : "sk:px-[1em] sk:py-[0.4em]";
			let e = n.dense ? B[p.value] : p.value;
			return (m.value ? z : R)[e];
		}), g = q(() => n.round || n.rounded || n.fab || n.fabMini ? "sk:rounded-full" : n.square ? "sk:rounded-none" : "sk:rounded-md"), _ = {
			left: "sk:justify-start",
			right: "sk:justify-end",
			between: "sk:justify-between",
			around: "sk:justify-around",
			evenly: "sk:justify-evenly"
		}, v = {
			none: "0",
			xs: "4px",
			sm: "8px",
			md: "16px",
			lg: "24px",
			xl: "32px"
		}, x = q(() => ({
			fontSize: p.value ? void 0 : n.size,
			...n.padding && {
				padding: n.padding.split(/\s+/).map((e) => v[e] || e).join(" "),
				minWidth: "0",
				minHeight: "0"
			}
		}));
		function E(e) {
			s.value && (e.preventDefault(), e.stopImmediatePropagation());
		}
		return (t, n) => {
			let m = C("q-icon");
			return y(), Y(w(o.value ? "a" : "button"), f({
				ref_key: "root",
				ref: r,
				"data-slot": "button",
				"data-variant": u.value,
				"data-size": p.value || e.size,
				"data-disabled": s.value ? "" : void 0,
				"aria-busy": e.loading || void 0
			}, l.value, {
				class: [
					D(P),
					h.value,
					d.value,
					g.value,
					_[e.align],
					e.stack && "sk:flex-col"
				],
				style: x.value,
				onClickCapture: E
			}), {
				default: j(() => [
					e.loading ? S(t.$slots, "loading", {}, () => [n[0] ||= a("svg", {
						class: "sk:size-4 sk:animate-spin",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2"
					}, [a("path", {
						d: "M21 12a9 9 0 1 1-6.219-8.56",
						"stroke-linecap": "round"
					})], -1)], void 0, 0) : $("", !0),
					e.icon && !e.loading ? (y(), Y(m, {
						key: 1,
						name: e.icon,
						class: "sk:text-[1.3em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : $("", !0),
					c.value ? (y(), i("span", V, T(e.label), 1)) : $("", !0),
					e.iconRight ? (y(), Y(m, {
						key: 3,
						name: e.iconRight,
						class: "sk:text-[1.3em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : $("", !0),
					S(t.$slots, "default")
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
re = "sk:min-w-32 sk:rounded-md sk:border sk:border-border sk:bg-popover sk:p-1 sk:text-sm sk:text-popover-foreground sk:shadow-md",
// src/button/DropdownButton.vue
ie = ["id"], U = {
	key: 1,
	class: "sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"aria-hidden": "true"
}, W = {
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
		let r = e, o = n, s = ee(), l = b(r.modelValue);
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
			class: [re, r.contentClass],
			style: r.contentStyle
		}));
		function v(e) {
			o("show", e), o("update:modelValue", !0);
		}
		function x(e) {
			o("hide", e), o("update:modelValue", !1);
		}
		return t({
			show: () => l.value = !0,
			hide: () => l.value = !1,
			toggle: () => l.value = !l.value
		}), (t, n) => {
			let r = C("q-icon"), u = C("q-menu");
			return e.split ? (y(), i("div", {
				key: 0,
				id: D(s).id,
				"data-slot": "button-group",
				class: m(["sk:inline-flex sk:rounded-md sk:align-middle", D(s).class]),
				style: g(D(s).style)
			}, [c(H, f(h.value, {
				disable: e.disable || e.disableMainBtn,
				onClick: n[0] ||= (e) => l.value = !1
			}), {
				default: j(() => [S(t.$slots, "label")]),
				_: 3
			}, 16, ["disable"]), c(H, f(p.value, {
				disable: e.disable || e.disableDropdown,
				"aria-label": e.toggleAriaLabel || D(s).label,
				"aria-expanded": l.value,
				"aria-haspopup": "true",
				class: "sk:px-2!"
			}), {
				default: j(() => [a("span", { class: m(["sk:inline-flex sk:transition-transform", l.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (y(), Y(r, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-[1.3em]",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (y(), i("svg", U, [...n[7] ||= [a("path", {
					d: "m6 9 6 6 6-6",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, null, -1)]]))], 2), e.disableDropdown ? $("", !0) : (y(), Y(u, f({
					key: 0,
					modelValue: l.value,
					"onUpdate:modelValue": n[1] ||= (e) => l.value = e
				}, _.value, {
					"data-slot": "popover",
					onBeforeShow: n[2] ||= (e) => o("before-show", e),
					onBeforeHide: n[3] ||= (e) => o("before-hide", e),
					onShow: v,
					onHide: x
				}), {
					default: j(() => [S(t.$slots, "default")]),
					_: 3
				}, 16, ["modelValue"]))]),
				_: 3
			}, 16, [
				"disable",
				"aria-label",
				"aria-expanded"
			])], 14, ie)) : (y(), Y(H, f({ key: 1 }, D(s), {
				disable: e.disable || e.disableMainBtn,
				"aria-label": e.toggleAriaLabel,
				"aria-expanded": l.value,
				"aria-haspopup": "true"
			}), {
				default: j(() => [
					S(t.$slots, "label"),
					a("span", { class: m(["sk:inline-flex sk:transition-transform", l.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (y(), Y(r, {
						key: 0,
						name: e.dropdownIcon,
						class: "sk:text-[1.3em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : (y(), i("svg", W, [...n[8] ||= [a("path", {
						d: "m6 9 6 6 6-6",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, null, -1)]]))], 2),
					e.disableDropdown ? $("", !0) : (y(), Y(u, f({
						key: 0,
						modelValue: l.value,
						"onUpdate:modelValue": n[4] ||= (e) => l.value = e
					}, _.value, {
						"data-slot": "popover",
						onBeforeShow: n[5] ||= (e) => o("before-show", e),
						onBeforeHide: n[6] ||= (e) => o("before-hide", e),
						onShow: v,
						onHide: x
					}), {
						default: j(() => [S(t.$slots, "default")]),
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
G = ["id"], oe = [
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
], se = {
	key: 0,
	class: "sk:size-3.5",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.5",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, ce = ["d"], le = ["name", "value"], K = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, ue = {
	key: 3,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, de = ["id"], t = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		}), u = O(), d = b(null), p = q(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), h = q(() => r.val !== void 0 && Array.isArray(r.modelValue)), _ = q(() => h.value ? p.value > -1 : r.modelValue === r.trueValue), v = q(() => h.value ? p.value === -1 : r.modelValue === r.falseValue), x = q(() => _.value ? "checked" : v.value ? "unchecked" : "indeterminate"), w = q(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[x.value]), E = q(() => x.value === "unchecked" && r.error ? "sk:border-destructive sk:dark:bg-input/30" : x.value === "unchecked" ? "sk:border-input sk:dark:bg-input/30" : r.color && r.color !== "primary" ? `sk:border-transparent bg-${r.color} text-white` : "sk:border-primary sk:bg-primary sk:text-primary-foreground");
		function k(e) {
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
			toggle: k,
			focus: () => d.value?.focus(),
			blur: () => d.value?.blur()
		}), (t, n) => {
			let r = C("q-icon");
			return y(), i("div", {
				id: D(c).id,
				"data-slot": "checkbox-field",
				class: m(["sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle", D(c).class]),
				style: g(D(c).style)
			}, [a("div", f({
				ref_key: "control",
				ref: d,
				"data-slot": "checkbox",
				role: "checkbox",
				"aria-label": e.label,
				"aria-checked": x.value === "indeterminate" ? "mixed" : _.value,
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? D(u) : void 0,
				onClick: N(k, ["stop", "prevent"]),
				onKeydown: n[0] ||= M(N(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: M(N(k, ["stop", "prevent"]), ["enter", "space"])
			}, l.value, {
				"data-state": x.value,
				"data-disabled": e.disable ? "" : void 0,
				tabindex: e.disable ? -1 : e.tabindex,
				class: [
					"sk:group/checkbox sk:inline-flex sk:items-center sk:gap-2 sk:align-middle sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				]
			}), [
				w.value ? (y(), Y(r, {
					key: 0,
					name: w.value,
					class: m(["sk:text-xl", _.value && e.color && `text-${e.color}`]),
					"aria-hidden": "true"
				}, null, 8, ["name", "class"])) : (y(), i("span", {
					key: 1,
					"data-slot": "checkbox-box",
					class: m([
						"sk:relative sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-[4px] sk:border",
						"sk:shadow-xs sk:transition-shadow sk:group-focus-visible/checkbox:border-ring",
						"sk:group-focus-visible/checkbox:ring-3 sk:group-focus-visible/checkbox:ring-ring/50",
						E.value
					])
				}, [x.value === "unchecked" ? $("", !0) : (y(), i("svg", se, [a("path", { d: _.value ? "M20 6 9 17l-5-5" : "M5 12h14" }, null, 8, ce)]))], 2)),
				e.name && _.value && !e.disable ? (y(), i("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: h.value ? e.val : e.trueValue
				}, null, 8, le)) : $("", !0),
				a("span", K, [s(T(e.label), 1), S(t.$slots, "default")]),
				e.required ? (y(), i("span", ue, "*")) : $("", !0)
			], 16, oe), e.error && e.errorMessage ? (y(), i("span", {
				key: 0,
				id: D(u),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, T(e.errorMessage), 9, de)) : $("", !0)], 14, G);
		};
	}
}),
// src/field/props.mjs
J = {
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
function et(e) {
	return Object.fromEntries(Object.keys(J).map((t) => [t, e[t]]));
}
// src/field/Field.vue
var tt = ["data-invalid", "data-disabled"], nt = ["for"], X = {
	key: 0,
	class: "sk:ml-1 sk:text-destructive",
	"aria-hidden": "true"
}, Z = { class: "sk:flex sk:w-full sk:items-center sk:gap-2" }, Q = {
	key: 0,
	"data-slot": "input-addon"
}, rt = {
	key: 1,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, it = {
	key: 2,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, at = {
	key: 5,
	"data-slot": "input-addon"
}, ot = {
	key: 1,
	class: "sk:flex sk:justify-between sk:gap-2 sk:text-sm sk:text-muted-foreground"
}, st = ["id"], ct = ["id"], lt = { key: 0 }, ut = {
	__name: "Field",
	props: {
		...J,
		controlId: String,
		showClear: Boolean,
		counterText: String
	},
	emits: ["clear", "box-click"],
	setup(e) {
		let t = e, n = q(() => {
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
			let o = C("q-icon");
			return y(), i("div", {
				"data-slot": "field",
				"data-invalid": t.error || void 0,
				"data-disabled": t.disable ? "" : void 0,
				class: "sk:inline-flex sk:min-w-0 sk:flex-col sk:gap-2 sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50"
			}, [
				t.label || t.$slots.label ? (y(), i("label", {
					key: 0,
					"data-slot": "label",
					for: e.controlId,
					class: m(["sk:text-sm sk:leading-none sk:font-medium sk:select-none", t.labelColor && `text-${t.labelColor}`])
				}, [S(t.$slots, "label", {}, () => [s(T(t.label), 1)]), t.required ? (y(), i("span", X, "*")) : $("", !0)], 10, nt)) : $("", !0),
				a("div", Z, [
					S(t.$slots, "before"),
					a("div", {
						"data-slot": "input-group",
						class: m([
							"sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:items-center sk:gap-2 sk:border sk:text-base sk:md:text-sm",
							"sk:transition-[color,box-shadow] sk:has-[[data-control]:focus-visible]:border-ring",
							"sk:has-[[data-control]:focus-visible]:ring-3 sk:has-[[data-control]:focus-visible]:ring-ring/50",
							t.error && "sk:border-destructive! sk:has-[[data-control]:focus-visible]:ring-destructive/20!",
							t.bgColor && `bg-${t.bgColor}`,
							n.value
						]),
						onClick: r[1] ||= (e) => t.$emit("box-click", e)
					}, [
						t.$slots.prepend ? (y(), i("span", Q, [S(t.$slots, "prepend")])) : $("", !0),
						t.prefix ? (y(), i("span", rt, T(t.prefix), 1)) : $("", !0),
						S(t.$slots, "control"),
						t.suffix ? (y(), i("span", it, T(t.suffix), 1)) : $("", !0),
						e.showClear ? (y(), i("button", {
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
						t.loading ? S(t.$slots, "loading", {}, () => [r[2] ||= a("svg", {
							class: "sk:size-4 sk:shrink-0 sk:animate-spin sk:text-muted-foreground",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2"
						}, [a("path", {
							d: "M21 12a9 9 0 1 1-6.219-8.56",
							"stroke-linecap": "round"
						})], -1)], void 0, 4) : $("", !0),
						S(t.$slots, "indicator"),
						t.$slots.append ? (y(), i("span", at, [S(t.$slots, "append")])) : $("", !0),
						S(t.$slots, "default")
					], 2),
					S(t.$slots, "after")
				]),
				t.error && (t.errorMessage || t.$slots.error) || t.hint || t.$slots.hint || e.counterText || t.$slots.counter ? (y(), i("div", ot, [t.error && (t.errorMessage || t.$slots.error) ? (y(), i("span", {
					key: 0,
					id: `${e.controlId}-description`,
					role: "alert",
					class: "sk:text-destructive"
				}, [S(t.$slots, "error", {}, () => [s(T(t.errorMessage), 1)])], 8, st)) : (y(), i("span", {
					key: 1,
					id: `${e.controlId}-description`,
					class: m(t.hideHint && "sk:invisible sk:in-focus-within:visible")
				}, [S(t.$slots, "hint", {}, () => [s(T(t.hint), 1)])], 10, ct)), S(t.$slots, "counter", {}, () => [e.counterText ? (y(), i("span", lt, T(e.counterText), 1)) : $("", !0)])])) : $("", !0)
			], 8, tt);
		};
	}
},
// src/input/Input.vue
dt = {
	key: 0,
	class: "sk:pointer-events-none sk:absolute sk:inset-0 sk:flex sk:items-center sk:overflow-hidden sk:whitespace-pre",
	"aria-hidden": "true"
}, en = { class: "sk:invisible" }, tn = { class: "sk:text-muted-foreground" }, nn = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Input",
	props: {
		...J,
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
		let r = e, s = n, c = ee(), l = q(() => {
			let { class: e, style: t, ...n } = c;
			return n;
		}), d = b(null), p = O(), g = q(() => r.for || p), C = b(null), E = q(() => r.type === "textarea" || r.autogrow), k = q(() => {
			let e = String(r.modelValue ?? "");
			return E.value ? e.replace(/\r\n?/g, "\n") : e;
		}), M = q(() => {
			if (r.counter) return r.maxlength === void 0 ? String(k.value.length) : `${k.value.length} / ${r.maxlength}`;
		}), N = /[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}\p{scx=Hangul}]/u;
		function P(e) {
			e.isComposing && (C.value !== null || N.test(e.data)) ? C.value = e.target.value : F(e);
		}
		function F(e) {
			C.value = null, s("update:modelValue", e.target.value);
		}
		function I() {
			s("update:modelValue", null), s("clear", r.modelValue), d.value?.focus();
		}
		let te = q(() => [
			"sk:box-border sk:self-stretch sk:max-h-full",
			r.dense ? "sk:min-h-7.5 sk:py-[5px]" : "sk:min-h-8.5 sk:py-[7px]",
			r.autogrow ? "sk:resize-none sk:field-sizing-content sk:[contain:inline-size] sk:[contain-intrinsic-inline-size:10em]" : r.disable ? "sk:resize-none" : "sk:resize-y sk:pointer-coarse:resize-none"
		]), L = q(() => [
			"sk:[&>div:has(>[data-slot=input-group])]:min-h-0 sk:[&>div:has(>[data-slot=input-group])]:grow",
			"sk:[&>div:has(>[data-slot=input-group])]:items-start",
			"sk:[&>div>[data-slot=input-group]]:self-stretch sk:[&>div>[data-slot=input-group]]:items-start",
			"sk:[&>div>[data-slot=input-group]>svg]:my-2",
			r.rounded && "sk:[&>div>[data-slot=input-group]]:rounded-[1.125rem]",
			r.dense ? "sk:[&>div>[data-slot=input-group]>:is(span,button)]:min-h-7.5 sk:[&>div>[data-slot=input-group]>span:not([data-slot])]:py-[5px]" : "sk:[&>div>[data-slot=input-group]>:is(span,button)]:min-h-8.5 sk:[&>div>[data-slot=input-group]>span:not([data-slot])]:py-[7px]"
		]);
		if (!CSS.supports("field-sizing", "content")) {
			let e, t = () => {
				d.value && r.autogrow && (d.value.style.height = "0", d.value.style.height = `${d.value.scrollHeight}px`);
			}, n = new ResizeObserver(([n]) => {
				n.contentRect.width !== e && t(), e = n.contentRect.width;
			});
			A([
				k,
				C,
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
		}), (t, n) => (y(), Y(ut, f(D(et)(r), {
			"control-id": g.value,
			"show-clear": e.clearable && k.value !== "" && !t.disable && !e.readonly,
			"counter-text": M.value,
			class: [E.value && L.value, D(c).class],
			style: D(c).style,
			onClear: I
		}), o({
			control: j(() => [a("span", {
				"data-slot": "input-wrapper",
				class: m(["sk:relative sk:flex sk:min-w-0 sk:flex-1", E.value ? "sk:self-stretch sk:last:-mr-3 sk:last:*:pr-3" : "sk:items-center"])
			}, [(y(), Y(w(E.value ? "textarea" : "input"), f({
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
				type: E.value ? void 0 : e.type,
				rows: E.value ? e.autogrow ? 1 : e.rows : void 0,
				value: C.value ?? k.value,
				maxlength: e.maxlength,
				required: t.required,
				disabled: t.disable,
				readonly: e.readonly,
				class: [
					"sk:w-full sk:min-w-0 sk:placeholder:text-muted-foreground",
					E.value && te.value,
					e.inputClass
				],
				style: e.inputStyle,
				onInput: P,
				onCompositionend: F,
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
			])), e.shadowText ? (y(), i("span", dt, [a("span", en, T(k.value), 1), a("span", tn, T(e.shadowText), 1)])) : $("", !0)], 2)]),
			_: 2
		}, [x(t.$slots, (e, n) => ({
			name: n,
			fn: j((e) => [S(t.$slots, n, h(u(e || {})))])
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
rn = [
	"aria-label",
	"aria-disabled",
	"onPointerdown",
	"onClick"
], an = {
	class: "sk:size-3",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, on = ["d"], sn = 400, cn = 60, r = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		}], s = b(null), c = (e) => e == null || e === "" ? NaN : Number(e), l = q(() => {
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
		function C() {
			clearTimeout(p), g && s.value?.getNativeElement()?.dispatchEvent(new Event("change", { bubbles: !0 })), g = !1;
		}
		function w({ target: e }) {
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
		}), (t, c) => (y(), Y(nn, f({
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
		}), o({ _: 2 }, [x(t.$slots, (e, n) => ({
			name: n,
			fn: j((e) => [S(t.$slots, n, h(u(e || {})))])
		})), e.type === "number" && !e.hideControls ? {
			name: "indicator",
			fn: j(() => [a("span", {
				"data-slot": "number-controls",
				class: "sk:-mr-1.5 sk:flex sk:shrink-0 sk:flex-col",
				onMousedown: c[0] ||= N(() => {}, ["prevent"])
			}, [(y(), i(ae, null, x(r, ({ direction: e, label: t, path: r }) => a("span", {
				key: e,
				role: "button",
				"aria-label": t,
				"aria-disabled": !l.value[e] || void 0,
				class: m([
					"sk:flex sk:h-3.5 sk:w-5 sk:items-center sk:justify-center sk:rounded-sm sk:select-none",
					"sk:text-muted-foreground sk:transition-colors",
					l.value[e] ? "sk:cursor-pointer sk:hover:bg-accent sk:hover:text-accent-foreground" : "sk:opacity-40"
				]),
				onPointerdown: (t) => function(e, t) {
					if (!(v = e.pointerType === "mouse") || e.button !== 0 || n.disable || (e.currentTarget.setPointerCapture(e.pointerId), s.value?.focus(), clearTimeout(p), !d(t))) return;
					g = !0;
					let r = () => {
						d(t) && (p = setTimeout(r, cn));
					};
					p = setTimeout(r, sn);
				}(t, e),
				onLostpointercapture: C,
				onClick: (t) => function(e, t) {
					if (v && e.detail !== 0) return;
					g = d(t);
					let n = s.value?.getNativeElement(), r = g && document.activeElement !== n;
					C(), r && n.dispatchEvent(new FocusEvent("blur"));
				}(t, e)
			}, [(y(), i("svg", an, [a("path", { d: r }, null, 8, on)]))], 42, rn)), 64))], 32)]),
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
ln = [
	"aria-disabled",
	"aria-required",
	"aria-invalid",
	"aria-describedby"
], un = [
	"aria-checked",
	"aria-disabled",
	"data-state",
	"data-disabled",
	"tabindex",
	"onClick",
	"onKeydown",
	"onKeyup"
], dn = {
	key: 0,
	"data-slot": "radio-group-indicator",
	class: "sk:size-1/2 sk:rounded-full sk:bg-current"
}, er = ["name", "value"], tr = { class: "q-radio__label sk:min-w-0 sk:text-sm sk:font-medium sk:empty:hidden" }, nr = ["id"], rr = {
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
		}, c = b(null), l = O(), u = (e, t, n) => typeof t == "function" ? t(e) : e[t ?? n], d = q(() => n.options.map((e) => {
			let t = u(e, n.optionValue, "value"), r = E(t) === E(n.modelValue), i = e.size ?? n.size;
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
					return e && e !== "primary" && (t || r) ? `sk:border-current text-${e}` : ["sk:text-primary", n.error ? "sk:border-destructive" : "sk:border-input"];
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
			let r = C("q-icon");
			return y(), i("div", {
				ref_key: "root",
				ref: c,
				"data-slot": "radio-group",
				role: "radiogroup",
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? D(l) : void 0,
				class: m([
					"sk:flex",
					e.inline ? "sk:flex-wrap sk:items-center" : "sk:flex-col sk:items-start",
					e.inline ? e.dense ? "sk:gap-x-3 sk:gap-y-1.5" : "sk:gap-x-4 sk:gap-y-3" : e.dense ? "sk:gap-1.5" : "sk:gap-3"
				]),
				onFocusin: n[1] ||= (e) => _("focus", e),
				onFocusout: n[2] ||= (e) => _("blur", e)
			}, [(y(!0), i(ae, null, x(d.value, (e, o) => (y(), i("div", {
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
				e.icon ? (y(), Y(r, {
					key: 0,
					name: e.icon,
					class: m(["sk:rounded-full sk:text-xl sk:group-focus-visible/radio:ring-3 sk:group-focus-visible/radio:ring-ring/50", e.color]),
					style: g(e.size && { fontSize: e.size }),
					"aria-hidden": "true"
				}, null, 8, [
					"name",
					"class",
					"style"
				])) : (y(), i("span", {
					key: 1,
					"data-slot": "radio-group-circle",
					class: m([
						"sk:box-border sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-full sk:border",
						"sk:shadow-xs sk:transition-shadow sk:dark:bg-input/30 sk:group-focus-visible/radio:border-ring",
						"sk:group-focus-visible/radio:ring-3 sk:group-focus-visible/radio:ring-ring/50",
						e.color
					]),
					style: g(e.size && {
						width: e.size,
						height: e.size
					}),
					"aria-hidden": "true"
				}, [e.checked ? (y(), i("span", dn)) : $("", !0)], 6)),
				e.name && e.checked && !e.disable ? (y(), i("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: e.value
				}, null, 8, er)) : $("", !0),
				a("span", tr, [t.$slots[`label-${o}`] ? S(t.$slots, `label-${o}`, f({ ref_for: !0 }, e.option), void 0, void 0, 0) : S(t.$slots, "label", f({ ref_for: !0 }, e.option), () => [s(T(e.label), 1)], void 0, 1)])
			], 42, un))), 128)), e.error && e.errorMessage ? (y(), i("div", {
				key: 0,
				id: D(l),
				role: "alert",
				class: "sk:basis-full sk:text-sm sk:text-destructive"
			}, T(e.errorMessage), 9, nr)) : $("", !0)], 42, ln);
		};
	}
},
// src/select/Select.vue
ir = [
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
], ar = {
	key: 0,
	class: "sk:flex sk:flex-wrap sk:gap-1 sk:py-1"
}, or = {
	key: 1,
	class: "sk:truncate"
}, sr = {
	key: 2,
	class: "sk:truncate sk:text-muted-foreground"
}, cr = [
	"name",
	"value",
	"disabled"
], lr = [
	"id",
	"aria-label",
	"aria-multiselectable"
], ur = [
	"id",
	"aria-selected",
	"aria-disabled",
	"onMousemove",
	"onClick"
], dr = {
	key: 0,
	class: "sk:absolute sk:right-2 sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, ei = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Select",
	props: {
		...J,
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
		let r = e, l = n, d = ee(), _ = q(() => {
			let { class: e, style: t, ...n } = d;
			return n;
		}), w = b(null), E = b(null), M = b(!1), P = b(-1), F = O(), I = k(), te = q(() => Object.keys(I).filter((e) => e !== "default")), L = q(() => r.for || F), R = O(), z = (e) => typeof e == "object" && e ? e.value : e, ne = (e) => String((typeof e == "object" && e ? e.label : e) ?? ""), B = (e) => !!e?.disable, V = q(() => r.multiple ? Array.isArray(r.modelValue) ? r.modelValue : [] : r.modelValue === null || r.modelValue === void 0 ? [] : [r.modelValue]), H = q(() => new Set(V.value.map(z))), ie = q(() => String(r.displayValue ?? V.value.map(ne).join(", "))), U = q(() => !r.disable && !r.readonly);
		function W() {
			U.value && !M.value && r.options.length && (P.value = r.options.findIndex((e) => H.value.has(z(e))), M.value = !0);
		}
		function G() {
			M.value = !1;
		}
		A(M, (e) => l(e ? "popup-show" : "popup-hide")), A([M, P], async () => {
			await p(), M.value && E.value?.children[P.value]?.scrollIntoView({ block: "nearest" });
		}), A(() => r.options.length, (e) => {
			e || G(), P.value >= e && (P.value = -1);
		});
		function oe(e) {
			if (B(e)) return;
			let t = H.value.has(z(e));
			r.multiple ? l("update:modelValue", t ? se(e) : [...V.value, e]) : (t || l("update:modelValue", e), G());
		}
		function se(e) {
			return V.value.filter((t) => z(t) !== z(e));
		}
		function ce() {
			l("update:modelValue", null), l("clear", r.modelValue), w.value?.focus();
		}
		function le(e) {
			e.target.closest("[data-slot=input-addon], [data-slot=input-clear], [data-slot=chip-remove]") || (w.value?.focus(), M.value ? G() : W());
		}
		function K(e, t) {
			for (let n = e; n >= 0 && n < r.options.length; n += t) if (!B(r.options[n])) {
				P.value = n;
				return;
			}
		}
		let ue = "", de;
		function J(e) {
			if (!U.value || e.ctrlKey || e.metaKey) return;
			let t = r.options.length - 1;
			if (e.key === "Tab") return G();
			if (e.key === "ArrowDown") M.value && !e.altKey ? K(P.value + 1, 1) : W();
			else if (e.key === "ArrowUp") M.value ? e.altKey ? G() : K(P.value < 0 ? t : P.value - 1, -1) : W();
			else if (e.key === "Home" && M.value) K(0, 1);
			else if (e.key === "End" && M.value) K(t, -1);
			else if (e.key === "Enter" || e.key === " " && !ue) M.value ? P.value >= 0 && oe(r.options[P.value]) : W();
			else if (e.key.length === 1 && !e.altKey) {
				let t = e.key;
				clearTimeout(de), de = setTimeout(() => ue = "", 500), ue += t.toLocaleLowerCase();
				let n = (e) => !B(e) && ne(e).toLocaleLowerCase().startsWith(ue), i = ue.length === 1 ? P.value + 1 : Math.max(P.value, 0), a = r.options.findIndex((e, t) => t >= i && n(e));
				W();
				let o = a >= 0 ? a : r.options.findIndex(n);
				o >= 0 && (P.value = o);
			} else return;
			e.preventDefault();
		}
		return t({
			focus: () => w.value?.focus(),
			blur: () => w.value?.blur(),
			showPopup: W,
			hidePopup: G
		}), v(() => {
			r.autofocus && w.value?.focus();
		}), (t, n) => {
			let p = C("q-icon"), v = C("q-menu");
			return y(), Y(ut, f(D(et)(r), {
				for: L.value,
				"control-id": L.value,
				"show-clear": e.clearable && V.value.length > 0 && U.value,
				class: D(d).class,
				style: D(d).style,
				onClear: ce,
				onBoxClick: le
			}), o({
				control: j(() => [a("div", f({
					ref_key: "control",
					ref: w,
					"data-slot": "select-trigger",
					"data-control": "",
					role: "combobox",
					"aria-haspopup": "listbox",
					"aria-label": t.label,
					"aria-expanded": M.value,
					"aria-controls": M.value ? D(R) : void 0,
					"aria-activedescendant": M.value && P.value >= 0 ? `${D(R)}-${P.value}` : void 0,
					"aria-required": t.required || void 0,
					"aria-invalid": t.error || void 0,
					"aria-disabled": t.disable || void 0,
					"aria-readonly": e.readonly || void 0,
					"aria-describedby": t.error || t.hint ? `${L.value}-description` : void 0,
					"data-autofocus": e.autofocus || void 0
				}, _.value, {
					id: L.value,
					tabindex: t.disable ? -1 : e.tabindex,
					class: ["sk:flex sk:min-h-5 sk:min-w-8 sk:flex-1 sk:items-center sk:outline-none sk:select-none", U.value && "sk:cursor-pointer"],
					onKeydown: J
				}), [e.useChips && V.value.length ? (y(), i("span", ar, [(y(!0), i(ae, null, x(V.value, (t) => (y(), i("span", {
					key: z(t),
					class: "sk:inline-flex sk:items-center sk:gap-1 sk:rounded-sm sk:bg-secondary sk:px-1.5 sk:py-0.5 sk:text-xs sk:font-medium sk:text-secondary-foreground"
				}, [a("span", null, T(ne(t)), 1), U.value ? (y(), Y(p, {
					key: 0,
					name: "cancel",
					"data-slot": "chip-remove",
					class: "sk:cursor-pointer sk:opacity-60 sk:hover:opacity-100",
					onClick: (n) => l("update:modelValue", e.multiple ? se(t) : null)
				}, null, 8, ["onClick"])) : $("", !0)]))), 128))])) : ie.value ? (y(), i("span", or, T(ie.value), 1)) : e.placeholder ? (y(), i("span", sr, T(e.placeholder), 1)) : $("", !0)], 16, ir), e.name ? (y(), i("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: ie.value,
					disabled: t.disable
				}, null, 8, cr)) : $("", !0)]),
				default: j(() => [S(t.$slots, "default"), c(v, {
					modelValue: M.value,
					"onUpdate:modelValue": n[1] ||= (e) => M.value = e,
					fit: "",
					"no-parent-event": "",
					"no-focus": "",
					"no-refocus": "",
					offset: [0, 4],
					"transition-duration": 100,
					"data-slot": "popover",
					class: m([D(re), e.popupContentClass]),
					style: g(e.popupContentStyle)
				}, {
					default: j(() => [a("div", {
						id: D(R),
						ref_key: "list",
						ref: E,
						role: "listbox",
						"aria-label": t.label,
						"aria-multiselectable": e.multiple || void 0,
						onMousedown: n[0] ||= N(() => {}, ["prevent"])
					}, [(y(!0), i(ae, null, x(e.options, (e, t) => (y(), i("div", {
						id: `${D(R)}-${t}`,
						key: z(e),
						role: "option",
						"aria-selected": H.value.has(z(e)),
						"aria-disabled": B(e) || void 0,
						class: m([
							"sk:relative sk:flex sk:min-h-8 sk:cursor-default sk:items-center sk:rounded-sm sk:py-1.5 sk:pr-8 sk:pl-2 sk:select-none",
							B(e) && "sk:opacity-50",
							t === P.value && "sk:bg-accent sk:text-accent-foreground"
						]),
						onMousemove: (n) => B(e) || (P.value = t),
						onClick: (t) => oe(e)
					}, [s(T(ne(e)) + " ", 1), H.value.has(z(e)) ? (y(), i("svg", dr, [...n[3] ||= [a("path", { d: "M20 6 9 17l-5-5" }, null, -1)]])) : $("", !0)], 42, ur))), 128))], 40, lr)]),
					_: 1
				}, 8, [
					"modelValue",
					"class",
					"style"
				])]),
				_: 2
			}, [e.hideDropdownIcon ? void 0 : {
				name: "indicator",
				fn: j(() => [e.dropdownIcon ? (y(), Y(p, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-lg sk:opacity-50",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (y(), i("svg", {
					key: 1,
					class: m(["sk:size-4 sk:shrink-0 sk:opacity-50", U.value && "sk:cursor-pointer"]),
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"aria-hidden": "true"
				}, [...n[2] ||= [a("path", { d: "m6 9 6 6 6-6" }, null, -1)]], 2))]),
				key: "0"
			}, x(te.value, (e) => ({
				name: e,
				fn: j((n) => [S(t.$slots, e, h(u(n || {})))])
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
ti = ["id"], ni = [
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
], ri = ["name", "value"], ii = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, ai = {
	key: 1,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, oi = ["id"], si = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		}), u = O(), d = b(null), p = q(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), h = q(() => r.val !== void 0 && Array.isArray(r.modelValue)), _ = q(() => h.value ? p.value > -1 : r.modelValue === r.trueValue), v = q(() => h.value ? p.value === -1 : r.modelValue === r.falseValue), x = q(() => _.value ? "checked" : v.value ? "unchecked" : "indeterminate"), w = q(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[x.value] || r.icon), E = {
			xs: "30px",
			sm: "35px",
			md: "40px",
			lg: "50px",
			xl: "60px"
		}, k = q(() => `calc(${E[r.size] ?? (r.size || E.md)} * 0.4)`), A = q(() => r.color && r.color !== "primary" ? r.color : null), j = q(() => _.value ? A.value ? `bg-${A.value}` : "sk:bg-primary" : "sk:bg-input sk:dark:bg-input/80"), P = q(() => _.value ? A.value ? `sk:bg-white text-${A.value}` : "sk:bg-background sk:text-primary sk:dark:bg-primary-foreground" : r.keepColor && A.value ? `bg-${A.value} text-white` : r.keepColor && r.color ? "sk:bg-primary sk:text-primary-foreground" : "sk:bg-background sk:text-muted-foreground sk:dark:bg-foreground sk:dark:text-background"), F = q(() => ({
			checked: "sk:translate-x-[calc(100%-2px)] sk:rtl:translate-x-[calc(2px-100%)]",
			unchecked: "sk:translate-x-0",
			indeterminate: "sk:translate-x-[calc(50%-1px)] sk:rtl:translate-x-[calc(1px-50%)]"
		})[x.value]);
		function I(e) {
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
			toggle: I,
			focus: () => d.value?.focus(),
			blur: () => d.value?.blur()
		}), (t, n) => {
			let r = C("q-icon");
			return y(), i("div", {
				id: D(c).id,
				"data-slot": "switch-field",
				class: m(["sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle", D(c).class]),
				style: g(D(c).style)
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
				"aria-describedby": e.error && e.errorMessage ? D(u) : void 0,
				onClick: N(I, ["stop", "prevent"]),
				onKeydown: n[0] ||= M(N(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: M(N(I, ["stop", "prevent"]), ["enter", "space"])
			}, l.value, {
				"data-state": x.value,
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
					style: g({ fontSize: k.value }),
					class: m([
						"sk:box-border sk:inline-flex sk:h-[1.15em] sk:w-[2em] sk:shrink-0 sk:items-center sk:rounded-full sk:border",
						"sk:shadow-xs sk:transition-all sk:group-focus-visible/switch:border-ring",
						"sk:group-focus-visible/switch:ring-3 sk:group-focus-visible/switch:ring-ring/50",
						e.error && !_.value ? "sk:border-destructive" : "sk:border-transparent",
						j.value
					])
				}, [a("span", {
					"data-slot": "switch-thumb",
					class: m([
						"sk:pointer-events-none sk:flex sk:size-[1em] sk:items-center sk:justify-center sk:rounded-full",
						"sk:transition-transform",
						P.value,
						F.value
					])
				}, [w.value ? (y(), Y(r, {
					key: 0,
					name: w.value,
					size: "0.75em",
					color: _.value ? e.iconColor : void 0
				}, null, 8, ["name", "color"])) : $("", !0)], 2)], 6),
				e.name && _.value && !e.disable ? (y(), i("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: h.value ? e.val : e.trueValue
				}, null, 8, ri)) : $("", !0),
				a("span", ii, [s(T(e.label), 1), S(t.$slots, "default")]),
				e.required ? (y(), i("span", ai, "*")) : $("", !0)
			], 16, ni), e.error && e.errorMessage ? (y(), i("span", {
				key: 0,
				id: D(u),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, T(e.errorMessage), 9, oi)) : $("", !0)], 14, ti);
		};
	}
}),
// src/slider/Slider.vue
ci = [
	"role",
	"data-disabled",
	"data-orientation"
], li = [
	"tabindex",
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], ui = ["onKeydown"], di = ["name", "value"], ea = 2, ta = 4, na = "var(--slider-thumb) / 2", ra = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let S = q(() => h(r.min, 0)), C = q(() => h(r.max, 100)), w = q(() => h(r.step, 1)), E = q(() => Math.max(S.value, h(r.innerMin, S.value))), O = q(() => Math.min(C.value, h(r.innerMax, C.value))), k = q(() => !r.disable && !r.readonly && E.value < O.value), j = q(() => r.range && (r.dragRange || r.dragOnlyRange)), M = q(() => k.value ? r.tabindex || 0 : -1), P = q(() => r.vertical ? r.reverse : r.reverse !== (u.rtl === !0)), F = q(() => (r.vertical ? ["top", "bottom"] : ["left", "right"])[Number(P.value)]), I = q(() => (r.vertical ? ["bottom", "top"] : ["right", "left"])[Number(P.value)]);
		function te(e) {
			return w.value === 0 ? e : Number.parseFloat(e.toFixed(Math.max(v(w.value), v(E.value))));
		}
		function L(e) {
			return C.value === S.value ? 0 : (e - S.value) / (C.value - S.value);
		}
		function R(e) {
			let t = S.value + e * (C.value - S.value);
			return w.value > 0 && (t = E.value + Math.round((t - E.value) / w.value) * w.value), d(te(t), E.value, O.value);
		}
		let z = q(() => {
			let e = O.value - E.value, t = d(h(r.minRange, 0), 0, e);
			return {
				min: t,
				max: d(h(r.maxRange, e), t, e)
			};
		});
		function ne(e, t) {
			return r.range ? e === 0 ? [Math.max(E.value, t - z.value.max), t - z.value.min] : [t + z.value.min, Math.min(O.value, t + z.value.max)] : [E.value, O.value];
		}
		let B = q(() => (r.range ? [r.modelValue?.min, r.modelValue?.max] : [r.modelValue]).map((e) => h(e, null))), V = q(() => B.value.includes(null)), H = (e) => e.join("|"), re = q(() => B.value.map(String).join("|"));
		function ie([e, t]) {
			let n = d(e ?? E.value, E.value, O.value);
			if (!r.range) return [n];
			let i = d(t ?? O.value, E.value, O.value);
			return (r.minRange !== void 0 || r.maxRange !== void 0) && (i = d(i, n + z.value.min, n + z.value.max)) > O.value && (i = O.value, n = i - z.value.min), [n, i];
		}
		let U = b(ie(B.value)), W = re.value, G = [], oe = null;
		function se() {
			clearTimeout(oe), G = [], W = re.value, U.value = ie(B.value);
		}
		function ce() {
			return Z !== null || K !== null;
		}
		A(re, (e) => {
			clearTimeout(oe);
			let t = G.indexOf(e);
			G = t < 0 ? [] : G.slice(t + 1), G.length === 0 ? ce() || se() : oe = setTimeout(() => {
				G = [], ce() || se();
			}, 2e3);
		}), A([
			E,
			O,
			z
		], () => {
			U.value = ie(G.length || ce() ? U.value : B.value);
		}), _(() => clearTimeout(oe));
		let le = () => r.range ? {
			min: U.value[0],
			max: U.value[1]
		} : U.value[0], K = null;
		function ue() {
			K ??= W;
		}
		function de() {
			let e = H(U.value);
			e !== W && (W = e, G.push(e), o("update:modelValue", le()));
		}
		function J() {
			if (K === null || Z) return;
			let e = le(), t = K !== H(U.value);
			K = null, G.length === 0 && se(), t && o("change", e);
		}
		let Y = b(null), et = b([]), tt = b(null), nt = b(null), X = b(null), Z = null, Q = null, rt = q(() => nt.value ?? U.value.map(L));
		function it(e) {
			let t = Y.value.getBoundingClientRect(), n = et.value[0].getBoundingClientRect(), [i, a] = r.vertical ? [e.clientY - t.top - n.height / 2, t.height - n.height] : [e.clientX - t.left - n.width / 2, t.width - n.width], o = a > 0 ? d(i / a, 0, 1) : 0, s = [L(E.value), L(O.value)];
			return {
				ratio: d(P.value ? 1 - o : o, ...s),
				sensitivity: n.width / 2 / a
			};
		}
		function at({ ratio: e, sensitivity: t }) {
			if (!r.range) return 0;
			if (r.dragOnlyRange) return ea;
			let [n, i] = U.value.map(L);
			return e < n + t ? 0 : e >= i - t ? 1 : r.dragRange ? ea : +(i - e < e - n);
		}
		function ot(e) {
			let t = it(e);
			ue(), Z = {
				pointerId: e.pointerId,
				index: at(t),
				ratio: t.ratio,
				values: [...U.value]
			}, Y.value.setPointerCapture?.(e.pointerId), o("pan", "start");
		}
		function st(e) {
			let { ratio: t } = it(e), n = Z.index, i;
			if (n === ea) {
				let e = Z.values[1] - Z.values[0], n = R(t) - R(Z.ratio), r = te(d(Z.values[0] + n, E.value, O.value - e));
				U.value = [r, te(r + e)];
				let [a, o] = Z.values.map(L), s = d(t - Z.ratio, L(E.value) - a, L(O.value) - o);
				i = [a + s, o + s];
			} else {
				let e = Z.values[1 - n];
				r.range && z.value.min === 0 && (n === 0 && t > L(e) ? n = 1 : n === 1 && t < L(e) && (n = 0));
				let a = ne(n, e), o = d(R(t), ...a), s = d(t, ...a.map(L));
				U.value = r.range ? n === 0 ? [o, e] : [e, o] : [o], i = U.value.map((e, t) => t === n ? s : L(e));
			}
			nt.value = r.snap && w.value > 0 ? U.value.map(L) : i, X.value !== n && (X.value = n, (n === ea ? tt.value : et.value[n])?.focus({ preventScroll: !0 })), de();
		}
		function ct() {
			Q = null, Z && (Z = null, nt.value = null, X.value = null, J(), o("pan", "end"));
		}
		function lt(e) {
			k.value && !Z && e.isPrimary && e.button === 0 && (e.pointerType === "mouse" ? (ot(e), st(e)) : Q = e);
		}
		function ut(e) {
			if (Q?.pointerId === e.pointerId) {
				let t = r.vertical ? e.clientY - Q.clientY : e.clientX - Q.clientX;
				if (Math.abs(t) < ta) return;
				ot(Q), Q = null;
			}
			Z?.pointerId === e.pointerId && (k.value ? st(e) : ct());
		}
		function dt(e) {
			Q?.pointerId === e.pointerId && ot(Q), Z?.pointerId === e.pointerId && (k.value && st(e), ct());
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
			if (!(e.key in en) || !k.value || Z || e.altKey || e.ctrlKey || e.metaKey) return;
			e.preventDefault(), e.stopPropagation(), ue();
			let n = en[e.key];
			Number.isFinite(n) && P.value !== r.vertical && (n = -n);
			let i = n * (w.value || 1), a = (e, t, n) => d(Number.isFinite(i) ? te(e + i) : i, t, n), [o, s] = U.value;
			if (t === ea) {
				let e = a(o, E.value, O.value - (s - o));
				U.value = [e, te(e + s - o)];
			} else {
				let e = a(U.value[t], ...ne(t, U.value[1 - t]));
				U.value = U.value.map((n, r) => r === t ? e : n);
			}
			de();
		}
		function nn(e) {
			e.key in en && J();
		}
		let rn = (e) => `${e} * (100% - var(--slider-thumb)) + ${na}`;
		function an(e, t) {
			let n = e <= 0 ? "0px" : rn(e), i = t >= 1 ? "100%" : rn(t);
			return {
				[F.value]: `calc(${n})`,
				[r.vertical ? "height" : "width"]: `calc(${i} - (${n}))`
			};
		}
		let on = q(() => r.innerTrackColor !== "transparent" && (r.innerTrackColor || E.value > S.value || O.value < C.value)), sn = q(() => an(L(E.value), L(O.value))), cn = q(() => r.range ? an(...rt.value) : an(L(E.value), rt.value[0])), ln = q(() => {
			let e = r.selectionColor || r.color;
			return e && e !== "primary" ? `sk:bg-current text-${e}` : "sk:bg-primary";
		}), un = q(() => {
			let e = h(r.markers === !0 ? null : r.markers, 0) || w.value || 1, [t, n] = [L(E.value), L(O.value)], i = `calc(${e / (O.value - E.value || 1)} * (100% - 2px))`, [a, o] = r.vertical ? [`100% ${i}`, "100% 2px"] : [`${i} 100%`, "2px 100%"];
			return {
				[F.value]: `calc(${rn(t)} - 1px)`,
				[r.vertical ? "height" : "width"]: `calc(${n - t} * (100% - var(--slider-thumb)) + 2px)`,
				backgroundImage: `linear-gradient(to ${I.value}, currentColor 2px, transparent 2px), linear-gradient(currentColor, currentColor)`,
				backgroundPosition: `${F.value}, ${I.value}`,
				backgroundRepeat: "repeat, no-repeat",
				backgroundSize: `${a}, ${o}`
			};
		}), dn = q(() => r.vertical ? `sk:inset-y-0 sk:flex sk:items-center ${r.switchLabelSide ? "sk:end-full sk:me-2" : "sk:start-full sk:ms-2"}` : `sk:inset-x-0 sk:flex sk:justify-center ${r.switchLabelSide ? "sk:top-full sk:mt-1.5" : "sk:bottom-full sk:mb-1.5"}`), er = q(() => U.value.map((e, t) => {
			let n = r.range ? ["left", "right"][t] : "", i = (e) => r[n + e] ?? r[e[0].toLowerCase() + e.slice(1)], a = i("ThumbColor") || r.color, o = i("LabelColor") || a, c = i("LabelTextColor"), l = r.range ? r[`${n}LabelValue`] : r.labelValue, d = ne(t, U.value[1 - t]), f = o && o !== "primary";
			return {
				label: l ?? e,
				thumbClass: a && a !== "primary" ? `sk:border-current text-${a}` : "sk:border-primary",
				labelClass: [f ? `bg-${o}` : "sk:bg-primary", c ? `text-${c}` : f ? "text-white" : "sk:text-primary-foreground"],
				aria: {
					role: "slider",
					tabindex: M.value,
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
		} }), (t, n) => (y(), i("div", f({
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
			ref: Y,
			"data-slot": "slider-control",
			class: m([
				"sk:group/slider sk:relative sk:flex sk:size-full sk:items-center sk:justify-center",
				e.vertical ? "sk:touch-pan-x" : "sk:touch-pan-y",
				e.disable ? "sk:cursor-not-allowed" : k.value ? X.value === null ? "sk:cursor-grab" : "sk:cursor-grabbing" : "sk:cursor-default"
			]),
			style: g({ "--slider-thumb": e.thumbSize || "1rem" }),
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
					e.vertical ? "sk:h-full sk:w-1.5" : "sk:h-1.5 sk:w-full",
					e.trackColor ? `bg-${e.trackColor}` : "sk:bg-muted"
				]),
				style: g({ [e.vertical ? "width" : "height"]: e.trackSize })
			}, [
				on.value ? (y(), i("div", {
					key: 0,
					"data-slot": "slider-inner-track",
					class: m([
						"sk:absolute",
						e.vertical ? "sk:w-full" : "sk:h-full",
						e.innerTrackColor ? `bg-${e.innerTrackColor}` : "sk:bg-muted-foreground/25"
					]),
					style: g(sn.value)
				}, null, 6)) : $("", !0),
				e.selectionColor !== "transparent" && (!V.value || nt.value) ? (y(), i("div", {
					key: 1,
					"data-slot": "slider-range",
					class: m([
						"sk:absolute",
						e.vertical ? "sk:w-full" : "sk:h-full",
						ln.value
					]),
					style: g(cn.value)
				}, null, 6)) : $("", !0),
				e.markers === !1 ? $("", !0) : (y(), i("div", {
					key: 2,
					"data-slot": "slider-markers",
					class: m(["sk:absolute sk:text-muted-foreground/60", e.vertical ? "sk:w-full" : "sk:h-full"]),
					style: g(un.value)
				}, null, 6))
			], 6),
			j.value ? (y(), i("div", f({
				key: 0,
				ref_key: "rangeHandle",
				ref: tt,
				"data-slot": "slider-range-handle",
				role: "slider",
				tabindex: M.value,
				"aria-label": D(u).label.range,
				"aria-valuemin": E.value,
				"aria-valuemax": O.value,
				"aria-valuenow": U.value[0],
				"aria-valuetext": `${er.value[0].label}–${er.value[1].label}`
			}, tr.value, {
				class: ["sk:absolute sk:rounded-full sk:outline-none sk:ring-ring/50 sk:focus-visible:ring-4", e.vertical ? "sk:w-1.5" : "sk:h-1.5"],
				style: cn.value,
				onKeydown: n[0] ||= (e) => tn(e, ea),
				onKeyup: nn,
				onBlur: J
			}), null, 16, li)) : $("", !0),
			(y(!0), i(ae, null, x(er.value, (t, n) => (y(), i("div", f({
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
					"sk:bg-white sk:shadow-sm sk:ring-ring/50 sk:outline-none sk:transition-[box-shadow,opacity]",
					"sk:focus-visible:ring-4",
					k.value && "sk:hover:ring-4",
					(X.value === n || X.value === ea) && "sk:ring-4",
					X.value === n && "sk:z-1",
					V.value && !nt.value && "sk:not-focus-visible:not-group-hover/slider:opacity-0",
					t.thumbClass
				],
				style: { [F.value]: `calc(${rt.value[n]} * (100% - var(--slider-thumb)))` },
				onKeydown: (e) => tn(e, n),
				onKeyup: nn,
				onBlur: J
			}), [e.label || e.labelAlways ? (y(), i("div", {
				key: 0,
				"data-slot": "slider-label",
				class: m([
					"sk:pointer-events-none sk:absolute sk:transition-opacity",
					dn.value,
					!e.labelAlways && X.value !== n && X.value !== ea && "sk:not-group-hover/slider:not-group-focus-visible/thumb:opacity-0"
				]),
				"aria-hidden": "true"
			}, [a("span", {
				class: m(["sk:rounded-md sk:px-1.5 sk:py-0.5 sk:text-xs sk:whitespace-nowrap", t.labelClass]),
				style: g(function(e) {
					if (r.vertical) return;
					let t = P.value ? 1 - e : e;
					return { transform: `translateX(calc(${t - .5} * var(--slider-thumb) + ${50 - 100 * t}%))` };
				}(rt.value[n]))
			}, T(t.label), 7)], 2)) : $("", !0)], 16, ui))), 128)),
			e.name && !e.disable ? (y(), i("input", {
				key: 1,
				type: "hidden",
				name: e.name,
				value: H(B.value)
			}, null, 8, di)) : $("", !0)
		], 38)], 16, ci));
	}
}),
// src/slider/index.mjs
ia = [
	"markerLabels",
	"trackImg",
	"innerTrackImg",
	"selectionImg",
	"thumbPath"
], aa = ["marker-label", "marker-label-group"], oa = (e) => e != null && e !== !1, sa = (e) => e.replace(/-(\w)/g, (e, t) => t.toUpperCase());
function ca(e, t) {
	return {
		inheritAttrs: !1,
		setup(n, { attrs: r, slots: i }) {
			return () => Object.entries(r).some(([e, t]) => ia.includes(sa(e)) && oa(t)) || aa.some((e) => e in i) ? d(C(e), r, i) : d(ra, {
				...r,
				range: t
			});
		}
	};
}
var la = ca("q-slider", !1), ua = ca("q-range", !0);
export { H as Button, t as Checkbox, e as DropdownButton, nn as Input, r as Number, rr as Radio, ua as Range, ei as Select, la as Slider, si as Switch };

//# sourceMappingURL=index.js.map
