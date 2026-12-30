<script setup>
// Based on the toggle group of shadcn (MIT, see LICENSE-shadcn-vue) with the interface of Quasar's QBtnToggle.
// Difference: joined items have a common border and wrap into multiple lines if there is not enough space.
import { computed, ref } from "vue";

const props = defineProps({
  modelValue: { default: null },
  options: { type: Array, default: () => [] },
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

  // props without effect, declared to keep them out of the DOM
  noCaps: Boolean,
  push: Boolean,
  glossy: Boolean,
  unelevated: Boolean,
  ripple: { type: [Boolean, Object], default: true },
  loopback: Boolean,
});
const emit = defineEmits(["update:modelValue", "update:model-value", "clear", "click"]);

const root = ref(null);
const focused = ref(-1);

const variant = computed(() => {
  if (props.variant) return props.variant === "default" ? "default" : "outline";
  return props.flat ? "default" : "outline";
});
const joined = computed(() => variant.value === "outline");

// the options of QBtnToggle accept all props of QBtn; those which are not listed here become attributes of the button
const OWN_KEYS = [
  ...["value", "label", "icon", "iconRight", "slot", "attrs", "disable", "color", "textColor", "toggleColor"],
  ...["toggleTextColor", "size", "padding", "align", "stack", "noWrap", "noCaps", "ripple", "stretch"],
  ...["dense", "rounded", "square", "flat", "outline", "push", "glossy", "unelevated", "href", "to", "loading"],
];
const camelize = (key) => key.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());

const items = computed(() =>
  props.options.map((original) => {
    const option = Object.fromEntries(Object.entries(original).map(([key, value]) => [camelize(key), value]));
    const merged = (key) => option[key] ?? props[key];
    const checked = option.value === props.modelValue;
    const size = sizeOf(merged("size"));
    return {
      original,
      checked,
      value: option.value,
      label: option.label,
      hasLabel: option.label !== undefined && option.label !== null && option.label !== "",
      icon: option.icon,
      iconRight: option.iconRight,
      slot: option.slot,
      disable: props.disable || option.disable === true,
      noWrap: merged("noWrap"),
      attributes: {
        ...option.attrs,
        ...Object.fromEntries(Object.entries(original).filter(([key]) => !OWN_KEYS.includes(camelize(key)))),
      },
      classes: [
        joined.value ? size.joined : size.separate,
        ALIGNMENTS[merged("align")] ?? "sk:justify-center",
        merged("stack") && "sk:flex-col",
        checked
          ? colorClasses(merged("toggleColor"), merged("toggleTextColor"), CHECKED)
          : colorClasses(merged("color"), merged("textColor"), UNCHECKED),
      ],
      style: { fontSize: size.fontSize, ...paddingStyle(merged("padding")) },
    };
  }),
);

const CHECKED = "sk:bg-muted sk:text-foreground";
const UNCHECKED = "sk:not-disabled:hover:bg-muted sk:not-disabled:hover:text-foreground";

function colorClasses(color, textColor, fallback) {
  if (!color) return textColor ? `${fallback} text-${textColor}` : fallback;
  if (props.flat || props.outline) {
    const text = textColor || color;
    // "primary" means the primary color of the shadcn theme
    return [fallback === CHECKED ? "sk:bg-muted" : "sk:not-disabled:hover:bg-muted", text === "primary" ? "sk:text-primary" : `text-${text}`];
  }
  const text = textColor ? `text-${textColor}` : color === "primary" ? "sk:text-primary-foreground" : "text-white";
  return `sk:not-disabled:hover:brightness-90 ${color === "primary" ? "sk:bg-primary" : `bg-${color}`} ${text}`;
}

// Joined items overlap the border of the group and of the previous items by one pixel.
const SIZES = {
  xs: { joined: "sk:min-h-[calc(1.5rem-1px)] sk:min-w-6", separate: "sk:min-h-6 sk:min-w-6", text: "sk:px-2 sk:text-xs sk:leading-4" },
  sm: { joined: "sk:min-h-[calc(1.75rem-1px)] sk:min-w-7", separate: "sk:min-h-7 sk:min-w-7", text: "sk:px-2.5 sk:text-[0.8rem] sk:leading-5" },
  md: { joined: "sk:min-h-[calc(2rem-1px)] sk:min-w-8", separate: "sk:min-h-8 sk:min-w-8", text: "sk:px-2.5 sk:text-sm sk:leading-5" },
  lg: { joined: "sk:min-h-[calc(2.25rem-1px)] sk:min-w-9", separate: "sk:min-h-9 sk:min-w-9", text: "sk:px-2.5 sk:text-sm sk:leading-5" },
};
const SIZE_ALIASES = { default: "md", xl: "lg" };
const SMALLER = { lg: "md", md: "sm", sm: "xs", xs: "xs" };

function sizeOf(name = "md") {
  const size = SIZE_ALIASES[name] ?? name;
  if (!(size in SIZES)) return { joined: "sk:px-[1em] sk:py-[0.4em]", separate: "sk:px-[1em] sk:py-[0.4em]", fontSize: name };
  const { joined, separate, text } = SIZES[props.dense ? SMALLER[size] : size];
  return { joined: `${joined} ${text} sk:py-0.5`, separate: `${separate} ${text} sk:py-0.5` };
}

