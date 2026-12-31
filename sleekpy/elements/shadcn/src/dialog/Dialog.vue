<script setup>
// Quasar's QDialog with the look of shadcn. The classes are in style.css, because the content is up to the user.
import { onUnmounted } from "vue";

const props = defineProps({
  position: { type: String, default: "standard" },
  transitionShow: String,
  transitionHide: String,
  transitionDuration: { type: [String, Number], default: 100 },
});

// undefined means Quasar's default, which is sliding in from the given position
function defaultTransition() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "fade";
  return props.position === "standard" ? "shadcn-dialog" : undefined;
}

// prevent the page from scrolling when the dialog is closed (#5031)
function addClass() {
  document.documentElement.classList.add("sleekpy-dialog-open");
}
function removeClass() {
  document.documentElement.classList.remove("sleekpy-dialog-open");
}
onUnmounted(removeClass);
</script>

<template>
  <q-dialog
    ref="qRef"
    data-slot="dialog"
    :position="position"
    :transition-show="transitionShow ?? defaultTransition()"
    :transition-hide="transitionHide ?? defaultTransition()"
    :transition-duration="transitionDuration"
    @show="addClass"
    @hide="removeClass"
  >
    <slot />
  </q-dialog>
</template>
