<script setup>
// A trigger of a ui.menubar together with its menu (Menu.vue).
// Classes, styles and click listeners go on the trigger, the props and events of QMenu on the menu.
import { computed, getCurrentInstance, inject, nextTick, onBeforeUnmount, onMounted, ref, useAttrs, watch } from "vue";
import Menu from "../menu/Menu.vue";
import { MENUBAR } from "./Menubar.vue";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  modelValue: { type: [Boolean, Array], default: false },
  label: String,
  disable: Boolean,
  contentClass: [String, Array, Object],
  contentStyle: [String, Array, Object],
});
const emit = defineEmits(["update:modelValue"]);

const ITEM = ".q-item--clickable";
const MENU_LISTENERS = /^on(Show|Hide|BeforeShow|BeforeHide|EscapeKey)/;

const attrs = useAttrs();
const { uid } = getCurrentInstance();
const bar = inject(MENUBAR, null);
const button = ref(null);

// without loopback, SleekPy sets the value to the list of the event arguments
const value = () => [props.modelValue].flat()[0] === true;
const isOpen = ref(value());
watch(
  () => props.modelValue,
  () => (isOpen.value = value()),
);

let pendingFocus = null; // the item which gets the focus when the menu is shown: "first" or "last"
let openedByHover = false;
let pressed = null;

function setOpen(open) {
  if (isOpen.value === open) return;
  isOpen.value = open;
  if (!open) openedByHover = false;
  emit("update:modelValue", open);
}

async function open(target = null) {
  if (props.disable) return;
  const ticket = bar?.nextRequest();
  if (bar?.closeOthers(me)) {
    await nextTick(); // the other menu returns the focus to its trigger first
    if (!bar.isLatest(ticket)) return;
  }
  button.value.focus({ preventScroll: true }); // Escape returns the focus to the element which has it now
  pendingFocus = target;
  if (isOpen.value) focusItem();
  else setOpen(true);
}

const content = () => document.querySelector(`[data-menubar-content="${uid}"]`);

function focusItem() {
  const items = [...(content()?.querySelectorAll(ITEM) ?? [])].filter((item) => item.getClientRects().length);
  if (pendingFocus) items.at(pendingFocus === "last" ? -1 : 0)?.focus();
  pendingFocus = null;
}

function onShow() {
  // don't move the focus if the user has already done so
  if (document.activeElement === content()) focusItem();
  pendingFocus = null;
}

// selecting an item of a sub-menu with the keyboard leaves the focus nowhere
function onHide(event) {
  if (event?.qKeyEvent && document.activeElement === document.body) button.value?.focus({ preventScroll: true });
}

const me = {
  element: () => button.value,
  isDisabled: () => props.disable,
  isOpen: () => isOpen.value,
  focus: () => button.value.focus(),
  open,
  close: () => setOpen(false),
};

watch(isOpen, (open) => open && bar?.closeOthers(me));
watch(
  () => props.disable,
  (disable) => disable && setOpen(false),
);
onMounted(() => bar?.menus.add(me));
onBeforeUnmount(() => bar?.menus.delete(me));

const tabindex = computed(() => (!bar || bar.tabStop.value === me ? 0 : -1));

function onClick() {
  if (isOpen.value && openedByHover) openedByHover = false; // the menu was opened by moving here, so keep it open
  else if (isOpen.value) setOpen(false);
  else open();
}

function onPointerenter(event) {
  if (event.pointerType === "touch" || props.disable || isOpen.value || !bar?.anyOpen()) return;
  openedByHover = true;
  open();
}

function step(key, element) {
  const direction = key === "ArrowRight" ? 1 : key === "ArrowLeft" ? -1 : 0;
  return getComputedStyle(element).direction === "rtl" ? -direction : direction;
}

function neighbour(direction) {
  const menus = bar?.ordered() ?? [];
  const other = menus[(menus.indexOf(me) + direction + menus.length) % menus.length];
  return other === me ? undefined : other;
}

function onKeydown(event) {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const { key } = event;
  const direction = step(key, event.currentTarget);
  if (direction || key === "Home" || key === "End") {
    const wasOpen = bar?.anyOpen();
    const other = direction ? neighbour(direction) : bar?.ordered().at(key === "Home" ? 0 : -1);
    if (wasOpen) other?.open("first");
    else other?.focus();
  } else if (key === "ArrowDown" || key === "ArrowUp") {
    open(key === "ArrowDown" ? "first" : "last");
  } else if (key === "Enter" || key === " ") {
    pressed = key; // react on keyup, because QItem would take the keyup as a click on the focused item
  } else return;
  event.preventDefault();
}

function onKeyup(event) {
  if (event.key !== pressed) return;
  pressed = null;
  event.preventDefault();
  if (isOpen.value) setOpen(false);
  else open("first");
}

function onMenuKeydown(event) {
  const { currentTarget: root, target, key } = event;
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
  if (target !== root && !target.matches(ITEM)) return;
  const direction = step(key, root);
  if (!direction) return;
  event.preventDefault();
  neighbour(direction)?.open("first");
}

const toButton = (name) => /^(class$|style$|id$|title$|data-|aria-|on)/.test(name) && !MENU_LISTENERS.test(name);
// functions, because attrs are not reactive
const split = (keep) => Object.fromEntries(Object.entries(attrs).filter(([name]) => toButton(name) === keep));
const menuAttrs = () => ({
  anchor: "bottom start",
  self: "top start",
  offset: [4, 8],
  ...split(false),
  class: props.contentClass,
  style: props.contentStyle,
});
</script>

<template>
  <button
    ref="button"
    v-bind="split(true)"
    type="button"
    role="menuitem"
    data-slot="menubar-trigger"
    aria-haspopup="menu"
    :aria-expanded="isOpen"
    :tabindex="tabindex"
    :disabled="disable || undefined"
    class="sk:m-0 sk:inline-flex sk:cursor-pointer sk:items-center sk:rounded-md sk:border-0 sk:bg-transparent sk:px-1.5 sk:py-0.5 sk:text-sm sk:leading-5 sk:font-medium sk:text-inherit sk:outline-none sk:select-none sk:[font-family:inherit] sk:hover:bg-muted sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50 sk:aria-expanded:bg-muted sk:disabled:pointer-events-none sk:disabled:opacity-50"
    @click="onClick"
    @pointerenter="onPointerenter"
    @keydown="onKeydown"
    @keyup="onKeyup"
    @focus="bar && (bar.current.value = me)"
  >
    {{ label }}
    <Menu
      v-bind="menuAttrs()"
      :model-value="isOpen"
      no-parent-event
      :data-menubar-content="uid"
      @update:model-value="setOpen"
      @keydown="onMenuKeydown"
      @show="onShow"
      @hide="onHide"
    >
      <slot />
    </Menu>
  </button>
</template>
