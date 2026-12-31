<script setup>
// Based on the native select of shadcn (MIT, see LICENSE-shadcn-vue).
import { computed, onMounted, onUpdated, ref, useAttrs, useId } from "vue";
import Field from "../field/Field.vue";
import { fieldProps, ignoredProps, pickFieldProps } from "../field/props.mjs";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  ...fieldProps,
  ...ignoredProps,
  modelValue: { type: Number, default: null }, // the index of the selected option
  options: { type: Array, default: () => [] }, // {label, value} or {group, options}
  placeholder: String,
  size: { type: String, default: "default" },
  for: String,
  autofocus: Boolean,
  multiple: Boolean, // not supported
});
const emit = defineEmits(["update:modelValue"]);

const attrs = useAttrs();
const nativeAttrs = computed(() => {
  const { class: _class, style: _style, ...rest } = attrs;
  return rest;
});

const native = ref(null);
const fallbackId = useId();
const selectId = computed(() => props.for || fallbackId);
const isSmall = computed(() => props.size === "sm" || props.dense);
const isPlain = computed(() => !(props.borderless || props.filled || props.standout || props.bgColor));

// The browser changes the selection on its own, so it needs to be restored whenever the server disagrees.
function sync() {
  native.value.value = String(props.modelValue ?? "");
}
onUpdated(sync);
onMounted(() => {
  sync();
  if (props.autofocus) native.value.focus();
});

defineExpose({
  focus: () => native.value?.focus(),
  blur: () => native.value?.blur(),
  showPopup: () => native.value?.showPicker(),
  nativeEl: native,
});
</script>

<template>
  <Field
    v-bind="pickFieldProps(props)"
    :dense="isSmall"
    :control-id="selectId"
    :class="attrs.class"
    :style="attrs.style"
  >
    <template #control>
      <span
        data-slot="native-select-wrapper"
        :data-size="isSmall ? 'sm' : 'default'"
        :data-plain="(isPlain && !disable) || undefined"
        :data-pill="rounded || square || undefined"
        :class="[
          // stretched over the padding of the box, so that the whole box opens the list
          'sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:self-stretch',
          rounded ? 'sk:first:-ml-3 sk:first:[&>select]:pl-3 sk:last:-mr-3' : 'sk:first:-ml-2.5 sk:first:[&>select]:pl-2.5 sk:last:-mr-2.5',
        ]"
      >
        <select
          ref="native"
          data-slot="native-select"
          data-control
          :aria-label="label"
          :aria-invalid="error || undefined"
          :aria-describedby="error || hint ? `${selectId}-description` : undefined"
          :data-autofocus="autofocus || undefined"
          v-bind="nativeAttrs"
          :id="selectId"
          :required="required"
          :disabled="disable"
          :class="[
            'sk:w-full sk:min-w-0 sk:truncate sk:pr-8',
            modelValue === null && 'sk:text-muted-foreground',
          ]"
          @change="emit('update:modelValue', Number($event.target.value))"
        >
          <!-- without it, the browser would show the first option while nothing is selected -->
          <option v-if="modelValue === null" value="" disabled hidden>{{ placeholder }}</option>
          <template v-for="(option, i) in options" :key="i">
            <optgroup v-if="option.options" :label="option.group" class="sk:bg-[Canvas] sk:text-[CanvasText]">
              <option
                v-for="child in option.options"
                :key="child.value"
                :value="child.value"
                class="sk:bg-[Canvas] sk:text-[CanvasText]"
              >
                {{ child.label }}
              </option>
            </optgroup>
            <option v-else :value="option.value" class="sk:bg-[Canvas] sk:text-[CanvasText]">{{ option.label }}</option>
          </template>
        </select>
        <svg
          class="sk:pointer-events-none sk:absolute sk:top-1/2 sk:right-2.5 sk:size-4 sk:-translate-y-1/2 sk:text-muted-foreground"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </span>
    </template>
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps || {}" />
    </template>
  </Field>
</template>
