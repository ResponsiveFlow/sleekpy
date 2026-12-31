<script setup>
// Based on the input and textarea of shadcn-vue (MIT, see LICENSE-shadcn-vue) with the interface of Quasar's QInput,
// so that it can be used as a drop-in replacement for <q-input>.
import { computed, onBeforeUnmount, onMounted, ref, useAttrs, useId, watch } from "vue";
import Field from "../field/Field.vue";
import { fieldProps, ignoredProps, pickFieldProps } from "../field/props.mjs";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  ...fieldProps,
  ...ignoredProps,
  modelValue: { type: [String, Number], default: "" },
  shadowText: String,
  type: { type: String, default: "text" },
  autogrow: Boolean,
  rows: { type: [String, Number], default: 6 },
  for: String,
  counter: Boolean,
  maxlength: [String, Number],
  clearable: Boolean,
  readonly: Boolean,
  autofocus: Boolean,
  inputClass: [String, Array, Object],
  inputStyle: [String, Array, Object],
});
const emit = defineEmits(["update:modelValue", "clear", "change"]);

const attrs = useAttrs();
const nativeAttrs = computed(() => {
  const { class: _class, style: _style, ...rest } = attrs;
  return rest;
});

const native = ref(null);
const fallbackId = useId();
const inputId = computed(() => props.for || fallbackId);
const draft = ref(null); // the text while composing characters with an input method editor
const isTextarea = computed(() => props.type === "textarea" || props.autogrow);
const text = computed(() => {
  const value = String(props.modelValue ?? "");
  // Browsers do the same in textareas. Otherwise every rendering would set the value again and move the cursor.
  return isTextarea.value ? value.replace(/\r\n?/g, "\n") : value;
});
const counterText = computed(() => {
  if (!props.counter) return undefined;
  return props.maxlength === undefined ? String(text.value.length) : `${text.value.length} / ${props.maxlength}`;
});

// Android keyboards compose every word, but only these scripts need to wait for the end of the composition
const COMPOSED_SCRIPTS = /[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}\p{scx=Hangul}]/u;

function onInput(event) {
  if (event.isComposing && (draft.value !== null || COMPOSED_SCRIPTS.test(event.data))) draft.value = event.target.value;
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

const textareaClasses = computed(() => [
  "sk:box-border sk:self-stretch sk:max-h-full",
  props.dense ? "sk:min-h-6.5 sk:py-[3px]" : "sk:min-h-7.5 sk:py-[5px]",
  props.autogrow
    ? "sk:resize-none sk:field-sizing-content sk:[contain:inline-size] sk:[contain-intrinsic-inline-size:10em]"
    : props.disable
      ? "sk:resize-none"
      : "sk:resize-y sk:pointer-coarse:resize-none",
]);

// Field.vue is made for a single line: Let a textarea fill the height of the field and align its neighbors to the first line.
const textareaFieldClasses = computed(() => [
  "sk:[&>div:has(>[data-slot=input-group])]:min-h-0 sk:[&>div:has(>[data-slot=input-group])]:grow",
  "sk:[&>div:has(>[data-slot=input-group])]:items-start",
  "sk:[&>div>[data-slot=input-group]]:self-stretch sk:[&>div>[data-slot=input-group]]:items-start",
  "sk:[&>div>[data-slot=input-group]>svg]:my-1.5",
  // half the height of a single line, because rounded-full would cut off the corners of the text
  props.rounded && "sk:[&>div>[data-slot=input-group]]:rounded-[1rem]",
  props.dense
    ? "sk:[&>div>[data-slot=input-group]>:is(span,button)]:min-h-6.5 sk:[&>div>[data-slot=input-group]>span:not([data-slot])]:py-[3px]"
    : "sk:[&>div>[data-slot=input-group]>:is(span,button)]:min-h-7.5 sk:[&>div>[data-slot=input-group]>span:not([data-slot])]:py-[5px]",
]);

// browsers without "field-sizing: content" need to measure the height
if (!CSS.supports("field-sizing", "content")) {
  let width;
  const adjustHeight = () => {
    if (!native.value || !props.autogrow) return;
    native.value.style.height = "0";
    native.value.style.height = `${native.value.scrollHeight}px`;
  };
  const observer = new ResizeObserver(([entry]) => {
    if (entry.contentRect.width !== width) adjustHeight();
    width = entry.contentRect.width;
  });
  watch([text, draft, () => props.autogrow, () => props.dense], adjustHeight, { flush: "post" });
  watch(native, (element, oldElement) => {
    if (oldElement) observer.unobserve(oldElement);
    if (element) observer.observe(element);
  });
  onBeforeUnmount(() => observer.disconnect());
}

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
  <Field
    v-bind="pickFieldProps(props)"
    :control-id="inputId"
    :show-clear="clearable && text !== '' && !disable && !readonly"
    :counter-text="counterText"
    :class="[isTextarea && textareaFieldClasses, attrs.class]"
    :style="attrs.style"
    @clear="clear"
  >
    <template #control>
      <span
        data-slot="input-wrapper"
        :class="[
          // stretched, so that the control and its tooltip react to the entire height of the box
          'sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:self-stretch',
          // without anything to its right the scrollbar and the resize handle belong to the edge of the box
          isTextarea && 'sk:last:-mr-2.5 sk:last:*:pr-2.5',
        ]"
      >
        <component
          :is="isTextarea ? 'textarea' : 'input'"
          ref="native"
          data-slot="input"
          data-control
          :aria-label="label"
          :aria-invalid="error || undefined"
          :aria-describedby="error || hint ? `${inputId}-description` : undefined"
          :data-autofocus="autofocus || undefined"
          v-bind="nativeAttrs"
          :id="inputId"
          :type="isTextarea ? undefined : type"
          :rows="isTextarea ? (autogrow ? 1 : rows) : undefined"
          :value="draft ?? text"
          :maxlength="maxlength"
          :required="required"
          :disabled="disable"
          :readonly="readonly"
          :class="['sk:w-full sk:min-w-0 sk:placeholder:text-muted-foreground', isTextarea && textareaClasses, inputClass]"
          :style="inputStyle"
          @input="onInput"
          @compositionend="commit"
          @change="emit('change', $event.target.value)"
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
    </template>
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps || {}" />
    </template>
  </Field>
</template>
