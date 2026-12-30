<script setup>
// Based on the breadcrumb of shadcn (MIT, see LICENSE-shadcn-vue) in the style "nova".
// Each BreadcrumbItem brings its own leading separator, which style.css shows if a visible item precedes it.
import { provide, toRef } from "vue";

const props = defineProps({
  separator: { type: String, default: "chevron_right" },
});
provide(
  "breadcrumbSeparator",
  toRef(() => props.separator),
);
</script>

<template>
  <!-- color and size are on the root element, so that user classes win over them -->
  <nav aria-label="breadcrumb" data-slot="breadcrumb" class="sk:text-sm sk:text-muted-foreground">
    <ol
      data-slot="breadcrumb-list"
      class="sk:m-0 sk:flex sk:list-none sk:flex-wrap sk:items-center sk:gap-1.5 sk:p-0 sk:wrap-anywhere"
    >
      <slot />
    </ol>
  </nav>
</template>
