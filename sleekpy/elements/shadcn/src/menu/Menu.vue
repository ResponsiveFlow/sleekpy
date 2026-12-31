<script setup>
// Quasar's QMenu in the look of the dropdown menu of shadcn-vue (MIT, see LICENSE-shadcn-vue), see also style.css.
// All attributes are passed to the QMenu, which finds its anchor through the parent of its DOM node.
import { computed, getCurrentInstance, mergeProps, nextTick, provide, ref, useAttrs } from "vue";
import { POPOVER } from "../popover.mjs";

defineOptions({ inheritAttrs: false });

const ITEM = ".q-item--clickable";
const TABBABLE = "a[href], button, input, select, textarea, [tabindex='0']";

const attrs = useAttrs();
const { proxy } = getCurrentInstance();
const menu = ref(null);
const role = ref();
provide("_q_li_", role); // QItem derives its own role from the role provided by the surrounding list

const isSet = (...names) => names.some((name) => ![undefined, null, false].includes(attrs[name]));
const menuProps = computed(() =>
  mergeProps(
    {
      role: role.value,
      // keep a distance to the anchor, unless the user takes care of the position
      offset: isSet("anchor", "self", "cover", "touch-position", "touchPosition") ? undefined : [0, 4],
      transitionShow: "shadcn-menu",
      transitionHide: "shadcn-menu",
      transitionDuration: 100,
      class: POPOVER,
      "data-slot": "popover",
      "data-menu": "",
      onBeforeShow: updateRole,
      onKeydown,
      onPointermove,
    },
    attrs,
  ),
);

async function updateRole() {
  await nextTick();
  // role="menu" is only valid if the menu contains nothing but items
  const controls = [...(menu.value?.contentEl?.querySelectorAll(TABBABLE) ?? [])];
  role.value = controls.length && controls.every((element) => element.matches(ITEM)) ? "menu" : undefined;
}

function onKeydown(event) {
  const { currentTarget: root, target, key } = event;
  // leave the keys to inputs, sliders, calendars etc.
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
  if (target !== root && !target.matches(ITEM)) return;

  const isRtl = getComputedStyle(root).direction === "rtl";
  const items = [...root.querySelectorAll(ITEM)].filter((item) => item.getClientRects().length);
  const index = items.indexOf(target);
  if (key === "ArrowDown") items[index + 1]?.focus();
  else if (key === "ArrowUp") items.at(index < 0 ? -1 : Math.max(index - 1, 0))?.focus();
  else if (key === "Home") items[0]?.focus();
  else if (key === "End") items.at(-1)?.focus();
  else if (key === (isRtl ? "ArrowLeft" : "ArrowRight") && target.ariaExpanded === "false") target.click();
  else if (key === (isRtl ? "ArrowRight" : "ArrowLeft") && isSubmenu()) menu.value.hide(event);
  else return;
  if (items.length) event.preventDefault();
}

function isSubmenu() {
  return Boolean(proxy.$el.parentElement?.closest('[data-slot="popover"]'));
}

// let the focus follow the mouse, so that there is only one highlighted item, but don't take it away from an input
function onPointermove(event) {
  const active = document.activeElement;
  const item = event.target.closest(ITEM);
  if (!item || item === active || event.pointerType === "touch") return;
  if (active === event.currentTarget || (event.currentTarget.contains(active) && active.matches(ITEM))) {
    item.focus({ preventScroll: true });
  }
}

defineExpose({
  show: (event) => menu.value?.show(event),
  hide: (event) => menu.value?.hide(event),
  toggle: (event) => menu.value?.toggle(event),
  focus: () => menu.value?.focus(),
  updatePosition: () => menu.value?.updatePosition(),
});
</script>

<template>
  <q-menu ref="menu" v-bind="menuProps">
    <slot />
  </q-menu>
</template>
