<script setup>
// Based on the input, label and field of shadcn-vue (MIT, see LICENSE-shadcn-vue) with the interface of Quasar's QInput,
// so that it can be used as a drop-in replacement for <q-input>.
import { computed, onMounted, ref, useAttrs, useId } from "vue";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  modelValue: { type: [String, Number], default: "" },
  shadowText: String,
  type: { type: String, default: "text" },
  for: String,
  label: String,
  hint: String,
  hideHint: Boolean,
  prefix: String,
  suffix: String,
  error: { type: Boolean, default: null },
  errorMessage: String,
  noErrorIcon: Boolean,
  counter: Boolean,
  maxlength: [String, Number],
  clearable: Boolean,
  clearIcon: { type: String, default: "cancel" },
  loading: Boolean,
  disable: Boolean,
  readonly: Boolean,
  autofocus: Boolean,
  inputClass: [String, Array, Object],
  inputStyle: [String, Array, Object],
  labelColor: String,
  bgColor: String,

  // Quasar's design props translated to the shadcn look
  dense: Boolean,
  rounded: Boolean,
  square: Boolean,
  borderless: Boolean,
  filled: Boolean,
  standout: { type: [Boolean, String], default: false },

  // props without effect, declared to keep them out of the DOM
  color: String,
  dark: { type: Boolean, default: null },
  outlined: Boolean,
  stackLabel: Boolean,
  labelSlot: Boolean,
  bottomSlots: Boolean,
  hideBottomSpace: Boolean,
  itemAligned: Boolean,
  lazyRules: [Boolean, String],
  loopback: Boolean,
});
const emit = defineEmits(["update:modelValue", "clear"]);

const attrs = useAttrs();
const nativeAttrs = computed(() => {
  const { class: _class, style: _style, ...rest } = attrs;
  return rest;
});

const native = ref(null);
const fallbackId = useId();
const inputId = computed(() => props.for || fallbackId);
const draft = ref(null); // the text while composing characters with an input method editor
const text = computed(() => String(props.modelValue ?? ""));

function onInput(event) {
  if (event.isComposing) draft.value = event.target.value;
  else commit(event);
}

function commit(event) {
  draft.value = null;
  emit("update:modelValue", event.target.value);
}

function clear() {
  emit("update:modelValue", null);
  emit("clear", props.modelValue);
  native.value?.focus();
}

const boxClasses = computed(() => {
  const shape = props.rounded ? "sk:rounded-full sk:px-4" : props.square ? "sk:px-3" : "sk:rounded-md sk:px-3";
  const size = props.dense ? "sk:min-h-8" : "sk:min-h-9";
  if (props.borderless) return [shape, size, "sk:border-transparent"];
  if (props.filled || props.standout) return [shape, size, "sk:border-transparent sk:bg-muted"];
  return [shape, size, "sk:border-input sk:shadow-xs sk:dark:bg-input/30"];
});

defineExpose({
  focus: () => native.value?.focus(),
  blur: () => native.value?.blur(),
  select: () => native.value?.select(),
  getNativeElement: () => native.value,
  nativeEl: native,
});

onMounted(() => {
  if (props.autofocus) native.value?.focus();
});
</script>

<template>
  <div
    data-slot="field"
    :data-invalid="error || undefined"
    :data-disabled="disable ? '' : undefined"
    :class="[
      'sk:inline-flex sk:min-w-0 sk:flex-col sk:gap-2 sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50',
      attrs.class,
    ]"
    :style="attrs.style"
  >
    <label
      v-if="label || $slots.label"
      data-slot="label"
      :for="inputId"
      :class="['sk:text-sm sk:leading-none sk:font-medium sk:select-none', labelColor && `text-${labelColor}`]"
    >
      <slot name="label">{{ label }}</slot>
    </label>
    <div class="sk:flex sk:w-full sk:items-center sk:gap-2">
      <slot name="before" />
      <div
        data-slot="input-group"
        :class="[
          'sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:items-center sk:gap-2 sk:border sk:text-base sk:md:text-sm',
          'sk:transition-[color,box-shadow] sk:has-[input:focus-visible]:border-ring',
          'sk:has-[input:focus-visible]:ring-3 sk:has-[input:focus-visible]:ring-ring/50',
          error && 'sk:border-destructive! sk:has-[input:focus-visible]:ring-destructive/20!',
          bgColor && `bg-${bgColor}`,
          boxClasses,
        ]"
      >
        <span v-if="$slots.prepend" data-slot="input-addon"><slot name="prepend" /></span>
        <span v-if="prefix" class="sk:text-muted-foreground sk:whitespace-nowrap">{{ prefix }}</span>
        <span class="sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:items-center">
          <input
            ref="native"
            data-slot="input"
            :aria-label="label"
            :aria-invalid="error || undefined"
            :aria-describedby="error || hint ? `${inputId}-description` : undefined"
            :data-autofocus="autofocus || undefined"
            v-bind="nativeAttrs"
            :id="inputId"
            :type="type"
            :value="draft ?? text"
            :maxlength="maxlength"
            :disabled="disable"
            :readonly="readonly"
            :class="['sk:w-full sk:min-w-0 sk:placeholder:text-muted-foreground', inputClass]"
            :style="inputStyle"
            @input="onInput"
            @compositionend="commit"
          />
          <span
            v-if="shadowText"
            class="sk:pointer-events-none sk:absolute sk:inset-0 sk:flex sk:items-center sk:overflow-hidden sk:whitespace-pre"
            aria-hidden="true"
          >
            <span class="sk:invisible">{{ text }}</span>
            <span class="sk:text-muted-foreground">{{ shadowText }}</span>
          </span>
        </span>
        <span v-if="suffix" class="sk:text-muted-foreground sk:whitespace-nowrap">{{ suffix }}</span>
        <button
          v-if="clearable && text !== '' && !disable && !readonly"
          type="button"
          data-slot="input-clear"
          aria-label="Clear"
          tabindex="-1"
          @click="clear"
        >
          <q-icon :name="clearIcon" aria-hidden="true" />
        </button>
        <slot v-if="loading" name="loading">
          <svg
            class="sk:size-4 sk:shrink-0 sk:animate-spin sk:text-muted-foreground"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path d="M21 12a9 9 0 1 1-6.219-8.56" stroke-linecap="round" />
          </svg>
        </slot>
        <span v-if="$slots.append" data-slot="input-addon"><slot name="append" /></span>
        <slot />
      </div>
      <slot name="after" />
    </div>
    <div
      v-if="(error && (errorMessage || $slots.error)) || hint || $slots.hint || counter || $slots.counter"
      class="sk:flex sk:justify-between sk:gap-2 sk:text-sm sk:text-muted-foreground"
    >
      <span
        v-if="error && (errorMessage || $slots.error)"
        :id="`${inputId}-description`"
        role="alert"
        class="sk:text-destructive"
      >
        <slot name="error">{{ errorMessage }}</slot>
      </span>
      <span
        v-else
        :id="`${inputId}-description`"
        :class="hideHint && 'sk:invisible sk:in-focus-within:visible'"
      >
        <slot name="hint">{{ hint }}</slot>
      </span>
      <slot name="counter">
        <span v-if="counter">{{ text.length }}{{ maxlength === undefined ? "" : ` / ${maxlength}` }}</span>
      </slot>
    </div>
  </div>
</template>
