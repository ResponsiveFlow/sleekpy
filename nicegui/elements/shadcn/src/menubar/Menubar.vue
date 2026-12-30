<script>
export const MENUBAR = Symbol("menubar");
</script>

<script setup>
// The menubar of shadcn-vue (MIT, see LICENSE-shadcn-vue). Its menus register here to know their neighbours.
import { computed, provide, shallowReactive, shallowRef } from "vue";

const menus = shallowReactive(new Set());
const current = shallowRef(null); // the menu whose trigger can be reached with the Tab key
let request = 0;

function ordered() {
  return [...menus]
    .filter((menu) => !menu.isDisabled())
    .sort((a, b) => (a.element().compareDocumentPosition(b.element()) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
}

const tabStop = computed(() => {
  const menu = current.value;
  return menu && menus.has(menu) && !menu.isDisabled() ? menu : ordered()[0];
});

provide(MENUBAR, {
  menus,
  current,
  tabStop,
  ordered,
  // only the latest of several quick requests to open a menu counts
  nextRequest: () => ++request,
  isLatest: (ticket) => ticket === request,
  anyOpen: () => [...menus].some((menu) => menu.isOpen()),
  closeOthers(except) {
    const open = [...menus].filter((menu) => menu !== except && menu.isOpen());
    open.forEach((menu) => menu.close());
    return open.length > 0;
  },
});
</script>

<template>
  <div
    role="menubar"
    data-slot="menubar"
    class="sk:box-border sk:flex sk:min-h-8 sk:items-center sk:gap-0.5 sk:rounded-lg sk:border sk:border-solid sk:border-border sk:bg-background sk:p-[3px] sk:text-foreground"
  >
    <slot />
  </div>
</template>
