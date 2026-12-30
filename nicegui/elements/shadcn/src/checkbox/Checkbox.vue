<script setup>
// Based on the checkbox and label of shadcn-vue (MIT, see LICENSE-shadcn-vue) with the interface of Quasar's QCheckbox.
import { computed, ref, useAttrs, useId } from "vue";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  modelValue: { default: null },
  val: {},
  trueValue: { default: true },
  falseValue: { default: false },
  indeterminateValue: { default: null },
  toggleOrder: String,
  toggleIndeterminate: Boolean,
  label: String,
  leftLabel: Boolean,
  checkedIcon: String,
  uncheckedIcon: String,
  indeterminateIcon: String,
  color: String,
  disable: Boolean,
  required: Boolean,
  error: { type: Boolean, default: null },
  errorMessage: String,
  tabindex: { type: [String, Number], default: 0 },
  name: String,
  size: String,

  // props without effect, declared to keep them out of the DOM
  dense: Boolean,
  dark: { type: Boolean, default: null },
  keepColor: Boolean,
  loopback: Boolean,
});
const emit = defineEmits(["update:modelValue", "update:model-value"]);

const attrs = useAttrs();
const controlAttrs = computed(() => {
  const { id: _id, class: _class, style: _style, ...rest } = attrs;
  return rest;
});
const errorId = useId();

const control = ref(null);
const index = computed(() => (Array.isArray(props.modelValue) ? props.modelValue.indexOf(props.val) : -1));
const isArray = computed(() => props.val !== undefined && Array.isArray(props.modelValue));
const isTrue = computed(() => (isArray.value ? index.value > -1 : props.modelValue === props.trueValue));
const isFalse = computed(() => (isArray.value ? index.value === -1 : props.modelValue === props.falseValue));
const state = computed(() => (isTrue.value ? "checked" : isFalse.value ? "unchecked" : "indeterminate"));
const icon = computed(
  () => ({ checked: props.checkedIcon, unchecked: props.uncheckedIcon, indeterminate: props.indeterminateIcon })[state.value],
);
const boxColor = computed(() => {
  if (state.value === "unchecked" && props.error) return "sk:border-destructive sk:dark:bg-input/30";
  if (state.value === "unchecked") return "sk:border-input sk:dark:bg-input/30";
  // "primary" means the primary color of the shadcn theme
  if (props.color && props.color !== "primary") return `sk:border-transparent bg-${props.color} text-white`;
  return "sk:border-primary sk:bg-primary sk:text-primary-foreground";
});

function nextValue() {
  if (isArray.value) {
    return isTrue.value ? props.modelValue.filter((_, i) => i !== index.value) : [...props.modelValue, props.val];
  }
  const reversed = props.toggleOrder === "ft";
  if (isTrue.value) {
    if (!reversed || !props.toggleIndeterminate) return props.falseValue;
  } else if (isFalse.value) {
    if (reversed || !props.toggleIndeterminate) return props.trueValue;
  } else return reversed ? props.falseValue : props.trueValue;
  return props.indeterminateValue;
}

function toggle(event) {
  if (!props.disable) emit("update:modelValue", nextValue(), event);
}

defineExpose({ toggle, focus: () => control.value?.focus(), blur: () => control.value?.blur() });
</script>

<template>
  <div
    :id="attrs.id"
    data-slot="checkbox-field"
    :class="['sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle', attrs.class]"
    :style="attrs.style"
  >
    <!-- the listeners come before the attributes, so that click handlers of the user run after the value has changed -->
    <div
      ref="control"
      data-slot="checkbox"
      role="checkbox"
      :aria-label="label"
      :aria-checked="state === 'indeterminate' ? 'mixed' : isTrue"
      :aria-disabled="disable || undefined"
      :aria-required="required || undefined"
      :aria-invalid="error || undefined"
      :aria-describedby="error && errorMessage ? errorId : undefined"
      @click.stop.prevent="toggle"
      @keydown.enter.space.stop.prevent
      @keyup.enter.space.stop.prevent="toggle"
      v-bind="controlAttrs"
      :data-state="state"
      :data-disabled="disable ? '' : undefined"
      :tabindex="disable ? -1 : tabindex"
      :class="[
        'sk:group/checkbox sk:inline-flex sk:items-center sk:gap-2 sk:align-middle sk:outline-none sk:select-none',
        'sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50',
        leftLabel && 'sk:flex-row-reverse',
      ]"
    >
      <q-icon v-if="icon" :name="icon" :class="['sk:text-xl', isTrue && color && `text-${color}`]" aria-hidden="true" />
      <span
        v-else
        data-slot="checkbox-box"
        :class="[
          'sk:relative sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-[4px] sk:border',
          'sk:shadow-xs sk:transition-shadow sk:group-focus-visible/checkbox:border-ring',
          'sk:group-focus-visible/checkbox:ring-3 sk:group-focus-visible/checkbox:ring-ring/50',
          boxColor,
        ]"
      >
        <svg
          v-if="state !== 'unchecked'"
          class="sk:size-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path :d="isTrue ? 'M20 6 9 17l-5-5' : 'M5 12h14'" />
        </svg>
      </span>
      <input v-if="name && isTrue && !disable" type="hidden" :name="name" :value="isArray ? val : trueValue" />
      <span class="sk:text-sm sk:font-medium sk:empty:hidden">{{ label }}<slot /></span>
      <span v-if="required" class="sk:-ml-1 sk:text-sm sk:leading-none sk:text-destructive" aria-hidden="true">*</span>
    </div>
    <span v-if="error && errorMessage" :id="errorId" role="alert" class="sk:text-sm sk:text-destructive">
      {{ errorMessage }}
    </span>
  </div>
</template>
