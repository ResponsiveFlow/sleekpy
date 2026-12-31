<script setup>
// The label, border, addons and messages around an input or select,
// based on the label and field of shadcn-vue (MIT, see LICENSE-shadcn-vue).
import { computed } from "vue";
import { fieldProps } from "./props.mjs";

const props = defineProps({
  ...fieldProps,
  controlId: String,
  showClear: Boolean,
  counterText: String,
});
defineEmits(["clear", "box-click"]);

const boxClasses = computed(() => {
  const shape = props.rounded ? "sk:rounded-full sk:px-3" : props.square ? "sk:px-2.5" : "sk:rounded-lg sk:px-2.5";
  const size = props.dense ? "sk:min-h-7" : "sk:min-h-8";
  if (props.borderless) return [shape, size, "sk:border-transparent"];
  if (props.filled || props.standout) return [shape, size, "sk:border-transparent sk:bg-muted"];
  return [shape, size, "sk:border-input", props.disable ? "sk:bg-input/50 sk:dark:bg-input/80" : "sk:dark:bg-input/30"];
});
</script>

<template>
  <div
    data-slot="field"
    :data-invalid="error || undefined"
    :data-disabled="disable ? '' : undefined"
    class="sk:inline-flex sk:min-w-0 sk:flex-col sk:gap-2 sk:data-disabled:cursor-not-allowed sk:data-disabled:opacity-50"
  >
    <label
      v-if="label || $slots.label"
      data-slot="label"
      :for="controlId"
      :class="['sk:text-sm sk:leading-none sk:font-medium sk:select-none', labelColor && `text-${labelColor}`]"
    >
      <slot name="label">{{ label }}</slot>
      <span v-if="required" class="sk:ml-1 sk:text-destructive" aria-hidden="true">*</span>
    </label>
    <div class="sk:flex sk:w-full sk:items-center sk:gap-2">
      <slot name="before" />
      <div
        data-slot="input-group"
        :class="[
          'sk:relative sk:flex sk:min-w-0 sk:flex-1 sk:items-center sk:gap-1.5 sk:border sk:text-base sk:md:text-sm',
          'sk:transition-[color,box-shadow] sk:has-[[data-control]:focus-visible]:border-ring',
          'sk:has-[[data-control]:focus-visible]:ring-3 sk:has-[[data-control]:focus-visible]:ring-ring/50',
          error && 'sk:border-destructive! sk:has-[[data-control]:focus-visible]:ring-destructive/20!',
          bgColor && `bg-${bgColor}`,
          boxClasses,
        ]"
        @click="$emit('box-click', $event)"
      >
        <span v-if="$slots.prepend" data-slot="input-addon"><slot name="prepend" /></span>
        <span v-if="prefix" class="sk:text-muted-foreground sk:whitespace-nowrap">{{ prefix }}</span>
        <slot name="control" />
        <span v-if="suffix" class="sk:text-muted-foreground sk:whitespace-nowrap">{{ suffix }}</span>
        <button
          v-if="showClear"
          type="button"
          data-slot="input-clear"
          aria-label="Clear"
          tabindex="-1"
          @click="$emit('clear')"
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
        <slot name="indicator" />
        <span v-if="$slots.append" data-slot="input-addon"><slot name="append" /></span>
        <slot />
      </div>
      <slot name="after" />
    </div>
    <div
      v-if="(error && (errorMessage || $slots.error)) || hint || $slots.hint || counterText || $slots.counter"
      data-slot="field-description"
      class="sk:flex sk:justify-between sk:gap-2 sk:text-sm sk:text-muted-foreground"
    >
      <span
        v-if="error && (errorMessage || $slots.error)"
        :id="`${controlId}-description`"
        role="alert"
        class="sk:text-destructive"
      >
        <slot name="error">{{ errorMessage }}</slot>
      </span>
      <span v-else :id="`${controlId}-description`" :class="hideHint && 'sk:invisible sk:in-focus-within:visible'">
        <slot name="hint">{{ hint }}</slot>
      </span>
      <slot name="counter">
        <span v-if="counterText">{{ counterText }}</span>
      </slot>
    </div>
  </div>
</template>
