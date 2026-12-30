import { computed as N, createBlock as z, createCommentVNode as $, createElementBlock as r, createElementVNode as i, createTextVNode as a, createVNode as o, mergeProps as s, normalizeClass as c, normalizeStyle as l, onMounted as u, openBlock as d, ref as f, renderSlot as p, resolveComponent as m, resolveDynamicComponent as h, toDisplayString as g, unref as _, useAttrs as v, useId as y, withCtx as b, withKeys as x, withModifiers as S } from "vue";
// src/button/variants.mjs
var C = "sk:inline-flex sk:items-center sk:justify-center sk:gap-2 sk:shrink-0 sk:relative sk:align-middle sk:text-sm sk:font-medium sk:whitespace-nowrap sk:transition-all sk:outline-none sk:cursor-pointer sk:select-none sk:active:not-data-disabled:not-aria-[haspopup]:translate-y-px sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50 sk:data-disabled:opacity-50! sk:data-disabled:cursor-not-allowed", w = {
	default: "sk:bg-primary sk:text-primary-foreground sk:not-data-disabled:hover:bg-primary/90",
	destructive: "sk:bg-destructive sk:text-white sk:not-data-disabled:hover:bg-destructive/90 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40 sk:dark:bg-destructive/60",
	outline: "sk:border sk:border-border sk:bg-background sk:text-foreground sk:shadow-xs sk:not-data-disabled:hover:bg-accent sk:not-data-disabled:hover:text-accent-foreground sk:dark:bg-input/30 sk:dark:border-input sk:dark:not-data-disabled:hover:bg-input/50",
	secondary: "sk:bg-secondary sk:text-secondary-foreground sk:not-data-disabled:hover:bg-secondary/80",
	ghost: "sk:not-data-disabled:hover:bg-accent sk:not-data-disabled:hover:text-accent-foreground sk:dark:not-data-disabled:hover:bg-accent/50",
	link: "sk:text-primary sk:underline-offset-4 sk:not-data-disabled:hover:underline"
}, T = "sk:not-data-disabled:hover:brightness-90", E = "sk:border sk:border-current sk:not-data-disabled:hover:bg-current/10", D = "sk:not-data-disabled:hover:bg-current/10", O = {
	xs: "sk:min-h-6 sk:min-w-6 sk:gap-1 sk:px-2 sk:text-xs",
	sm: "sk:min-h-8 sk:min-w-8 sk:gap-1.5 sk:px-3",
	default: "sk:min-h-9 sk:min-w-9 sk:px-4 sk:py-2",
	lg: "sk:min-h-10 sk:min-w-10 sk:px-6"
}, k = {
	xs: "sk:min-h-6 sk:min-w-6 sk:p-0.5 sk:text-xs",
	sm: "sk:min-h-8 sk:min-w-8 sk:p-1",
	default: "sk:min-h-9 sk:min-w-9 sk:p-1",
	lg: "sk:min-h-10 sk:min-w-10 sk:p-1"
}, A = {
	md: "default",
	xl: "lg"
}, j = {
	lg: "default",
	default: "sm",
	sm: "xs",
	xs: "xs"
},
// src/button/Button.vue
M = { key: 2 }, e = {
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
		let n = e, a = f(null);
		t({
			click: () => a.value?.click(),
			focus: () => a.value?.focus(),
			blur: () => a.value?.blur()
		});
		let o = N(() => n.tag === "a" || n.href !== void 0), c = N(() => n.disable || n.loading), l = N(() => n.label !== void 0 && n.label !== null && n.label !== ""), u = N(() => o.value ? {
			href: c.value ? void 0 : n.href,
			target: n.target,
			role: n.href === void 0 ? "button" : void 0,
			tabindex: c.value ? -1 : 0,
			"aria-disabled": c.value || void 0
		} : {
			type: n.type,
			disabled: c.value
		}), v = N(() => n.variant ? n.variant in w ? n.variant : "default" : n.flat ? "ghost" : n.outline ? "outline" : "default"), y = N(() => {
			let e = n.textColor ? ` text-${n.textColor}` : "";
			return n.color && n.color !== "primary" ? v.value === "outline" ? `${E} text-${n.textColor || n.color}` : ["ghost", "link"].includes(v.value) ? `${D} text-${n.textColor || n.color}` : `${T} bg-${n.color} text-${n.textColor || "white"}` : !n.color && v.value === "default" && !n.variant ? T + e : w[v.value] + e;
		}), x = N(() => {
			if (!n.size) return "default";
			let e = n.size.replace(/^icon-/, "").replace(/^icon$/, "default"), t = A[e] || e;
			return t in O ? t : null;
		}), S = N(() => n.size?.startsWith("icon") || n.round || n.icon && !l.value && !n.iconRight), P = N(() => {
			if (n.fab) return "sk:min-h-14 sk:min-w-14 sk:p-4 sk:shadow-lg";
			if (n.fabMini) return "sk:min-h-10 sk:min-w-10 sk:p-2 sk:shadow-lg";
			if (!x.value) return S.value ? "sk:p-[0.4em]" : "sk:px-[1em] sk:py-[0.4em]";
			let e = n.dense ? j[x.value] : x.value;
			return (S.value ? k : O)[e];
		}), F = N(() => n.round || n.rounded || n.fab || n.fabMini ? "sk:rounded-full" : n.square ? "sk:rounded-none" : "sk:rounded-md"), I = {
			left: "sk:justify-start",
			right: "sk:justify-end",
			between: "sk:justify-between",
			around: "sk:justify-around",
			evenly: "sk:justify-evenly"
		}, L = {
			none: "0",
			xs: "4px",
			sm: "8px",
			md: "16px",
			lg: "24px",
			xl: "32px"
		}, R = N(() => ({
			fontSize: x.value ? void 0 : n.size,
			...n.padding && {
				padding: n.padding.split(/\s+/).map((e) => L[e] || e).join(" "),
				minWidth: "0",
				minHeight: "0"
			}
		}));
		function B(e) {
			c.value && (e.preventDefault(), e.stopImmediatePropagation());
		}
		return (t, n) => {
			let f = m("q-icon");
			return d(), z(h(o.value ? "a" : "button"), s({
				ref_key: "root",
				ref: a,
				"data-slot": "button",
				"data-variant": v.value,
				"data-size": x.value || e.size,
				"data-disabled": c.value ? "" : void 0,
				"aria-busy": e.loading || void 0
			}, u.value, {
				class: [
					_(C),
					P.value,
					y.value,
					F.value,
					I[e.align],
					e.stack && "sk:flex-col"
				],
				style: R.value,
				onClickCapture: B
			}), {
				default: b(() => [
					e.loading ? p(t.$slots, "loading", {}, () => [n[0] ||= i("svg", {
						class: "sk:size-4 sk:animate-spin",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2"
					}, [i("path", {
						d: "M21 12a9 9 0 1 1-6.219-8.56",
						"stroke-linecap": "round"
					})], -1)], void 0, 0) : $("", !0),
					e.icon && !e.loading ? (d(), z(f, {
						key: 1,
						name: e.icon,
						class: "sk:text-[1.3em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : $("", !0),
					l.value ? (d(), r("span", M, g(e.label), 1)) : $("", !0),
					e.iconRight ? (d(), z(f, {
						key: 3,
						name: e.iconRight,
						class: "sk:text-[1.3em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : $("", !0),
					p(t.$slots, "default")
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
// src/checkbox/Checkbox.vue
P = [
	"aria-label",
	"aria-checked",
	"aria-disabled",
	"data-state",
	"data-disabled",
	"tabindex"
], F = {
	key: 0,
	class: "sk:size-3.5",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.5",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, I = ["d"], L = ["name", "value"], R = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, t = {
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
		let o = e, s = n, l = f(null), u = N(() => Array.isArray(o.modelValue) ? o.modelValue.indexOf(o.val) : -1), h = N(() => o.val !== void 0 && Array.isArray(o.modelValue)), _ = N(() => h.value ? u.value > -1 : o.modelValue === o.trueValue), v = N(() => h.value ? u.value === -1 : o.modelValue === o.falseValue), y = N(() => _.value ? "checked" : v.value ? "unchecked" : "indeterminate"), b = N(() => ({
			checked: o.checkedIcon,
			unchecked: o.uncheckedIcon,
			indeterminate: o.indeterminateIcon
		})[y.value]), C = N(() => y.value === "unchecked" ? "sk:border-input sk:dark:bg-input/30" : o.color && o.color !== "primary" ? `sk:border-transparent bg-${o.color} text-white` : "sk:border-primary sk:bg-primary sk:text-primary-foreground");
		function w() {
			o.disable || s("update:modelValue", function() {
				if (h.value) return _.value ? o.modelValue.filter((e, t) => t !== u.value) : [...o.modelValue, o.val];
				let e = o.toggleOrder === "ft";
				if (_.value) {
					if (!e || !o.toggleIndeterminate) return o.falseValue;
				} else if (v.value) {
					if (e || !o.toggleIndeterminate) return o.trueValue;
				} else return e ? o.falseValue : o.trueValue;
				return o.indeterminateValue;
			}());
		}
		return t({
			toggle: w,
			focus: () => l.value?.focus(),
			blur: () => l.value?.blur()
		}), (t, n) => {
			let o = m("q-icon");
			return d(), r("div", {
				ref_key: "root",
				ref: l,
				"data-slot": "checkbox",
				role: "checkbox",
				"aria-label": e.label,
				"aria-checked": y.value === "indeterminate" ? "mixed" : _.value,
				"aria-disabled": e.disable || void 0,
				"data-state": y.value,
				"data-disabled": e.disable ? "" : void 0,
				tabindex: e.disable ? -1 : e.tabindex,
				class: c([
					"sk:group/checkbox sk:inline-flex sk:items-center sk:gap-2 sk:align-middle sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				]),
				onClick: w,
				onKeydown: n[0] ||= x(S(() => {}, ["prevent"]), ["enter", "space"]),
				onKeyup: x(w, ["enter", "space"])
			}, [
				b.value ? (d(), z(o, {
					key: 0,
					name: b.value,
					class: c(["sk:text-xl", _.value && e.color && `text-${e.color}`]),
					"aria-hidden": "true"
				}, null, 8, ["name", "class"])) : (d(), r("span", {
					key: 1,
					"data-slot": "checkbox-box",
					class: c([
						"sk:relative sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-[4px] sk:border",
						"sk:shadow-xs sk:transition-shadow sk:group-focus-visible/checkbox:border-ring",
						"sk:group-focus-visible/checkbox:ring-3 sk:group-focus-visible/checkbox:ring-ring/50",
						C.value
					])
				}, [y.value === "unchecked" ? $("", !0) : (d(), r("svg", F, [i("path", { d: _.value ? "M20 6 9 17l-5-5" : "M5 12h14" }, null, 8, I)]))], 2)),
				e.name && _.value && !e.disable ? (d(), r("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: h.value ? e.val : e.trueValue
				}, null, 8, L)) : $("", !0),
				i("span", R, [a(g(e.label), 1), p(t.$slots, "default")])
			], 42, P);
		};
	}
},
// src/input/Input.vue
B = ["data-invalid", "data-disabled"], V = ["for"], H = { class: "sk:flex sk:w-full sk:items-center sk:gap-2" }, U = {
	key: 0,
	"data-slot": "input-addon"
}, W = {
	key: 1,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, G = { class: "sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:items-center" }, K = [
	"aria-label",
	"aria-invalid",
	"aria-describedby",
	"data-autofocus",
	"id",
	"type",
	"value",
	"maxlength",
	"disabled",
	"readonly"
], q = {
	key: 0,
	class: "sk:pointer-events-none sk:absolute sk:inset-0 sk:flex sk:items-center sk:overflow-hidden sk:whitespace-pre",
	"aria-hidden": "true"
}, J = { class: "sk:invisible" }, Y = { class: "sk:text-muted-foreground" }, X = {
	key: 2,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, Z = {
	key: 5,
	"data-slot": "input-addon"
}, Q = {
	key: 1,
	class: "sk:flex sk:justify-between sk:gap-2 sk:text-sm sk:text-muted-foreground"
}, ee = ["id"], te = ["id"], ne = { key: 0 }, n = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Input",
	props: {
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
		label: String,
		hint: String,
		hideHint: Boolean,
		prefix: String,
		suffix: String,
		error: {
			type: Boolean,
			default: null
		},
		errorMessage: String,
		noErrorIcon: Boolean,
		counter: Boolean,
		maxlength: [String, Number],
		clearable: Boolean,
		clearIcon: {
			type: String,
			default: "cancel"
		},
		loading: Boolean,
		disable: Boolean,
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
		],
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
		},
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
		lazyRules: [Boolean, String],
		loopback: Boolean
	},
	emits: ["update:modelValue", "clear"],
	setup(e, { expose: t, emit: n }) {
		let h = e, b = n, x = v(), S = N(() => {
			let { class: e, style: t, ...n } = x;
			return n;
		}), C = f(null), w = y(), T = N(() => h.for || w), E = f(null), D = N(() => String(h.modelValue ?? ""));
		function O(e) {
			e.isComposing ? E.value = e.target.value : k(e);
		}
		function k(e) {
			E.value = null, b("update:modelValue", e.target.value);
		}
		function A() {
			b("update:modelValue", null), b("clear", h.modelValue), C.value?.focus();
		}
		let j = N(() => {
			let e = h.rounded ? "sk:rounded-full sk:px-4" : h.square ? "sk:px-3" : "sk:rounded-md sk:px-3", t = h.dense ? "sk:min-h-8" : "sk:min-h-9";
			return h.borderless ? [
				e,
				t,
				"sk:border-transparent"
			] : h.filled || h.standout ? [
				e,
				t,
				"sk:border-transparent sk:bg-muted"
			] : [
				e,
				t,
				"sk:border-input sk:shadow-xs sk:dark:bg-input/30"
			];
		});
		return t({
			focus: () => C.value?.focus(),
			blur: () => C.value?.blur(),
			select: () => C.value?.select(),
			getNativeElement: () => C.value,
			nativeEl: C
		}), u(() => {
			h.autofocus && C.value?.focus();
		}), (t, n) => {
			let u = m("q-icon");
			return d(), r("div", {
				"data-slot": "field",
				"data-invalid": e.error || void 0,
				"data-disabled": e.disable ? "" : void 0,
				class: c(["sk:inline-flex sk:min-w-0 sk:flex-col sk:gap-2 sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50", _(x).class]),
				style: l(_(x).style)
			}, [
				e.label || t.$slots.label ? (d(), r("label", {
					key: 0,
					"data-slot": "label",
					for: T.value,
					class: c(["sk:text-sm sk:leading-none sk:font-medium sk:select-none", e.labelColor && `text-${e.labelColor}`])
				}, [p(t.$slots, "label", {}, () => [a(g(e.label), 1)])], 10, V)) : $("", !0),
				i("div", H, [
					p(t.$slots, "before"),
					i("div", {
						"data-slot": "input-group",
						class: c([
							"sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:items-center sk:gap-2 sk:border sk:text-base sk:md:text-sm",
							"sk:transition-[color,box-shadow] sk:has-[input:focus-visible]:border-ring",
							"sk:has-[input:focus-visible]:ring-3 sk:has-[input:focus-visible]:ring-ring/50",
							e.error && "sk:border-destructive! sk:has-[input:focus-visible]:ring-destructive/20!",
							e.bgColor && `bg-${e.bgColor}`,
							j.value
						])
					}, [
						t.$slots.prepend ? (d(), r("span", U, [p(t.$slots, "prepend")])) : $("", !0),
						e.prefix ? (d(), r("span", W, g(e.prefix), 1)) : $("", !0),
						i("span", G, [i("input", s({
							ref_key: "native",
							ref: C,
							"data-slot": "input",
							"aria-label": e.label,
							"aria-invalid": e.error || void 0,
							"aria-describedby": e.error || e.hint ? `${T.value}-description` : void 0,
							"data-autofocus": e.autofocus || void 0
						}, S.value, {
							id: T.value,
							type: e.type,
							value: E.value ?? D.value,
							maxlength: e.maxlength,
							disabled: e.disable,
							readonly: e.readonly,
							class: ["sk:w-full sk:min-w-0 sk:placeholder:text-muted-foreground", e.inputClass],
							style: e.inputStyle,
							onInput: O,
							onCompositionend: k
						}), null, 16, K), e.shadowText ? (d(), r("span", q, [i("span", J, g(D.value), 1), i("span", Y, g(e.shadowText), 1)])) : $("", !0)]),
						e.suffix ? (d(), r("span", X, g(e.suffix), 1)) : $("", !0),
						e.clearable && D.value !== "" && !e.disable && !e.readonly ? (d(), r("button", {
							key: 3,
							type: "button",
							"data-slot": "input-clear",
							"aria-label": "Clear",
							tabindex: "-1",
							onClick: A
						}, [o(u, {
							name: e.clearIcon,
							"aria-hidden": "true"
						}, null, 8, ["name"])])) : $("", !0),
						e.loading ? p(t.$slots, "loading", {}, () => [n[0] ||= i("svg", {
							class: "sk:size-4 sk:shrink-0 sk:animate-spin sk:text-muted-foreground",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2"
						}, [i("path", {
							d: "M21 12a9 9 0 1 1-6.219-8.56",
							"stroke-linecap": "round"
						})], -1)], void 0, 4) : $("", !0),
						t.$slots.append ? (d(), r("span", Z, [p(t.$slots, "append")])) : $("", !0),
						p(t.$slots, "default")
					], 2),
					p(t.$slots, "after")
				]),
				e.error && (e.errorMessage || t.$slots.error) || e.hint || t.$slots.hint || e.counter || t.$slots.counter ? (d(), r("div", Q, [e.error && (e.errorMessage || t.$slots.error) ? (d(), r("span", {
					key: 0,
					id: `${T.value}-description`,
					role: "alert",
					class: "sk:text-destructive"
				}, [p(t.$slots, "error", {}, () => [a(g(e.errorMessage), 1)])], 8, ee)) : (d(), r("span", {
					key: 1,
					id: `${T.value}-description`,
					class: c(e.hideHint && "sk:invisible sk:in-focus-within:visible")
				}, [p(t.$slots, "hint", {}, () => [a(g(e.hint), 1)])], 10, te)), p(t.$slots, "counter", {}, () => [e.counter ? (d(), r("span", ne, g(D.value.length) + g(e.maxlength === void 0 ? "" : ` / ${e.maxlength}`), 1)) : $("", !0)])])) : $("", !0)
			], 14, B);
		};
	}
});
export { e as Button, t as Checkbox, n as Input };

//# sourceMappingURL=index.js.map
