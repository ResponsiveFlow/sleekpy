<script setup>
// The look of the input OTP of shadcn (MIT, see LICENSE-shadcn-vue):
// one transparent native input lies above the slots, which only show its value and selection.
import { computed, onBeforeUnmount, onMounted, ref, useAttrs, useId, watch } from "vue";
import Field from "../field/Field.vue";
import { fieldProps, ignoredProps, pickFieldProps } from "../field/props.mjs";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  ...fieldProps,
  ...ignoredProps,
  modelValue: { type: String, default: "" },
  length: { type: Number, default: 6 },
  groups: Array,
  pattern: { type: String, default: "[0-9]" },
  inputmode: { type: String, default: "numeric" },
  readonly: Boolean,
  autofocus: Boolean,
});
const emit = defineEmits(["update:modelValue", "complete"]);

const attrs = useAttrs();
const nativeAttrs = computed(() => {
  const { class: _class, style: _style, id: _id, ...rest } = attrs;
  return rest;
});

const inputId = useId();
const native = ref(null);
const slotsContainer = ref(null);
const text = ref(String(props.modelValue ?? ""));
const focused = ref(false);
const selection = ref([0, 0]);

const allowed = computed(() => new RegExp(`^(?:${props.pattern})$`, "u"));
const clean = (string) =>
  [...string]
    .filter((char) => allowed.value.test(char))
    .join("")
    .slice(0, props.length);

const groupedSlots = computed(() => {
  let index = 0;
  return (props.groups ?? [props.length]).map((size) => Array.from({ length: size }, () => index++));
});

function isActive(index) {
  const [start, end] = selection.value;
  return focused.value && (start === end ? index === start : index >= start && index < end);
}

function setSelection(start, end) {
  native.value.setSelectionRange(start, end);
  selection.value = [start, end];
}

// selects the character in the slot, so that typing replaces it, or places the caret in the first empty slot
function select(index) {
  const i = Math.max(0, Math.min(index, text.value.length, props.length - 1));
  setSelection(i, Math.min(i + 1, text.value.length));
}

function syncSelection() {
  const element = native.value;
  if (!element || document.activeElement !== element) return;
  const { selectionStart: start, selectionEnd: end } = element;
  if (start === end) select(start);
  else selection.value = [start, end];
}

function commit(value) {
  const previous = text.value;
  if (value === previous) return;
  text.value = value;
  emit("update:modelValue", value);
  if (previous.length < props.length && value.length === props.length) emit("complete", { value, previous });
}

function onInput(event) {
  const element = event.target;
  if (event.inputType?.startsWith("insert") && event.data && !clean(event.data)) {
    element.value = text.value;
    setSelection(...selection.value);
    return;
  }
  const value = clean(element.value);
  if (value !== element.value) {
    const caret = clean(element.value.slice(0, element.selectionStart)).length;
    element.value = value;
    element.setSelectionRange(caret, caret);
  }
  commit(value);
  syncSelection();
}

// handled here, because "maxlength" would cut off a code like "123-456" before the separator is removed
function onPaste(event) {
  event.preventDefault();
  const pasted = clean(event.clipboardData.getData("text"));
  if (!pasted || props.readonly) return;
  const element = native.value;
  const { selectionStart: start, selectionEnd: end } = element;
  const isWholeCode = pasted.length === props.length;
  const value = clean(isWholeCode ? pasted : text.value.slice(0, start) + pasted + text.value.slice(end));
  element.value = value;
  const caret = isWholeCode ? value.length : start + pasted.length;
  element.setSelectionRange(caret, caret);
  commit(value);
  syncSelection();
}

