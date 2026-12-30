<script setup>
// Based on the progress of shadcn-vue (MIT, see LICENSE-shadcn-vue) with the interface of Quasar's QLinearProgress.
import { computed, getCurrentInstance } from "vue";

const props = defineProps({
  value: { default: 0 }, // no type, because it can be a number, a string or null when set via Python
  buffer: [Number, String],
  color: String,
  trackColor: String,
  size: String,
  reverse: Boolean,
  stripe: Boolean,
  indeterminate: Boolean,
  query: Boolean,
  rounded: { type: Boolean, default: true },
  square: Boolean,
  animationSpeed: [Number, String],
  instantFeedback: Boolean,
  dark: { type: Boolean, default: null },

  // prop without effect, declared to keep it out of the DOM
  loopback: Boolean,
});

const SIZES = { xs: "2px", sm: "4px", md: "6px", lg: "10px", xl: "14px" };
const lang = getCurrentInstance().appContext.config.globalProperties.$q.lang;

const toRatio = (value) => Math.max(0, Math.min(1, Number(value) || 0));
const ratio = computed(() => toRatio(props.value));
const isMoving = computed(() => props.indeterminate || props.query);
const isReversed = computed(() => (props.reverse || props.query) !== (lang.rtl === true));
const side = computed(() => (isReversed.value ? "sk:right-0" : "sk:left-0"));
const hasBuffer = computed(() => props.buffer !== undefined && props.buffer !== null);

const style = computed(() => ({
  fontSize: SIZES[props.size] ?? props.size, // the height is 1em, so that classes like "h-2" win over the size
  "--progress-value": ratio.value,
  "--progress-duration": props.animationSpeed ? `${Number.parseFloat(props.animationSpeed)}ms` : undefined,
}));

// "primary" means the primary color of the shadcn theme; other colors are toned down to be distinguishable from the bar
const customTrack = computed(() => {
  if (!props.trackColor) return null;
  return ["sk:opacity-40", props.trackColor === "primary" ? "sk:bg-primary" : `bg-${props.trackColor}`];
});
</script>

<template>
  <div
    data-slot="progress"
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="1"
    :aria-valuenow="isMoving ? undefined : ratio"
    :data-state="isMoving ? 'indeterminate' : 'determinate'"
    :data-reversed="isReversed ? '' : undefined"
    :data-instant="instantFeedback ? '' : undefined"
    :data-theme="dark === null ? undefined : dark ? 'dark' : 'light'"
    :class="[
      'sk:relative sk:isolate sk:h-[1em] sk:w-full sk:overflow-hidden sk:text-[4px]',
      rounded && !square && 'sk:rounded-full',
      color && color !== 'primary' ? `text-${color}` : 'sk:text-primary',
    ]"
    :style="style"
  >
    <div
      data-slot="progress-track"
      :class="['sk:absolute sk:inset-0', (!hasBuffer && customTrack) || 'sk:bg-muted']"
      aria-hidden="true"
    ></div>
    <div
      v-if="hasBuffer && !isMoving"
      data-slot="progress-buffer"
      :class="[
        'sk:absolute sk:inset-y-0',
        side,
        customTrack || 'sk:bg-current sk:opacity-25',
      ]"
      :style="{ width: `${toRatio(buffer) * 100}%` }"
      aria-hidden="true"
    ></div>
    <div
      data-slot="progress-indicator"
      :data-stripe="stripe && !isMoving ? '' : undefined"
      :class="['sk:absolute sk:inset-y-0 sk:bg-current', side]"
      aria-hidden="true"
    ></div>
    <slot />
  </div>
</template>
