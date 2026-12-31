<script setup>
// shadcn has no banner, so this one follows the look of its other components in the style "nova".
import { computed, onBeforeUnmount, onMounted, onUpdated, ref, resolveComponent, useTemplateRef, watch } from "vue";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  text: String,
  variant: String,
  position: String, // "top", "bottom", "left", "right" or undefined
  sticky: Boolean, // only for "top" and "bottom"
  icon: String,
  closable: Boolean,
  remember: [String, Number], // "session" or a number of days
});
const emit = defineEmits(["close", "remembered"]);

const VARIANTS = {
  default: "sk:bg-primary sk:text-primary-foreground",
  secondary: "sk:bg-muted sk:text-foreground",
  outline: "sk:border-0 sk:border-solid sk:border-border sk:bg-background sk:text-foreground",
};

// the border faces the page
const BORDERS = { bottom: "sk:border-t", left: "sk:border-r", right: "sk:border-l" };
const vertical = computed(() => props.position === "left" || props.position === "right");

// at the left and right the banner is always fixed, because the page doesn't scroll sideways
const fixed = computed(() => vertical.value || (!!props.position && props.sticky));
const atPageEdge = computed(() => !!props.position && !fixed.value);

// Quasar places a fixed banner between the header, footer and drawers of the layout
const QPageSticky = resolveComponent("q-page-sticky");
// a banner at the side fits between those at the top and bottom, so that none covers the button of another
const SIDE_STYLE = {
  marginTop: "var(--sleekpy-banner-top, 0px)",
  marginBottom: "var(--sleekpy-banner-bottom, 0px)",
  height: "calc(100% - var(--sleekpy-banner-top, 0px) - var(--sleekpy-banner-bottom, 0px))",
};
const InPlace = (_, { slots }) => slots.default();

// the page makes room for the banner, also when it wraps or is hidden
const bar = useTemplateRef("bar");
let page = null;
let padding = null;
let variable = null;
let observer = null;
function release() {
  observer?.disconnect();
  page?.style.removeProperty(padding);
  page?.style.removeProperty(variable);
  observer = page = null;
}
function reserve() {
  release();
  page = props.position ? bar.value.closest(".q-page") : null;
  if (!page) return;
  padding = `padding-${props.position}`;
  variable = `--sleekpy-banner-${props.position}`;
  if (atPageEdge.value) page.style.position = "relative";
  observer = new ResizeObserver(() => {
    const size = vertical.value ? bar.value.offsetWidth : bar.value.offsetHeight;
    page.style.setProperty(padding, `${size}px`);
    if (fixed.value) page.style.setProperty(variable, `${size}px`);
  });
  observer.observe(bar.value);
}
watch(() => [props.position, props.sticky], reserve, { flush: "post" });
onBeforeUnmount(release);

// The browser stores when a banner was closed. Its text is part of the key, so that other news are shown again.
const away = ref(false);
const storageKey = () => `sleekpy-banner:${props.text || bar.value.textContent.trim()}`;
const storage = () => (props.remember === "session" ? sessionStorage : localStorage);
function wasClosed() {
  if (!props.remember) return false;
  try {
    const closedAt = Number(storage().getItem(storageKey()));
    return closedAt > 0 && (props.remember === "session" || Date.now() - closedAt < props.remember * 86400000);
  } catch {
    return false; // the browser blocks the storage
  }
}
function close() {
  if (props.remember) {
    try {
      storage().setItem(storageKey(), Date.now());
    } catch {
      // the browser blocks the storage, so the banner is back on the next visit
    }
  }
  emit("close");
}
onMounted(() => {
  away.value = wasClosed();
  if (away.value) emit("remembered");
  reserve();
});
// from here on, Python decides about the visibility
onUpdated(() => {
  if (bar.value.classList.contains("hidden")) away.value = false;
});
</script>

<template>
  <component
    :is="fixed ? QPageSticky : InPlace"
    :position="position"
    :expand="fixed"
    :class="fixed && 'sk:z-10'"
  >
    <div
      v-show="!away"
      ref="bar"
      v-bind="$attrs"
      data-slot="banner"
      :style="vertical && SIDE_STYLE"
      :data-variant="variant in VARIANTS ? variant : 'default'"
      :class="[
        atPageEdge ? ['sk:absolute sk:inset-x-0', position === 'top' ? 'sk:top-0' : 'sk:bottom-0'] : 'sk:relative',
        'sk:box-border sk:flex sk:items-center sk:justify-center sk:py-2 sk:text-sm',
        vertical ? 'sk:min-w-10 sk:[writing-mode:vertical-rl]' : 'sk:min-h-10 sk:w-full',
        // the text stays centered next to the button
        closable ? 'sk:px-12' : 'sk:px-4', // along the text, i.e. above and below it if it is vertical
        VARIANTS[variant] ?? VARIANTS.default,
        variant === 'outline' && (BORDERS[position] ?? 'sk:border-b'),
      ]"
    >
      <div
        data-slot="banner-content"
        :class="position === 'left' && 'sk:rotate-180'"
        class="q-anchor--skip sk:flex sk:min-w-0 sk:flex-wrap sk:items-center sk:justify-center sk:gap-x-2 sk:gap-y-1 sk:text-center sk:[&>a]:font-medium sk:[&>a]:text-inherit sk:[&>a]:underline sk:[&>a]:underline-offset-4"
      >
        <span v-if="icon" data-slot="banner-icon" aria-hidden="true" class="sk:flex sk:size-4 sk:shrink-0">
          <q-icon :name="icon" size="1rem" />
        </span>
        <span v-if="text" data-slot="banner-text" class="sk:min-w-0 sk:whitespace-pre-wrap sk:wrap-anywhere">{{ text }}</span>
        <slot />
      </div>
      <button
        v-if="closable"
        type="button"
        aria-label="Close"
        data-slot="banner-close"
        :class="vertical ? 'sk:top-2 sk:right-1.5' : 'sk:top-1.5 sk:right-2'"
        class="sk:absolute sk:m-0 sk:flex sk:size-7 sk:cursor-pointer sk:items-center sk:justify-center sk:rounded-md sk:border-0 sk:bg-transparent sk:p-0 sk:text-inherit sk:opacity-70 sk:outline-none sk:hover:opacity-100 sk:focus-visible:opacity-100 sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50"
        @click="close"
      >
        <svg
          class="sk:size-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </div>
  </component>
</template>
