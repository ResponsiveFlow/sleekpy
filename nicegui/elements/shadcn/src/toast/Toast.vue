<script setup>
// The look and behavior of the toast of shadcn (MIT, see LICENSE-shadcn-vue), written without its primitives.
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import Button from "../button/Button.vue";
import { getStack, page } from "./store.mjs";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  title: String,
  description: String,
  type: String,
  action: String,
  timeout: { type: Number, default: 5 }, // seconds, 0 means forever
  position: { type: String, default: "bottom-right" },
  closeButton: { type: Boolean, default: true },
});
const emit = defineEmits(["action", "dismiss"]);

const GAP = 12;
const PEEK = 12;
const LIMIT = 3;
const DURATION = 500;

const root = ref(null);
const body = ref(null);
const item = reactive({ height: 0, leaving: false });
const stack = computed(() => getStack(props.position));
const entering = ref(true);
const swipe = reactive({ x: 0, y: 0, active: false, out: null });

const isTop = computed(() => props.position.startsWith("top"));
const live = computed(() => stack.value.items.filter((other) => !other.leaving));
// a leaving toast stays where it was
let lastPlace = { index: 0, offset: 0, frontHeight: 0 };
const place = computed(() => {
  const index = live.value.indexOf(item);
  if (index < 0) return lastPlace;
  const offset = live.value.slice(0, index).reduce((sum, other) => sum + other.height + GAP, 0);
  return (lastPlace = { index, offset, frontHeight: live.value[0].height });
});
const limited = computed(() => place.value.index >= LIMIT);
const expanded = computed(() => stack.value.hovered || stack.value.focused);

const transform = computed(() => {
  const toEdge = isTop.value ? -1 : 1;
  const { index, offset, frontHeight } = place.value;
  const stacked = expanded.value ? offset : index * PEEK;
  const scale = expanded.value ? 1 : Math.max(0, 1 - index * 0.1);
  if (entering.value) return `translateY(${150 * toEdge}%)`;
  if (swipe.out) {
    const [x, y] = swipe.out;
    return `translate(calc(${swipe.x}px + ${x * 150}%), calc(${-stacked * toEdge + swipe.y}px + ${y * 150}%))`;
  }
  if (item.leaving) return `translateY(${150 * toEdge}%)`;
  // the toasts behind the front one have its height and peek out, although they are scaled down
  const shrink = expanded.value ? 0 : (1 - scale) * frontHeight;
  return `translate(${swipe.x}px, ${swipe.y - (stacked + shrink) * toEdge}px) scale(${scale})`;
});

const style = computed(() => {
  const height = expanded.value ? item.height : place.value.frontHeight;
  return {
    transform: transform.value,
    height: item.height ? `${height}px` : undefined,
    zIndex: 1000 - place.value.index,
  };
});

// timer
let timer = null;
let remaining = 0;
let startedAt = 0;
const paused = computed(() => expanded.value || page.hidden || swipe.active);

function stopTimer() {
  if (timer === null) return;
  clearTimeout(timer);
  timer = null;
  remaining -= performance.now() - startedAt;
}
function startTimer() {
  if (timer !== null || paused.value || item.leaving || !props.timeout) return;
  startedAt = performance.now();
  timer = setTimeout(close, remaining);
}
watch(
  () => [props.title, props.description, props.type, props.timeout],
  () => {
    stopTimer();
    remaining = props.timeout * 1000;
    startTimer();
  },
  { immediate: true },
);
watch(paused, (value) => (value ? stopTimer() : startTimer()));

let leaveTimer = null;
function close() {
  if (item.leaving) return;
  item.leaving = true;
  stopTimer();
  moveFocus();
  leaveTimer = setTimeout(() => {
    stack.value.update();
    emit("dismiss");
  }, DURATION);
}

// don't lose the focus: go to the next toast or back to where the user was
let previousFocus = null;
function onFocusIn(event) {
  if (!stack.value.viewport.contains(event.relatedTarget)) previousFocus = event.relatedTarget;
}
function moveFocus() {
  if (!root.value?.contains(document.activeElement)) return;
  const others = [...stack.value.viewport.children].filter((element) => element !== root.value && !element.inert);
  const next = others.find((element) => !element.hasAttribute("data-leaving"));
  if (next) next.focus();
  else if (previousFocus?.isConnected) previousFocus.focus();
  else document.activeElement.blur();
}

function runAction() {
  if (item.leaving) return;
  emit("action");
  close();
}

