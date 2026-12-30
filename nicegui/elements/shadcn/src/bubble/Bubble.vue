<script setup>
// Based on the bubble of shadcn (MIT, see LICENSE-shadcn-vue) in the style "nova".
// The surface is the root element, so that user classes and styles like "bg-red-500" apply to it.
import { computed } from "vue";
import { MAX_WIDTH, SURFACE, VARIANTS } from "./variants.mjs";

const props = defineProps({
  text: String,
  variant: String,
  align: String,
  reactions: Array,
});

const variant = computed(() => (props.variant in VARIANTS ? props.variant : "default"));
</script>

<template>
  <div
    data-slot="bubble"
    :data-variant="variant"
    :data-align="align === 'end' ? 'end' : 'start'"
    :class="[
      // the ghost variant has no frame and takes the whole width
      variant === 'ghost'
        ? 'sk:relative sk:box-border sk:w-fit sk:min-w-0 sk:max-w-full sk:text-sm sk:leading-relaxed sk:wrap-anywhere'
        : [SURFACE, 'sk:w-fit', MAX_WIDTH, VARIANTS[variant]],
      align === 'end' && 'sk:ml-auto sk:self-end',
      // room for the reactions which hang over the bottom edge
      reactions?.length && 'sk:mb-4',
    ]"
  >
    <span v-if="text" class="sk:whitespace-pre-wrap">{{ text }}</span>
    <slot />
    <div
      v-if="reactions?.length"
      data-slot="bubble-reactions"
      class="sk:absolute sk:bottom-0 sk:z-10 sk:flex sk:w-max sk:translate-y-3/4 sk:items-center sk:gap-1 sk:rounded-full sk:bg-muted sk:px-1.5 sk:py-0.5 sk:text-sm sk:leading-5 sk:text-foreground sk:ring-3 sk:ring-card"
      :class="align === 'end' ? 'sk:right-3' : 'sk:left-3'"
    >
      <span v-for="(reaction, index) in reactions" :key="index">{{ reaction }}</span>
    </div>
  </div>
</template>
