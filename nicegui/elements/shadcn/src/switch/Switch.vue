<script setup>
// Based on the switch and label of shadcn-vue (MIT, see LICENSE-shadcn-vue) with the interface of Quasar's QToggle.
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
  icon: String,
  checkedIcon: String,
  uncheckedIcon: String,
  indeterminateIcon: String,
  iconColor: String,
  color: String,
  keepColor: Boolean,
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
const thumbIcon = computed(
  () =>
    ({ checked: props.checkedIcon, unchecked: props.uncheckedIcon, indeterminate: props.indeterminateIcon })[
      state.value
    ] || props.icon,
);

// the track is measured in "em", where Quasar's default size of 40px corresponds to 16px
const SIZES = { xs: "30px", sm: "35px", md: "40px", lg: "50px", xl: "60px" };
const fontSize = computed(() => `calc(${SIZES[props.size] ?? (props.size || SIZES.md)} * 0.4)`);

// "primary" means the primary color of the shadcn theme
const customColor = computed(() => (props.color && props.color !== "primary" ? props.color : null));
const trackColor = computed(() => {
  if (isTrue.value) return customColor.value ? `bg-${customColor.value}` : "sk:bg-primary";
  return "sk:bg-input sk:dark:bg-input/80";
});
const thumbColor = computed(() => {
  if (isTrue.value) {
    if (customColor.value) return `sk:bg-white text-${customColor.value}`;
    return "sk:bg-background sk:text-primary sk:dark:bg-primary-foreground";
  }
  if (props.keepColor && customColor.value) return `bg-${customColor.value} text-white`;
  if (props.keepColor && props.color) return "sk:bg-primary sk:text-primary-foreground";
  return "sk:bg-background sk:text-muted-foreground sk:dark:bg-foreground sk:dark:text-background";
});
const thumbPosition = computed(
  () =>
    ({
      checked: "sk:translate-x-[calc(100%-2px)] sk:rtl:translate-x-[calc(2px-100%)]",
      unchecked: "sk:translate-x-0",
      indeterminate: "sk:translate-x-[calc(50%-1px)] sk:rtl:translate-x-[calc(1px-50%)]",
    })[state.value],
);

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
    data-slot="switch-field"
    :class="['sk:inline-flex sk:flex-col sk:items-start sk:gap-1.5 sk:align-middle', attrs.class]"
    :style="attrs.style"
  >
    <!-- the listeners come before the attributes, so that click handlers of the user run after the value has changed -->
    <div
      ref="control"
      data-slot="switch"
      role="switch"
      :aria-label="label || undefined"
      :aria-checked="isTrue"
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
        'sk:group/switch sk:inline-flex sk:items-center sk:gap-2 sk:align-middle sk:outline-none sk:select-none',
        'sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50',
        leftLabel && 'sk:flex-row-reverse',
      ]"
    >
      <span
        data-slot="switch-track"
        aria-hidden="true"
        :style="{ fontSize }"
        :class="[
          'sk:box-border sk:inline-flex sk:h-[1.15em] sk:w-[2em] sk:shrink-0 sk:items-center sk:rounded-full sk:border',
          'sk:shadow-xs sk:transition-all sk:group-focus-visible/switch:border-ring',
          'sk:group-focus-visible/switch:ring-3 sk:group-focus-visible/switch:ring-ring/50',
          error && !isTrue ? 'sk:border-destructive' : 'sk:border-transparent',
          trackColor,
        ]"
      >
        <span
          data-slot="switch-thumb"
          :class="[
            'sk:pointer-events-none sk:flex sk:size-[1em] sk:items-center sk:justify-center sk:rounded-full',
            'sk:transition-transform',
            thumbColor,
            thumbPosition,
          ]"
        >
          <q-icon v-if="thumbIcon" :name="thumbIcon" size="0.75em" :color="isTrue ? iconColor : undefined" />
        </span>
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
