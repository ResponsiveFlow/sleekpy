<script setup>
// Based on the slider of shadcn-vue (MIT, see LICENSE-shadcn-vue) with the interface of Quasar's QSlider and QRange.
// The thumbs are handled as a list of one (slider) or two (range) values.
import { computed, getCurrentInstance, nextTick, onBeforeUnmount, ref, useAttrs, watch } from "vue";

defineOptions({ inheritAttrs: false });

// numbers can be strings when set via Python's `.props("inner-min=10")`
const props = defineProps({
  range: Boolean, // two thumbs with the interface of QRange
  modelValue: { default: null },
  min: { type: [Number, String], default: 0 },
  max: { type: [Number, String], default: 100 },
  innerMin: [Number, String],
  innerMax: [Number, String],
  step: { type: [Number, String], default: 1 },
  snap: Boolean,
  vertical: Boolean,
  reverse: Boolean,
  markers: [Boolean, Number, String],
  disable: Boolean,
  readonly: Boolean,
  dense: Boolean,
  tabindex: [Number, String],
  name: String,

  color: String,
  trackColor: String,
  innerTrackColor: String,
  selectionColor: String,
  thumbColor: String,
  thumbSize: String,
  trackSize: String,

  label: Boolean,
  labelAlways: Boolean,
  labelValue: [Number, String],
  labelColor: String,
  labelTextColor: String,
  switchLabelSide: Boolean,

  // range only
  minRange: [Number, String],
  maxRange: [Number, String],
  dragRange: Boolean,
  dragOnlyRange: Boolean,
  leftLabelValue: [Number, String],
  rightLabelValue: [Number, String],
  leftLabelColor: String,
  rightLabelColor: String,
  leftLabelTextColor: String,
  rightLabelTextColor: String,
  leftThumbColor: String,
  rightThumbColor: String,
  leftThumbAriaLabel: String,
  rightThumbAriaLabel: String,

  // props without effect, declared to keep them out of the DOM
  dark: { type: Boolean, default: null },
  markerLabels: Boolean,
  markerLabelsClass: String,
  switchMarkerLabelsSide: Boolean,
  loopback: Boolean,
});
const emit = defineEmits(["update:modelValue", "update:model-value", "change", "pan"]);

const attrs = useAttrs();
const attrsOf = (onThumb) =>
  Object.fromEntries(
    Object.entries(attrs).filter(
      ([key]) => (!props.range && !["id", "class", "style"].includes(key) && !/^on[A-Z]/.test(key)) === onThumb,
    ),
  );
const lang = getCurrentInstance().appContext.config.globalProperties.$q.lang;

const between = (value, low, high) => Math.max(low, Math.min(high, value));
const toNumber = (value, fallback) =>
  value === null || value === undefined || value === "" || !Number.isFinite(Number(value)) ? fallback : Number(value);
function countDecimals(value) {
  const [mantissa, exponent] = String(value).split("e");
  return between((mantissa.split(".")[1] || "").length - (Number(exponent) || 0), 0, 100);
}

const min = computed(() => toNumber(props.min, 0));
const max = computed(() => toNumber(props.max, 100));
const step = computed(() => toNumber(props.step, 1));
const innerMin = computed(() => Math.max(min.value, toNumber(props.innerMin, min.value)));
const innerMax = computed(() => Math.min(max.value, toNumber(props.innerMax, max.value)));
const editable = computed(() => !props.disable && !props.readonly && innerMin.value < innerMax.value);
const withRangeHandle = computed(() => props.range && (props.dragRange || props.dragOnlyRange));
const tabindex = computed(() => (editable.value ? props.tabindex || 0 : -1));

// the side of the lower bound
const isReversed = computed(() => (props.vertical ? props.reverse : props.reverse !== (lang.rtl === true)));
const startSide = computed(() => (props.vertical ? ["top", "bottom"] : ["left", "right"])[Number(isReversed.value)]);
const endSide = computed(() => (props.vertical ? ["bottom", "top"] : ["right", "left"])[Number(isReversed.value)]);

