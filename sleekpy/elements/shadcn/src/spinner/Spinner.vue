<script setup>
// Based on the spinner of shadcn-vue (MIT, see LICENSE-shadcn-vue) with the interface of Quasar's QSpinner.
import { computed } from "vue";

const props = defineProps({
  size: { type: [String, Number], default: "1em" },
  color: String,
  thickness: { type: [Number, String], default: 5 },
});

const SIZES = { xs: "18px", sm: "24px", md: "32px", lg: "38px", xl: "46px" }; // the sizes of Quasar
const dimension = computed(() => SIZES[props.size] ?? props.size);
</script>

<template>
  <!-- the default thickness 5 is shadcn's line width 2 -->
  <svg
    data-slot="spinner"
    role="status"
    aria-label="Loading"
    :width="dimension"
    :height="dimension"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="thickness * 0.4"
    stroke-linecap="round"
    :class="[
      'sk:shrink-0 sk:animate-spin sk:align-middle sk:motion-reduce:[animation-duration:3s]',
      color && (color === 'primary' ? 'sk:text-primary' : `text-${color}`),
    ]"
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
</template>
