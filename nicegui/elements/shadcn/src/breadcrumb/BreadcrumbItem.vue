<script setup>
// A link, a button (click listener or menu) or, without any of these, the current page.
// Classes and styles go on the list item, click listeners and attributes of the control on the control.
import { computed, inject, onMounted, ref, useAttrs } from "vue";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  label: String,
  icon: String,
  href: String,
  hasMenu: Boolean,
});
const attrs = useAttrs();
const separator = inject("breadcrumbSeparator", ref("chevron_right"));
const isIcon = computed(() => /^[a-z0-9_]{2,}$/.test(separator.value));

const forControl = (name) => /^(onClick|aria-|target$|rel$|download$|tabindex$)/.test(name);
const split = (keep) => Object.fromEntries(Object.entries(attrs).filter(([name]) => forControl(name) === keep));

// as in link.js: window.path_prefix is only set after the app has been mounted
const prefix = ref("");
onMounted(() => setTimeout(() => (prefix.value = window.path_prefix ?? "")));
const url = computed(() => (props.href?.startsWith("/") ? prefix.value : "") + props.href);

// a function, because attrs are not reactive
function control() {
  if (props.href !== undefined) return { is: "a", attrs: { href: url.value } };
  if (props.hasMenu || Object.keys(attrs).some((name) => name.startsWith("onClick"))) {
    const menu = props.hasMenu ? { "aria-haspopup": "menu", "aria-label": props.label ? undefined : "More" } : {};
    return { is: "button", attrs: { type: "button", ...menu } };
  }
  return { is: "span", attrs: { role: "link", "aria-disabled": "true", "aria-current": "page" } };
}
</script>

<template>
  <li
    data-slot="breadcrumb-item"
    v-bind="split(false)"
    :class="['sk:inline-flex sk:items-center sk:gap-1.5', control().is === 'span' && 'sk:text-foreground']"
  >
    <span data-slot="breadcrumb-separator" aria-hidden="true" class="sk:text-muted-foreground">
      <q-icon v-if="isIcon" :name="separator" class="sk:text-[14px] sk:rtl:-scale-x-100" />
      <template v-else>{{ separator }}</template>
    </span>
    <component
      v-bind="{ ...control().attrs, ...split(true) }"
      :is="control().is"
      :data-slot="control().is === 'span' ? 'breadcrumb-page' : 'breadcrumb-link'"
      :class="[
        'sk:m-0 sk:inline-flex sk:items-center sk:gap-1 sk:border-0 sk:bg-transparent sk:p-0 sk:no-underline',
        'sk:[font:inherit] sk:text-inherit',
        control().is !== 'span' &&
          'sk:cursor-pointer sk:rounded-sm sk:outline-none sk:transition-colors sk:hover:text-foreground sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50',
      ]"
    >
      <q-icon v-if="icon" :name="icon" class="sk:text-base" aria-hidden="true" />
      <span v-if="label">{{ label }}</span>
      <slot />
    </component>
  </li>
</template>
