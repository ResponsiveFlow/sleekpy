<script setup>
// The look of the attachment of shadcn (MIT, see LICENSE-shadcn-vue) in the style "nova".
// All its parts are in one component; the default slot holds the actions.
import { computed, useId } from "vue";

const props = defineProps({
  title: String,
  description: String,
  icon: String,
  src: String,
  state: { type: String, default: "done" },
  size: { type: String, default: "default" },
  orientation: { type: String, default: "horizontal" },
  clickable: Boolean,
});
const emit = defineEmits(["click"]);
const id = useId();

const STATUS = { idle: "Not uploaded", uploading: "Uploading", processing: "Processing", error: "Failed" };
const SIZES = {
  default: "sk:gap-2 sk:p-2 sk:rounded-xl sk:text-sm",
  sm: "sk:gap-2.5 sk:p-1.5 sk:rounded-xl sk:text-xs",
  xs: "sk:gap-1.5 sk:p-1 sk:rounded-lg sk:text-xs",
};
const MEDIA_SIZES = {
  default: ["sk:w-10", "sk:rounded-lg", "sk:text-base"],
  sm: ["sk:w-8", "sk:rounded-lg", "sk:text-base"],
  xs: ["sk:w-7", "sk:rounded-md", "sk:text-sm"],
};

const vertical = computed(() => props.orientation === "vertical");
const busy = computed(() => props.state === "uploading" || props.state === "processing");
const failed = computed(() => props.state === "error");
const mediaClasses = computed(() => {
  const [width, radius, text] = MEDIA_SIZES[props.size] ?? MEDIA_SIZES.default;
  return [
    radius,
    vertical.value ? "sk:w-full sk:text-2xl" : `${width} ${text}`,
    failed.value ? "sk:bg-destructive/10 sk:text-destructive" : "sk:bg-muted sk:text-foreground",
  ];
});

// clicks on the actions don't count as clicks on the card
function onClick(event) {
  if (!event.target.closest('[data-slot="attachment-actions"]')) emit("click", event);
}
</script>

<template>
  <div
    data-slot="attachment"
    :data-state="state"
    :data-size="size"
    :data-orientation="orientation"
    :class="[
      'sk:relative sk:box-border sk:flex sk:max-w-full sk:min-w-0 sk:shrink-0 sk:border sk:bg-card sk:text-card-foreground',
      'sk:transition-[color,background-color,border-color,box-shadow]',
      SIZES[size] ?? SIZES.default,
      vertical ? 'sk:w-30 sk:flex-col' : 'sk:w-fit sk:min-w-40 sk:items-center',
      failed ? 'sk:border-destructive/30' : 'sk:border-border',
      state === 'idle' && 'sk:border-dashed',
      clickable &&
        'sk:cursor-pointer sk:hover:bg-muted/50 sk:has-[>[data-slot=attachment-trigger]:focus-visible]:ring-3 sk:has-[>[data-slot=attachment-trigger]:focus-visible]:ring-ring/50',
    ]"
    @click="onClick"
  >
    <!-- the button is for keyboard and screen readers; it lies behind the content, whose clicks bubble to the card -->
    <button
      v-if="clickable"
      type="button"
      data-slot="attachment-trigger"
      :aria-label="title || 'Open attachment'"
      :aria-describedby="`${id}-description ${id}-status`"
      class="sk:absolute sk:inset-0 sk:m-0 sk:cursor-pointer sk:rounded-[inherit] sk:border-0 sk:bg-transparent sk:p-0 sk:outline-none"
    ></button>
    <div
      data-slot="attachment-media"
      aria-hidden="true"
      :class="[
        'sk:relative sk:flex sk:aspect-square sk:shrink-0 sk:items-center sk:justify-center sk:overflow-hidden',
        mediaClasses,
      ]"
    >
      <img
        v-if="src"
        :src="src"
        alt=""
        :class="[
          'sk:absolute sk:inset-0 sk:size-full sk:object-cover',
          state !== 'done' && state !== 'idle' && 'sk:opacity-60',
        ]"
      />
      <!-- the state replaces the icon (or covers the image), so that it is not conveyed by color only -->
      <span
        v-if="busy || failed || !src"
        :class="['sk:relative sk:flex sk:rounded-full', src && 'sk:bg-background/80 sk:p-0.5']"
      >
        <svg
          v-if="busy"
          data-slot="attachment-spinner"
          class="sk:size-[1em] sk:animate-spin sk:motion-reduce:[animation-duration:3s]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        >
          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
        <q-icon v-else :name="failed ? 'error_outline' : icon" />
      </span>
    </div>
    <div data-slot="attachment-content" :class="['sk:relative sk:max-w-full sk:min-w-0 sk:flex-1', vertical && 'sk:px-1']">
      <span
        data-slot="attachment-title"
        :class="['sk:block sk:truncate sk:leading-tight sk:font-medium', busy && 'nicegui-shimmer']"
        >{{ title }}</span
      >
      <span
        v-if="description"
        :id="`${id}-description`"
        data-slot="attachment-description"
        :class="[
          'sk:mt-0.5 sk:block sk:truncate sk:text-xs sk:leading-tight',
          failed ? 'sk:text-destructive/80' : 'sk:text-muted-foreground',
        ]"
        >{{ description }}</span
      >
      <span :id="`${id}-status`" role="status" class="sk:sr-only">{{ STATUS[state] }}</span>
    </div>
    <!-- "q-anchor--skip" lets tooltips and menus of Quasar attach to the card instead of this wrapper -->
    <div
      data-slot="attachment-actions"
      :class="[
        'q-anchor--skip sk:z-20 sk:flex sk:shrink-0 sk:items-center sk:empty:hidden',
        vertical ? 'sk:absolute sk:top-3 sk:right-3 sk:gap-1' : 'sk:relative',
      ]"
    >
      <slot />
    </div>
  </div>
</template>