function round(value) {
  if (step.value === 0) return value;
  return Number.parseFloat(value.toFixed(Math.max(countDecimals(step.value), countDecimals(innerMin.value))));
}
function toRatio(value) {
  return max.value === min.value ? 0 : (value - min.value) / (max.value - min.value);
}
function fromRatio(ratio) {
  let value = min.value + ratio * (max.value - min.value);
  if (step.value > 0) value = innerMin.value + Math.round((value - innerMin.value) / step.value) * step.value;
  return between(round(value), innerMin.value, innerMax.value);
}

const widthLimits = computed(() => {
  const length = innerMax.value - innerMin.value;
  const low = between(toNumber(props.minRange, 0), 0, length);
  return { min: low, max: between(toNumber(props.maxRange, length), low, length) };
});
/** The values which are possible for a thumb if the other one has the given value. */
function getBounds(index, other) {
  if (!props.range) return [innerMin.value, innerMax.value];
  return index === 0
    ? [Math.max(innerMin.value, other - widthLimits.value.max), other - widthLimits.value.min]
    : [other + widthLimits.value.min, Math.min(innerMax.value, other + widthLimits.value.max)];
}

const givenValues = computed(() =>
  (props.range ? [props.modelValue?.min, props.modelValue?.max] : [props.modelValue]).map((v) => toNumber(v, null)),
);
const hasNoValue = computed(() => givenValues.value.includes(null));
const keyOf = (values) => values.join("|");
const givenKey = computed(() => givenValues.value.map(String).join("|"));

function normalize([first, second]) {
  let low = between(first ?? innerMin.value, innerMin.value, innerMax.value);
  if (!props.range) return [low];
  let high = between(second ?? innerMax.value, innerMin.value, innerMax.value);
  if (props.minRange !== undefined || props.maxRange !== undefined) {
    high = between(high, low + widthLimits.value.min, low + widthLimits.value.max);
    if (high > innerMax.value) {
      high = innerMax.value;
      low = high - widthLimits.value.min;
    }
  }
  return [low, high];
}

/*
 * The server answers every (throttled) update event by setting the model value.
 * Such an echo may be older than the local values, so it must not move the thumbs back.
 * All other values from the server are adopted, but not before the user releases the thumb.
 */
const values = ref(normalize(givenValues.value));
let knownKey = givenKey.value; // the value the server knows about
let pendingKeys = []; // the emitted values the server has not answered yet
let settleTimer = null;

function adoptGivenValues() {
  clearTimeout(settleTimer);
  pendingKeys = [];
  knownKey = givenKey.value;
  values.value = normalize(givenValues.value);
}
function isInteracting() {
  return drag !== null || baselineKey !== null;
}
watch(givenKey, (key) => {
  clearTimeout(settleTimer);
  const index = pendingKeys.indexOf(key);
  pendingKeys = index < 0 ? [] : pendingKeys.slice(index + 1);
  if (pendingKeys.length === 0) {
    if (!isInteracting()) adoptGivenValues();
  } else {
    // the latest value might never be echoed, e.g. because an event handler has set another one
    settleTimer = setTimeout(() => {
      pendingKeys = [];
      if (!isInteracting()) adoptGivenValues();
    }, 2000);
  }
});
watch([innerMin, innerMax, widthLimits], () => {
  values.value = normalize(pendingKeys.length || isInteracting() ? values.value : givenValues.value);
});
onBeforeUnmount(() => clearTimeout(settleTimer));

const toModel = () => (props.range ? { min: values.value[0], max: values.value[1] } : values.value[0]);

let baselineKey = null; // the value before the current interaction, to emit "change" only if there was a change
function beginChange() {
  baselineKey ??= knownKey;
}
function emitValue() {
  const key = keyOf(values.value);
  if (key === knownKey) return;
  knownKey = key;
  pendingKeys.push(key);
  emit("update:modelValue", toModel());
}
function endChange() {
  if (baselineKey === null || drag) return;
  const model = toModel();
  const changed = baselineKey !== keyOf(values.value);
  baselineKey = null;
  if (pendingKeys.length === 0) adoptGivenValues(); // the server might have set another value in the meantime
  if (changed) emit("change", model);
}

// dragging

const RANGE_HANDLE = 2; // index of the bar between two thumbs, next to 0 and 1 for the thumbs themselves
const TOUCH_TOLERANCE = 4; // pixels

