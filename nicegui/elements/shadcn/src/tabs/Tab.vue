<script setup>
// Quasar's QTab without the ripple effect, styled in style.css
defineProps({ ripple: { type: [Boolean, Object], default: false } });
</script>

<template>
  <q-tab data-slot="tab" :ripple="ripple">
    <slot />
  </q-tab>
</template>