const ALIGNMENTS = {
  left: "sk:justify-start",
  right: "sk:justify-end",
  between: "sk:justify-between",
  around: "sk:justify-around",
  evenly: "sk:justify-evenly",
};

const PADDINGS = { none: "0", xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "32px" };

function paddingStyle(padding) {
  if (!padding) return {};
  const values = padding.split(/\s+/).map((value) => PADDINGS[value] ?? value);
  return { padding: values.join(" "), minWidth: "0", minHeight: "0" };
}

const shape = computed(() => {
  if (props.square || props.stretch) return "sk:rounded-none";
  return props.rounded ? "sk:rounded-[1.75rem]" : "sk:rounded-lg";
});

// the focused item stays the tab stop until the focus leaves the group
const tabStop = computed(() => {
  if (items.value[focused.value] && !items.value[focused.value].disable) return focused.value;
  const index = items.value.findIndex((item) => item.checked && !item.disable);
  return index > -1 ? index : items.value.findIndex((item) => !item.disable);
});

function select(item, event) {
  if (props.readonly) return;
  if (!item.checked) {
    emit("update:modelValue", item.value, item.original);
  } else if (props.clearable) {
    emit("update:modelValue", null, null);
    emit("clear");
  }
  emit("click", event);
}

function onKeydown(event, index) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const enabled = items.value.flatMap((item, i) => (item.disable ? [] : [i]));
  const position = enabled.indexOf(index);
  let step = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[event.key];
  if (event.key.match(/^Arrow(Left|Right)$/) && getComputedStyle(root.value).direction === "rtl") step = -step;
  let next;
  if (step) next = enabled.at((position + step) % enabled.length);
  else if (event.key === "Home") next = enabled[0];
  else if (event.key === "End") next = enabled.at(-1);
  else return;
  event.preventDefault();
  event.stopPropagation();
  root.value.querySelectorAll(':scope > [data-slot="toggle-group-item"]')[next]?.focus();
}

function onFocusout(event) {
  if (!root.value.contains(event.relatedTarget)) focused.value = -1;
}
</script>

<template>
  <div
    ref="root"
    data-slot="toggle-group"
    :data-variant="variant"
    role="radiogroup"
    :aria-disabled="disable || undefined"
    :aria-readonly="readonly || undefined"
    :class="[
      'sk:max-w-full sk:align-middle',
      spread ? 'sk:flex sk:w-full' : 'sk:inline-flex sk:w-fit',
      vertical ? 'sk:flex-col' : 'sk:flex-wrap',
      stretch && 'sk:self-stretch',
      shape,
      joined
        ? [
            'sk:border sk:border-input sk:transition-[border-color,box-shadow]',
            'sk:has-focus-visible:border-ring sk:has-focus-visible:ring-3 sk:has-focus-visible:ring-ring/50',
            'sk:not-has-[.q-badge--floating]:overflow-clip',
          ]
        : 'sk:gap-1',
    ]"
    @focusout="onFocusout"
  >
    <button
      v-for="(item, index) in items"
      :key="index"
      type="button"
      v-bind="item.attributes"
      data-slot="toggle-group-item"
      role="radio"
      :aria-checked="item.checked"
      :data-state="item.checked ? 'on' : 'off'"
      :disabled="item.disable"
      :tabindex="index === tabStop ? 0 : -1"
      :class="[
        'sk:relative sk:inline-flex sk:items-center sk:gap-1 sk:font-medium',
        'sk:cursor-pointer sk:transition-colors sk:select-none',
        // Quasar sets the opacity and the cursor of [disabled] with !important
        'sk:disabled:cursor-not-allowed! sk:disabled:opacity-50!',
        spread && !vertical && 'sk:flex-[1_1_0%]',
        joined
          ? [
              'sk:-ms-px sk:-mt-px sk:max-w-[calc(100%+1px)] sk:border-s sk:border-t sk:border-input',
              'sk:focus-visible:outline-2 sk:focus-visible:-outline-offset-2 sk:focus-visible:outline-ring',
            ]
          : [shape, 'sk:max-w-full sk:outline-none sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50'],
        item.classes,
      ]"
      :style="item.style"
      @focus="focused = index"
      @click="select(item, $event)"
      @keydown="onKeydown($event, index)"
    >
      <q-icon v-if="item.icon" :name="item.icon" class="sk:text-[1.15em]" aria-hidden="true" />
      <span v-if="item.hasLabel" :class="item.noWrap ? 'sk:min-w-0 sk:truncate' : 'sk:min-w-0'">{{ item.label }}</span>
      <slot v-if="item.slot" :name="item.slot" />
      <q-icon v-if="item.iconRight" :name="item.iconRight" class="sk:text-[1.15em]" aria-hidden="true" />
    </button>
    <input v-if="name && !disable && items.some((item) => item.checked)" type="hidden" :name="name" :value="modelValue" />
    <slot />
  </div>
</template>