const control = ref(null);
const thumbs = ref([]);
const rangeHandle = ref(null);
const dragRatios = ref(null); // the thumbs follow the pointer between the steps (unless `snap` is set)
const activeIndex = ref(null);
let drag = null;
let touch = null; // a touch which might still become a scroll gesture

const ratios = computed(() => dragRatios.value ?? values.value.map(toRatio));

function getPointerRatio(event) {
  const track = control.value.getBoundingClientRect();
  const thumb = thumbs.value[0].getBoundingClientRect();
  const [offset, length] = props.vertical
    ? [event.clientY - track.top - thumb.height / 2, track.height - thumb.height]
    : [event.clientX - track.left - thumb.width / 2, track.width - thumb.width];
  const ratio = length > 0 ? between(offset / length, 0, 1) : 0;
  const limits = [toRatio(innerMin.value), toRatio(innerMax.value)];
  return { ratio: between(isReversed.value ? 1 - ratio : ratio, ...limits), sensitivity: thumb.width / 2 / length };
}

function findHandle({ ratio, sensitivity }) {
  if (!props.range) return 0;
  if (props.dragOnlyRange) return RANGE_HANDLE;
  const [low, high] = values.value.map(toRatio);
  if (ratio < low + sensitivity) return 0;
  if (ratio >= high - sensitivity) return 1;
  if (props.dragRange) return RANGE_HANDLE;
  return high - ratio < ratio - low ? 1 : 0;
}

function startDrag(event) {
  const pointer = getPointerRatio(event);
  beginChange();
  drag = { pointerId: event.pointerId, index: findHandle(pointer), ratio: pointer.ratio, values: [...values.value] };
  control.value.setPointerCapture?.(event.pointerId);
  emit("pan", "start");
}

function moveDrag(event) {
  const { ratio } = getPointerRatio(event);
  let index = drag.index;
  let newRatios;
  if (index === RANGE_HANDLE) {
    const width = drag.values[1] - drag.values[0];
    const offset = fromRatio(ratio) - fromRatio(drag.ratio);
    const low = round(between(drag.values[0] + offset, innerMin.value, innerMax.value - width));
    values.value = [low, round(low + width)];
    const [lowRatio, highRatio] = drag.values.map(toRatio);
    const shift = between(ratio - drag.ratio, toRatio(innerMin.value) - lowRatio, toRatio(innerMax.value) - highRatio);
    newRatios = [lowRatio + shift, highRatio + shift];
  } else {
    const other = drag.values[1 - index];
    // a thumb can be dragged across the other one, which then becomes the other end of the range
    if (props.range && widthLimits.value.min === 0) {
      if (index === 0 && ratio > toRatio(other)) index = 1;
      else if (index === 1 && ratio < toRatio(other)) index = 0;
    }
    const bounds = getBounds(index, other);
    const value = between(fromRatio(ratio), ...bounds);
    const thumbRatio = between(ratio, ...bounds.map(toRatio));
    values.value = props.range ? (index === 0 ? [value, other] : [other, value]) : [value];
    newRatios = values.value.map((v, i) => (i === index ? thumbRatio : toRatio(v)));
  }
  dragRatios.value = props.snap && step.value > 0 ? values.value.map(toRatio) : newRatios;
  if (activeIndex.value !== index) {
    activeIndex.value = index;
    (index === RANGE_HANDLE ? rangeHandle.value : thumbs.value[index])?.focus({ preventScroll: true });
  }
  emitValue();
}

function endDrag() {
  touch = null;
  if (!drag) return;
  drag = null;
  dragRatios.value = null;
  activeIndex.value = null;
  endChange();
  emit("pan", "end");
}

