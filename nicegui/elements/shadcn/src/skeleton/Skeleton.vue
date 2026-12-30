<script setup>
import { computed } from "vue";

const props = defineProps({
  tag: { type: String, default: "div" },
  type: { type: String, default: "rect" },
  animation: { type: String, default: "pulse" },
  animationSpeed: { type: [String, Number], default: 1500 },
  square: Boolean,
  bordered: Boolean,
  dark: { type: Boolean, default: null },
  size: String,
  width: String,
  height: String,
});

const style = computed(() => ({
  "--skeleton-speed": `${props.animationSpeed}ms`,
  width: props.size ?? props.width,
  height: props.size ?? props.height,
}));
</script>

<template>
  <component
    :is="tag"
    data-slot="skeleton"
    :data-type="type"
    :data-animation="animation"
    :data-square="square ? '' : undefined"
    :data-bordered="bordered ? '' : undefined"
    :data-dark="dark ? '' : undefined"
    :data-sized="size || height ? '' : undefined"
    :style="style"
    ><slot
  /></component>
</template>
