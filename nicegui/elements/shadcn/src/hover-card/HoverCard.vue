<script>
const cards = new Set(); // all mounted hover cards
const PARENT = Symbol("hover-card"); // the card which contains another card
</script>

<script setup>
// Quasar's QMenu in the look of the shadcn hover card (MIT, see LICENSE-shadcn-vue), opened by hover and keyboard focus.
import { computed, getCurrentInstance, inject, onBeforeUnmount, onMounted, provide, ref, watch } from "vue";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  modelValue: { type: [Boolean, Array], default: false },
  side: { type: String, default: "bottom" },
  align: { type: String, default: "center" },
  openDelay: { type: Number, default: 0.3 },
  closeDelay: { type: Number, default: 0.2 },
});

// QMenu positions are "<vertical> <horizontal>"
const HORIZONTAL = { start: "start", center: "middle", end: "end" };
const VERTICAL = { start: "top", center: "center", end: "bottom" };
const POSITIONS = {
  top: (align) => ({ anchor: `top ${HORIZONTAL[align]}`, self: `bottom ${HORIZONTAL[align]}`, offset: [0, 4] }),
  bottom: (align) => ({ anchor: `bottom ${HORIZONTAL[align]}`, self: `top ${HORIZONTAL[align]}`, offset: [0, 4] }),
  left: (align) => ({ anchor: `${VERTICAL[align]} left`, self: `${VERTICAL[align]} right`, offset: [4, 0] }),
  right: (align) => ({ anchor: `${VERTICAL[align]} right`, self: `${VERTICAL[align]} left`, offset: [4, 0] }),
};

// without loopback, NiceGUI sets the value to the list of the event arguments
const isOpen = computed(() => [props.modelValue].flat()[0] === true);

const { proxy } = getCurrentInstance();
const menu = ref(null);
let anchor = null;
let openTimer = null;
let closeTimer = null;
let dismissed = false; // closed with Escape, stays closed until the pointer or the focus leaves the anchor

const card = { parent: inject(PARENT, null), opened: false, cancelClose, scheduleClose, close };
provide(PARENT, card);

function cancelOpen() {
  clearTimeout(openTimer);
  openTimer = null;
}

function cancelClose() {
  clearTimeout(closeTimer);
}

function scheduleClose() {
  cancelClose();
  closeTimer = setTimeout(() => {
    // the keyboard user is still here
    const root = menu.value?.contentEl;
    if (anchor.matches(":focus-visible") || anchor.querySelector(":focus-visible")) return;
    if (root?.querySelector(":focus-visible")) return;
    close();
  }, props.closeDelay * 1000);
}

function close() {
  cancelOpen();
  cancelClose();
  menu.value?.hide();
}

// a card in a card is teleported, so the pointer over it also has to keep the outer ones open
function hold() {
  for (let c = card; c; c = c.parent) c.cancelClose();
}

function requestOpen() {
  hold();
  if (isOpen.value || openTimer || dismissed) return;
  openTimer = setTimeout(open, props.openDelay * 1000);
}

function open() {
  openTimer = null;
  // of nested anchors only the innermost one shows its card
  if ([...cards].some((other) => other.anchor !== anchor && anchor.contains(other.anchor) && other.anchor.matches(":hover"))) return;
  const ancestors = new Set();
  for (let c = card.parent; c; c = c.parent) ancestors.add(c);
  for (const other of cards) if (other !== card && other.opened && !ancestors.has(other)) other.close();
  card.opened = true;
  menu.value?.show();
}

const isWithin = (element) => anchor.contains(element) || Boolean(menu.value?.contentEl?.contains(element));

const anchorEvents = {
  pointerover: (event) => event.pointerType !== "touch" && requestOpen(),
  pointerleave: (event) => {
    if (event.pointerType === "touch") return;
    dismissed = false;
    cancelOpen();
    scheduleClose();
  },
  focusin: (event) => event.target.matches(":focus-visible") && requestOpen(),
  focusout: (event) => {
    if (isWithin(event.relatedTarget)) return;
    dismissed = false;
    cancelOpen();
    scheduleClose();
  },
  keydown: (event) => event.key === "Escape" && cancelOpen(),
};

const contentEvents = {
  onPointerenter: (event) => event.pointerType !== "touch" && hold(),
  onPointerleave: (event) => {
    if (event.pointerType === "touch") return;
    for (let c = card; c; c = c.parent) c.scheduleClose();
  },
  onFocusin: () => hold(),
  onFocusout: (event) => isWithin(event.relatedTarget) || scheduleClose(),
  onEscapeKey: () => (dismissed = true),
};

watch(isOpen, (value) => value || (card.opened = false));

onMounted(() => {
  anchor = proxy.$el.parentElement;
  while (anchor.classList.contains("q-anchor--skip")) anchor = anchor.parentElement; // like QMenu
  for (const [name, handler] of Object.entries(anchorEvents)) anchor.addEventListener(name, handler);
  card.anchor = anchor;
  cards.add(card);
});

onBeforeUnmount(() => {
  cancelOpen();
  cancelClose();
  cards.delete(card);
  for (const [name, handler] of Object.entries(anchorEvents)) anchor?.removeEventListener(name, handler);
});

defineExpose({
  show: (event) => menu.value?.show(event),
  hide: (event) => menu.value?.hide(event),
  toggle: (event) => menu.value?.toggle(event),
  updatePosition: () => menu.value?.updatePosition(),
});
</script>

<template>
  <q-menu
    ref="menu"
    data-slot="hover-card"
    :model-value="isOpen"
    no-parent-event
    no-focus
    no-refocus
    v-bind="{ ...POSITIONS[side](align), ...contentEvents, ...$attrs }"
    transition-show="shadcn-menu"
    transition-hide="shadcn-menu"
    :transition-duration="100"
    class="sk:box-border sk:w-64 sk:rounded-lg sk:bg-popover sk:p-2.5 sk:text-sm sk:text-popover-foreground sk:shadow-md sk:ring-1 sk:ring-foreground/10 sk:outline-none"
  >
    <slot />
  </q-menu>
</template>
