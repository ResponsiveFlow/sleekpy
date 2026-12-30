<script setup>
// Based on the marker of shadcn (MIT, see LICENSE-shadcn-vue) in the style "nova".
// It is presentational: a role like "status" is added with props, depending on the use.
const props = defineProps({
  text: String,
  variant: String,
  icon: String,
});

const VARIANTS = {
  default: "",
  separator:
    "sk:justify-center sk:text-center " +
    "sk:before:mr-1 sk:before:h-px sk:before:min-w-0 sk:before:flex-1 sk:before:bg-border " +
    "sk:after:ml-1 sk:after:h-px sk:after:min-w-0 sk:after:flex-1 sk:after:bg-border",
  border: "sk:border-0 sk:border-b sk:border-solid sk:border-border sk:pb-2",
};
</script>

<template>
  <div
    data-slot="marker"
    :data-variant="variant in VARIANTS ? variant : 'default'"
    :class="[
      'sk:relative sk:box-border sk:flex sk:min-h-4 sk:self-stretch sk:items-center sk:gap-2 sk:text-sm sk:text-muted-foreground',
      // links keep the color of the marker
      'sk:[&>a]:text-inherit sk:[&>a]:underline sk:[&>a]:underline-offset-3 sk:[&>a:hover]:text-foreground',
      VARIANTS[props.variant],
    ]"
  >
    <span v-if="icon" data-slot="marker-icon" aria-hidden="true" class="sk:flex sk:size-4 sk:shrink-0">
      <q-icon :name="icon" size="1rem" />
    </span>
    <span v-if="text" data-slot="marker-content" class="sk:min-w-0 sk:whitespace-pre-wrap sk:wrap-anywhere">{{ text }}</span>
    <slot />
  </div>
</template>