function onPointerDown(event) {
  if (!editable.value || drag || !event.isPrimary || event.button !== 0) return;
  if (event.pointerType === "mouse") {
    startDrag(event);
    moveDrag(event);
  } else {
    touch = event;
  }
}
function onPointerMove(event) {
  if (touch?.pointerId === event.pointerId) {
    const distance = props.vertical ? event.clientY - touch.clientY : event.clientX - touch.clientX;
    if (Math.abs(distance) < TOUCH_TOLERANCE) return;
    startDrag(touch);
    touch = null;
  }
  if (drag?.pointerId !== event.pointerId) return;
  if (editable.value) moveDrag(event);
  else endDrag();
}
function onPointerUp(event) {
  if (touch?.pointerId === event.pointerId) startDrag(touch);
  if (drag?.pointerId !== event.pointerId) return;
  if (editable.value) moveDrag(event);
  endDrag();
}

// keyboard

const KEYS = {
  ArrowLeft: -1,
  ArrowDown: -1,
  PageDown: -10,
  ArrowRight: 1,
  ArrowUp: 1,
  PageUp: 10,
  Home: -Infinity,
  End: Infinity,
};

function onKeydown(event, index) {
  if (!(event.key in KEYS) || !editable.value || drag || event.altKey || event.ctrlKey || event.metaKey) return;
  event.preventDefault();
  event.stopPropagation();
  beginChange();
  let steps = KEYS[event.key];
  if (Number.isFinite(steps) && isReversed.value !== props.vertical) steps = -steps;
  const offset = steps * (step.value || 1);
  const move = (value, low, high) => between(Number.isFinite(offset) ? round(value + offset) : offset, low, high);
  const [low, high] = values.value;
  if (index === RANGE_HANDLE) {
    const start = move(low, innerMin.value, innerMax.value - (high - low));
    values.value = [start, round(start + high - low)];
  } else {
    const value = move(values.value[index], ...getBounds(index, values.value[1 - index]));
    values.value = values.value.map((v, i) => (i === index ? value : v));
  }
  emitValue();
}

function onKeyup(event) {
  if (event.key in KEYS) endChange();
}

// appearance

const HALF_THUMB = "var(--slider-thumb) / 2";
const center = (ratio) => `${ratio} * (100% - var(--slider-thumb)) + ${HALF_THUMB}`;

/** Position a bar between two ratios; its ends are below the centers of the thumbs or at the ends of the track. */
function getBarStyle(low, high) {
  const start = low <= 0 ? "0px" : center(low);
  const end = high >= 1 ? "100%" : center(high);
  return { [startSide.value]: `calc(${start})`, [props.vertical ? "height" : "width"]: `calc(${end} - (${start}))` };
}

const isInnerTrackVisible = computed(
  () =>
    props.innerTrackColor !== "transparent" &&
    (props.innerTrackColor || innerMin.value > min.value || innerMax.value < max.value),
);
const innerTrackStyle = computed(() => getBarStyle(toRatio(innerMin.value), toRatio(innerMax.value)));
const selectionStyle = computed(() =>
  props.range ? getBarStyle(...ratios.value) : getBarStyle(toRatio(innerMin.value), ratios.value[0]),
);
const selectionClass = computed(() => {
  const color = props.selectionColor || props.color;
  return color && color !== "primary" ? `sk:bg-current text-${color}` : "sk:bg-primary";
});

const markerStyle = computed(() => {
  const distance = toNumber(props.markers === true ? null : props.markers, 0) || step.value || 1;
  const [low, high] = [toRatio(innerMin.value), toRatio(innerMax.value)];
  // every tile starts with a marker, the last marker needs its own background
  const size = `calc(${distance / (innerMax.value - innerMin.value || 1)} * (100% - 2px))`;
  const [tile, last] = props.vertical ? [`100% ${size}`, "100% 2px"] : [`${size} 100%`, "2px 100%"];
  return {
    [startSide.value]: `calc(${center(low)} - 1px)`,
    [props.vertical ? "height" : "width"]: `calc(${high - low} * (100% - var(--slider-thumb)) + 2px)`,
    backgroundImage:
      `linear-gradient(to ${endSide.value}, currentColor 2px, transparent 2px), ` +
      "linear-gradient(currentColor, currentColor)",
    backgroundPosition: `${startSide.value}, ${endSide.value}`,
    backgroundRepeat: "repeat, no-repeat",
    backgroundSize: `${tile}, ${last}`,
  };
});

