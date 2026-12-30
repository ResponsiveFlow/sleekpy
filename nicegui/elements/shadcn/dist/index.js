import { Fragment as te, computed as V, createBlock as U, createCommentVNode as G, createElementBlock as i, createElementVNode as a, createSlots as o, createTextVNode as s, createVNode as c, getCurrentInstance as l, guardReactiveProps as u, h as d, inject as f, mergeProps as p, nextTick as m, normalizeClass as h, normalizeProps as g, normalizeStyle as _, onBeforeUnmount as v, onMounted as y, onUnmounted as b, openBlock as x, provide as S, ref as C, renderList as w, renderSlot as T, resolveComponent as E, resolveDynamicComponent as D, toDisplayString as O, toRaw as k, toRef as ee, unref as A, useAttrs as j, useId as M, useSlots as N, vModelText as P, watch as F, withCtx as I, withDirectives as L, withKeys as R, withModifiers as z } from "vue";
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
		let t = e, n = j(), r = {
			xs: "20px",
			sm: "24px",
			md: "32px",
			lg: "40px",
			xl: "48px"
		}, o = V(() => [n.class].flat(1e400).some((e) => /(^|\s)bg-/.test(e)) || Object.keys(n.style ?? {}).some((e) => e.startsWith("background"))), s = V(() => {
			let e = t.textColor ? `text-${t.textColor}` : "";
			return t.color === "primary" ? ["sk:bg-primary", e || "sk:text-primary-foreground"] : t.color ? [`bg-${t.color}`, e] : o.value ? [e] : ["sk:bg-muted", e || "sk:text-muted-foreground"];
		});
		return (t, n) => {
			let o = E("q-icon");
			return x(), i("div", {
				"data-slot": "avatar",
				class: h([
					"q-avatar sk:shrink-0 sk:select-none",
					e.square ? "q-avatar--square sk:rounded-none" : e.rounded ? "sk:rounded-lg" : "sk:rounded-full",
					"sk:after:pointer-events-none sk:after:absolute sk:after:inset-0 sk:after:box-border sk:after:rounded-[inherit]",
					"sk:after:border sk:after:border-border sk:after:mix-blend-darken sk:dark:after:mix-blend-lighten",
					s.value
				]),
				style: _(e.size && { fontSize: r[e.size] ?? e.size })
			}, [a("div", {
				class: h(["q-avatar__content row flex-center overflow-hidden sk:leading-none", !e.fontSize && "sk:text-[0.4375em] sk:[&>.q-icon]:text-[1.1428em]"]),
				style: _({ fontSize: e.fontSize })
			}, [e.icon === void 0 ? G("", !0) : (x(), U(o, {
				key: 0,
				name: e.icon
			}, null, 8, ["name"])), T(t.$slots, "default")], 6)], 6);
		};
	}
},
// src/badge/Badge.vue
B = ["data-variant"], t = {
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
		let t = e, n = j(), r = {
			default: "sk:border-transparent sk:bg-primary sk:text-primary-foreground",
			secondary: "sk:border-transparent sk:bg-secondary sk:text-secondary-foreground",
			destructive: "sk:border-transparent sk:bg-destructive/10 sk:text-destructive sk:dark:bg-destructive/20 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40",
			outline: "sk:border-border sk:bg-transparent sk:text-foreground",
			ghost: "sk:border-transparent sk:bg-transparent sk:text-inherit sk:hover:bg-muted sk:hover:text-muted-foreground sk:dark:hover:bg-muted/50",
			link: "sk:border-transparent sk:bg-transparent sk:text-primary sk:underline-offset-4 sk:hover:underline"
		}, a = V(() => t.variant ? t.variant in r ? t.variant : "default" : t.outline ? "outline" : "default"), o = V(() => [n.class].flat(1e400).some((e) => /(^|\s)bg-/.test(e)) || Object.keys(n.style ?? {}).some((e) => e.startsWith("background"))), c = V(() => {
			let e = t.textColor ? ` text-${t.textColor}` : "";
			if (t.color && t.color !== "primary") {
				let n = t.textColor || t.color;
				return a.value === "outline" ? `sk:border-current sk:bg-transparent text-${n}` : a.value === "ghost" ? `sk:border-transparent sk:bg-transparent sk:hover:bg-current/10 text-${n}` : a.value === "link" ? `${r.link} text-${n}` : `sk:border-transparent bg-${t.color} sk:text-white${e}`;
			}
			return !t.color && o.value ? `sk:border-transparent sk:text-white${e}` : r[a.value] + e;
		}), l = V(() => t.multiLine ? `${t.rounded ? "sk:rounded-2xl" : "sk:rounded-lg"} sk:whitespace-normal sk:wrap-anywhere` : "sk:rounded-4xl sk:whitespace-nowrap");
		return (t, n) => (x(), i("span", {
			"data-slot": "badge",
			"data-variant": a.value,
			role: "status",
			class: h([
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
			style: _({ verticalAlign: e.align })
		}, [s(O(e.label), 1), T(t.$slots, "default")], 14, B));
	}
},
// src/breadcrumb/Breadcrumb.vue
ne = {
	"aria-label": "breadcrumb",
	"data-slot": "breadcrumb",
	class: "sk:text-sm sk:text-muted-foreground"
}, H = {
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
		return S("breadcrumbSeparator", ee(() => t.separator)), (e, t) => (x(), i("nav", ne, [a("ol", H, [T(e.$slots, "default")])]));
	}
},
// src/breadcrumb/BreadcrumbItem.vue
W = {
	"data-slot": "breadcrumb-separator",
	"aria-hidden": "true",
	class: "sk:text-muted-foreground"
}, re = { key: 1 }, r = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "BreadcrumbItem",
	props: {
		label: String,
		icon: String,
		href: String,
		hasMenu: Boolean
	},
	setup(e) {
		let t = e, n = j(), r = f("breadcrumbSeparator", C("chevron_right")), o = V(() => /^[a-z0-9_]{2,}$/.test(r.value)), c = (e) => Object.fromEntries(Object.entries(n).filter(([t]) => ((e) => /^(onClick|aria-|target$|rel$|download$|tabindex$)/.test(e))(t) === e)), l = C("");
		y(() => setTimeout(() => l.value = window.path_prefix ?? ""));
		let u = V(() => (t.href?.startsWith("/") ? l.value : "") + t.href);
		function d() {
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
				attrs: { href: u.value }
			};
		}
		return (t, n) => {
			let l = E("q-icon");
			return x(), i("li", p({ "data-slot": "breadcrumb-item" }, c(!1), { class: ["sk:inline-flex sk:items-center sk:gap-1.5", d().is === "span" && "sk:text-foreground"] }), [a("span", W, [o.value ? (x(), U(l, {
				key: 0,
				name: A(r),
				class: "sk:text-[14px] sk:rtl:-scale-x-100"
			}, null, 8, ["name"])) : (x(), i(te, { key: 1 }, [s(O(A(r)), 1)], 64))]), (x(), U(D(d().is), p({
				...d().attrs,
				...c(!0)
			}, {
				"data-slot": d().is === "span" ? "breadcrumb-page" : "breadcrumb-link",
				class: [
					"sk:m-0 sk:inline-flex sk:items-center sk:gap-1 sk:border-0 sk:bg-transparent sk:p-0 sk:no-underline",
					"sk:[font:inherit] sk:text-inherit",
					d().is !== "span" && "sk:cursor-pointer sk:rounded-sm sk:outline-none sk:transition-colors sk:hover:text-foreground sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50"
				]
			}), {
				default: I(() => [
					e.icon ? (x(), U(l, {
						key: 0,
						name: e.icon,
						class: "sk:text-base",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : G("", !0),
					e.label ? (x(), i("span", re, O(e.label), 1)) : G("", !0),
					T(t.$slots, "default")
				]),
				_: 3
			}, 16, ["data-slot", "class"]))], 16);
		};
	}
}),
// src/button/variants.mjs
ie = "sk:inline-flex sk:items-center sk:justify-center sk:gap-1.5 sk:shrink-0 sk:relative sk:align-middle sk:text-sm sk:font-medium sk:whitespace-nowrap sk:outline-none sk:cursor-pointer sk:select-none sk:active:not-data-disabled:not-aria-[haspopup]:translate-y-px sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50 sk:data-disabled:opacity-50! sk:data-disabled:cursor-not-allowed", K = {
	default: "sk:bg-primary sk:text-primary-foreground sk:not-data-disabled:hover:bg-primary/80",
	destructive: "sk:bg-destructive/10 sk:text-destructive sk:not-data-disabled:hover:bg-destructive/20 sk:dark:bg-destructive/20 sk:dark:not-data-disabled:hover:bg-destructive/30 sk:focus-visible:border-destructive/40 sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40",
	outline: "sk:border sk:border-border sk:bg-background sk:text-foreground sk:not-data-disabled:hover:bg-muted sk:aria-expanded:bg-muted sk:dark:bg-input/30 sk:dark:border-input sk:dark:not-data-disabled:hover:bg-input/50",
	secondary: "sk:bg-secondary sk:text-secondary-foreground sk:not-data-disabled:hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
	ghost: "sk:not-data-disabled:hover:bg-muted sk:not-data-disabled:hover:text-foreground sk:aria-expanded:bg-muted sk:dark:not-data-disabled:hover:bg-muted/50",
	link: "sk:text-primary sk:underline-offset-4 sk:not-data-disabled:hover:underline"
}, q = "sk:transition-[box-shadow,translate,filter]", J = q + " sk:not-data-disabled:hover:brightness-90", ae = q + " sk:border sk:border-current sk:not-data-disabled:hover:bg-current/10", oe = q + " sk:not-data-disabled:hover:bg-current/10", se = {
	xs: "sk:min-h-6 sk:min-w-6 sk:gap-1 sk:px-2 sk:text-xs",
	sm: "sk:min-h-7 sk:min-w-7 sk:gap-1 sk:px-2.5 sk:text-[0.8rem]",
	default: "sk:min-h-8 sk:min-w-8 sk:px-2.5 sk:py-1",
	lg: "sk:min-h-9 sk:min-w-9 sk:px-2.5 sk:py-1"
}, ce = {
	xs: "sk:min-h-6 sk:min-w-6 sk:p-0.5 sk:text-xs",
	sm: "sk:min-h-7 sk:min-w-7 sk:p-1",
	default: "sk:min-h-8 sk:min-w-8 sk:p-1",
	lg: "sk:min-h-9 sk:min-w-9 sk:p-1"
}, Y = {
	md: "default",
	xl: "lg"
}, le = {
	lg: "default",
	default: "sm",
	sm: "xs",
	xs: "xs"
},
// src/button/Button.vue
ue = { key: 2 }, X = {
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
		let n = e, r = C(null);
		t({
			click: () => r.value?.click(),
			focus: () => r.value?.focus(),
			blur: () => r.value?.blur()
		});
		let o = V(() => n.tag === "a" || n.href !== void 0), s = V(() => n.disable || n.loading), c = V(() => n.label !== void 0 && n.label !== null && n.label !== ""), l = V(() => o.value ? {
			href: s.value ? void 0 : n.href,
			target: n.target,
			role: n.href === void 0 ? "button" : void 0,
			tabindex: s.value ? -1 : 0,
			"aria-disabled": s.value || void 0
		} : {
			type: n.type,
			disabled: s.value
		}), u = V(() => n.variant ? n.variant in K ? n.variant : "default" : n.flat ? "ghost" : n.outline ? "outline" : "default"), d = V(() => {
			let e = n.textColor ? ` text-${n.textColor}` : "";
			return n.color && n.color !== "primary" ? u.value === "outline" ? `${ae} text-${n.textColor || n.color}` : ["ghost", "link"].includes(u.value) ? `${oe} text-${n.textColor || n.color}` : `${J} bg-${n.color} text-${n.textColor || "white"}` : !n.color && u.value === "default" && !n.variant ? J + e : `sk:transition-all ${K[u.value]}${e}`;
		}), f = V(() => {
			if (!n.size) return "default";
			let e = n.size.replace(/^icon-/, "").replace(/^icon$/, "default"), t = Y[e] || e;
			return t in se ? t : null;
		}), m = V(() => n.size?.startsWith("icon") || n.round || n.icon && !c.value && !n.iconRight), h = V(() => n.dense ? le[f.value] : f.value), g = V(() => n.fab ? "sk:min-h-14 sk:min-w-14 sk:p-4 sk:shadow-lg" : n.fabMini ? "sk:min-h-10 sk:min-w-10 sk:p-2 sk:shadow-lg" : f.value ? (m.value ? ce : se)[h.value] : m.value ? "sk:p-[0.4em]" : "sk:px-[1em] sk:py-[0.4em]"), _ = V(() => n.round || n.rounded || n.fab || n.fabMini ? "sk:rounded-full" : n.square ? "sk:rounded-none" : ["xs", "sm"].includes(h.value) ? "sk:rounded-md" : "sk:rounded-lg"), v = {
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
		}, b = V(() => ({
			fontSize: f.value ? void 0 : n.size,
			...n.padding && {
				padding: n.padding.split(/\s+/).map((e) => y[e] || e).join(" "),
				minWidth: "0",
				minHeight: "0"
			}
		}));
		function S(e) {
			s.value && (e.preventDefault(), e.stopImmediatePropagation());
		}
		return (t, n) => {
			let m = E("q-icon");
			return x(), U(D(o.value ? "a" : "button"), p({
				ref_key: "root",
				ref: r,
				"data-slot": "button",
				"data-variant": u.value,
				"data-size": f.value || e.size,
				"data-disabled": s.value ? "" : void 0,
				"aria-busy": e.loading || void 0
			}, l.value, {
				class: [
					A(ie),
					g.value,
					d.value,
					_.value,
					v[e.align],
					e.stack && "sk:flex-col"
				],
				style: b.value,
				onClickCapture: S
			}), {
				default: I(() => [
					e.loading ? T(t.$slots, "loading", {}, () => [n[0] ||= a("svg", {
						class: "sk:size-4 sk:animate-spin",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "2"
					}, [a("path", {
						d: "M21 12a9 9 0 1 1-6.219-8.56",
						"stroke-linecap": "round"
					})], -1)], void 0, 0) : G("", !0),
					e.icon && !e.loading ? (x(), U(m, {
						key: 1,
						name: e.icon,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : G("", !0),
					c.value ? (x(), i("span", ue, O(e.label), 1)) : G("", !0),
					e.iconRight ? (x(), U(m, {
						key: 3,
						name: e.iconRight,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : G("", !0),
					T(t.$slots, "default")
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
de = "sk:min-w-32 sk:rounded-lg sk:bg-popover sk:p-1 sk:text-sm sk:text-popover-foreground sk:shadow-md sk:ring-1 sk:ring-foreground/10",
// src/button/DropdownButton.vue
et = ["id"], tt = {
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
}, Z = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, s = j(), l = C(r.modelValue);
		F(() => r.modelValue, (e) => l.value = e);
		let u = [
			"variant",
			"color",
			"size",
			"flat",
			"outline",
			"dense",
			"square",
			"rounded"
		], d = ["textColor", "text-color"], f = V(() => Object.fromEntries(Object.entries(s).filter(([e]) => [...u, ...d].includes(e)))), m = V(() => {
			let { id: e, class: t, style: n, ...r } = s;
			return r;
		}), g = V(() => ({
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
			class: [de, r.contentClass],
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
			let r = E("q-icon"), u = E("q-menu");
			return e.split ? (x(), i("div", {
				key: 0,
				id: A(s).id,
				"data-slot": "button-group",
				class: h(["sk:inline-flex sk:rounded-lg sk:align-middle", A(s).class]),
				style: _(A(s).style)
			}, [c(X, p(m.value, {
				disable: e.disable || e.disableMainBtn,
				onClick: n[0] ||= (e) => l.value = !1
			}), {
				default: I(() => [T(t.$slots, "label")]),
				_: 3
			}, 16, ["disable"]), c(X, p(f.value, {
				disable: e.disable || e.disableDropdown,
				"aria-label": e.toggleAriaLabel || A(s).label,
				"aria-expanded": l.value,
				"aria-haspopup": "true",
				class: "sk:px-1.5!"
			}), {
				default: I(() => [a("span", { class: h(["sk:inline-flex sk:transition-transform", l.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (x(), U(r, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-[1.15em]",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (x(), i("svg", tt, [...n[7] ||= [a("path", {
					d: "m6 9 6 6 6-6",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, null, -1)]]))], 2), e.disableDropdown ? G("", !0) : (x(), U(u, p({
					key: 0,
					modelValue: l.value,
					"onUpdate:modelValue": n[1] ||= (e) => l.value = e
				}, g.value, {
					"data-slot": "popover",
					"data-menu": "",
					onBeforeShow: n[2] ||= (e) => o("before-show", e),
					onBeforeHide: n[3] ||= (e) => o("before-hide", e),
					onShow: v,
					onHide: y
				}), {
					default: I(() => [T(t.$slots, "default")]),
					_: 3
				}, 16, ["modelValue"]))]),
				_: 3
			}, 16, [
				"disable",
				"aria-label",
				"aria-expanded"
			])], 14, et)) : (x(), U(X, p({ key: 1 }, A(s), {
				disable: e.disable || e.disableMainBtn,
				"aria-label": e.toggleAriaLabel,
				"aria-expanded": l.value,
				"aria-haspopup": "true"
			}), {
				default: I(() => [
					T(t.$slots, "label"),
					a("span", { class: h(["sk:inline-flex sk:transition-transform", l.value && !e.noIconAnimation && "sk:rotate-180"]) }, [e.dropdownIcon ? (x(), U(r, {
						key: 0,
						name: e.dropdownIcon,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : (x(), i("svg", nt, [...n[8] ||= [a("path", {
						d: "m6 9 6 6 6-6",
						"stroke-linecap": "round",
						"stroke-linejoin": "round"
					}, null, -1)]]))], 2),
					e.disableDropdown ? G("", !0) : (x(), U(u, p({
						key: 0,
						modelValue: l.value,
						"onUpdate:modelValue": n[4] ||= (e) => l.value = e
					}, g.value, {
						"data-slot": "popover",
						"data-menu": "",
						onBeforeShow: n[5] ||= (e) => o("before-show", e),
						onBeforeHide: n[6] ||= (e) => o("before-hide", e),
						onShow: v,
						onHide: y
					}), {
						default: I(() => [T(t.$slots, "default")]),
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
Q = {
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
		return (t, n) => (x(), U(D(e.tag), {
			"data-slot": "card",
			"data-theme": e.dark === null ? void 0 : e.dark ? "dark" : "light",
			class: h([
				"q-card sk:bg-card sk:text-card-foreground",
				e.square ? "sk:rounded-none" : "sk:rounded-xl",
				e.bordered && "sk:border sk:border-border",
				!e.flat && !e.bordered && "sk:ring-1 sk:ring-foreground/10",
				(e.flat || e.bordered) && "sk:shadow-none"
			])
		}, {
			default: I(() => [T(t.$slots, "default")]),
			_: 3
		}, 8, ["data-theme", "class"]));
	}
},
// src/card/CardActions.vue
$ = {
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
		}, a = V(() => t.vertical ? ["sk:flex-col", r[t.align] || r.stretch] : ["sk:flex-wrap sk:items-center", n[t.align] || n.left]);
		return (e, t) => (x(), i("div", {
			"data-slot": "card-footer",
			class: h(["q-card__actions sk:flex sk:gap-2", a.value])
		}, [T(e.$slots, "default")], 2));
	}
},
// src/card/CardSection.vue
rt = {
	__name: "CardSection",
	props: {
		tag: {
			type: String,
			default: "div"
		},
		horizontal: Boolean
	},
	setup(e) {
		return (t, n) => (x(), U(D(e.tag), {
			"data-slot": "card-content",
			class: h(["q-card__section", e.horizontal ? "q-card__section--horiz row no-wrap" : "q-card__section--vert"])
		}, {
			default: I(() => [T(t.$slots, "default")]),
			_: 3
		}, 8, ["class"]));
	}
},
// src/circular-progress/CircularProgress.vue
it = [
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"data-state",
	"data-instant"
], at = ["viewBox"], ot = [
	"cx",
	"cy",
	"r"
], st = [
	"stroke-width",
	"cx",
	"cy"
], ct = [
	"stroke-width",
	"stroke-linecap",
	"stroke-dashoffset",
	"data-empty",
	"cx",
	"cy"
], lt = { key: 1 }, ut = 50, dt = {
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
		}, r = 2 * Math.PI * ut, o = l().appContext.config.globalProperties.$q.lang, s = V(() => Math.max(Number(t.min), Math.min(Number(t.max), Number(t.value) || 0))), c = V(() => (s.value - t.min) / (t.max - t.min) || 0), u = V(() => 100 / (1 - t.thickness / 2)), d = V(() => t.thickness / 2 * u.value), f = V(() => {
			if (t.indeterminate) return r * .75;
			let e = 1 - c.value, n = t.rounded && e > 0 && e < .25 ? d.value / 2 * (1 - e / .25) : 0;
			return r * e + n;
		}), p = V(() => {
			if (t.indeterminate) return;
			let e = (o.rtl ? -1 : 1) * t.angle;
			return t.reverse === (o.rtl === !0) ? `rotate(${e - 90}deg)` : `scaleX(-1) rotate(${-90 - e}deg)`;
		}), m = (e) => e && (e === "primary" ? "sk:text-primary" : `text-${e}`);
		return (t, o) => (x(), i("div", {
			"data-slot": "circular-progress",
			role: "progressbar",
			"aria-valuemin": e.min,
			"aria-valuemax": e.max,
			"aria-valuenow": e.indeterminate ? void 0 : s.value,
			"data-state": e.indeterminate ? "indeterminate" : "determinate",
			"data-instant": e.instantFeedback ? "" : void 0,
			class: "sk:relative sk:inline-block sk:size-[1em] sk:shrink-0 sk:align-middle sk:leading-none",
			style: _({
				fontSize: n[e.size] ?? e.size,
				"--circular-duration": e.animationSpeed ? `${Number.parseFloat(e.animationSpeed)}ms` : void 0
			})
		}, [(x(), i("svg", {
			class: h(["sk:block sk:size-full", e.indeterminate && "sk:animate-spin sk:motion-reduce:[animation-duration:3s]"]),
			style: _({ transform: p.value }),
			viewBox: `${u.value / 2} ${u.value / 2} ${u.value} ${u.value}`,
			fill: "none",
			"aria-hidden": "true"
		}, [
			e.centerColor && e.centerColor !== "transparent" ? (x(), i("circle", {
				key: 0,
				"data-slot": "circular-progress-center",
				class: h(m(e.centerColor)),
				fill: "currentColor",
				cx: u.value,
				cy: u.value,
				r: ut - d.value / 2
			}, null, 10, ot)) : G("", !0),
			e.trackColor === "transparent" ? G("", !0) : (x(), i("circle", {
				key: 1,
				"data-slot": "circular-progress-track",
				class: h(m(e.trackColor) || "sk:text-muted"),
				stroke: "currentColor",
				"stroke-width": d.value,
				cx: u.value,
				cy: u.value,
				r: ut
			}, null, 10, st)),
			a("circle", {
				"data-slot": "circular-progress-indicator",
				class: h(m(e.color)),
				stroke: "currentColor",
				"stroke-width": d.value,
				"stroke-linecap": e.rounded ? "round" : "butt",
				"stroke-dasharray": r,
				"stroke-dashoffset": f.value,
				"data-empty": c.value === 0 && !e.indeterminate ? "" : void 0,
				cx: u.value,
				cy: u.value,
				r: ut
			}, null, 10, ct)
		], 14, at)), e.showValue ? (x(), i("div", {
			key: 0,
			"data-slot": "circular-progress-value",
			class: "sk:absolute sk:inset-0 sk:flex sk:items-center sk:justify-center sk:text-[0.25em] sk:tabular-nums",
			style: _({ fontSize: e.fontSize })
		}, [t.$slots.default ? T(t.$slots, "default", {}, void 0, void 0, 0) : (x(), i("div", lt, O(s.value), 1))], 4)) : G("", !0)], 12, it));
	}
},
// src/checkbox/Checkbox.vue
en = ["id"], tn = [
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
], nn = {
	key: 0,
	class: "sk:size-3.5",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2.5",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, rn = ["d"], an = ["name", "value"], on = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, sn = {
	key: 3,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, cn = ["id"], ln = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, c = j(), l = V(() => {
			let { id: e, class: t, style: n, ...r } = c;
			return r;
		}), u = M(), d = C(null), f = V(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), m = V(() => r.val !== void 0 && Array.isArray(r.modelValue)), g = V(() => m.value ? f.value > -1 : r.modelValue === r.trueValue), v = V(() => m.value ? f.value === -1 : r.modelValue === r.falseValue), y = V(() => g.value ? "checked" : v.value ? "unchecked" : "indeterminate"), b = V(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[y.value]), S = V(() => y.value === "unchecked" && r.error ? "sk:border-destructive sk:dark:bg-input/30" : y.value === "unchecked" ? "sk:border-input sk:dark:bg-input/30" : r.color && r.color !== "primary" ? `sk:border-transparent bg-${r.color} text-white` : "sk:border-primary sk:bg-primary sk:text-primary-foreground");
		function w(e) {
			r.disable || o("update:modelValue", function() {
				if (m.value) return g.value ? r.modelValue.filter((e, t) => t !== f.value) : [...r.modelValue, r.val];
				let e = r.toggleOrder === "ft";
				if (g.value) {
					if (!e || !r.toggleIndeterminate) return r.falseValue;
				} else if (v.value) {
					if (e || !r.toggleIndeterminate) return r.trueValue;
				} else return e ? r.falseValue : r.trueValue;
				return r.indeterminateValue;
			}(), e);
		}
		return t({
			toggle: w,
			focus: () => d.value?.focus(),
			blur: () => d.value?.blur()
		}), (t, n) => {
			let r = E("q-icon");
			return x(), i("div", {
				id: A(c).id,
				"data-slot": "checkbox-field",
				class: h(["sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle", A(c).class]),
				style: _(A(c).style)
			}, [a("div", p({
				ref_key: "control",
				ref: d,
				"data-slot": "checkbox",
				role: "checkbox",
				"aria-label": e.label,
				"aria-checked": y.value === "indeterminate" ? "mixed" : g.value,
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? A(u) : void 0,
				onClick: z(w, ["stop", "prevent"]),
				onKeydown: n[0] ||= R(z(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: R(z(w, ["stop", "prevent"]), ["enter", "space"])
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
				b.value ? (x(), U(r, {
					key: 0,
					name: b.value,
					class: h(["sk:text-xl", g.value && e.color && `text-${e.color}`]),
					"aria-hidden": "true"
				}, null, 8, ["name", "class"])) : (x(), i("span", {
					key: 1,
					"data-slot": "checkbox-box",
					class: h([
						"sk:relative sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-[4px] sk:border",
						"sk:transition-colors sk:group-focus-visible/checkbox:border-ring",
						"sk:group-focus-visible/checkbox:ring-3 sk:group-focus-visible/checkbox:ring-ring/50",
						S.value
					])
				}, [y.value === "unchecked" ? G("", !0) : (x(), i("svg", nn, [a("path", { d: g.value ? "M20 6 9 17l-5-5" : "M5 12h14" }, null, 8, rn)]))], 2)),
				e.name && g.value && !e.disable ? (x(), i("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: m.value ? e.val : e.trueValue
				}, null, 8, an)) : G("", !0),
				a("span", on, [s(O(e.label), 1), T(t.$slots, "default")]),
				e.required ? (x(), i("span", sn, "*")) : G("", !0)
			], 16, tn), e.error && e.errorMessage ? (x(), i("span", {
				key: 0,
				id: A(u),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, O(e.errorMessage), 9, cn)) : G("", !0)], 14, en);
		};
	}
}),
// src/dialog/Dialog.vue
un = {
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
		return b(i), (t, a) => {
			let o = E("q-dialog");
			return x(), U(o, {
				ref: "qRef",
				"data-slot": "dialog",
				position: e.position,
				"transition-show": e.transitionShow ?? n(),
				"transition-hide": e.transitionHide ?? n(),
				"transition-duration": e.transitionDuration,
				onShow: r,
				onHide: i
			}, {
				default: I(() => [T(t.$slots, "default")]),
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
dn = {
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
}, er = {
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
function tr(e) {
	return Object.fromEntries(Object.keys(dn).map((t) => [t, e[t]]));
}
// src/field/Field.vue
var nr = ["data-invalid", "data-disabled"], rr = ["for"], ir = {
	key: 0,
	class: "sk:ml-1 sk:text-destructive",
	"aria-hidden": "true"
}, ar = { class: "sk:flex sk:w-full sk:items-center sk:gap-2" }, or = {
	key: 0,
	"data-slot": "input-addon"
}, sr = {
	key: 1,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, cr = {
	key: 2,
	class: "sk:text-muted-foreground sk:whitespace-nowrap"
}, lr = {
	key: 5,
	"data-slot": "input-addon"
}, ur = {
	key: 1,
	class: "sk:flex sk:justify-between sk:gap-2 sk:text-sm sk:text-muted-foreground"
}, dr = ["id"], ei = ["id"], ti = { key: 0 }, ni = {
	__name: "Field",
	props: {
		...dn,
		controlId: String,
		showClear: Boolean,
		counterText: String
	},
	emits: ["clear", "box-click"],
	setup(e) {
		let t = e, n = V(() => {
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
			let o = E("q-icon");
			return x(), i("div", {
				"data-slot": "field",
				"data-invalid": t.error || void 0,
				"data-disabled": t.disable ? "" : void 0,
				class: "sk:inline-flex sk:min-w-0 sk:flex-col sk:gap-2 sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50"
			}, [
				t.label || t.$slots.label ? (x(), i("label", {
					key: 0,
					"data-slot": "label",
					for: e.controlId,
					class: h(["sk:text-sm sk:leading-none sk:font-medium sk:select-none", t.labelColor && `text-${t.labelColor}`])
				}, [T(t.$slots, "label", {}, () => [s(O(t.label), 1)]), t.required ? (x(), i("span", ir, "*")) : G("", !0)], 10, rr)) : G("", !0),
				a("div", ar, [
					T(t.$slots, "before"),
					a("div", {
						"data-slot": "input-group",
						class: h([
							"sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:items-center sk:gap-1.5 sk:border sk:text-base sk:md:text-sm",
							"sk:transition-[color,box-shadow] sk:has-[[data-control]:focus-visible]:border-ring",
							"sk:has-[[data-control]:focus-visible]:ring-3 sk:has-[[data-control]:focus-visible]:ring-ring/50",
							t.error && "sk:border-destructive! sk:has-[[data-control]:focus-visible]:ring-destructive/20!",
							t.bgColor && `bg-${t.bgColor}`,
							n.value
						]),
						onClick: r[1] ||= (e) => t.$emit("box-click", e)
					}, [
						t.$slots.prepend ? (x(), i("span", or, [T(t.$slots, "prepend")])) : G("", !0),
						t.prefix ? (x(), i("span", sr, O(t.prefix), 1)) : G("", !0),
						T(t.$slots, "control"),
						t.suffix ? (x(), i("span", cr, O(t.suffix), 1)) : G("", !0),
						e.showClear ? (x(), i("button", {
							key: 3,
							type: "button",
							"data-slot": "input-clear",
							"aria-label": "Clear",
							tabindex: "-1",
							onClick: r[0] ||= (e) => t.$emit("clear")
						}, [c(o, {
							name: t.clearIcon,
							"aria-hidden": "true"
						}, null, 8, ["name"])])) : G("", !0),
						t.loading ? T(t.$slots, "loading", {}, () => [r[2] ||= a("svg", {
							class: "sk:size-4 sk:shrink-0 sk:animate-spin sk:text-muted-foreground",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "2"
						}, [a("path", {
							d: "M21 12a9 9 0 1 1-6.219-8.56",
							"stroke-linecap": "round"
						})], -1)], void 0, 4) : G("", !0),
						T(t.$slots, "indicator"),
						t.$slots.append ? (x(), i("span", lr, [T(t.$slots, "append")])) : G("", !0),
						T(t.$slots, "default")
					], 2),
					T(t.$slots, "after")
				]),
				t.error && (t.errorMessage || t.$slots.error) || t.hint || t.$slots.hint || e.counterText || t.$slots.counter ? (x(), i("div", ur, [t.error && (t.errorMessage || t.$slots.error) ? (x(), i("span", {
					key: 0,
					id: `${e.controlId}-description`,
					role: "alert",
					class: "sk:text-destructive"
				}, [T(t.$slots, "error", {}, () => [s(O(t.errorMessage), 1)])], 8, dr)) : (x(), i("span", {
					key: 1,
					id: `${e.controlId}-description`,
					class: h(t.hideHint && "sk:invisible sk:in-focus-within:visible")
				}, [T(t.$slots, "hint", {}, () => [s(O(t.hint), 1)])], 10, ei)), T(t.$slots, "counter", {}, () => [e.counterText ? (x(), i("span", ti, O(e.counterText), 1)) : G("", !0)])])) : G("", !0)
			], 8, nr);
		};
	}
},
// src/input/Input.vue
ri = {
	key: 0,
	class: "sk:pointer-events-none sk:absolute sk:inset-0 sk:flex sk:items-center sk:overflow-hidden sk:whitespace-pre",
	"aria-hidden": "true"
}, ii = { class: "sk:invisible" }, ai = { class: "sk:text-muted-foreground" }, oi = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Input",
	props: {
		...dn,
		...er,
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
		let r = e, s = n, c = j(), l = V(() => {
			let { class: e, style: t, ...n } = c;
			return n;
		}), d = C(null), f = M(), m = V(() => r.for || f), _ = C(null), b = V(() => r.type === "textarea" || r.autogrow), S = V(() => {
			let e = String(r.modelValue ?? "");
			return b.value ? e.replace(/\r\n?/g, "\n") : e;
		}), E = V(() => {
			if (r.counter) return r.maxlength === void 0 ? String(S.value.length) : `${S.value.length} / ${r.maxlength}`;
		}), k = /[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}\p{scx=Hangul}]/u;
		function ee(e) {
			e.isComposing && (_.value !== null || k.test(e.data)) ? _.value = e.target.value : N(e);
		}
		function N(e) {
			_.value = null, s("update:modelValue", e.target.value);
		}
		function P() {
			s("update:modelValue", null), s("clear", r.modelValue), d.value?.focus();
		}
		let L = V(() => [
			"sk:box-border sk:self-stretch sk:max-h-full",
			r.dense ? "sk:min-h-6.5 sk:py-[3px]" : "sk:min-h-7.5 sk:py-[5px]",
			r.autogrow ? "sk:resize-none sk:field-sizing-content sk:[contain:inline-size] sk:[contain-intrinsic-inline-size:10em]" : r.disable ? "sk:resize-none" : "sk:resize-y sk:pointer-coarse:resize-none"
		]), R = V(() => [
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
			F([
				S,
				_,
				() => r.autogrow,
				() => r.dense
			], t, { flush: "post" }), F(d, (e, t) => {
				t && n.unobserve(t), e && n.observe(e);
			}), v(() => n.disconnect());
		}
		return t({
			focus: () => d.value?.focus(),
			blur: () => d.value?.blur(),
			select: () => d.value?.select(),
			getNativeElement: () => d.value,
			nativeEl: d
		}), y(() => {
			r.autofocus && d.value?.focus();
		}), (t, n) => (x(), U(ni, p(A(tr)(r), {
			"control-id": m.value,
			"show-clear": e.clearable && S.value !== "" && !t.disable && !e.readonly,
			"counter-text": E.value,
			class: [b.value && R.value, A(c).class],
			style: A(c).style,
			onClear: P
		}), o({
			control: I(() => [a("span", {
				"data-slot": "input-wrapper",
				class: h(["sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:self-stretch", b.value && "sk:last:-mr-2.5 sk:last:*:pr-2.5"])
			}, [(x(), U(D(b.value ? "textarea" : "input"), p({
				ref_key: "native",
				ref: d,
				"data-slot": "input",
				"data-control": "",
				"aria-label": t.label,
				"aria-invalid": t.error || void 0,
				"aria-describedby": t.error || t.hint ? `${m.value}-description` : void 0,
				"data-autofocus": e.autofocus || void 0
			}, l.value, {
				id: m.value,
				type: b.value ? void 0 : e.type,
				rows: b.value ? e.autogrow ? 1 : e.rows : void 0,
				value: _.value ?? S.value,
				maxlength: e.maxlength,
				required: t.required,
				disabled: t.disable,
				readonly: e.readonly,
				class: [
					"sk:w-full sk:min-w-0 sk:placeholder:text-muted-foreground",
					b.value && L.value,
					e.inputClass
				],
				style: e.inputStyle,
				onInput: ee,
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
			])), e.shadowText ? (x(), i("span", ri, [a("span", ii, O(S.value), 1), a("span", ai, O(e.shadowText), 1)])) : G("", !0)], 2)]),
			_: 2
		}, [w(t.$slots, (e, n) => ({
			name: n,
			fn: I((e) => [T(t.$slots, n, g(u(e || {})))])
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
si = ".q-item--clickable", ci = "a[href], button, input, select, textarea, [tabindex='0']", li = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Menu",
	setup(e, { expose: t }) {
		let n = j(), { proxy: r } = l(), i = C(null), a = C();
		S("_q_li_", a);
		let o = (...e) => e.some((e) => ![
			void 0,
			null,
			!1
		].includes(n[e])), s = V(() => p({
			role: a.value,
			offset: o("anchor", "self", "cover", "touch-position", "touchPosition") ? void 0 : [0, 4],
			transitionShow: "shadcn-menu",
			transitionHide: "shadcn-menu",
			transitionDuration: 100,
			class: de,
			"data-slot": "popover",
			"data-menu": "",
			onBeforeShow: c,
			onKeydown: u,
			onPointermove: d
		}, n));
		async function c() {
			await m();
			let e = [...i.value?.contentEl?.querySelectorAll(ci) ?? []];
			a.value = e.length && e.every((e) => e.matches(si)) ? "menu" : void 0;
		}
		function u(e) {
			let { currentTarget: t, target: n, key: a } = e;
			if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || n !== t && !n.matches(si)) return;
			let o = getComputedStyle(t).direction === "rtl", s = [...t.querySelectorAll(si)].filter((e) => e.getClientRects().length), c = s.indexOf(n);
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
			let t = document.activeElement, n = e.target.closest(si);
			n && n !== t && e.pointerType !== "touch" && (t === e.currentTarget || e.currentTarget.contains(t) && t.matches(si)) && n.focus({ preventScroll: !0 });
		}
		return t({
			show: (e) => i.value?.show(e),
			hide: (e) => i.value?.hide(e),
			toggle: (e) => i.value?.toggle(e),
			focus: () => i.value?.focus(),
			updatePosition: () => i.value?.updatePosition()
		}), (e, t) => {
			let n = E("q-menu");
			return x(), U(n, p({
				ref_key: "menu",
				ref: i
			}, s.value), {
				default: I(() => [T(e.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
}),
// src/number/Number.vue
ui = [
	"aria-label",
	"aria-disabled",
	"onPointerdown",
	"onClick"
], di = {
	class: "sk:size-3",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, ea = ["d"], ta = 400, na = 60, ra = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		}], s = C(null), c = (e) => e == null || e === "" ? NaN : Number(e), l = V(() => {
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
		let f, m = !1, _ = !1;
		function y() {
			clearTimeout(f), m && s.value?.getNativeElement()?.dispatchEvent(new Event("change", { bubbles: !0 })), m = !1;
		}
		function b({ target: e }) {
			e.value = e.value;
		}
		v(() => clearTimeout(f));
		let S = (e) => (...t) => s.value?.[e](...t);
		return t({
			focus: S("focus"),
			blur: S("blur"),
			select: S("select"),
			getNativeElement: S("getNativeElement"),
			nativeEl: V(() => s.value?.nativeEl)
		}), (t, c) => (x(), U(oi, p({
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
			onBlur: b
		}), o({ _: 2 }, [w(t.$slots, (e, n) => ({
			name: n,
			fn: I((e) => [T(t.$slots, n, g(u(e || {})))])
		})), e.type === "number" && !e.hideControls ? {
			name: "indicator",
			fn: I(() => [a("span", {
				"data-slot": "number-controls",
				class: "sk:-mr-1 sk:flex sk:shrink-0 sk:flex-col",
				onMousedown: c[0] ||= z(() => {}, ["prevent"])
			}, [(x(), i(te, null, w(r, ({ direction: t, label: r, path: o }) => a("span", {
				key: t,
				role: "button",
				"aria-label": r,
				"aria-disabled": !l.value[t] || void 0,
				class: h([
					"sk:flex sk:w-5 sk:items-center sk:justify-center sk:rounded-sm sk:select-none",
					e.dense ? "sk:h-3" : "sk:h-3.5",
					"sk:text-muted-foreground sk:transition-colors",
					l.value[t] ? "sk:cursor-pointer sk:hover:bg-accent sk:hover:text-accent-foreground" : "sk:opacity-40"
				]),
				onPointerdown: (e) => function(e, t) {
					if (!(_ = e.pointerType === "mouse") || e.button !== 0 || n.disable || (e.currentTarget.setPointerCapture(e.pointerId), s.value?.focus(), clearTimeout(f), !d(t))) return;
					m = !0;
					let r = () => {
						d(t) && (f = setTimeout(r, na));
					};
					f = setTimeout(r, ta);
				}(e, t),
				onLostpointercapture: y,
				onClick: (e) => function(e, t) {
					if (_ && e.detail !== 0) return;
					m = d(t);
					let n = s.value?.getNativeElement(), r = m && document.activeElement !== n;
					y(), r && n.dispatchEvent(new FocusEvent("blur"));
				}(e, t)
			}, [(x(), i("svg", di, [a("path", { d: o }, null, 8, ea)]))], 42, ui)), 64))], 32)]),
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
ia = ["aria-label", "aria-disabled"], aa = [
	"min",
	"max",
	"placeholder",
	"aria-label",
	"disabled"
], oa = {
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
		let r = e, o = n, s = l().proxy.$q, c = C(null), u = V(() => parseInt(r.min, 10)), d = V(() => parseInt(r.max, 10)), f = V(() => r.boundaryLinks ?? r.input), g = V(() => r.boundaryNumbers ?? !r.input), v = V(() => r.directionLinks ?? r.input), y = V(() => r.ellipses ?? !r.input);
		function b(e) {
			let t = parseInt(e, 10);
			if (r.disable || !Number.isFinite(t)) return;
			let n = d.value <= u.value ? u.value : Math.min(d.value, Math.max(u.value, t));
			r.modelValue !== n && o("update:modelValue", n);
		}
		t({
			set: b,
			setByOffset: (e) => b(r.modelValue + e)
		}), F([u, d], () => b(r.modelValue)), F(() => [r.modelValue, r.disable], () => {
			c.value?.contains(document.activeElement) && m(() => {
				let e = document.activeElement;
				(!c.value?.contains(e) || e.disabled) && c.value?.querySelector("[aria-current=\"page\"]")?.focus();
			});
		});
		let S = V(() => {
			let e = parseInt(r.maxPages, 10), t = {
				from: u.value,
				to: d.value
			}, n = Math.max(e, 1 + (y.value ? 2 : 0) + (g.value ? 2 : 0));
			return !e || n >= d.value - u.value + 1 || (n = 1 + Math.floor(n / 2) * 2, t.from = Math.max(u.value, Math.min(d.value - n + 1, r.modelValue - Math.floor(n / 2))), t.to = Math.min(d.value, t.from + n - 1), g.value && (t.boundaryStart = !0, t.from++), y.value && t.from > u.value + +!!g.value && (t.ellipsisStart = !0, t.from++), g.value && (t.boundaryEnd = !0, t.to--), y.value && t.to < d.value - +!!g.value && (t.ellipsisEnd = !0, t.to--)), t;
		}), T = (e) => s.lang.formatNumber?.(String(e)) ?? String(e), E = V(() => {
			let { from: e, to: t, boundaryStart: n, boundaryEnd: i, ellipsisStart: a, ellipsisEnd: o } = S.value, c = s.lang.pagination, l = [
				"first",
				"prev",
				"next",
				"last"
			].map((e) => r[`icon${e[0].toUpperCase()}${e.slice(1)}`] || s.iconSet.pagination[e]);
			s.lang.rtl && l.reverse();
			let p = r.modelValue <= u.value, m = r.modelValue >= d.value, h = (e, t, n, r, i) => ({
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
			if (f.value && y.push(h("bls", u.value, l[0], c.first, p)), v.value && y.push(h("bdp", r.modelValue - 1, l[1], c.prev, p)), r.input) y.push({
				key: "input",
				input: !0
			});
			else {
				n && y.push(g("bns", u.value)), a && y.push(_("bes", e - 1));
				for (let n = e; n <= t; n++) y.push(g(`bpg${n}`, n));
				o && y.push(_("bee", t + 1)), i && y.push(g("bne", d.value));
			}
			return v.value && y.push(h("bdn", r.modelValue + 1, l[2], c.next, m)), f.value && y.push(h("ble", d.value, l[3], c.last, m)), y;
		}), D = V(() => [
			"flat",
			"outline",
			"push",
			"unelevated"
		].find((e) => r[e]) ?? "flat"), O = V(() => r.activeColor || r.color), k = V(() => r.size ? [
			"xs",
			"sm",
			"md",
			"lg",
			"xl"
		].includes(r.size) ? `icon-${r.size}` : r.size : "icon"), ee = V(() => {
			let e = String(d.value).length;
			return e > 2 ? { minWidth: `calc(${e}ch + 0.75rem)` } : void 0;
		}), j = {
			none: 0,
			xs: 4,
			sm: 8,
			md: 16,
			lg: 24,
			xl: 32
		}, M = V(() => r.gutter in j ? `${j[r.gutter]}px` : r.gutter), N = C(""), I = V(() => `${r.modelValue} / ${d.value}`);
		function z() {
			b(N.value), N.value = "", s.platform.is.mobile && document.activeElement.blur();
		}
		return (t, n) => (x(), i("nav", {
			ref_key: "root",
			ref: c,
			"data-slot": "pagination",
			"aria-label": A(s).lang.pagination.label,
			"aria-disabled": e.disable || void 0,
			class: "sk:flex sk:max-w-full sk:min-w-0"
		}, [a("ul", {
			"data-slot": "pagination-content",
			class: "sk:m-0 sk:flex sk:min-w-0 sk:list-none sk:flex-wrap sk:items-center sk:gap-0.5 sk:p-0",
			style: _({ gap: M.value })
		}, [(x(!0), i(te, null, w(E.value, (t) => (x(), i("li", {
			key: t.key,
			"data-slot": "pagination-item",
			class: "sk:flex"
		}, [t.input ? L((x(), i("input", {
			key: 0,
			"onUpdate:modelValue": n[0] ||= (e) => N.value = e,
			type: "number",
			"data-slot": "pagination-input",
			min: u.value,
			max: d.value,
			placeholder: I.value,
			"aria-label": A(s).lang.pagination.label,
			disabled: e.disable,
			class: h([
				"sk:m-0 sk:box-content sk:h-7.5 sk:appearance-none sk:rounded-lg sk:border sk:border-solid sk:border-input",
				"sk:bg-transparent sk:px-1.5 sk:py-0 sk:text-center sk:text-sm sk:text-foreground sk:tabular-nums",
				"sk:outline-none sk:placeholder:text-muted-foreground sk:dark:bg-input/30",
				"sk:[appearance:textfield] sk:[&::-webkit-inner-spin-button]:appearance-none",
				"sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50",
				"sk:disabled:cursor-not-allowed! sk:disabled:opacity-50!",
				e.inputClass
			]),
			style: _([{ width: `${I.value.length + 1}ch` }, e.inputStyle]),
			onKeyup: R(z, ["enter"]),
			onBlur: z
		}, null, 46, aa)), [[P, N.value]]) : (x(), U(X, p({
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
		]))]))), 128))], 4)], 8, ia));
	}
},
// src/progress/Progress.vue
sa = [
	"aria-valuenow",
	"data-state",
	"data-reversed",
	"data-instant",
	"data-theme"
], ca = ["data-stripe"], la = {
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
		}, r = l().appContext.config.globalProperties.$q.lang, o = (e) => Math.max(0, Math.min(1, Number(e) || 0)), s = V(() => o(t.value)), c = V(() => t.indeterminate || t.query), u = V(() => (t.reverse || t.query) !== (r.rtl === !0)), d = V(() => u.value ? "sk:right-0" : "sk:left-0"), f = V(() => t.buffer !== void 0 && t.buffer !== null), p = V(() => ({
			fontSize: n[t.size] ?? t.size,
			"--progress-value": s.value,
			"--progress-duration": t.animationSpeed ? `${Number.parseFloat(t.animationSpeed)}ms` : void 0
		})), m = V(() => t.trackColor ? ["sk:opacity-40", t.trackColor === "primary" ? "sk:bg-primary" : `bg-${t.trackColor}`] : null);
		return (t, n) => (x(), i("div", {
			"data-slot": "progress",
			role: "progressbar",
			"aria-valuemin": "0",
			"aria-valuemax": "1",
			"aria-valuenow": c.value ? void 0 : s.value,
			"data-state": c.value ? "indeterminate" : "determinate",
			"data-reversed": u.value ? "" : void 0,
			"data-instant": e.instantFeedback ? "" : void 0,
			"data-theme": e.dark === null ? void 0 : e.dark ? "dark" : "light",
			class: h([
				"sk:relative sk:isolate sk:h-[1em] sk:w-full sk:overflow-hidden sk:text-[4px]",
				e.rounded && !e.square && "sk:rounded-full",
				e.color && e.color !== "primary" ? `text-${e.color}` : "sk:text-primary"
			]),
			style: _(p.value)
		}, [
			a("div", {
				"data-slot": "progress-track",
				class: h(["sk:absolute sk:inset-0", !f.value && m.value || "sk:bg-muted"]),
				"aria-hidden": "true"
			}, null, 2),
			f.value && !c.value ? (x(), i("div", {
				key: 0,
				"data-slot": "progress-buffer",
				class: h([
					"sk:absolute sk:inset-y-0",
					d.value,
					m.value || "sk:bg-current sk:opacity-25"
				]),
				style: _({ width: `${o(e.buffer) * 100}%` }),
				"aria-hidden": "true"
			}, null, 6)) : G("", !0),
			a("div", {
				"data-slot": "progress-indicator",
				"data-stripe": e.stripe && !c.value ? "" : void 0,
				class: h(["sk:absolute sk:inset-y-0 sk:bg-current", d.value]),
				"aria-hidden": "true"
			}, null, 10, ca),
			T(t.$slots, "default")
		], 14, sa));
	}
},
// src/radio/Radio.vue
ua = [
	"aria-disabled",
	"aria-required",
	"aria-invalid",
	"aria-describedby"
], da = [
	"aria-checked",
	"aria-disabled",
	"data-state",
	"data-disabled",
	"tabindex",
	"onClick",
	"onKeydown",
	"onKeyup"
], eo = {
	key: 0,
	"data-slot": "radio-group-indicator",
	class: "sk:size-1/2 sk:rounded-full sk:bg-current"
}, to = ["name", "value"], no = { class: "q-radio__label sk:min-w-0 sk:text-sm sk:font-medium sk:empty:hidden" }, ro = ["id"], io = "sk:border-primary sk:bg-primary sk:text-primary-foreground", ao = {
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
		}, c = C(null), l = M(), u = (e, t, n) => typeof t == "function" ? t(e) : e[t ?? n], d = V(() => n.options.map((e) => {
			let t = u(e, n.optionValue, "value"), r = k(t) === k(n.modelValue), i = e.size ?? n.size;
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
					return t ? i ? `sk:border-transparent bg-${e} text-white` : io : i && r ? `sk:border-current text-${e}` : ["sk:dark:bg-input/30", n.error ? "sk:border-destructive" : "sk:border-input"];
				}(e.color ?? n.color, r, e.keepColor ?? n.keepColor),
				size: i && (o[i] ?? `calc(${i} / 2)`)
			};
		})), f = V(() => {
			let e = d.value.findIndex((e) => e.checked && !e.disable);
			return e > -1 ? e : d.value.findIndex((e) => !e.disable);
		});
		function m(e) {
			!e.disable && !e.checked && r("update:modelValue", e.value);
		}
		function g(e, t) {
			c.value.contains(t.relatedTarget) || r(e, t);
		}
		return (t, n) => {
			let r = E("q-icon");
			return x(), i("div", {
				ref_key: "root",
				ref: c,
				"data-slot": "radio-group",
				role: "radiogroup",
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? A(l) : void 0,
				class: h([
					"sk:flex",
					e.inline ? "sk:flex-wrap sk:items-center" : "sk:flex-col sk:items-start",
					e.inline ? e.dense ? "sk:gap-x-3 sk:gap-y-1.5" : "sk:gap-x-4 sk:gap-y-3" : e.dense ? "sk:gap-1" : "sk:gap-2"
				]),
				onFocusin: n[1] ||= (e) => g("focus", e),
				onFocusout: n[2] ||= (e) => g("blur", e)
			}, [(x(!0), i(te, null, w(d.value, (e, o) => (x(), i("div", {
				key: o,
				"data-slot": "radio-group-item",
				role: "radio",
				"aria-checked": e.checked,
				"aria-disabled": e.disable || void 0,
				"data-state": e.checked ? "checked" : "unchecked",
				"data-disabled": e.disable ? "" : void 0,
				tabindex: o === f.value ? 0 : -1,
				class: h([
					"sk:group/radio sk:inline-flex sk:max-w-full sk:items-center sk:gap-2 sk:outline-none sk:select-none",
					"sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50",
					e.leftLabel && "sk:flex-row-reverse"
				]),
				onClick: z((t) => m(e), ["stop"]),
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
					i !== t && (c.value.querySelectorAll("[data-slot=\"radio-group-item\"]")[i].focus(), m(d.value[i]));
				}(e, o), n[0] ||= R(z(() => {}, ["prevent", "stop"]), ["enter", "space"])],
				onKeyup: R(z((t) => m(e), ["stop"]), ["enter", "space"])
			}, [
				e.icon ? (x(), U(r, {
					key: 0,
					name: e.icon,
					class: h(["sk:rounded-full sk:text-xl sk:group-focus-visible/radio:ring-3 sk:group-focus-visible/radio:ring-ring/50", e.color]),
					style: _(e.size && { fontSize: e.size }),
					"aria-hidden": "true"
				}, null, 8, [
					"name",
					"class",
					"style"
				])) : (x(), i("span", {
					key: 1,
					"data-slot": "radio-group-circle",
					class: h([
						"sk:box-border sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-full sk:border",
						"sk:transition-colors sk:group-focus-visible/radio:border-ring",
						"sk:group-focus-visible/radio:ring-3 sk:group-focus-visible/radio:ring-ring/50",
						e.color
					]),
					style: _(e.size && {
						width: e.size,
						height: e.size
					}),
					"aria-hidden": "true"
				}, [e.checked ? (x(), i("span", eo)) : G("", !0)], 6)),
				e.name && e.checked && !e.disable ? (x(), i("input", {
					key: 2,
					type: "hidden",
					name: e.name,
					value: e.value
				}, null, 8, to)) : G("", !0),
				a("span", no, [t.$slots[`label-${o}`] ? T(t.$slots, `label-${o}`, p({ ref_for: !0 }, e.option), void 0, void 0, 0) : T(t.$slots, "label", p({ ref_for: !0 }, e.option), () => [s(O(e.label), 1)], void 0, 1)])
			], 42, da))), 128)), e.error && e.errorMessage ? (x(), i("div", {
				key: 0,
				id: A(l),
				role: "alert",
				class: "sk:basis-full sk:text-sm sk:text-destructive"
			}, O(e.errorMessage), 9, ro)) : G("", !0)], 42, ua);
		};
	}
},
// src/select/Select.vue
oo = [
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
], so = {
	key: 0,
	class: "sk:flex sk:flex-wrap sk:gap-1 sk:py-1"
}, co = {
	key: 1,
	class: "sk:truncate"
}, lo = {
	key: 2,
	class: "sk:truncate sk:text-muted-foreground"
}, uo = [
	"name",
	"value",
	"disabled"
], es = [
	"id",
	"aria-label",
	"aria-multiselectable"
], ts = [
	"id",
	"aria-selected",
	"aria-disabled",
	"onMousemove",
	"onClick"
], ns = {
	key: 0,
	class: "sk:absolute sk:right-2 sk:size-4",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "2",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
	"aria-hidden": "true"
}, rs = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
	__name: "Select",
	props: {
		...dn,
		...er,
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
		let r = e, l = n, d = j(), f = V(() => {
			let { class: e, style: t, ...n } = d;
			return n;
		}), v = C(null), b = C(null), S = C(!1), D = C(-1), k = M(), ee = N(), P = V(() => Object.keys(ee).filter((e) => e !== "default")), L = V(() => r.for || k), R = M(), B = (e) => typeof e == "object" && e ? e.value : e, ne = (e) => String((typeof e == "object" && e ? e.label : e) ?? ""), H = (e) => !!e?.disable, W = V(() => r.multiple ? Array.isArray(r.modelValue) ? r.modelValue : [] : r.modelValue === null || r.modelValue === void 0 ? [] : [r.modelValue]), re = V(() => new Set(W.value.map(B))), ie = V(() => String(r.displayValue ?? W.value.map(ne).join(", "))), K = V(() => !r.disable && !r.readonly);
		function q() {
			K.value && !S.value && r.options.length && (D.value = r.options.findIndex((e) => re.value.has(B(e))), S.value = !0);
		}
		function J() {
			S.value = !1;
		}
		F(S, (e) => l(e ? "popup-show" : "popup-hide")), F([S, D], async () => {
			await m(), S.value && b.value?.children[D.value]?.scrollIntoView({ block: "nearest" });
		}), F(() => r.options.length, (e) => {
			e || J(), D.value >= e && (D.value = -1);
		});
		function ae(e) {
			if (H(e)) return;
			let t = re.value.has(B(e));
			r.multiple ? l("update:modelValue", t ? oe(e) : [...W.value, e]) : (t || l("update:modelValue", e), J());
		}
		function oe(e) {
			return W.value.filter((t) => B(t) !== B(e));
		}
		function se() {
			l("update:modelValue", null), l("clear", r.modelValue), v.value?.focus();
		}
		function ce(e) {
			e.target.closest("[data-slot=input-addon], [data-slot=input-clear], [data-slot=chip-remove]") || (v.value?.focus(), S.value ? J() : q());
		}
		function Y(e, t) {
			for (let n = e; n >= 0 && n < r.options.length; n += t) if (!H(r.options[n])) {
				D.value = n;
				return;
			}
		}
		let le = "", ue;
		function X(e) {
			if (!K.value || e.ctrlKey || e.metaKey) return;
			let t = r.options.length - 1;
			if (e.key === "Tab") return J();
			if (e.key === "ArrowDown") S.value && !e.altKey ? Y(D.value + 1, 1) : q();
			else if (e.key === "ArrowUp") S.value ? e.altKey ? J() : Y(D.value < 0 ? t : D.value - 1, -1) : q();
			else if (e.key === "Home" && S.value) Y(0, 1);
			else if (e.key === "End" && S.value) Y(t, -1);
			else if (e.key === "Enter" || e.key === " " && !le) S.value ? D.value >= 0 && ae(r.options[D.value]) : q();
			else if (e.key.length === 1 && !e.altKey) {
				let t = e.key;
				clearTimeout(ue), ue = setTimeout(() => le = "", 500), le += t.toLocaleLowerCase();
				let n = (e) => !H(e) && ne(e).toLocaleLowerCase().startsWith(le), i = le.length === 1 ? D.value + 1 : Math.max(D.value, 0), a = r.options.findIndex((e, t) => t >= i && n(e));
				q();
				let o = a >= 0 ? a : r.options.findIndex(n);
				o >= 0 && (D.value = o);
			} else return;
			e.preventDefault();
		}
		return t({
			focus: () => v.value?.focus(),
			blur: () => v.value?.blur(),
			showPopup: q,
			hidePopup: J
		}), y(() => {
			r.autofocus && v.value?.focus();
		}), (t, n) => {
			let m = E("q-icon"), y = E("q-menu");
			return x(), U(ni, p(A(tr)(r), {
				for: L.value,
				"control-id": L.value,
				"show-clear": e.clearable && W.value.length > 0 && K.value,
				class: A(d).class,
				style: A(d).style,
				onClear: se,
				onBoxClick: ce
			}), o({
				control: I(() => [a("div", p({
					ref_key: "control",
					ref: v,
					"data-slot": "select-trigger",
					"data-control": "",
					role: "combobox",
					"aria-haspopup": "listbox",
					"aria-label": t.label,
					"aria-expanded": S.value,
					"aria-controls": S.value ? A(R) : void 0,
					"aria-activedescendant": S.value && D.value >= 0 ? `${A(R)}-${D.value}` : void 0,
					"aria-required": t.required || void 0,
					"aria-invalid": t.error || void 0,
					"aria-disabled": t.disable || void 0,
					"aria-readonly": e.readonly || void 0,
					"aria-describedby": t.error || t.hint ? `${L.value}-description` : void 0,
					"data-autofocus": e.autofocus || void 0
				}, f.value, {
					id: L.value,
					tabindex: t.disable ? -1 : e.tabindex,
					class: ["sk:flex sk:min-h-5 sk:min-w-8 sk:flex-1 sk:items-center sk:outline-none sk:select-none", K.value && "sk:cursor-pointer"],
					onKeydown: X
				}), [e.useChips && W.value.length ? (x(), i("span", so, [(x(!0), i(te, null, w(W.value, (t) => (x(), i("span", {
					key: B(t),
					class: "sk:inline-flex sk:items-center sk:gap-1 sk:rounded-sm sk:bg-secondary sk:px-1.5 sk:py-0.5 sk:text-xs sk:font-medium sk:text-secondary-foreground"
				}, [a("span", null, O(ne(t)), 1), K.value ? (x(), U(m, {
					key: 0,
					name: "cancel",
					"data-slot": "chip-remove",
					class: "sk:cursor-pointer sk:opacity-60 sk:hover:opacity-100",
					onClick: (n) => l("update:modelValue", e.multiple ? oe(t) : null)
				}, null, 8, ["onClick"])) : G("", !0)]))), 128))])) : ie.value ? (x(), i("span", co, O(ie.value), 1)) : e.placeholder ? (x(), i("span", lo, O(e.placeholder), 1)) : G("", !0)], 16, oo), e.name ? (x(), i("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: ie.value,
					disabled: t.disable
				}, null, 8, uo)) : G("", !0)]),
				default: I(() => [T(t.$slots, "default"), c(y, {
					modelValue: S.value,
					"onUpdate:modelValue": n[1] ||= (e) => S.value = e,
					fit: "",
					"no-parent-event": "",
					"no-focus": "",
					"no-refocus": "",
					offset: [0, 4],
					"transition-duration": 100,
					"data-slot": "popover",
					class: h([A(de), e.popupContentClass]),
					style: _(e.popupContentStyle)
				}, {
					default: I(() => [a("div", {
						id: A(R),
						ref_key: "list",
						ref: b,
						role: "listbox",
						"aria-label": t.label,
						"aria-multiselectable": e.multiple || void 0,
						onMousedown: n[0] ||= z(() => {}, ["prevent"])
					}, [(x(!0), i(te, null, w(e.options, (e, t) => (x(), i("div", {
						id: `${A(R)}-${t}`,
						key: B(e),
						role: "option",
						"aria-selected": re.value.has(B(e)),
						"aria-disabled": H(e) || void 0,
						class: h([
							"sk:relative sk:flex sk:min-h-7 sk:cursor-default sk:items-center sk:rounded-md sk:py-1 sk:pr-8 sk:pl-1.5 sk:select-none",
							H(e) && "sk:opacity-50",
							t === D.value && "sk:bg-accent sk:text-accent-foreground"
						]),
						onMousemove: (n) => H(e) || (D.value = t),
						onClick: (t) => ae(e)
					}, [s(O(ne(e)) + " ", 1), re.value.has(B(e)) ? (x(), i("svg", ns, [...n[3] ||= [a("path", { d: "M20 6 9 17l-5-5" }, null, -1)]])) : G("", !0)], 42, ts))), 128))], 40, es)]),
					_: 1
				}, 8, [
					"modelValue",
					"class",
					"style"
				])]),
				_: 2
			}, [e.hideDropdownIcon ? void 0 : {
				name: "indicator",
				fn: I(() => [e.dropdownIcon ? (x(), U(m, {
					key: 0,
					name: e.dropdownIcon,
					class: "sk:text-lg sk:text-muted-foreground",
					"aria-hidden": "true"
				}, null, 8, ["name"])) : (x(), i("svg", {
					key: 1,
					class: h(["sk:size-4 sk:shrink-0 sk:text-muted-foreground", K.value && "sk:cursor-pointer"]),
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					"aria-hidden": "true"
				}, [...n[2] ||= [a("path", { d: "m6 9 6 6 6-6" }, null, -1)]], 2))]),
				key: "0"
			}, w(P.value, (e) => ({
				name: e,
				fn: I((n) => [T(t.$slots, e, g(u(n || {})))])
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
is = ["aria-orientation"], as = {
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
		}, a = V(() => t.vertical ? "vertical" : "horizontal"), o = V(() => t.color === "primary" ? "sk:bg-primary" : t.color ? `bg-${t.color}` : t.dark ? "sk:bg-white/10" : "sk:bg-border"), s = V(() => {
			let e = {};
			if (t.size !== void 0 && (e[t.vertical ? "width" : "height"] = t.size), t.spaced) {
				let r = t.spaced === !0 ? n.md : n[t.spaced] ?? t.spaced;
				for (let n of t.vertical ? ["Left", "Right"] : ["Top", "Bottom"]) e[`margin${n}`] = r;
			}
			return e;
		});
		return (t, n) => (x(), i("hr", {
			"data-slot": "separator",
			class: h([
				`q-separator q-separator--${a.value}`,
				e.inset && `q-separator--${a.value}-${r[e.inset]}`,
				o.value
			]),
			style: _(s.value),
			"aria-orientation": a.value
		}, null, 14, is));
	}
},
// src/sheet/Sheet.vue
os = ["data-swiping"], ss = "input, textarea, select, canvas, [contenteditable], [role=slider], [data-no-swipe]", cs = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let t = e, n = j(), r = l().proxy.$q, o = C(null), s = C(null), c = V(() => {
			let { class: e, style: t, ...r } = n;
			return r;
		}), u = V(() => [n.class].flat(1e400).some((e) => /(^|\s)hidden(\s|$)/.test(e))), d = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "fade" : void 0, f = () => document.documentElement.classList.remove("nicegui-dialog-open"), m = () => document.documentElement.classList.add("nicegui-dialog-open");
		b(f);
		let g = V(() => !t.persistent && !t.noSwipe), v = V(() => ["top", "bottom"].includes(t.side)), y = V(() => v.value ? t.side === "bottom" ? 1 : -1 : t.side === "right" == (r.lang.rtl === !0) ? -1 : 1), S = C(0), w = C(!1), D = null, O = (e) => v.value ? e.clientY : e.clientX, k = () => v.value ? s.value.offsetHeight : s.value.offsetWidth, ee = V(() => S.value && s.value ? Math.min(1, S.value / k()) : 0), M = V(() => {
			if (!S.value) return;
			let e = `${S.value * y.value}px`;
			return { transform: v.value ? `translateY(${e})` : `translateX(${e})` };
		});
		function N(e, t) {
			D = {
				x: e.clientX,
				y: e.clientY,
				start: O(e),
				last: O(e),
				time: t,
				speed: 0
			};
		}
		function P(e, t) {
			w.value = !0;
			let n = O(e);
			t > D.time && (D.speed = (n - D.last) * y.value / (t - D.time)), D.last = n, D.time = t, S.value = Math.max(0, (n - D.start) * y.value);
		}
		function F(e) {
			w.value && (S.value > k() * .35 || S.value > 10 && D.speed > .5) ? o.value.hide(e) : S.value = 0, L();
		}
		function L() {
			D = null, w.value = !1;
		}
		function R(e) {
			e.button === 0 && (e.currentTarget.setPointerCapture(e.pointerId), N(e, e.timeStamp));
		}
		function te(e) {
			D && P(e, e.timeStamp);
		}
		function B(e) {
			if (!g.value || e.touches.length !== 1 || e.target.closest(ss)) return L();
			N(e.touches[0], e.timeStamp);
		}
		function ne(e) {
			if (!D) return;
			let t = e.touches[0];
			if (!w.value) {
				let n = t.clientX - D.x, r = t.clientY - D.y;
				if (Math.max(Math.abs(n), Math.abs(r)) < 8) return;
				let i = v.value ? Math.abs(r) > Math.abs(n) : Math.abs(n) > Math.abs(r), a = (v.value ? r : n) * y.value > 0;
				if (!e.cancelable || !i || !a || function(e) {
					for (; e && e !== s.value; e = e.parentElement) {
						let { overflowX: t, overflowY: n } = getComputedStyle(e);
						if (!/auto|scroll/.test(v.value ? n : t)) continue;
						let r = Math.abs(v.value ? e.scrollTop : e.scrollLeft), i = v.value ? e.scrollHeight - e.clientHeight : e.scrollWidth - e.clientWidth;
						if (y.value > 0 ? r > 0 : r < i - 1) return !0;
					}
					return !1;
				}(e.target)) return L();
				D.start = O(t);
			}
			e.preventDefault(), P(t, e.timeStamp);
		}
		return (t, r) => {
			let l = E("q-dialog");
			return x(), U(l, p({
				ref_key: "qRef",
				ref: o
			}, c.value, {
				"data-slot": "sheet",
				class: { hidden: u.value },
				position: e.side,
				persistent: e.persistent,
				"transition-show": e.transitionShow ?? d(),
				"transition-hide": e.transitionHide ?? d(),
				"transition-duration": e.transitionDuration,
				style: { "--sheet-progress": ee.value },
				onBeforeShow: r[5] ||= (e) => S.value = 0,
				onShow: m,
				onHide: f
			}), {
				default: I(() => [a("div", {
					ref_key: "frame",
					ref: s,
					"data-slot": "sheet-frame",
					"data-swiping": w.value ? "" : void 0,
					style: _(M.value),
					onTouchstart: B,
					onTouchmove: ne,
					onTouchend: r[3] ||= (e) => A(D) && F(e),
					onTouchcancel: r[4] ||= (e) => A(D) && F(e)
				}, [a("div", {
					"data-slot": "sheet-content",
					class: h(A(n).class),
					style: _(A(n).style)
				}, [T(t.$slots, "default")], 6), e.side === "bottom" && g.value ? (x(), i("div", {
					key: 0,
					"data-slot": "sheet-handle",
					"aria-hidden": "true",
					onTouchstart: r[0] ||= z(() => {}, ["stop"]),
					onPointerdown: R,
					onPointermove: te,
					onPointerup: r[1] ||= (e) => A(D) && F(e),
					onPointercancel: r[2] ||= (e) => A(D) && F(e)
				}, null, 32)) : G("", !0)], 44, os)]),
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
ls = {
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
		let t = e, n = V(() => ({
			"--skeleton-speed": `${t.animationSpeed}ms`,
			width: t.size ?? t.width,
			height: t.size ?? t.height
		}));
		return (t, r) => (x(), U(D(e.tag), {
			"data-slot": "skeleton",
			"data-type": e.type,
			"data-animation": e.animation,
			"data-square": e.square ? "" : void 0,
			"data-bordered": e.bordered ? "" : void 0,
			"data-dark": e.dark ? "" : void 0,
			"data-sized": e.size || e.height ? "" : void 0,
			style: _(n.value)
		}, {
			default: I(() => [T(t.$slots, "default")]),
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
us = [
	"width",
	"height",
	"stroke-width"
], ds = {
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
		}, r = V(() => n[t.size] ?? t.size);
		return (t, n) => (x(), i("svg", {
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
			class: h(["sk:shrink-0 sk:animate-spin sk:align-middle sk:motion-reduce:[animation-duration:3s]", e.color && (e.color === "primary" ? "sk:text-primary" : `text-${e.color}`)])
		}, [...n[0] ||= [a("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }, null, -1)]], 10, us));
	}
},
// src/switch/Switch.vue
ec = ["id"], tc = [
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
], nc = ["name", "value"], rc = { class: "sk:text-sm sk:font-medium sk:empty:hidden" }, ic = {
	key: 1,
	class: "sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive",
	"aria-hidden": "true"
}, ac = ["id"], oc = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, c = j(), l = V(() => {
			let { id: e, class: t, style: n, ...r } = c;
			return r;
		}), u = M(), d = C(null), f = V(() => Array.isArray(r.modelValue) ? r.modelValue.indexOf(r.val) : -1), m = V(() => r.val !== void 0 && Array.isArray(r.modelValue)), g = V(() => m.value ? f.value > -1 : r.modelValue === r.trueValue), v = V(() => m.value ? f.value === -1 : r.modelValue === r.falseValue), y = V(() => g.value ? "checked" : v.value ? "unchecked" : "indeterminate"), b = V(() => ({
			checked: r.checkedIcon,
			unchecked: r.uncheckedIcon,
			indeterminate: r.indeterminateIcon
		})[y.value] || r.icon), S = {
			xs: "30px",
			sm: "35px",
			md: "40px",
			lg: "50px",
			xl: "60px"
		}, w = V(() => `calc(${S[r.size] ?? (r.size || S.md)} * 0.4)`), D = V(() => r.color && r.color !== "primary" ? r.color : null), k = V(() => g.value ? D.value ? `bg-${D.value}` : "sk:bg-primary" : "sk:bg-input sk:dark:bg-input/80"), ee = V(() => g.value ? D.value ? `sk:bg-white text-${D.value}` : "sk:bg-background sk:text-primary sk:dark:bg-primary-foreground" : r.keepColor && D.value ? `bg-${D.value} text-white` : r.keepColor && r.color ? "sk:bg-primary sk:text-primary-foreground" : "sk:bg-background sk:text-muted-foreground sk:dark:bg-foreground sk:dark:text-background"), N = V(() => ({
			checked: "sk:translate-x-[calc(100%-2px)] sk:rtl:translate-x-[calc(2px-100%)]",
			unchecked: "sk:translate-x-0",
			indeterminate: "sk:translate-x-[calc(50%-1px)] sk:rtl:translate-x-[calc(1px-50%)]"
		})[y.value]);
		function P(e) {
			r.disable || o("update:modelValue", function() {
				if (m.value) return g.value ? r.modelValue.filter((e, t) => t !== f.value) : [...r.modelValue, r.val];
				let e = r.toggleOrder === "ft";
				if (g.value) {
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
			let r = E("q-icon");
			return x(), i("div", {
				id: A(c).id,
				"data-slot": "switch-field",
				class: h(["sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle", A(c).class]),
				style: _(A(c).style)
			}, [a("div", p({
				ref_key: "control",
				ref: d,
				"data-slot": "switch",
				role: "switch",
				"aria-label": e.label || void 0,
				"aria-checked": g.value,
				"aria-disabled": e.disable || void 0,
				"aria-required": e.required || void 0,
				"aria-invalid": e.error || void 0,
				"aria-describedby": e.error && e.errorMessage ? A(u) : void 0,
				onClick: z(P, ["stop", "prevent"]),
				onKeydown: n[0] ||= R(z(() => {}, ["stop", "prevent"]), ["enter", "space"]),
				onKeyup: R(z(P, ["stop", "prevent"]), ["enter", "space"])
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
					style: _({ fontSize: w.value }),
					class: h([
						"sk:box-border sk:inline-flex sk:h-[1.15em] sk:w-[2em] sk:shrink-0 sk:items-center sk:rounded-full sk:border",
						"sk:transition-all sk:group-focus-visible/switch:border-ring",
						"sk:group-focus-visible/switch:ring-3 sk:group-focus-visible/switch:ring-ring/50",
						e.error && !g.value ? "sk:border-destructive" : "sk:border-transparent",
						k.value
					])
				}, [a("span", {
					"data-slot": "switch-thumb",
					class: h([
						"sk:pointer-events-none sk:flex sk:size-[1em] sk:items-center sk:justify-center sk:rounded-full",
						"sk:transition-transform",
						ee.value,
						N.value
					])
				}, [b.value ? (x(), U(r, {
					key: 0,
					name: b.value,
					size: "0.75em",
					color: g.value ? e.iconColor : void 0
				}, null, 8, ["name", "color"])) : G("", !0)], 2)], 6),
				e.name && g.value && !e.disable ? (x(), i("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: m.value ? e.val : e.trueValue
				}, null, 8, nc)) : G("", !0),
				a("span", rc, [s(O(e.label), 1), T(t.$slots, "default")]),
				e.required ? (x(), i("span", ic, "*")) : G("", !0)
			], 16, tc), e.error && e.errorMessage ? (x(), i("span", {
				key: 0,
				id: A(u),
				role: "alert",
				class: "sk:text-sm sk:text-destructive"
			}, O(e.errorMessage), 9, ac)) : G("", !0)], 14, ec);
		};
	}
}),
// src/slider/Slider.vue
sc = [
	"role",
	"data-disabled",
	"data-orientation"
], cc = [
	"tabindex",
	"aria-label",
	"aria-valuemin",
	"aria-valuemax",
	"aria-valuenow",
	"aria-valuetext"
], lc = ["onKeydown"], uc = ["name", "value"], dc = 2, el = 4, tl = "var(--slider-thumb) / 2", nl = /*@__PURE__*/ Object.assign({ inheritAttrs: !1 }, {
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
		let r = e, o = n, s = j(), c = (e) => Object.fromEntries(Object.entries(s).filter(([t]) => (!r.range && ![
			"id",
			"class",
			"style"
		].includes(t) && !/^on[A-Z]/.test(t)) === e)), u = l().appContext.config.globalProperties.$q.lang, d = (e, t, n) => Math.max(t, Math.min(n, e)), f = (e, t) => e == null || e === "" || !Number.isFinite(Number(e)) ? t : Number(e);
		function g(e) {
			let [t, n] = String(e).split("e");
			return d((t.split(".")[1] || "").length - (Number(n) || 0), 0, 100);
		}
		let y = V(() => f(r.min, 0)), b = V(() => f(r.max, 100)), S = V(() => f(r.step, 1)), T = V(() => Math.max(y.value, f(r.innerMin, y.value))), E = V(() => Math.min(b.value, f(r.innerMax, b.value))), D = V(() => !r.disable && !r.readonly && T.value < E.value), k = V(() => r.range && (r.dragRange || r.dragOnlyRange)), ee = V(() => D.value ? r.tabindex || 0 : -1), M = V(() => r.vertical ? r.reverse : r.reverse !== (u.rtl === !0)), N = V(() => (r.vertical ? ["top", "bottom"] : ["left", "right"])[Number(M.value)]), P = V(() => (r.vertical ? ["bottom", "top"] : ["right", "left"])[Number(M.value)]);
		function I(e) {
			return S.value === 0 ? e : Number.parseFloat(e.toFixed(Math.max(g(S.value), g(T.value))));
		}
		function L(e) {
			return b.value === y.value ? 0 : (e - y.value) / (b.value - y.value);
		}
		function R(e) {
			let t = y.value + e * (b.value - y.value);
			return S.value > 0 && (t = T.value + Math.round((t - T.value) / S.value) * S.value), d(I(t), T.value, E.value);
		}
		let B = V(() => {
			let e = E.value - T.value, t = d(f(r.minRange, 0), 0, e);
			return {
				min: t,
				max: d(f(r.maxRange, e), t, e)
			};
		});
		function ne(e, t) {
			return r.range ? e === 0 ? [Math.max(T.value, t - B.value.max), t - B.value.min] : [t + B.value.min, Math.min(E.value, t + B.value.max)] : [T.value, E.value];
		}
		let H = V(() => (r.range ? [r.modelValue?.min, r.modelValue?.max] : [r.modelValue]).map((e) => f(e, null))), U = V(() => H.value.includes(null)), W = (e) => e.join("|"), re = V(() => H.value.map(String).join("|"));
		function ie([e, t]) {
			let n = d(e ?? T.value, T.value, E.value);
			if (!r.range) return [n];
			let i = d(t ?? E.value, T.value, E.value);
			return (r.minRange !== void 0 || r.maxRange !== void 0) && (i = d(i, n + B.value.min, n + B.value.max)) > E.value && (i = E.value, n = i - B.value.min), [n, i];
		}
		let K = C(ie(H.value)), q = re.value, J = [], ae = null;
		function oe() {
			clearTimeout(ae), J = [], q = re.value, K.value = ie(H.value);
		}
		function se() {
			return Q !== null || Y !== null;
		}
		F(re, (e) => {
			clearTimeout(ae);
			let t = J.indexOf(e);
			J = t < 0 ? [] : J.slice(t + 1), J.length === 0 ? se() || oe() : ae = setTimeout(() => {
				J = [], se() || oe();
			}, 2e3);
		}), F([
			T,
			E,
			B
		], () => {
			K.value = ie(J.length || se() ? K.value : H.value);
		}), v(() => clearTimeout(ae));
		let ce = () => r.range ? {
			min: K.value[0],
			max: K.value[1]
		} : K.value[0], Y = null;
		function le() {
			Y ??= q;
		}
		function ue() {
			let e = W(K.value);
			e !== q && (q = e, J.push(e), o("update:modelValue", ce()));
		}
		function X() {
			if (Y === null || Q) return;
			let e = ce(), t = Y !== W(K.value);
			Y = null, J.length === 0 && oe(), t && o("change", e);
		}
		let de = C(null), et = C([]), tt = C(null), nt = C(null), Z = C(null), Q = null, $ = null, rt = V(() => nt.value ?? K.value.map(L));
		function it(e) {
			let t = de.value.getBoundingClientRect(), n = et.value[0].getBoundingClientRect(), [i, a] = r.vertical ? [e.clientY - t.top - n.height / 2, t.height - n.height] : [e.clientX - t.left - n.width / 2, t.width - n.width], o = a > 0 ? d(i / a, 0, 1) : 0, s = [L(T.value), L(E.value)];
			return {
				ratio: d(M.value ? 1 - o : o, ...s),
				sensitivity: n.width / 2 / a
			};
		}
		function at({ ratio: e, sensitivity: t }) {
			if (!r.range) return 0;
			if (r.dragOnlyRange) return dc;
			let [n, i] = K.value.map(L);
			return e < n + t ? 0 : e >= i - t ? 1 : r.dragRange ? dc : +(i - e < e - n);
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
			if (n === dc) {
				let e = Q.values[1] - Q.values[0], n = R(t) - R(Q.ratio), r = I(d(Q.values[0] + n, T.value, E.value - e));
				K.value = [r, I(r + e)];
				let [a, o] = Q.values.map(L), s = d(t - Q.ratio, L(T.value) - a, L(E.value) - o);
				i = [a + s, o + s];
			} else {
				let e = Q.values[1 - n];
				r.range && B.value.min === 0 && (n === 0 && t > L(e) ? n = 1 : n === 1 && t < L(e) && (n = 0));
				let a = ne(n, e), o = d(R(t), ...a), s = d(t, ...a.map(L));
				K.value = r.range ? n === 0 ? [o, e] : [e, o] : [o], i = K.value.map((e, t) => t === n ? s : L(e));
			}
			nt.value = r.snap && S.value > 0 ? K.value.map(L) : i, Z.value !== n && (Z.value = n, (n === dc ? tt.value : et.value[n])?.focus({ preventScroll: !0 })), ue();
		}
		function ct() {
			$ = null, Q && (Q = null, nt.value = null, Z.value = null, X(), o("pan", "end"));
		}
		function lt(e) {
			D.value && !Q && e.isPrimary && e.button === 0 && (e.pointerType === "mouse" ? (ot(e), st(e)) : $ = e);
		}
		function ut(e) {
			if ($?.pointerId === e.pointerId) {
				let t = r.vertical ? e.clientY - $.clientY : e.clientX - $.clientX;
				if (Math.abs(t) < el) return;
				ot($), $ = null;
			}
			Q?.pointerId === e.pointerId && (D.value ? st(e) : ct());
		}
		function dt(e) {
			$?.pointerId === e.pointerId && ot($), Q?.pointerId === e.pointerId && (D.value && st(e), ct());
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
			if (!(e.key in en) || !D.value || Q || e.altKey || e.ctrlKey || e.metaKey) return;
			e.preventDefault(), e.stopPropagation(), le();
			let n = en[e.key];
			Number.isFinite(n) && M.value !== r.vertical && (n = -n);
			let i = n * (S.value || 1), a = (e, t, n) => d(Number.isFinite(i) ? I(e + i) : i, t, n), [o, s] = K.value;
			if (t === dc) {
				let e = a(o, T.value, E.value - (s - o));
				K.value = [e, I(e + s - o)];
			} else {
				let e = a(K.value[t], ...ne(t, K.value[1 - t]));
				K.value = K.value.map((n, r) => r === t ? e : n);
			}
			ue();
		}
		function nn(e) {
			e.key in en && X();
		}
		let rn = (e) => `${e} * (100% - var(--slider-thumb)) + ${tl}`;
		function an(e, t) {
			let n = e <= 0 ? "0px" : rn(e), i = t >= 1 ? "100%" : rn(t);
			return {
				[N.value]: `calc(${n})`,
				[r.vertical ? "height" : "width"]: `calc(${i} - (${n}))`
			};
		}
		let on = V(() => r.innerTrackColor !== "transparent" && (r.innerTrackColor || T.value > y.value || E.value < b.value)), sn = V(() => an(L(T.value), L(E.value))), cn = V(() => r.range ? an(...rt.value) : an(L(T.value), rt.value[0])), ln = V(() => {
			let e = r.selectionColor || r.color;
			return e && e !== "primary" ? `sk:bg-current text-${e}` : "sk:bg-primary";
		}), un = V(() => {
			let e = f(r.markers === !0 ? null : r.markers, 0) || S.value || 1, [t, n] = [L(T.value), L(E.value)], i = `calc(${e / (E.value - T.value || 1)} * (100% - 2px))`, [a, o] = r.vertical ? [`100% ${i}`, "100% 2px"] : [`${i} 100%`, "2px 100%"];
			return {
				[N.value]: `calc(${rn(t)} - 1px)`,
				[r.vertical ? "height" : "width"]: `calc(${n - t} * (100% - var(--slider-thumb)) + 2px)`,
				backgroundImage: `linear-gradient(to ${P.value}, currentColor 2px, transparent 2px), linear-gradient(currentColor, currentColor)`,
				backgroundPosition: `${N.value}, ${P.value}`,
				backgroundRepeat: "repeat, no-repeat",
				backgroundSize: `${a}, ${o}`
			};
		}), dn = V(() => r.vertical ? `sk:inset-y-0 sk:flex sk:items-center ${r.switchLabelSide ? "sk:end-full sk:me-2" : "sk:start-full sk:ms-2"}` : `sk:inset-x-0 sk:flex sk:justify-center ${r.switchLabelSide ? "sk:top-full sk:mt-1.5" : "sk:bottom-full sk:mb-1.5"}`), er = V(() => K.value.map((e, t) => {
			let n = r.range ? ["left", "right"][t] : "", i = (e) => r[n + e] ?? r[e[0].toLowerCase() + e.slice(1)], a = i("ThumbColor") || r.color, o = i("LabelColor") || a, c = i("LabelTextColor"), l = r.range ? r[`${n}LabelValue`] : r.labelValue, d = ne(t, K.value[1 - t]), f = o && o !== "primary";
			return {
				label: l ?? e,
				thumbClass: a && a !== "primary" ? `sk:border-current text-${a}` : "sk:border-ring",
				labelClass: [f ? `bg-${o}` : "sk:bg-primary", c ? `text-${c}` : f ? "text-white" : "sk:text-primary-foreground"],
				aria: {
					role: "slider",
					tabindex: ee.value,
					"aria-label": r.range ? r[`${n}ThumbAriaLabel`] || u.label[t === 0 ? "minimum" : "maximum"] : s["aria-labelledby"] ? void 0 : "Slider",
					"aria-valuemin": d[0],
					"aria-valuemax": d[1],
					"aria-valuenow": e,
					"aria-valuetext": l ?? (H.value[t] === null ? u.label.noValue : void 0),
					...tr.value
				}
			};
		})), tr = V(() => ({
			"aria-orientation": r.vertical ? "vertical" : "horizontal",
			"aria-disabled": r.disable || void 0,
			"aria-readonly": r.readonly || void 0
		}));
		return t({ focus: function() {
			m(() => (et.value[0]?.tabIndex >= 0 ? et.value[0] : tt.value)?.focus());
		} }), (t, n) => (x(), i("div", p({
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
			onMousedown: n[2] ||= z(() => {}, ["stop"]),
			onTouchstartPassive: n[3] ||= z(() => {}, ["stop"])
		}), [a("div", {
			ref_key: "control",
			ref: de,
			"data-slot": "slider-control",
			class: h([
				"sk:group/slider sk:relative sk:flex sk:size-full sk:items-center sk:justify-center",
				e.vertical ? "sk:touch-pan-x" : "sk:touch-pan-y",
				e.disable ? "sk:cursor-not-allowed" : D.value ? Z.value === null ? "sk:cursor-grab" : "sk:cursor-grabbing" : "sk:cursor-default"
			]),
			style: _({ "--slider-thumb": e.thumbSize || "0.75rem" }),
			onMousedown: n[1] ||= z(() => {}, ["prevent"]),
			onPointerdown: lt,
			onPointermove: ut,
			onPointerup: dt,
			onPointercancel: ct,
			onLostpointercapture: z(ct, ["self"])
		}, [
			a("div", {
				"data-slot": "slider-track",
				class: h([
					"sk:relative sk:shrink-0 sk:overflow-hidden sk:rounded-full",
					e.vertical ? "sk:h-full sk:w-1" : "sk:h-1 sk:w-full",
					e.trackColor ? `bg-${e.trackColor}` : "sk:bg-muted"
				]),
				style: _({ [e.vertical ? "width" : "height"]: e.trackSize })
			}, [
				on.value ? (x(), i("div", {
					key: 0,
					"data-slot": "slider-inner-track",
					class: h([
						"sk:absolute",
						e.vertical ? "sk:w-full" : "sk:h-full",
						e.innerTrackColor ? `bg-${e.innerTrackColor}` : "sk:bg-muted-foreground/25"
					]),
					style: _(sn.value)
				}, null, 6)) : G("", !0),
				e.selectionColor !== "transparent" && (!U.value || nt.value) ? (x(), i("div", {
					key: 1,
					"data-slot": "slider-range",
					class: h([
						"sk:absolute",
						e.vertical ? "sk:w-full" : "sk:h-full",
						ln.value
					]),
					style: _(cn.value)
				}, null, 6)) : G("", !0),
				e.markers === !1 ? G("", !0) : (x(), i("div", {
					key: 2,
					"data-slot": "slider-markers",
					class: h(["sk:absolute sk:text-muted-foreground/60", e.vertical ? "sk:w-full" : "sk:h-full"]),
					style: _(un.value)
				}, null, 6))
			], 6),
			k.value ? (x(), i("div", p({
				key: 0,
				ref_key: "rangeHandle",
				ref: tt,
				"data-slot": "slider-range-handle",
				role: "slider",
				tabindex: ee.value,
				"aria-label": A(u).label.range,
				"aria-valuemin": T.value,
				"aria-valuemax": E.value,
				"aria-valuenow": K.value[0],
				"aria-valuetext": `${er.value[0].label}–${er.value[1].label}`
			}, tr.value, {
				class: ["sk:absolute sk:rounded-full sk:outline-none sk:ring-ring/50 sk:focus-visible:ring-3", e.vertical ? "sk:w-1" : "sk:h-1"],
				style: cn.value,
				onKeydown: n[0] ||= (e) => tn(e, dc),
				onKeyup: nn,
				onBlur: X
			}), null, 16, cc)) : G("", !0),
			(x(!0), i(te, null, w(er.value, (t, n) => (x(), i("div", p({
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
					D.value && "sk:hover:ring-3",
					(Z.value === n || Z.value === dc) && "sk:ring-3",
					Z.value === n && "sk:z-1",
					U.value && !nt.value && "sk:not-focus-visible:not-group-hover/slider:opacity-0",
					t.thumbClass
				],
				style: { [N.value]: `calc(${rt.value[n]} * (100% - var(--slider-thumb)))` },
				onKeydown: (e) => tn(e, n),
				onKeyup: nn,
				onBlur: X
			}), [e.label || e.labelAlways ? (x(), i("div", {
				key: 0,
				"data-slot": "slider-label",
				class: h([
					"sk:pointer-events-none sk:absolute sk:transition-opacity",
					dn.value,
					!e.labelAlways && Z.value !== n && Z.value !== dc && "sk:not-group-hover/slider:not-group-focus-visible/thumb:opacity-0"
				]),
				"aria-hidden": "true"
			}, [a("span", {
				class: h(["sk:rounded-md sk:px-1.5 sk:py-0.5 sk:text-xs sk:whitespace-nowrap", t.labelClass]),
				style: _(function(e) {
					if (r.vertical) return;
					let t = M.value ? 1 - e : e;
					return { transform: `translateX(calc(${t - .5} * var(--slider-thumb) + ${50 - 100 * t}%))` };
				}(rt.value[n]))
			}, O(t.label), 7)], 2)) : G("", !0)], 16, lc))), 128)),
			e.name && !e.disable ? (x(), i("input", {
				key: 1,
				type: "hidden",
				name: e.name,
				value: W(H.value)
			}, null, 8, uc)) : G("", !0)
		], 38)], 16, sc));
	}
}),
// src/slider/index.mjs
rl = [
	"markerLabels",
	"trackImg",
	"innerTrackImg",
	"selectionImg",
	"thumbPath"
], il = ["marker-label", "marker-label-group"], al = (e) => e != null && e !== !1, ol = (e) => e.replace(/-(\w)/g, (e, t) => t.toUpperCase());
function sl(e, t) {
	return {
		inheritAttrs: !1,
		setup(n, { attrs: r, slots: i }) {
			return () => Object.entries(r).some(([e, t]) => rl.includes(ol(e)) && al(t)) || il.some((e) => e in i) ? d(E(e), r, i) : d(nl, {
				...r,
				range: t
			});
		}
	};
}
var cl = sl("q-slider", !1), ll = sl("q-range", !0),
// src/tabs/Tab.vue
ul = {
	__name: "Tab",
	props: { ripple: {
		type: [Boolean, Object],
		default: !1
	} },
	setup(e) {
		return (t, n) => {
			let r = E("q-tab");
			return x(), U(r, {
				"data-slot": "tab",
				ripple: e.ripple
			}, {
				default: I(() => [T(t.$slots, "default")]),
				_: 3
			}, 8, ["ripple"]);
		};
	}
},
// src/tabs/Tabs.vue
dl = {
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
		let t = e, n = V(() => t.switchIndicator || t.narrowIndicator || t.indicatorColor && t.indicatorColor !== "transparent"), r = V(() => t.variant || (n.value ? "line" : "default"));
		return (t, n) => {
			let i = E("q-tabs");
			return x(), U(i, {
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
				default: I(() => [T(t.$slots, "default")]),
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
eu = [
	"data-variant",
	"aria-disabled",
	"aria-readonly"
], tu = [
	"aria-checked",
	"data-state",
	"disabled",
	"tabindex",
	"onFocus",
	"onClick",
	"onKeydown"
], nu = ["name", "value"], ru = "sk:bg-muted sk:text-foreground", iu = "sk:not-disabled:hover:bg-muted sk:not-disabled:hover:text-foreground", au = {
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
		let n = e, r = t, a = C(null), o = C(-1), s = V(() => n.variant ? n.variant === "default" ? "default" : "outline" : n.flat ? "default" : "outline"), c = V(() => s.value === "outline"), l = /* @__PURE__ */ "value.label.icon.iconRight.slot.attrs.disable.color.textColor.toggleColor.toggleTextColor.size.padding.align.stack.noWrap.noCaps.ripple.stretch.dense.rounded.square.flat.outline.push.glossy.unelevated.href.to.loading".split("."), u = (e) => e.replace(/-(\w)/g, (e, t) => t.toUpperCase()), d = V(() => n.options.map((e) => {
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
					a ? f(i("toggleColor"), i("toggleTextColor"), ru) : f(i("color"), i("textColor"), iu)
				],
				style: {
					fontSize: o.fontSize,
					...(t = i("padding")) ? {
						padding: t.split(/\s+/).map((e) => b[e] ?? e).join(" "),
						minWidth: "0",
						minHeight: "0"
					} : {}
				}
			};
		}));
		function f(e, t, r) {
			if (!e) return t ? `${r} text-${t}` : r;
			if (n.flat || n.outline) {
				let n = t || e;
				return [r === ru ? "sk:bg-muted" : "sk:not-disabled:hover:bg-muted", n === "primary" ? "sk:text-primary" : `text-${n}`];
			}
			let i = t ? `text-${t}` : e === "primary" ? "sk:text-primary-foreground" : "text-white";
			return `sk:not-disabled:hover:brightness-90 ${e === "primary" ? "sk:bg-primary" : `bg-${e}`} ${i}`;
		}
		let m = {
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
			if (!(t in m)) return {
				joined: "sk:px-[1em] sk:py-[0.4em]",
				separate: "sk:px-[1em] sk:py-[0.4em]",
				fontSize: e
			};
			let { joined: r, separate: i, text: a } = m[n.dense ? _[t] : t];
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
		}, b = {
			none: "0",
			xs: "4px",
			sm: "8px",
			md: "16px",
			lg: "24px",
			xl: "32px"
		}, S = V(() => n.square || n.stretch ? "sk:rounded-none" : n.rounded ? "sk:rounded-[1.75rem]" : "sk:rounded-lg"), D = V(() => {
			if (d.value[o.value] && !d.value[o.value].disable) return o.value;
			let e = d.value.findIndex((e) => e.checked && !e.disable);
			return e > -1 ? e : d.value.findIndex((e) => !e.disable);
		});
		function k(e) {
			a.value.contains(e.relatedTarget) || (o.value = -1);
		}
		return (t, l) => {
			let u = E("q-icon");
			return x(), i("div", {
				ref_key: "root",
				ref: a,
				"data-slot": "toggle-group",
				"data-variant": s.value,
				role: "radiogroup",
				"aria-disabled": e.disable || void 0,
				"aria-readonly": e.readonly || void 0,
				class: h([
					"sk:max-w-full sk:align-middle",
					e.spread ? "sk:flex sk:w-full" : "sk:inline-flex sk:w-fit",
					e.vertical ? "sk:flex-col" : "sk:flex-wrap",
					e.stretch && "sk:self-stretch",
					S.value,
					c.value ? [
						"sk:border sk:border-input sk:transition-[border-color,box-shadow]",
						"sk:has-focus-visible:border-ring sk:has-focus-visible:ring-3 sk:has-focus-visible:ring-ring/50",
						"sk:not-has-[.q-badge--floating]:overflow-clip"
					] : "sk:gap-1"
				]),
				onFocusout: k
			}, [
				(x(!0), i(te, null, w(d.value, (s, l) => (x(), i("button", p({
					key: l,
					type: "button"
				}, { ref_for: !0 }, s.attributes, {
					"data-slot": "toggle-group-item",
					role: "radio",
					"aria-checked": s.checked,
					"data-state": s.checked ? "on" : "off",
					disabled: s.disable,
					tabindex: l === D.value ? 0 : -1,
					class: [
						"sk:relative sk:inline-flex sk:items-center sk:gap-1 sk:font-medium",
						"sk:cursor-pointer sk:transition-colors sk:select-none",
						"sk:disabled:cursor-not-allowed! sk:disabled:opacity-50!",
						e.spread && !e.vertical && "sk:flex-[1_1_0%]",
						c.value ? ["sk:-ms-px sk:-mt-px sk:max-w-[calc(100%+1px)] sk:border-s sk:border-t sk:border-input", "sk:focus-visible:outline-2 sk:focus-visible:-outline-offset-2 sk:focus-visible:outline-ring"] : [S.value, "sk:max-w-full sk:outline-none sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50"],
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
					s.icon ? (x(), U(u, {
						key: 0,
						name: s.icon,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : G("", !0),
					s.hasLabel ? (x(), i("span", {
						key: 1,
						class: h(s.noWrap ? "sk:min-w-0 sk:truncate" : "sk:min-w-0")
					}, O(s.label), 3)) : G("", !0),
					s.slot ? T(t.$slots, s.slot, {}, void 0, void 0, 2) : G("", !0),
					s.iconRight ? (x(), U(u, {
						key: 3,
						name: s.iconRight,
						class: "sk:text-[1.15em]",
						"aria-hidden": "true"
					}, null, 8, ["name"])) : G("", !0)
				], 16, tu))), 128)),
				e.name && !e.disable && d.value.some((e) => e.checked) ? (x(), i("input", {
					key: 0,
					type: "hidden",
					name: e.name,
					value: e.modelValue
				}, null, 8, nu)) : G("", !0),
				T(t.$slots, "default")
			], 42, eu);
		};
	}
},
// src/tooltip/Tooltip.vue
ou = 10, su = {
	__name: "Tooltip",
	setup(e, { expose: t }) {
		let n = C(null), r = C(null), i = null, o = null;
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
					], l = (n[o] - n[r]) / t[s] || 1, u = Math.min(ou * l, (n[o] - n[r]) / 2), d = (i[r] + i[o]) / 2, f = Math.min(Math.max(d, n[r] + u), n[o] - u);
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
		}), F(r, (e) => {
			c(), e && s();
		}), v(c), (e, t) => {
			let i = E("q-tooltip");
			return x(), U(i, {
				ref_key: "tooltip",
				ref: n,
				"data-slot": "tooltip",
				offset: [8, 8],
				"transition-show": "shadcn-tooltip",
				"transition-hide": "shadcn-tooltip",
				"transition-duration": 150,
				class: "sk:rounded-md sk:bg-foreground sk:px-3 sk:py-1.5 sk:text-xs sk:text-balance sk:text-background"
			}, {
				default: I(() => [a("span", {
					ref_key: "arrow",
					ref: r,
					"data-slot": "tooltip-arrow",
					"data-side": "none",
					"aria-hidden": "true"
				}, null, 512), T(e.$slots, "default")]),
				_: 3
			}, 512);
		};
	}
};
export { e as Avatar, t as Badge, n as Breadcrumb, r as BreadcrumbItem, X as Button, Q as Card, $ as CardActions, rt as CardSection, ln as Checkbox, dt as CircularProgress, un as Dialog, Z as DropdownButton, oi as Input, li as Menu, ra as Number, oa as Pagination, la as Progress, ao as Radio, ll as Range, rs as Select, as as Separator, cs as Sheet, ls as Skeleton, cl as Slider, ds as Spinner, oc as Switch, ul as Tab, dl as Tabs, au as Toggle, su as Tooltip };

//# sourceMappingURL=index.js.map
