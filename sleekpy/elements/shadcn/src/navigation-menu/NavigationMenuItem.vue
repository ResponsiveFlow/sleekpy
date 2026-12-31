<script setup>
// An item of a ui.navigation_menu: a link or, with content, a button which opens a panel.
// Classes, styles and listeners go on the list item. The panel is a QMenu, opened by hover, click and keys.
import { getCurrentInstance, inject, onBeforeUnmount, ref, watch } from "vue";
import { POPOVER } from "../popover.mjs";
import { NAVIGATION_MENU } from "./NavigationMenu.vue";
import { LINK, useUrl } from "./url.mjs";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  label: String,
  href: String,
  target: String,
  active: Boolean,
  hasPanel: Boolean,
  contentClass: [String, Array, Object],
  contentStyle: [String, Array, Object],
  openDelay: { type: [Number, String], default: 0.2 },
  closeDelay: { type: [Number, String], default: 0.15 },
});

const FOCUSABLE = "a[href], button:not(:disabled), input:not(:disabled), select, textarea, [tabindex]:not([tabindex='-1'])";
const ITEM_CLASS = [
  LINK,
  "sk:m-0 sk:inline-flex sk:h-8 sk:items-center sk:justify-center sk:gap-1 sk:rounded-lg sk:border-0 sk:px-2.5 sk:py-1.5 sk:whitespace-nowrap sk:[font:inherit]",
];

const url = useUrl(props);
const { uid } = getCurrentInstance();
const navigation = inject(NAVIGATION_MENU, null);
const trigger = ref(null);
const menu = ref(null);
const isOpen = ref(false);
let openTimer = null;
let closeTimer = null;
let openedByHover = false;
let dismissed = false; // closed with Escape, stays closed until the pointer leaves
let pendingFocus = false;

function cancelOpen() {
  clearTimeout(openTimer);
  openTimer = null;
}

const cancelClose = () => clearTimeout(closeTimer);

function close() {
  cancelOpen();
  cancelClose();
  isOpen.value = false;
}

function open(byHover = false) {
  cancelOpen();
  cancelClose();
  openedByHover = byHover;
  navigation?.opened(close);
  isOpen.value = true;
}

watch(isOpen, (value) => value || navigation?.closed(close));
watch(
  () => props.hasPanel,
  (value) => value || close(),
);
onBeforeUnmount(() => {
  close();
  navigation?.closed(close);
});

const panel = () => document.querySelector(`[data-navigation-panel="${uid}"]`);
const focusable = () => [...(panel()?.querySelectorAll(FOCUSABLE) ?? [])].filter((e) => e.getClientRects().length);

function scheduleClose() {
  cancelClose();
  closeTimer = setTimeout(() => {
    // the keyboard user is still here
    if (trigger.value?.matches(":focus-visible") || panel()?.querySelector(":focus-visible")) return;
    close();
  }, props.closeDelay * 1000);
}

function onPointerenter(event) {
  if (event.pointerType === "touch") return;
  cancelClose();
  if (!props.hasPanel) navigation?.closeAll();
  else if (isOpen.value || dismissed || openTimer) return;
  else if (navigation?.isWarm()) open(true);
  else openTimer = setTimeout(() => open(true), props.openDelay * 1000);
}

function onPointerleave(event) {
  if (event.pointerType === "touch") return;
  dismissed = false;
  cancelOpen();
  if (isOpen.value) scheduleClose();
}

function onClick() {
  if (!props.hasPanel) return;
  if (isOpen.value && openedByHover) openedByHover = false; // hovering has just opened it, so keep it open
  else if (isOpen.value) close();
  else open();
}

function onKeydown(event) {
  if (event.key === "Escape") cancelOpen();
  if (!props.hasPanel || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === "ArrowDown") {
    if (isOpen.value) focusable()[0]?.focus();
    else {
      pendingFocus = true;
      open();
    }
  } else if (event.key === "Tab" && !event.shiftKey && isOpen.value && focusable().length) {
    focusable()[0].focus(); // the panel is at the end of the page, so Tab would not reach it
  } else return;
  event.preventDefault();
}

function onShow() {
  menu.value?.updatePosition(); // Tailwind may have generated the classes of the content only after it was rendered
  if (pendingFocus) focusable()[0]?.focus();
  pendingFocus = false;
}

// focus moving elsewhere on the page closes the panel
function onFocusout(event) {
  const next = event.relatedTarget;
  if (next && next !== trigger.value && !panel()?.contains(next)) close();
}

function onPanelKeydown(event) {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
  const { key, target } = event;
  const elements = focusable();
  const index = elements.indexOf(target);
  if (key === "Tab") {
    if (event.shiftKey && index === 0) trigger.value.focus();
    else if (!event.shiftKey && index === elements.length - 1) {
      close();
      navigation?.focusNext(trigger.value, 1);
    } else return;
  } else if (target.matches("a, button")) {
    // inputs etc. keep their keys
    if (key === "ArrowDown") elements[index + 1]?.focus();
    else if (key === "ArrowUp") (index > 0 ? elements[index - 1] : trigger.value).focus();
    else if (key === "Home") elements[0].focus();
    else if (key === "End") elements.at(-1).focus();
    else return;
  } else return;
  event.preventDefault();
}

function onEscape() {
  dismissed = true;
  if (panel()?.contains(document.activeElement)) trigger.value.focus();
}

function onPanelClick(event) {
  if (event.target.closest("a[href]")) close();
}
</script>

<template>
  <li v-bind="$attrs" data-slot="navigation-menu-item" class="sk:flex sk:rounded-lg sk:text-sm sk:font-medium">
    <component
      :is="!hasPanel && href ? 'a' : 'button'"
      ref="trigger"
      v-bind="!hasPanel && href ? { href: url, target } : { type: 'button' }"
      :data-slot="hasPanel ? 'navigation-menu-trigger' : 'navigation-menu-link'"
      data-navigation-item
      :aria-expanded="hasPanel ? isOpen : undefined"
      :aria-current="active ? 'page' : undefined"
      :class="[ITEM_CLASS, isOpen || active ? 'sk:bg-muted/50' : 'sk:bg-transparent']"
      @click="onClick"
      @keydown="onKeydown"
      @pointerenter="onPointerenter"
      @pointerleave="onPointerleave"
      @focusout="onFocusout"
    >
      {{ label }}
      <template v-if="hasPanel">
        <svg
          :class="['sk:size-3 sk:transition-transform sk:duration-300', isOpen && 'sk:rotate-180']"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <q-menu
          ref="menu"
          :model-value="isOpen"
          no-parent-event
          no-focus
          no-refocus
          anchor="bottom start"
          self="top start"
          :offset="[0, 8]"
          transition-show="shadcn-menu"
          transition-hide="shadcn-menu"
          :transition-duration="100"
          data-slot="navigation-menu-content"
          :data-navigation-panel="uid"
          :class="[POPOVER, 'sk:box-border sk:font-normal sk:outline-none', contentClass]"
          :style="contentStyle"
          @update:model-value="(value) => value || close()"
          @show="onShow"
          @escape-key="onEscape"
          @pointerenter="cancelClose"
          @pointerleave="onPointerleave"
          @focusout="onFocusout"
          @keydown="onPanelKeydown"
          @click.capture="onPanelClick"
        >
          <slot />
        </q-menu>
      </template>
      <slot v-else />
    </component>
  </li>
</template>
