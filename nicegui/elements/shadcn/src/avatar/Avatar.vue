<script setup>
// Based on the avatar of shadcn (MIT, see LICENSE-shadcn-vue) in the style "nova" with the interface of Quasar's QAvatar.
// The DOM and the classes of QAvatar are kept: the font size of the root is the size of the avatar,
// only the content is clipped (so that badges can stick out), and user-defined CSS keeps working.
import { computed, useAttrs } from "vue";

const props = defineProps({
  size: String,
  fontSize: String,
  color: String,
  textColor: String,
  icon: String,
  square: Boolean,
  rounded: Boolean,
});
const attrs = useAttrs();

const SIZES = { xs: "20px", sm: "24px", md: "32px", lg: "40px", xl: "48px" };

// Tailwind and CSS colors arrive as a class or style instead of the color prop
const hasCustomBackground = computed(
  () =>
    [attrs.class].flat(Infinity).some((name) => /(^|\s)bg-/.test(name)) ||
    Object.keys(attrs.style ?? {}).some((name) => name.startsWith("background")),
);

const colorClasses = computed(() => {
  const textColor = props.textColor ? `text-${props.textColor}` : "";
  // "primary" means the primary color of the shadcn theme, whose text color needs to contrast with it
  if (props.color === "primary") return ["sk:bg-primary", textColor || "sk:text-primary-foreground"];
  // other colors keep the text color of the surroundings (like Quasar), which is readable on light colors
  if (props.color) return [`bg-${props.color}`, textColor];
  if (hasCustomBackground.value) return [textColor];
  return ["sk:bg-muted", textColor || "sk:text-muted-foreground"];
});
</script>

<template>
  <div
    data-slot="avatar"
    :class="[
      'q-avatar sk:isolate sk:shrink-0 sk:select-none',
      square ? 'q-avatar--square sk:rounded-none' : rounded ? 'sk:rounded-lg' : 'sk:rounded-full',
      // the subtle ring which separates the avatar from the background; without isolating the root,
      // its blend mode would affect the whole page, and Chrome would draw text above the blurred backdrop of dialogs
      'sk:after:pointer-events-none sk:after:absolute sk:after:inset-0 sk:after:box-border sk:after:rounded-[inherit]',
      'sk:after:border sk:after:border-border sk:after:mix-blend-darken sk:dark:after:mix-blend-lighten',
      colorClasses,
    ]"
    :style="size && { fontSize: SIZES[size] ?? size }"
  >
    <div
      :class="[
        'q-avatar__content row flex-center overflow-hidden sk:leading-none',
        // 14px initials and 16px icons in the default size
        !fontSize && 'sk:text-[0.4375em] sk:[&>.q-icon]:text-[1.1428em]',
      ]"
      :style="{ fontSize }"
    >
      <q-icon v-if="icon !== undefined" :name="icon" /><slot />
    </div>
  </div>
</template>
