<script setup>
import { computed, ref } from "vue";
import {
  BASE,
  COLORED_OUTLINE,
  COLORED_TEXT,
  FILLED,
  ICON_SIZES,
  SIZE_ALIASES,
  SIZES,
  SMALLER,
  VARIANTS,
} from "./variants.mjs";

const props = defineProps({
  variant: String,
  size: String,
  label: [String, Number],
  icon: String,
  iconRight: String,
  color: String,
  textColor: String,
  disable: Boolean,
  loading: Boolean,
  type: { type: String, default: "button" },
  tag: String,
  href: String,
  target: String,

  // Quasar props translated to the shadcn look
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

  // Quasar props without effect, declared to keep them out of the DOM
  unelevated: Boolean,
  push: Boolean,
  glossy: Boolean,
  noCaps: Boolean,
  noWrap: Boolean,
  stretch: Boolean,
  ripple: { type: [Boolean, Object], default: true },
});

const root = ref(null);
defineExpose({
  click: () => root.value?.click(),
  focus: () => root.value?.focus(),
  blur: () => root.value?.blur(),
});

const isLink = computed(() => props.tag === "a" || props.href !== undefined);
const isDisabled = computed(() => props.disable || props.loading);
const hasLabel = computed(() => props.label !== undefined && props.label !== null && props.label !== "");

const attributes = computed(() =>
  isLink.value
    ? {
        href: isDisabled.value ? undefined : props.href,
        target: props.target,
        role: props.href === undefined ? "button" : undefined,
        tabindex: isDisabled.value ? -1 : 0,
        "aria-disabled": isDisabled.value || undefined,
      }
    : { type: props.type, disabled: isDisabled.value },
);

const variant = computed(() => {
  if (props.variant) return props.variant in VARIANTS ? props.variant : "default";
  if (props.flat) return "ghost";
  if (props.outline) return "outline";
  return "default";
});

const colorClasses = computed(() => {
  const textColor = props.textColor ? ` text-${props.textColor}` : "";
  // "primary" is the default color and means the primary color of the shadcn theme
  if (props.color && props.color !== "primary") {
    if (variant.value === "outline") return `${COLORED_OUTLINE} text-${props.textColor || props.color}`;
    if (["ghost", "link"].includes(variant.value)) return `${COLORED_TEXT} text-${props.textColor || props.color}`;
    return `${FILLED} bg-${props.color} text-${props.textColor || "white"}`;
  }
  // no color at all: the button is transparent or gets its background from a user-defined class or style
  if (!props.color && variant.value === "default" && !props.variant) return FILLED + textColor;
  return `sk:transition-all ${VARIANTS[variant.value]}${textColor}`;
});

const namedSize = computed(() => {
  if (!props.size) return "default";
  const name = props.size.replace(/^icon-/, "").replace(/^icon$/, "default");
  const size = SIZE_ALIASES[name] || name;
  return size in SIZES ? size : null; // null for CSS sizes like "12px"
});

const isIconOnly = computed(
  () => props.size?.startsWith("icon") || props.round || (props.icon && !hasLabel.value && !props.iconRight),
);

const actualSize = computed(() => (props.dense ? SMALLER[namedSize.value] : namedSize.value));

const sizeClasses = computed(() => {
  if (props.fab) return "sk:min-h-14 sk:min-w-14 sk:p-4 sk:shadow-lg";
  if (props.fabMini) return "sk:min-h-10 sk:min-w-10 sk:p-2 sk:shadow-lg";
  if (!namedSize.value) return isIconOnly.value ? "sk:p-[0.4em]" : "sk:px-[1em] sk:py-[0.4em]";
  return (isIconOnly.value ? ICON_SIZES : SIZES)[actualSize.value];
});

const shapeClasses = computed(() => {
  if (props.round || props.rounded || props.fab || props.fabMini) return "sk:rounded-full";
  if (props.square) return "sk:rounded-none";
  return ["xs", "sm"].includes(actualSize.value) ? "sk:rounded-md" : "sk:rounded-lg";
});

const ALIGNMENTS = {
  left: "sk:justify-start",
  right: "sk:justify-end",
  between: "sk:justify-between",
  around: "sk:justify-around",
  evenly: "sk:justify-evenly",
};

const PADDINGS = { none: "0", xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "32px" };

const style = computed(() => ({
  fontSize: namedSize.value ? undefined : props.size,
  ...(props.padding && {
    padding: props.padding
      .split(/\s+/)
      .map((value) => PADDINGS[value] || value)
      .join(" "),
    minWidth: "0",
    minHeight: "0",
  }),
}));

function blockWhenDisabled(event) {
  if (!isDisabled.value) return;
  event.preventDefault();
  event.stopImmediatePropagation();
}
</script>

<template>
  <component
    :is="isLink ? 'a' : 'button'"
    ref="root"
    data-slot="button"
    :data-variant="variant"
    :data-size="namedSize || size"
    :data-disabled="isDisabled ? '' : undefined"
    :aria-busy="loading || undefined"
    v-bind="attributes"
    :class="[BASE, sizeClasses, colorClasses, shapeClasses, ALIGNMENTS[align], stack && 'sk:flex-col']"
    :style="style"
    @click.capture="blockWhenDisabled"
  >
    <slot v-if="loading" name="loading">
      <svg class="sk:size-4 sk:animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 12a9 9 0 1 1-6.219-8.56" stroke-linecap="round" />
      </svg>
    </slot>
    <q-icon v-if="icon && !loading" :name="icon" class="sk:text-[1.15em]" aria-hidden="true" />
    <span v-if="hasLabel">{{ label }}</span>
    <q-icon v-if="iconRight" :name="iconRight" class="sk:text-[1.15em]" aria-hidden="true" />
    <slot />
  </component>
</template>
