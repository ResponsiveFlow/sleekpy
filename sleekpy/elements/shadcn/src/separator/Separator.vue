<script setup>
import { computed } from "vue";

// Quasar's class names are kept: its CSS and ours use them for the size, the insets and inside of menus, lists etc.
const props = defineProps({
  vertical: Boolean,
  inset: [Boolean, String],
  spaced: [Boolean, String],
  color: String,
  size: String,
  dark: { type: Boolean, default: null },
});

const margins = { xs: "2px", sm: "4px", md: "8px", lg: "16px", xl: "24px" };
const insets = { true: "inset", item: "item-inset", "item-thumbnail": "item-thumbnail-inset" };

const orientation = computed(() => (props.vertical ? "vertical" : "horizontal"));

const colorClass = computed(() => {
  if (props.color === "primary") return "sk:bg-primary"; // the primary color of the shadcn theme
  if (props.color) return `bg-${props.color}`;
  return props.dark ? "sk:bg-white/10" : "sk:bg-border";
});

const style = computed(() => {
  const result = {};
  if (props.size !== undefined) result[props.vertical ? "width" : "height"] = props.size;
  if (props.spaced) {
    const margin = props.spaced === true ? margins.md : (margins[props.spaced] ?? props.spaced);
    for (const side of props.vertical ? ["Left", "Right"] : ["Top", "Bottom"]) result[`margin${side}`] = margin;
  }
  return result;
});
</script>

<template>
  <hr
    data-slot="separator"
    :class="[
      `q-separator q-separator--${orientation}`,
      inset && `q-separator--${orientation}-${insets[inset]}`,
      colorClass,
    ]"
    :style="style"
    :aria-orientation="orientation"
  />
</template>
