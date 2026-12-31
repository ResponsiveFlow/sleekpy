<script setup>
// Based on the card of shadcn-vue (MIT, see LICENSE-shadcn-vue) with the interface of Quasar's QCard.
// The layout (flex column, padding and gap) comes from the class "sleekpy-card".
// The outline is a ring, because a border would reduce the space for the content of cards with a fixed size.
// The class "q-card" is kept for custom CSS and for the rules in quasar.css which adapt the content of tight cards.
defineProps({
  tag: { type: String, default: "div" },
  flat: Boolean,
  bordered: Boolean,
  square: Boolean,
  dark: { type: Boolean, default: null },
});
</script>

<template>
  <component
    :is="tag"
    data-slot="card"
    :data-theme="dark === null ? undefined : dark ? 'dark' : 'light'"
    :class="[
      'q-card sk:bg-card sk:text-card-foreground',
      square ? 'sk:rounded-none' : 'sk:rounded-xl',
      bordered && 'sk:border sk:border-border',
      !flat && !bordered && 'sk:ring-1 sk:ring-foreground/10',
      (flat || bordered) && 'sk:shadow-none',
    ]"
  >
    <slot />
  </component>
</template>
