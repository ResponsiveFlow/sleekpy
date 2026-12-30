<script>
export const NAVIGATION_MENU = Symbol("navigation-menu");
const WARM = 300; // ms in which the next panel opens without delay
</script>

<script setup>
// The navigation menu of shadcn-vue (MIT, see LICENSE-shadcn-vue), with one panel per item.
import { provide, ref } from "vue";

const list = ref(null);
const closers = new Set(); // of the open panels
let closedAt = -Infinity;

provide(NAVIGATION_MENU, {
  isWarm: () => closers.size > 0 || performance.now() - closedAt < WARM,
  opened(close) {
    closeAll();
    closers.add(close);
  },
  closed(close) {
    if (closers.delete(close)) closedAt = performance.now();
  },
  closeAll,
  focusNext: (element, step) => items()[items().indexOf(element) + step]?.focus(),
});

function closeAll() {
  [...closers].forEach((close) => close());
}

function items() {
  return [...list.value.querySelectorAll("[data-navigation-item]")];
}

// the arrow keys move between the items of the bar
function onKeydown(event) {
  const elements = items();
  const index = elements.indexOf(event.target);
  if (index < 0 || event.ctrlKey || event.metaKey || event.altKey) return;
  const isRtl = getComputedStyle(event.target).direction === "rtl";
  if (event.key === (isRtl ? "ArrowLeft" : "ArrowRight")) elements[(index + 1) % elements.length].focus();
  else if (event.key === (isRtl ? "ArrowRight" : "ArrowLeft")) elements.at(index - 1).focus();
  else if (event.key === "Home") elements[0].focus();
  else if (event.key === "End") elements.at(-1).focus();
  else return;
  event.preventDefault();
}
</script>

<template>
  <nav data-slot="navigation-menu" class="sk:flex sk:gap-0 sk:text-foreground">
    <ul
      ref="list"
      data-slot="navigation-menu-list"
      class="sk:m-0 sk:flex sk:list-none sk:flex-wrap sk:items-center sk:p-0 sk:[gap:inherit]"
      @keydown="onKeydown"
    >
      <slot />
    </ul>
  </nav>
</template>
