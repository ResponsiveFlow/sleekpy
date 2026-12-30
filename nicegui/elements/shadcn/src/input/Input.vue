<script setup>
// Based on the input of shadcn-vue (MIT, see LICENSE-shadcn-vue) with the interface of Quasar's QInput,
// so that it can be used as a drop-in replacement for <q-input>.
import { computed, onMounted, ref, useAttrs, useId } from "vue";
import Field from "../field/Field.vue";
import { fieldProps, ignoredProps, pickFieldProps } from "../field/props.mjs";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  ...fieldProps,
  ...ignoredProps,
  modelValue: { type: [String, Number], default: "" },
  shadowText: String,
  type: { type: String, default: "text" },
  for: String,
  counter: Boolean,
  maxlength: [String, Number],
  clearable: Boolean,
  readonly: Boolean,
  autofocus: Boolean,
  inputClass: [String, Array, Object],
  inputStyle: [String, Array, Object],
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
const counterText = computed(() => {
  if (!props.counter) return undefined;
  return props.maxlength === undefined ? String(text.value.length) : `${text.value.length} / ${props.maxlength}`;
});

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
    :class="attrs.class"
    :style="attrs.style"
    @clear="clear"
  >
    <template #control>
      <span class="sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:items-center">
        <input
          ref="native"
          data-slot="input"
          data-control
          :aria-label="label"
          :aria-invalid="error || undefined"
          :aria-describedby="error || hint ? `${inputId}-description` : undefined"
          :data-autofocus="autofocus || undefined"
          v-bind="nativeAttrs"
          :id="inputId"
          :type="type"
          :value="draft ?? text"
          :maxlength="maxlength"
          :required="required"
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
    </template>
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps || {}" />
    </template>
  </Field>
</template>
