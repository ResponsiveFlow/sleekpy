<script setup>
// The input of shadcn-vue with stepper buttons like in its number field (MIT, see LICENSE-shadcn-vue).
// The interface is the one of Quasar's QInput with type="number".
import { computed, onBeforeUnmount, ref } from "vue";
import Input from "../input/Input.vue";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  modelValue: [String, Number],
  type: { type: String, default: "number" },
  min: [String, Number],
  max: [String, Number],
  step: [String, Number],
  disable: Boolean,
  readonly: Boolean,
  hideControls: Boolean,
  dense: Boolean,
  inputClass: [String, Array, Object],
});

const REPEAT_DELAY = 400;
const REPEAT_INTERVAL = 60;
const BUTTONS = [
  { direction: 1, label: "Increase", path: "m18 15-6-6-6 6" },
  { direction: -1, label: "Decrease", path: "m6 9 6 6 6-6" },
];

const input = ref(null);

const parse = (value) => (value === undefined || value === null || value === "" ? NaN : Number(value));
const canStep = computed(() => {
  const value = parse(props.modelValue);
  const isInteractive = !props.disable && !props.readonly;
  // comparisons with NaN are false, so an empty field or a missing limit doesn't block anything
  return { 1: isInteractive && !(value >= parse(props.max)), "-1": isInteractive && !(value <= parse(props.min)) };
});

function stepBy(direction) {
  const native = input.value?.getNativeElement();
  if (!native || !canStep.value[direction]) return false;
  const previous = native.value;
  if (native.step.toLowerCase() === "any") {
    // the native methods don't support this case, but browsers step by 1 on arrow keys
    const value = Number(((native.valueAsNumber || 0) + direction).toPrecision(15));
    const isBeyondLimit = direction > 0 ? value > parse(props.max) : value < parse(props.min);
    native.value = isBeyondLimit ? (direction > 0 ? props.max : props.min) : value;
  } else if (direction > 0) native.stepUp();
  else native.stepDown();
  if (native.value === previous) return false;
  native.dispatchEvent(new Event("input", { bubbles: true })); // continue as if the user typed the new value
  return true;
}

let timer;
let hasChanged = false;
let pressedByMouse = false;

function onPointerdown(event, direction) {
  pressedByMouse = event.pointerType === "mouse";
  if (!pressedByMouse || event.button !== 0 || props.disable) return; // touch steps on click, so that scrolling is safe
  event.currentTarget.setPointerCapture(event.pointerId);
  input.value?.focus();
  clearTimeout(timer);
  if (!stepBy(direction)) return;
  hasChanged = true;
  const repeat = () => {
    if (stepBy(direction)) timer = setTimeout(repeat, REPEAT_INTERVAL);
  };
  timer = setTimeout(repeat, REPEAT_DELAY);
}

function release() {
  clearTimeout(timer);
  if (hasChanged) input.value?.getNativeElement()?.dispatchEvent(new Event("change", { bubbles: true }));
  hasChanged = false;
}

function onClick(event, direction) {
  if (pressedByMouse && event.detail !== 0) return;
  hasChanged = stepBy(direction);
  const native = input.value?.getNativeElement();
  const isFinished = hasChanged && document.activeElement !== native;
  release();
  // Focusing the field would open the keyboard of touch devices.
  // But the value is sanitized and formatted on blur, so tell that editing is finished.
  if (isFinished) native.dispatchEvent(new FocusEvent("blur"));
}

function normalizeText({ target }) {
  target.value = target.value; // replace an incomplete number like "-" or "1." with the value it stands for
}

onBeforeUnmount(() => clearTimeout(timer));

const forward = (name) => (...args) => input.value?.[name](...args);
defineExpose({
  focus: forward("focus"),
  blur: forward("blur"),
  select: forward("select"),
  getNativeElement: forward("getNativeElement"),
  nativeEl: computed(() => input.value?.nativeEl),
});
</script>

<template>
  <Input
    ref="input"
    v-bind="$attrs"
    :model-value="modelValue"
    :type="type"
    :min="min"
    :max="max"
    :step="step"
    :disable="disable"
    :readonly="readonly"
    :dense="dense"
    :input-class="[
      'sk:[appearance:textfield] sk:[&::-webkit-inner-spin-button]:hidden sk:[&::-webkit-outer-spin-button]:hidden',
      inputClass,
    ]"
    @blur="normalizeText"
  >
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps || {}" />
    </template>
    <template v-if="type === 'number' && !hideControls" #indicator>
      <span data-slot="number-controls" class="sk:-mr-1 sk:flex sk:shrink-0 sk:flex-col" @mousedown.prevent>
        <!-- aria-disabled, because a click on a natively disabled button would take the focus from the field -->
        <span
          v-for="{ direction, label, path } in BUTTONS"
          :key="direction"
          role="button"
          :aria-label="label"
          :aria-disabled="!canStep[direction] || undefined"
          :class="[
            'sk:flex sk:w-5 sk:items-center sk:justify-center sk:rounded-sm sk:select-none',
            dense ? 'sk:h-3' : 'sk:h-3.5',
            'sk:text-muted-foreground sk:transition-colors',
            canStep[direction] ? 'sk:cursor-pointer sk:hover:bg-accent sk:hover:text-accent-foreground' : 'sk:opacity-40',
          ]"
          @pointerdown="onPointerdown($event, direction)"
          @lostpointercapture="release"
          @click="onClick($event, direction)"
        >
          <svg
            class="sk:size-3"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path :d="path" />
          </svg>
        </span>
      </span>
    </template>
  </Input>
</template>