// swiping towards the edges of the screen
let start = null;
const swipeDirections = computed(() => ({
  left: !props.position.endsWith("right"),
  right: !props.position.endsWith("left"),
  up: isTop.value,
  down: !isTop.value,
}));
function onPointerDown(event) {
  if (event.button !== 0 || item.leaving || event.target.closest("button, a, input, textarea, select")) return;
  start = { x: event.clientX, y: event.clientY, id: event.pointerId };
}
function onPointerMove(event) {
  if (!start || event.pointerId !== start.id) return;
  const dx = event.clientX - start.x;
  const dy = event.clientY - start.y;
  if (!swipe.active) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 5) return;
    swipe.active = true;
    root.value.setPointerCapture(event.pointerId);
  }
  const { left, right, up, down } = swipeDirections.value;
  const horizontal = Math.abs(dx) > Math.abs(dy);
  swipe.x = horizontal && (dx < 0 ? left : right) ? dx : 0;
  swipe.y = !horizontal && (dy < 0 ? up : down) ? dy : 0;
}
function onPointerUp(event) {
  if (!start || event.pointerId !== start.id) return;
  start = null;
  swipe.active = false;
  if (event.type === "pointerup" && Math.max(Math.abs(swipe.x), Math.abs(swipe.y)) > 40) {
    swipe.out = [Math.sign(swipe.x), Math.sign(swipe.y)];
    close();
  } else {
    swipe.x = swipe.y = 0;
  }
}

let observer = null;
const measure = () => (item.height = body.value.offsetHeight + root.value.offsetHeight - root.value.clientHeight);

onMounted(() => {
  stack.value.items.unshift(item);
  measure();
  observer = new ResizeObserver(measure);
  observer.observe(body.value);
  nextTick(() => {
    void root.value.offsetHeight; // apply the start position before the transition
    entering.value = false;
  });
});

function removeFrom(target) {
  const index = target.items.indexOf(item);
  if (index >= 0) target.items.splice(index, 1);
  nextTick(() => target.update());
}
watch(stack, (newStack, oldStack) => {
  removeFrom(oldStack);
  newStack.items.unshift(item);
});
onBeforeUnmount(() => {
  stopTimer();
  clearTimeout(leaveTimer);
  observer?.disconnect();
  removeFrom(stack.value);
});

defineExpose({ dismiss: close, focus: () => root.value?.focus() });
</script>

<template>
  <Teleport :to="stack.viewport">
    <div
      ref="root"
      v-bind="$attrs"
      data-slot="toast"
      :data-type="type || undefined"
      :data-behind="!expanded && place.index > 0 ? '' : undefined"
      :data-limited="limited ? '' : undefined"
      :data-leaving="item.leaving ? '' : undefined"
      :data-swiping="swipe.active ? '' : undefined"
      :role="type === 'error' ? 'alert' : 'status'"
      aria-atomic="true"
      :tabindex="limited || item.leaving ? -1 : 0"
      :inert="limited || item.leaving"
      :class="[
        'sk:box-border sk:rounded-[calc(var(--radius)*1.8)] sk:border sk:border-solid sk:border-border sk:bg-popover',
        'sk:text-popover-foreground sk:shadow-lg sk:outline-none',
        'sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50',
      ]"
      :style="[style, $attrs.style]"
      @keydown.esc.stop.prevent="close"
      @keyup.esc.stop
      @focusin="onFocusIn"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
    >
      <div data-slot="toast-clip">
        <div ref="body" data-slot="toast-content" class="sk:flex sk:items-center sk:gap-3 sk:p-4">
          <span v-if="type" data-slot="toast-icon" :class="['sk:flex sk:shrink-0', type === 'error' && 'sk:text-destructive']">
            <svg
              :class="['sk:size-4', type === 'loading' && 'sk:animate-spin sk:motion-reduce:[animation-duration:3s]']"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <template v-if="type === 'success'">
                <circle cx="12" cy="12" r="10" />
                <path d="m9 12 2 2 4-4" />
              </template>
              <template v-else-if="type === 'info'">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </template>
              <template v-else-if="type === 'warning'">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
              </template>
              <template v-else-if="type === 'error'">
                <path d="m15 9-6 6" />
                <path
                  d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"
                />
                <path d="m9 9 6 6" />
              </template>
              <path v-else d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
          </span>
          <div class="sk:flex sk:min-w-0 sk:flex-1 sk:flex-col sk:gap-1 sk:text-sm sk:[overflow-wrap:anywhere]">
            <div data-slot="toast-title" class="sk:font-medium">{{ title }}</div>
            <div v-if="description" data-slot="toast-description" class="sk:text-current/60">{{ description }}</div>
          </div>
          <Button v-if="action" variant="outline" size="sm" :label="action" class="sk:shrink-0" @click="runAction" />
          <Button
            v-if="closeButton"
            variant="ghost"
            size="icon-sm"
            aria-label="Close toast"
            class="sk:shrink-0 sk:text-current/60"
            @click="close"
          >
            <svg class="sk:size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" stroke-linecap="round" />
            </svg>
          </Button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
