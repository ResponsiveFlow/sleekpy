<script setup>
// shadcn has no banner, so this one follows the look of its other components in the style "nova".
defineProps({
  text: String,
  variant: String,
  icon: String,
  closable: Boolean,
});
const emit = defineEmits(["close"]);

const VARIANTS = {
  default: "sk:bg-primary sk:text-primary-foreground",
  secondary: "sk:bg-muted sk:text-foreground",
  outline: "sk:border-0 sk:border-b sk:border-solid sk:border-border sk:bg-background sk:text-foreground",
};
</script>

<template>
  <div
    data-slot="banner"
    :data-variant="variant in VARIANTS ? variant : 'default'"
    :class="[
      'sk:relative sk:box-border sk:flex sk:min-h-10 sk:w-full sk:items-center sk:justify-center sk:py-2 sk:text-sm',
      // the text stays centered next to the button
      closable ? 'sk:px-12' : 'sk:px-4',
      VARIANTS[variant] ?? VARIANTS.default,
    ]"
  >
    <div
      data-slot="banner-content"
      class="q-anchor--skip sk:flex sk:min-w-0 sk:flex-wrap sk:items-center sk:justify-center sk:gap-x-2 sk:gap-y-1 sk:text-center sk:[&>a]:font-medium sk:[&>a]:text-inherit sk:[&>a]:underline sk:[&>a]:underline-offset-4"
    >
      <span v-if="icon" data-slot="banner-icon" aria-hidden="true" class="sk:flex sk:size-4 sk:shrink-0">
        <q-icon :name="icon" size="1rem" />
      </span>
      <span v-if="text" data-slot="banner-text" class="sk:min-w-0 sk:whitespace-pre-wrap sk:wrap-anywhere">{{ text }}</span>
      <slot />
    </div>
    <button
      v-if="closable"
      type="button"
      aria-label="Close"
      data-slot="banner-close"
      class="sk:absolute sk:top-1.5 sk:right-2 sk:m-0 sk:flex sk:size-7 sk:cursor-pointer sk:items-center sk:justify-center sk:rounded-md sk:border-0 sk:bg-transparent sk:p-0 sk:text-inherit sk:opacity-70 sk:outline-none sk:hover:opacity-100 sk:focus-visible:opacity-100 sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50"
      @click="emit('close')"
    >
      <svg
        class="sk:size-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </button>
  </div>
</template>
