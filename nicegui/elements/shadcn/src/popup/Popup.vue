<script setup>
// Quasar's QPopupProxy with the look of shadcn's popover, see style.css.
// All attributes are passed on, the proxy finds its anchor through the parent of its DOM node.
import { computed, mergeProps, normalizeClass, ref, useAttrs } from "vue";

defineOptions({ inheritAttrs: false });

const attrs = useAttrs();
const popup = ref(null);
const isDialog = () => popup.value?.currentComponent.type === "dialog";

// 4px between the popup and its anchor, in the direction in which they are placed
const offset = computed(() => {
  const isSet = (name) => ![undefined, null, false].includes(attrs[name]);
  if (isSet("cover") || isSet("touch-position")) return undefined;
  const [anchorY, anchorX] = (attrs.anchor || "bottom start").split(" ");
  const [selfY, selfX] = (attrs.self || "top start").split(" ");
  if (anchorY !== selfY) return [0, 4];
  return anchorX !== selfX ? [4, 0] : undefined;
});

const popupProps = computed(() => {
  const transition = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "fade" : "shadcn-menu";
  const props = mergeProps(
    {
      role: "dialog", // lets the menu set aria-expanded and aria-haspopup on a button as its anchor
      offset: offset.value,
      transitionShow: transition,
      transitionHide: transition,
      transitionDuration: 100,
      "data-slot": "popup",
      onBeforeShow: () => setAnchorAria(true),
      onBeforeHide: () => setAnchorAria(false),
    },
    attrs,
  );
  // the root of a dialog covers the whole screen, so classes and style belong to the content instead
  if (isDialog()) {
    props.class = normalizeClass(attrs.class).split(" ").includes("hidden") ? "hidden" : undefined;
    props.style = undefined;
  }
  return props;
});

// the dialog on small screens doesn't know about the anchor, so tell it here
function setAnchorAria(expanded) {
  const anchor = popup.value?.$el.parentElement;
  if (!isDialog() || !anchor?.matches("button, a[href]")) return;
  anchor.setAttribute("aria-haspopup", "dialog");
  anchor.setAttribute("aria-expanded", expanded);
}

defineExpose({
  show: (event) => popup.value?.show(event),
  hide: (event) => popup.value?.hide(event),
  toggle: (event) => popup.value?.toggle(event),
});
</script>

<template>
  <q-popup-proxy ref="popup" v-bind="popupProps">
    <div v-if="isDialog()" data-slot="popup-content" :class="attrs.class" :style="attrs.style">
      <slot />
    </div>
    <slot v-else />
  </q-popup-proxy>
</template>
