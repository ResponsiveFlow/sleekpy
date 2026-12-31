<script setup>
// A ring in the look of the linear progress (shadcn has no circular one) with the interface of Quasar's QCircularProgress.
import { computed, getCurrentInstance } from "vue";

const props = defineProps({
  value: { default: 0 }, // no type, because it can be a number, a string or null when set via Python
  min: { type: [Number, String], default: 0 },
  max: { type: [Number, String], default: 100 },
  size: String,
  thickness: { type: [Number, String], default: 0.2 },
  color: String,
  centerColor: String,
  trackColor: String,
  fontSize: String,
  rounded: { type: Boolean, default: true },
  reverse: Boolean,
  instantFeedback: Boolean,
  indeterminate: Boolean,
  showValue: Boolean,
  angle: { type: [Number, String], default: 0 },
  animationSpeed: [Number, String],

  // prop without effect, declared to keep it out of the DOM
  loopback: Boolean,
});

const SIZES = { xs: "18px", sm: "24px", md: "32px", lg: "38px", xl: "46px" }; // the sizes of Quasar
const RADIUS = 50;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const lang = getCurrentInstance().appContext.config.globalProperties.$q.lang;

const clamped = computed(() => Math.max(Number(props.min), Math.min(Number(props.max), Number(props.value) || 0)));
const ratio = computed(() => (clamped.value - props.min) / (props.max - props.min) || 0);

// the thickness is relative to the radius, like in Quasar
const viewBox = computed(() => (2 * RADIUS) / (1 - props.thickness / 2));
const strokeWidth = computed(() => (props.thickness / 2) * viewBox.value);

const dashOffset = computed(() => {
  if (props.indeterminate) return CIRCUMFERENCE * 0.75;
  const rest = 1 - ratio.value;
  // keep a small gap, so that the round ends of an almost full ring don't touch each other
  const gap = props.rounded && rest > 0 && rest < 0.25 ? (strokeWidth.value / 2) * (1 - rest / 0.25) : 0;
  return CIRCUMFERENCE * rest + gap;
});

const rotation = computed(() => {
  if (props.indeterminate) return undefined; // the ring is rotated by its animation
  const angle = (lang.rtl ? -1 : 1) * props.angle;
  return props.reverse !== (lang.rtl === true)
    ? `scaleX(-1) rotate(${-90 - angle}deg)`
    : `rotate(${angle - 90}deg)`;
});

const colorClass = (color) => color && (color === "primary" ? "sk:text-primary" : `text-${color}`);
</script>

<template>
  <!-- the width is 1em, so that classes like "size-24" win over the size -->
  <div
    data-slot="circular-progress"
    role="progressbar"
    :aria-valuemin="min"
    :aria-valuemax="max"
    :aria-valuenow="indeterminate ? undefined : clamped"
    :data-state="indeterminate ? 'indeterminate' : 'determinate'"
    :data-instant="instantFeedback ? '' : undefined"
    class="sk:relative sk:inline-block sk:size-[1em] sk:shrink-0 sk:align-middle sk:leading-none"
    :style="{
      fontSize: SIZES[size] ?? size,
      '--circular-duration': animationSpeed ? `${Number.parseFloat(animationSpeed)}ms` : undefined,
    }"
  >
    <svg
      :class="['sk:block sk:size-full', indeterminate && 'sk:animate-spin sk:motion-reduce:[animation-duration:3s]']"
      :style="{ transform: rotation }"
      :viewBox="`${viewBox / 2} ${viewBox / 2} ${viewBox} ${viewBox}`"
      fill="none"
      aria-hidden="true"
    >
      <circle
        v-if="centerColor && centerColor !== 'transparent'"
        data-slot="circular-progress-center"
        :class="colorClass(centerColor)"
        fill="currentColor"
        :cx="viewBox"
        :cy="viewBox"
        :r="RADIUS - strokeWidth / 2"
      />
      <circle
        v-if="trackColor !== 'transparent'"
        data-slot="circular-progress-track"
        :class="colorClass(trackColor) || 'sk:text-muted'"
        stroke="currentColor"
        :stroke-width="strokeWidth"
        :cx="viewBox"
        :cy="viewBox"
        :r="RADIUS"
      />
      <circle
        data-slot="circular-progress-indicator"
        :class="colorClass(color)"
        stroke="currentColor"
        :stroke-width="strokeWidth"
        :stroke-linecap="rounded ? 'round' : 'butt'"
        :stroke-dasharray="CIRCUMFERENCE"
        :stroke-dashoffset="dashOffset"
        :data-empty="ratio === 0 && !indeterminate ? '' : undefined"
        :cx="viewBox"
        :cy="viewBox"
        :r="RADIUS"
      />
    </svg>
    <div
      v-if="showValue"
      data-slot="circular-progress-value"
      class="sk:absolute sk:inset-0 sk:flex sk:items-center sk:justify-center sk:text-[0.25em] sk:tabular-nums"
      :style="{ fontSize }"
    >
      <!-- NiceGUI always passes the slot, and it stays empty with "show_value=False" -->
      <slot v-if="$slots.default" />
      <div v-else>{{ clamped }}</div>
    </div>
  </div>
</template>
