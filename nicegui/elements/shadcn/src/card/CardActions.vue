<script setup>
// Based on the card footer of shadcn-vue (MIT, see LICENSE-shadcn-vue) with the interface of Quasar's QCardActions.
// The padding and the gray band at the bottom of the card are in style.css, because they depend on the card.
import { computed } from "vue";

const props = defineProps({
  align: String,
  vertical: Boolean,
});

const HORIZONTAL = {
  left: "sk:justify-start",
  center: "sk:justify-center",
  right: "sk:justify-end",
  between: "sk:justify-between",
  around: "sk:justify-around",
  evenly: "sk:justify-evenly",
  stretch: "sk:justify-stretch",
};
const VERTICAL = {
  left: "sk:items-start",
  center: "sk:items-center",
  right: "sk:items-end",
  stretch: "sk:items-stretch",
};

const layout = computed(() =>
  props.vertical
    ? ["sk:flex-col", VERTICAL[props.align] || VERTICAL.stretch]
    : ["sk:flex-wrap sk:items-center", HORIZONTAL[props.align] || HORIZONTAL.left],
);
</script>

<template>
  <div data-slot="card-footer" :class="['q-card__actions sk:flex sk:gap-2', layout]">
    <slot />
  </div>
</template>
