<script setup>
// Has the interface of Quasar's QCardSection. The classes provide the padding and adapt the content of horizontal sections.
defineProps({
  tag: { type: String, default: "div" },
  horizontal: Boolean,
});
</script>

<template>
  <component
    :is="tag"
    data-slot="card-content"
    :class="['q-card__section', horizontal ? 'q-card__section--horiz row no-wrap' : 'q-card__section--vert']"
  >
    <slot />
  </component>
</template>