function onKeydown(event) {
  if (event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
  const [start, end] = selection.value;
  const isRange = end - start > 1;
  const targets = {
    ArrowLeft: isRange ? start : start - 1,
    ArrowRight: isRange ? end - 1 : start + 1,
    Home: 0,
    End: props.length,
  };
  if (!(event.key in targets)) return;
  event.preventDefault();
  select(targets[event.key]);
}

function onMousedown(event) {
  if (event.button !== 0 || props.disable) return;
  event.preventDefault();
  native.value.focus();
  const distances = [...slotsContainer.value.querySelectorAll("[data-slot=input-otp-slot]")].map((slot) => {
    const { left, width } = slot.getBoundingClientRect();
    return Math.abs(event.clientX - left - width / 2);
  });
  select(distances.indexOf(Math.min(...distances)));
}

function onFocus() {
  focused.value = true;
  select(text.value.length);
}

watch(
  () => props.modelValue,
  (modelValue) => {
    const value = String(modelValue ?? "");
    text.value = value;
    if (!native.value || native.value.value === value) return;
    native.value.value = value;
    if (focused.value) select(value.length);
  },
);

onMounted(() => {
  native.value.value = text.value;
  document.addEventListener("selectionchange", syncSelection);
  if (props.autofocus) native.value.focus();
});
onBeforeUnmount(() => document.removeEventListener("selectionchange", syncSelection));

const slotClasses = computed(() => [
  "sk:relative sk:box-border sk:flex sk:grow sk:items-center sk:justify-center sk:border-y sk:border-r sk:border-solid",
  "sk:text-sm sk:transition-all sk:first:border-l sk:data-active:z-10 sk:data-active:ring-3",
  props.dense ? "sk:size-7" : "sk:size-8",
  props.rounded
    ? "sk:first:rounded-l-full sk:last:rounded-r-full"
    : !props.square && "sk:first:rounded-l-lg sk:last:rounded-r-lg",
  props.error
    ? "sk:border-destructive sk:data-active:ring-destructive/20 sk:dark:data-active:ring-destructive/40"
    : "sk:border-input sk:data-active:border-ring sk:data-active:ring-ring/50",
  props.bgColor
    ? `bg-${props.bgColor}`
    : props.filled || props.standout
      ? "sk:bg-muted"
      : props.disable
        ? "sk:dark:bg-input/80"
        : "sk:dark:bg-input/30",
]);

defineExpose({
  focus: () => native.value?.focus(),
  blur: () => native.value?.blur(),
  select: () => native.value?.select(),
  getNativeElement: () => native.value,
  nativeEl: native,
});
</script>

<template>
  <Field
    v-bind="pickFieldProps(props)"
    :bg-color="undefined"
    :control-id="inputId"
    data-input-otp
    :id="attrs.id"
    :class="attrs.class"
    :style="attrs.style"
  >
    <template #control>
      <div ref="slotsContainer" data-slot="input-otp" dir="ltr" class="sk:relative sk:flex sk:grow sk:items-center sk:gap-2">
        <template v-for="(group, groupIndex) in groupedSlots" :key="groupIndex">
          <svg
            v-if="groupIndex"
            data-slot="input-otp-separator"
            class="sk:size-4 sk:shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
          </svg>
          <div
            data-slot="input-otp-group"
            :style="{ flexGrow: group.length }"
            :class="[
              'sk:flex sk:items-center',
              props.rounded ? 'sk:rounded-full' : !props.square && 'sk:rounded-lg',
              error && 'sk:ring-3 sk:ring-destructive/20 sk:dark:ring-destructive/40',
            ]"
            aria-hidden="true"
          >
            <div
              v-for="index in group"
              :key="index"
              data-slot="input-otp-slot"
              :data-active="isActive(index) ? '' : undefined"
              :class="slotClasses"
            >
              {{ text[index] }}
              <span
                v-if="isActive(index) && selection[0] === selection[1] && !readonly"
                data-slot="input-otp-caret"
                class="sk:pointer-events-none sk:absolute sk:h-4 sk:w-px sk:bg-foreground"
              />
            </div>
          </div>
        </template>
        <input
          ref="native"
          data-slot="input-otp-input"
          type="text"
          :inputmode="inputmode"
          autocomplete="one-time-code"
          autocorrect="off"
          autocapitalize="off"
          spellcheck="false"
          :aria-label="label || 'One-time code'"
          :aria-invalid="error || undefined"
          :aria-describedby="error || hint ? `${inputId}-description` : undefined"
          :data-autofocus="autofocus || undefined"
          v-bind="nativeAttrs"
          :id="inputId"
          :maxlength="length"
          :required="required"
          :disabled="disable"
          :readonly="readonly"
          class="sk:absolute sk:inset-0 sk:z-20 sk:size-full sk:cursor-text sk:disabled:cursor-not-allowed"
          @input="onInput"
          @paste="onPaste"
          @keydown="onKeydown"
          @mousedown="onMousedown"
          @focus="onFocus"
          @blur="focused = false"
        />
      </div>
    </template>
    <template v-for="name in Object.keys($slots).filter((name) => name !== 'default')" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps || {}" />
    </template>
    <slot />
  </Field>
</template>