function getLabelStyle(ratio) {
  if (props.vertical) return undefined;
  // shift the label along the track, so that it doesn't stick out at the ends
  const position = isReversed.value ? 1 - ratio : ratio;
  return { transform: `translateX(calc(${position - 0.5} * var(--slider-thumb) + ${50 - 100 * position}%))` };
}
const labelPosition = computed(() => {
  if (props.vertical) {
    const side = props.switchLabelSide ? "sk:end-full sk:me-2" : "sk:start-full sk:ms-2";
    return `sk:inset-y-0 sk:flex sk:items-center ${side}`;
  }
  const side = props.switchLabelSide ? "sk:top-full sk:mt-1.5" : "sk:bottom-full sk:mb-1.5";
  return `sk:inset-x-0 sk:flex sk:justify-center ${side}`;
});

const thumbData = computed(() =>
  values.value.map((value, index) => {
    const side = props.range ? ["left", "right"][index] : "";
    const pick = (name) => props[side + name] ?? props[name[0].toLowerCase() + name.slice(1)];
    const thumbColor = pick("ThumbColor") || props.color;
    const labelColor = pick("LabelColor") || thumbColor;
    const labelTextColor = pick("LabelTextColor");
    const labelValue = props.range ? props[`${side}LabelValue`] : props.labelValue;
    const bounds = getBounds(index, values.value[1 - index]);
    const isColored = labelColor && labelColor !== "primary";
    return {
      label: labelValue ?? value,
      thumbClass: thumbColor && thumbColor !== "primary" ? `sk:border-current text-${thumbColor}` : "sk:border-ring",
      labelClass: [
        isColored ? `bg-${labelColor}` : "sk:bg-primary",
        labelTextColor ? `text-${labelTextColor}` : isColored ? "text-white" : "sk:text-primary-foreground",
      ],
      aria: {
        role: "slider",
        tabindex: tabindex.value,
        "aria-label": props.range
          ? props[`${side}ThumbAriaLabel`] || lang.label[index === 0 ? "minimum" : "maximum"]
          : attrs["aria-labelledby"]
            ? undefined
            : "Slider",
        "aria-valuemin": bounds[0],
        "aria-valuemax": bounds[1],
        "aria-valuenow": value,
        "aria-valuetext": labelValue ?? (givenValues.value[index] === null ? lang.label.noValue : undefined),
        ...stateAttrs.value,
      },
    };
  }),
);
const stateAttrs = computed(() => ({
  "aria-orientation": props.vertical ? "vertical" : "horizontal",
  "aria-disabled": props.disable || undefined,
  "aria-readonly": props.readonly || undefined,
}));

function focus() {
  nextTick(() => (thumbs.value[0]?.tabIndex >= 0 ? thumbs.value[0] : rangeHandle.value)?.focus());
}
defineExpose({ focus });
</script>

