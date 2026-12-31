<script setup>
import { LINK, useUrl } from "./url.mjs";

const props = defineProps({
  label: String,
  description: String,
  href: String,
  target: String,
  active: Boolean,
});
const url = useUrl(props);
</script>

<template>
  <a
    data-slot="navigation-menu-link"
    :href="url"
    :target="target"
    :aria-current="active ? 'page' : undefined"
    :class="[
      LINK,
      'sk:flex sk:rounded-md sk:p-2 sk:text-sm',
      description ? 'sk:flex-col sk:gap-1' : 'sk:items-center sk:gap-2',
      active && 'sk:bg-muted/50',
    ]"
  >
    <span v-if="label" data-slot="navigation-menu-title" :class="description && 'sk:font-medium sk:leading-none'">{{ label }}</span>
    <span v-if="description" data-slot="navigation-menu-description" class="sk:line-clamp-2 sk:max-w-72 sk:text-muted-foreground">{{
      description
    }}</span>
    <slot />
  </a>
</template>
