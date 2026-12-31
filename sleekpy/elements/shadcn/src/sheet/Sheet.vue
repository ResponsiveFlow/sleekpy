<script setup>
// Based on the drawer of shadcn (MIT, see LICENSE-shadcn-vue) as a floating panel on top of Quasar's QDialog.
// The frame moves with the finger, the panel inside belongs to the user: it gets the classes and styles of the element.
import { computed, getCurrentInstance, onUnmounted, ref, useAttrs } from "vue";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  side: { type: String, default: "right", validator: (side) => ["left", "right", "top", "bottom"].includes(side) },
  persistent: Boolean,
  noSwipe: Boolean,
  transitionShow: String,
  transitionHide: String,
  transitionDuration: { type: [String, Number], default: 300 },
});
const attrs = useAttrs();
const $q = getCurrentInstance().proxy.$q;

const qRef = ref(null);
const frame = ref(null);

const dialogAttrs = computed(() => {
  const { class: _, style, ...rest } = attrs;
  return rest;
});
const isHidden = computed(() => [attrs.class].flat(Infinity).some((name) => /(^|\s)hidden(\s|$)/.test(name)));

// undefined means Quasar's default, which is sliding in from the given position
const defaultTransition = () => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "fade" : undefined);

// prevent the page from scrolling when the sheet is closed, like in Dialog.vue
const removeClass = () => document.documentElement.classList.remove("nicegui-dialog-open");
const onShow = () => document.documentElement.classList.add("nicegui-dialog-open");
onUnmounted(removeClass);

// swiping towards the edge closes the sheet
const canSwipe = computed(() => !props.persistent && !props.noSwipe);
const isVertical = computed(() => ["top", "bottom"].includes(props.side));
const direction = computed(() => {
  if (isVertical.value) return props.side === "bottom" ? 1 : -1;
  return (props.side === "right") !== ($q.lang.rtl === true) ? 1 : -1;
});
const offset = ref(0);
const isSwiping = ref(false);
let gesture = null;

const position = (point) => (isVertical.value ? point.clientY : point.clientX);
const frameSize = () => (isVertical.value ? frame.value.offsetHeight : frame.value.offsetWidth);
const progress = computed(() => (offset.value && frame.value ? Math.min(1, offset.value / frameSize()) : 0));
const frameStyle = computed(() => {
  if (!offset.value) return undefined;
  const distance = `${offset.value * direction.value}px`;
  return { transform: isVertical.value ? `translateY(${distance})` : `translateX(${distance})` };
});

function startGesture(point, time) {
  gesture = { x: point.clientX, y: point.clientY, start: position(point), last: position(point), time, speed: 0 };
}

function moveGesture(point, time) {
  isSwiping.value = true;
  const current = position(point);
  if (time > gesture.time) gesture.speed = ((current - gesture.last) * direction.value) / (time - gesture.time);
  gesture.last = current;
  gesture.time = time;
  offset.value = Math.max(0, (current - gesture.start) * direction.value);
}

function endGesture(event) {
  if (isSwiping.value && (offset.value > frameSize() * 0.35 || (offset.value > 10 && gesture.speed > 0.5))) {
    qRef.value.hide(event);
  } else {
    offset.value = 0;
  }
  cancelGesture();
}

function cancelGesture() {
  gesture = null;
  isSwiping.value = false;
}

function onHandleDown(event) {
  if (event.button !== 0) return;
  event.currentTarget.setPointerCapture(event.pointerId);
  startGesture(event, event.timeStamp);
}
function onHandleMove(event) {
  if (gesture) moveGesture(event, event.timeStamp);
}

// these elements need the finger for themselves
const OWN_GESTURES = "input, textarea, select, canvas, [contenteditable], [role=slider], [data-no-swipe]";

function onTouchStart(event) {
  if (!canSwipe.value || event.touches.length !== 1 || event.target.closest(OWN_GESTURES)) return cancelGesture();
  startGesture(event.touches[0], event.timeStamp);
}

function onTouchMove(event) {
  if (!gesture) return;
  const touch = event.touches[0];
  if (!isSwiping.value) {
    const dx = touch.clientX - gesture.x;
    const dy = touch.clientY - gesture.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
    const isAlongAxis = isVertical.value ? Math.abs(dy) > Math.abs(dx) : Math.abs(dx) > Math.abs(dy);
    const isClosing = (isVertical.value ? dy : dx) * direction.value > 0;
    if (!event.cancelable || !isAlongAxis || !isClosing || canScroll(event.target)) return cancelGesture();
    gesture.start = position(touch);
  }
  event.preventDefault();
  moveGesture(touch, event.timeStamp);
}

// whether the finger scrolls the content instead
function canScroll(element) {
  for (; element && element !== frame.value; element = element.parentElement) {
    const { overflowX, overflowY } = getComputedStyle(element);
    if (!/auto|scroll/.test(isVertical.value ? overflowY : overflowX)) continue;
    const start = Math.abs(isVertical.value ? element.scrollTop : element.scrollLeft);
    const size = isVertical.value
      ? element.scrollHeight - element.clientHeight
      : element.scrollWidth - element.clientWidth;
    if (direction.value > 0 ? start > 0 : start < size - 1) return true;
  }
  return false;
}
</script>

<template>
  <q-dialog
    ref="qRef"
    v-bind="dialogAttrs"
    data-slot="sheet"
    :class="{ hidden: isHidden }"
    :position="side"
    :persistent="persistent"
    :transition-show="transitionShow ?? defaultTransition()"
    :transition-hide="transitionHide ?? defaultTransition()"
    :transition-duration="transitionDuration"
    :style="{ '--sheet-progress': progress }"
    @before-show="offset = 0"
    @show="onShow"
    @hide="removeClass"
  >
    <div
      ref="frame"
      data-slot="sheet-frame"
      :data-swiping="isSwiping ? '' : undefined"
      :style="frameStyle"
      @touchstart="onTouchStart"
      @touchmove="onTouchMove"
      @touchend="gesture && endGesture($event)"
      @touchcancel="gesture && endGesture($event)"
    >
      <div data-slot="sheet-content" :class="attrs.class" :style="attrs.style">
        <slot />
      </div>
      <div
        v-if="side === 'bottom' && canSwipe"
        data-slot="sheet-handle"
        aria-hidden="true"
        @touchstart.stop
        @pointerdown="onHandleDown"
        @pointermove="onHandleMove"
        @pointerup="gesture && endGesture($event)"
        @pointercancel="gesture && endGesture($event)"
      ></div>
    </div>
  </q-dialog>
</template>
