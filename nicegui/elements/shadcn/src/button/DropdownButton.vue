<script setup>
// A button with a popup, with the interface of Quasar's QBtnDropdown.
import { computed, ref, useAttrs, watch } from "vue";
import { POPOVER } from "../popover.mjs";
import Button from "./Button.vue";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  modelValue: Boolean,
  split: Boolean,
  dropdownIcon: String,
  noIconAnimation: Boolean,
  disable: Boolean,
  disableMainBtn: Boolean,
  disableDropdown: Boolean,
  toggleAriaLabel: String,
  contentClass: [String, Array, Object],
  contentStyle: [String, Array, Object],
  autoClose: Boolean,
  persistent: Boolean,
  cover: Boolean,
  noEscDismiss: Boolean,
  noRouteDismiss: Boolean,
  noFocus: Boolean,
  noRefocus: Boolean,
  menuAnchor: { type: String, default: "bottom end" },
  menuSelf: { type: String, default: "top end" },
  menuOffset: { type: Array, default: () => [0, 4] },
  loopback: Boolean,
});
const emit = defineEmits(["update:modelValue", "update:model-value", "show", "hide", "before-show", "before-hide"]);

const attrs = useAttrs();
const isOpen = ref(props.modelValue);
watch(
  () => props.modelValue,
  (value) => (isOpen.value = value),
);

// in split mode, the look of the main button applies to both buttons, but its content and events don't
const DESIGN_PROPS = ["variant", "color", "size", "flat", "outline", "dense", "square", "rounded"];
const TEXT_PROPS = ["textColor", "text-color"];
const designAttrs = computed(() =>
  Object.fromEntries(Object.entries(attrs).filter(([key]) => [...DESIGN_PROPS, ...TEXT_PROPS].includes(key))),
);
const mainAttrs = computed(() => {
  const { id: _id, class: _class, style: _style, ...rest } = attrs;
  return rest;
});

const menuProps = computed(() => ({
  autoClose: props.autoClose,
  persistent: props.persistent,
  cover: props.cover,
  noEscDismiss: props.noEscDismiss,
  noRouteDismiss: props.noRouteDismiss,
  noFocus: props.noFocus,
  noRefocus: props.noRefocus,
  anchor: props.menuAnchor,
  self: props.menuSelf,
  offset: props.menuOffset,
  separateClosePopup: true,
  fit: true,
  transitionDuration: 100,
  class: [POPOVER, props.contentClass],
  style: props.contentStyle,
}));

function onShow(event) {
  emit("show", event);
  emit("update:modelValue", true);
}

function onHide(event) {
  emit("hide", event);
  emit("update:modelValue", false);
}

defineExpose({
  show: () => (isOpen.value = true),
  hide: () => (isOpen.value = false),
  toggle: () => (isOpen.value = !isOpen.value),
});
</script>

<template>
  <div
    v-if="split"
    :id="attrs.id"
    data-slot="button-group"
    :class="['sk:inline-flex sk:rounded-lg sk:align-middle', attrs.class]"
    :style="attrs.style"
  >
    <Button v-bind="mainAttrs" :disable="disable || disableMainBtn" @click="isOpen = false">
      <slot name="label" />
    </Button>
    <Button
      v-bind="designAttrs"
      :disable="disable || disableDropdown"
      :aria-label="toggleAriaLabel || attrs.label"
      :aria-expanded="isOpen"
      aria-haspopup="true"
      class="sk:px-1.5!"
    >
      <span :class="['sk:inline-flex sk:transition-transform', isOpen && !noIconAnimation && 'sk:rotate-180']">
        <q-icon v-if="dropdownIcon" :name="dropdownIcon" class="sk:text-[1.15em]" aria-hidden="true" />
        <svg v-else class="sk:size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <q-menu
        v-if="!disableDropdown"
        v-model="isOpen"
        v-bind="menuProps"
        data-slot="popover"
        data-menu=""
        @before-show="emit('before-show', $event)"
        @before-hide="emit('before-hide', $event)"
        @show="onShow"
        @hide="onHide"
      >
        <slot />
      </q-menu>
    </Button>
  </div>
  <Button
    v-else
    v-bind="attrs"
    :disable="disable || disableMainBtn"
    :aria-label="toggleAriaLabel"
    :aria-expanded="isOpen"
    aria-haspopup="true"
  >
    <slot name="label" />
    <span :class="['sk:inline-flex sk:transition-transform', isOpen && !noIconAnimation && 'sk:rotate-180']">
      <q-icon v-if="dropdownIcon" :name="dropdownIcon" class="sk:text-[1.15em]" aria-hidden="true" />
      <svg v-else class="sk:size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </span>
    <q-menu
      v-if="!disableDropdown"
      v-model="isOpen"
      v-bind="menuProps"
      data-slot="popover"
      data-menu=""
      @before-show="emit('before-show', $event)"
      @before-hide="emit('before-hide', $event)"
      @show="onShow"
      @hide="onHide"
    >
      <slot />
    </q-menu>
  </Button>
</template>
