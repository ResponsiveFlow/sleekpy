<script setup>
// Quasar's QTooltip in the look of the shadcn-vue tooltip (MIT, see LICENSE-shadcn-vue).
// All attributes, i.e. the props, events, classes and styles of the user, fall through to QTooltip.
import { onBeforeUnmount, ref, watch } from "vue";

const ARROW_MARGIN = 10; // minimum distance between the center of the arrow and the corners of the tooltip

const tooltip = ref(null);
const arrow = ref(null); // only set while the tooltip is shown
let frame = null;
let anchor = null;

defineExpose({
  show: (event) => tooltip.value?.show(event),
  hide: (event) => tooltip.value?.hide(event),
  toggle: (event) => tooltip.value?.toggle(event),
  updatePosition: () => tooltip.value?.updatePosition(),
});

function findSide(box, target) {
  if (box.top >= target.bottom) return "top";
  if (box.bottom <= target.top) return "bottom";
  if (box.left >= target.right) return "left";
  if (box.right <= target.left) return "right";
  return null; // the tooltip covers its anchor
}

function placeArrow() {
  const el = arrow.value;
  const content = el.parentElement;
  // QTooltip describes its anchor by the tooltip, no matter how it has found the anchor
  if (!anchor?.isConnected) anchor = document.querySelector(`[aria-describedby~="${CSS.escape(content.id)}"]`);
  if (!anchor) return;

  const box = content.getBoundingClientRect();
  const target = anchor.getBoundingClientRect();
  let side = findSide(box, target);
  if (side) {
    const [start, end, size, border] = ["top", "bottom"].includes(side)
      ? ["left", "right", "offsetWidth", "clientLeft"]
      : ["top", "bottom", "offsetHeight", "clientTop"];
    const scale = (box[end] - box[start]) / content[size] || 1; // differs from 1 during the transition
    const margin = Math.min(ARROW_MARGIN * scale, (box[end] - box[start]) / 2);
    const center = (target[start] + target[end]) / 2;
    const position = Math.min(Math.max(center, box[start] + margin), box[end] - margin);
    if (position < target[start] || position > target[end]) side = null; // the tooltip is placed diagonally
    el.style.setProperty("--arrow-position", `${(position - box[start]) / scale - content[border]}px`);
  }
  el.dataset.side = side ?? "none";
}

// QTooltip doesn't tell when it flips at the edge of the window or gets shifted while scrolling
function trackAnchor() {
  placeArrow();
  frame = requestAnimationFrame(trackAnchor);
}

function stopTracking() {
  cancelAnimationFrame(frame);
  anchor = null;
}

watch(arrow, (el) => {
  stopTracking();
  if (el) trackAnchor();
});
onBeforeUnmount(stopTracking);
</script>

<template>
  <q-tooltip
    ref="tooltip"
    data-slot="tooltip"
    :offset="[8, 8]"
    transition-show="shadcn-tooltip"
    transition-hide="shadcn-tooltip"
    :transition-duration="150"
    class="sk:rounded-md sk:bg-foreground sk:px-3 sk:py-1.5 sk:text-xs sk:text-balance sk:text-background"
  >
    <span ref="arrow" data-slot="tooltip-arrow" data-side="none" aria-hidden="true"></span>
    <slot />
  </q-tooltip>
</template>
