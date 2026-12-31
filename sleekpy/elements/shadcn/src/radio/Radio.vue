<script setup>
// Based on the radio group of shadcn-vue (MIT, see LICENSE-shadcn-vue) with the interface of Quasar's QOptionGroup.
import { computed, ref, toRaw, useId } from "vue";

const props = defineProps({
  modelValue: { default: null },
  options: { type: Array, default: () => [] },
  optionValue: [Function, String],
  optionLabel: [Function, String],
  optionDisable: [Function, String],
  name: String,
  color: String,
  keepColor: Boolean,
  size: String,
  dense: Boolean,
  leftLabel: Boolean,
  inline: Boolean,
  disable: Boolean,
  required: Boolean,
  error: { type: Boolean, default: null },
  errorMessage: String,

  // props without effect, declared to keep them out of the DOM
  type: String,
  dark: { type: Boolean, default: null },
  loopback: Boolean,
});
const emit = defineEmits(["update:modelValue", "update:model-value", "focus", "blur"]);

const SIZES = { xs: "12px", sm: "14px", md: "16px", lg: "20px", xl: "24px" };

const root = ref(null);
const errorId = useId();

const read = (option, key, fallback) => (typeof key === "function" ? key(option) : option[key ?? fallback]);
const items = computed(() =>
  props.options.map((option) => {
    const value = read(option, props.optionValue, "value");
    const checked = toRaw(value) === toRaw(props.modelValue);
    const size = option.size ?? props.size;
    return {
      option,
      value,
      checked,
      label: read(option, props.optionLabel, "label"),
      disable: props.disable || !!read(option, props.optionDisable, "disable"),
      leftLabel: option.leftLabel ?? props.leftLabel,
      name: option.name ?? props.name,
      icon: checked ? option.checkedIcon : option.uncheckedIcon,
      color: circleColor(option.color ?? props.color, checked, option.keepColor ?? props.keepColor),
      // QRadio draws the circle at half of the given CSS size
      size: size && (SIZES[size] ?? `calc(${size} / 2)`),
    };
  }),
);
const tabStop = computed(() => {
  const index = items.value.findIndex((item) => item.checked && !item.disable);
  return index > -1 ? index : items.value.findIndex((item) => !item.disable);
});

const CHECKED = "sk:border-primary sk:bg-primary sk:text-primary-foreground";

function circleColor(color, checked, keepColor) {
  // "primary" means the primary color of the shadcn theme
  const isCustom = color && color !== "primary";
  if (checked) return isCustom ? `sk:border-transparent bg-${color} text-white` : CHECKED;
  if (isCustom && keepColor) return `sk:border-current text-${color}`;
  return ["sk:dark:bg-input/30", props.error ? "sk:border-destructive" : "sk:border-input"];
}

function select(item) {
  if (!item.disable && !item.checked) emit("update:modelValue", item.value);
}

function onKeydown(event, index) {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  let step = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[event.key];
  if (!step) return;
  event.preventDefault();
  event.stopPropagation();
  if (["ArrowLeft", "ArrowRight"].includes(event.key) && getComputedStyle(root.value).direction === "rtl") step = -step;
  const count = items.value.length;
  let next = index;
  do next = (next + step + count) % count;
  while (next !== index && items.value[next].disable);
  if (next === index) return;
  root.value.querySelectorAll('[data-slot="radio-group-item"]')[next].focus();
  select(items.value[next]);
}

// native focus and blur events don't bubble, and moving between the options is not a change of focus for the group
function onFocusChange(name, event) {
  if (!root.value.contains(event.relatedTarget)) emit(name, event);
}
</script>

<template>
  <div
    ref="root"
    data-slot="radio-group"
    role="radiogroup"
    :aria-disabled="disable || undefined"
    :aria-required="required || undefined"
    :aria-invalid="error || undefined"
    :aria-describedby="error && errorMessage ? errorId : undefined"
    :class="[
      'sk:flex',
      inline ? 'sk:flex-wrap sk:items-center' : 'sk:flex-col sk:items-start',
      inline ? (dense ? 'sk:gap-x-3 sk:gap-y-1.5' : 'sk:gap-x-4 sk:gap-y-3') : dense ? 'sk:gap-1' : 'sk:gap-2',
    ]"
    @focusin="onFocusChange('focus', $event)"
    @focusout="onFocusChange('blur', $event)"
  >
    <div
      v-for="(item, index) in items"
      :key="index"
      data-slot="radio-group-item"
      role="radio"
      :aria-checked="item.checked"
      :aria-disabled="item.disable || undefined"
      :data-state="item.checked ? 'checked' : 'unchecked'"
      :data-disabled="item.disable ? '' : undefined"
      :tabindex="index === tabStop ? 0 : -1"
      :class="[
        'sk:group/radio sk:inline-flex sk:max-w-full sk:items-center sk:gap-2 sk:outline-none sk:select-none',
        'sk:cursor-pointer sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50',
        item.leftLabel && 'sk:flex-row-reverse',
      ]"
      @click.stop="select(item)"
      @keydown="onKeydown($event, index)"
      @keydown.enter.space.prevent.stop
      @keyup.enter.space.stop="select(item)"
    >
      <q-icon
        v-if="item.icon"
        :name="item.icon"
        :class="['sk:rounded-full sk:text-xl sk:group-focus-visible/radio:ring-3 sk:group-focus-visible/radio:ring-ring/50', item.color]"
        :style="item.size && { fontSize: item.size }"
        aria-hidden="true"
      />
      <span
        v-else
        data-slot="radio-group-circle"
        :class="[
          'sk:box-border sk:flex sk:size-4 sk:shrink-0 sk:items-center sk:justify-center sk:rounded-full sk:border',
          'sk:transition-colors sk:group-focus-visible/radio:border-ring',
          'sk:group-focus-visible/radio:ring-3 sk:group-focus-visible/radio:ring-ring/50',
          item.color,
        ]"
        :style="item.size && { width: item.size, height: item.size }"
        aria-hidden="true"
      >
        <span
          v-if="item.checked"
          data-slot="radio-group-indicator"
          class="sk:size-1/2 sk:rounded-full sk:bg-current"
        />
      </span>
      <input v-if="item.name && item.checked && !item.disable" type="hidden" :name="item.name" :value="item.value" />
      <!-- the class of QRadio is kept, because it is the documented target for teleporting content into the labels -->
      <span class="q-radio__label sk:min-w-0 sk:text-sm sk:font-medium sk:empty:hidden">
        <slot v-if="$slots[`label-${index}`]" :name="`label-${index}`" v-bind="item.option" />
        <slot v-else name="label" v-bind="item.option">{{ item.label }}</slot>
      </span>
    </div>
    <div v-if="error && errorMessage" :id="errorId" role="alert" class="sk:basis-full sk:text-sm sk:text-destructive">
      {{ errorMessage }}
    </div>
  </div>
</template>
