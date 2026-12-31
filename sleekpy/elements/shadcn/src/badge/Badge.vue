<script setup>
// Based on the badge of shadcn (MIT, see LICENSE-shadcn-vue) in the style "nova" with the interface of Quasar's QBadge.
// Differences: the height is a minimum height and nothing is cut off, so that badges can contain other elements.
// There is no transition, so that new colors apply immediately.
import { computed, useAttrs } from "vue";

const props = defineProps({
  variant: String,
  label: [String, Number],
  color: String,
  textColor: String,
  outline: Boolean,
  rounded: Boolean,
  transparent: Boolean,
  multiLine: Boolean,
  floating: Boolean,
  align: String,
});
const attrs = useAttrs();

const VARIANTS = {
  default: "sk:border-transparent sk:bg-primary sk:text-primary-foreground",
  secondary: "sk:border-transparent sk:bg-secondary sk:text-secondary-foreground",
  destructive:
    "sk:border-transparent sk:bg-destructive/10 sk:text-destructive sk:dark:bg-destructive/20 " +
    "sk:focus-visible:ring-destructive/20 sk:dark:focus-visible:ring-destructive/40",
  outline: "sk:border-border sk:bg-transparent sk:text-foreground",
  ghost:
    "sk:border-transparent sk:bg-transparent sk:text-inherit " +
    "sk:hover:bg-muted sk:hover:text-muted-foreground sk:dark:hover:bg-muted/50",
  link: "sk:border-transparent sk:bg-transparent sk:text-primary sk:underline-offset-4 sk:hover:underline",
};

const variant = computed(() => {
  if (props.variant) return props.variant in VARIANTS ? props.variant : "default";
  return props.outline ? "outline" : "default";
});

// Tailwind and CSS colors arrive as a class or style instead of the color prop
const hasCustomBackground = computed(
  () =>
    [attrs.class].flat(Infinity).some((name) => /(^|\s)bg-/.test(name)) ||
    Object.keys(attrs.style ?? {}).some((name) => name.startsWith("background")),
);

const colorClasses = computed(() => {
  const textColor = props.textColor ? ` text-${props.textColor}` : "";
  // "primary" is the default color and means the primary color of the shadcn theme
  if (props.color && props.color !== "primary") {
    const color = props.textColor || props.color;
    if (variant.value === "outline") return `sk:border-current sk:bg-transparent text-${color}`;
    if (variant.value === "ghost") return `sk:border-transparent sk:bg-transparent sk:hover:bg-current/10 text-${color}`;
    if (variant.value === "link") return `${VARIANTS.link} text-${color}`;
    return `sk:border-transparent bg-${props.color} sk:text-white${textColor}`;
  }
  if (!props.color && hasCustomBackground.value) return `sk:border-transparent sk:text-white${textColor}`;
  return VARIANTS[variant.value] + textColor;
});

const shapeClasses = computed(() => {
  if (!props.multiLine) return "sk:rounded-4xl sk:whitespace-nowrap";
  return `${props.rounded ? "sk:rounded-2xl" : "sk:rounded-lg"} sk:whitespace-normal sk:wrap-anywhere`;
});
</script>

<template>
  <!-- the Quasar classes position floating badges, also in tabs and button groups, and keep user-defined CSS working -->
  <span
    data-slot="badge"
    :data-variant="variant"
    role="status"
    :class="[
      'q-badge sk:box-border sk:inline-flex sk:items-center sk:justify-center sk:gap-1',
      'sk:border sk:text-xs sk:font-medium sk:outline-none',
      'sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50',
      'sk:[&>svg]:pointer-events-none sk:[&>svg]:size-3',
      // without content it is a dot
      'sk:empty:size-3 sk:empty:min-h-0 sk:empty:min-w-0 sk:empty:p-0',
      multiLine ? 'sk:max-w-full' : 'sk:w-fit sk:shrink-0',
      floating ? 'q-badge--floating sk:min-h-4.5 sk:min-w-4.5 sk:px-1 sk:py-0' : 'sk:min-h-5 sk:min-w-5 sk:px-2 sk:py-0.5',
      transparent && 'sk:opacity-80',
      colorClasses,
      shapeClasses,
    ]"
    :style="{ verticalAlign: align }"
    >{{ label }}<slot
  /></span>
</template>
