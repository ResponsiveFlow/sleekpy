<script setup>
// Quasar's QTabs (scrolling, keyboard navigation, indicator animation) with the look of the shadcn tabs, see style.css.
// All props which are not declared here are passed on to QTabs.
import { computed } from "vue";

const props = defineProps({
  variant: String,
  align: { type: String, default: "justify" },
  indicatorColor: String,
  switchIndicator: Boolean,
  narrowIndicator: Boolean,

  // QTabs has the opposite defaults
  inlineLabel: { type: Boolean, default: true },
  noCaps: { type: Boolean, default: true },
  outsideArrows: { type: Boolean, default: true },
});

// props concerning the indicator only make sense if there is one
const hasIndicator = computed(
  () => props.switchIndicator || props.narrowIndicator || (props.indicatorColor && props.indicatorColor !== "transparent"),
);
const variant = computed(() => props.variant || (hasIndicator.value ? "line" : "default"));
</script>

<template>
  <q-tabs
    data-slot="tabs"
    :data-variant="variant"
    :align="align"
    :indicator-color="indicatorColor"
    :switch-indicator="switchIndicator"
    :narrow-indicator="narrowIndicator"
    :inline-label="inlineLabel"
    :no-caps="noCaps"
    :outside-arrows="outsideArrows"
  >
    <slot />
  </q-tabs>
</template>