<template>
  <div
    data-slot="slider"
    :role="range ? 'group' : undefined"
    :data-disabled="disable ? '' : undefined"
    :data-orientation="vertical ? 'vertical' : 'horizontal'"
    :class="[
      'sk:relative sk:inline-flex sk:box-border sk:select-none',
      vertical ? 'sk:h-50 sk:justify-center' : 'sk:w-full sk:items-center',
      vertical ? (dense ? 'sk:w-4' : 'sk:w-7') : dense ? 'sk:h-4' : 'sk:h-7',
      disable && 'sk:opacity-50',
    ]"
    v-bind="attrsOf(false)"
    @mousedown.stop
    @touchstart.stop.passive
  >
    <!-- the pointer events are handled by the full height of the element, not only by the thin track -->
    <div
      ref="control"
      data-slot="slider-control"
      :class="[
        'sk:group/slider sk:relative sk:flex sk:size-full sk:items-center sk:justify-center',
        vertical ? 'sk:touch-pan-x' : 'sk:touch-pan-y',
        disable
          ? 'sk:cursor-not-allowed'
          : !editable
            ? 'sk:cursor-default'
            : activeIndex === null
              ? 'sk:cursor-grab'
              : 'sk:cursor-grabbing',
      ]"
      :style="{ '--slider-thumb': thumbSize || '0.75rem' }"
      @mousedown.prevent
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="endDrag"
      @lostpointercapture.self="endDrag"
    >
      <div
        data-slot="slider-track"
        :class="[
          'sk:relative sk:shrink-0 sk:overflow-hidden sk:rounded-full',
          vertical ? 'sk:h-full sk:w-1' : 'sk:h-1 sk:w-full',
          trackColor ? `bg-${trackColor}` : 'sk:bg-muted',
        ]"
        :style="{ [vertical ? 'width' : 'height']: trackSize }"
      >
        <div
          v-if="isInnerTrackVisible"
          data-slot="slider-inner-track"
          :class="[
            'sk:absolute',
            vertical ? 'sk:w-full' : 'sk:h-full',
            innerTrackColor ? `bg-${innerTrackColor}` : 'sk:bg-muted-foreground/25',
          ]"
          :style="innerTrackStyle"
        />
        <div
          v-if="selectionColor !== 'transparent' && !(hasNoValue && !dragRatios)"
          data-slot="slider-range"
          :class="['sk:absolute', vertical ? 'sk:w-full' : 'sk:h-full', selectionClass]"
          :style="selectionStyle"
        />
        <div
          v-if="markers !== false"
          data-slot="slider-markers"
          :class="['sk:absolute sk:text-muted-foreground/60', vertical ? 'sk:w-full' : 'sk:h-full']"
          :style="markerStyle"
        />
      </div>
      <div
        v-if="withRangeHandle"
        ref="rangeHandle"
        data-slot="slider-range-handle"
        role="slider"
        :tabindex="tabindex"
        :aria-label="lang.label.range"
        :aria-valuemin="innerMin"
        :aria-valuemax="innerMax"
        :aria-valuenow="values[0]"
        :aria-valuetext="`${thumbData[0].label}–${thumbData[1].label}`"
        v-bind="stateAttrs"
        :class="[
          'sk:absolute sk:rounded-full sk:outline-none sk:ring-ring/50 sk:focus-visible:ring-3',
          vertical ? 'sk:w-1' : 'sk:h-1',
        ]"
        :style="selectionStyle"
        @keydown="onKeydown($event, RANGE_HANDLE)"
        @keyup="onKeyup"
        @blur="endChange"
      />
      <div
        v-for="(thumb, index) in thumbData"
        :key="index"
        ref="thumbs"
        data-slot="slider-thumb"
        v-bind="dragOnlyRange && range ? {} : { ...thumb.aria, ...attrsOf(true) }"
        :class="[
          'sk:group/thumb sk:absolute sk:box-border sk:size-(--slider-thumb) sk:rounded-full sk:border sk:border-solid',
          'sk:bg-white sk:ring-ring/50 sk:outline-none sk:transition-[box-shadow,opacity]',
          'sk:focus-visible:ring-3 sk:after:absolute sk:after:-inset-2',
          editable && 'sk:hover:ring-3',
          (activeIndex === index || activeIndex === RANGE_HANDLE) && 'sk:ring-3',
          activeIndex === index && 'sk:z-1',
          hasNoValue && !dragRatios && 'sk:not-focus-visible:not-group-hover/slider:opacity-0',
          thumb.thumbClass,
        ]"
        :style="{ [startSide]: `calc(${ratios[index]} * (100% - var(--slider-thumb)))` }"
        @keydown="onKeydown($event, index)"
        @keyup="onKeyup"
        @blur="endChange"
      >
        <div
          v-if="label || labelAlways"
          data-slot="slider-label"
          :class="[
            'sk:pointer-events-none sk:absolute sk:transition-opacity',
            labelPosition,
            !labelAlways &&
              activeIndex !== index &&
              activeIndex !== RANGE_HANDLE &&
              'sk:not-group-hover/slider:not-group-focus-visible/thumb:opacity-0',
          ]"
          aria-hidden="true"
        >
          <span
            :class="['sk:rounded-md sk:px-1.5 sk:py-0.5 sk:text-xs sk:whitespace-nowrap', thumb.labelClass]"
            :style="getLabelStyle(ratios[index])"
          >
            {{ thumb.label }}
          </span>
        </div>
      </div>
      <input v-if="name && !disable" type="hidden" :name="name" :value="keyOf(givenValues)" />
    </div>
  </div>
</template>
