<script setup>
// Based on the message and bubble of shadcn (MIT, see LICENSE-shadcn-vue) in the style "nova"
// with the interface of Quasar's QChatMessage. The class names of QChatMessage are kept for user-defined CSS.
import { Comment, computed, Fragment, useSlots } from "vue";
import { MAX_WIDTH, SURFACE, VARIANTS } from "../bubble/variants.mjs";

const props = defineProps({
  sent: Boolean,
  label: String,
  bgColor: String,
  textColor: String,
  name: String,
  avatar: String,
  text: Array,
  stamp: String,
  size: String,
  labelHtml: Boolean,
  nameHtml: Boolean,
  textHtml: Boolean,
  stampHtml: Boolean,
});
const slots = useSlots();

const op = computed(() => (props.sent ? "sent" : "received"));

const bubbleClasses = computed(() => {
  // "primary" means the primary color of the shadcn theme; other colors come with black text, like in Quasar
  if (props.bgColor === "primary") return VARIANTS.default;
  if (props.bgColor) return `sk:border-transparent sk:text-black bg-${props.bgColor}`;
  return VARIANTS[props.sent ? "default" : "secondary"];
});

const textColorClass = computed(() => {
  if (!props.textColor) return "sk:text-inherit";
  return props.textColor === "primary" ? "sk:text-primary" : `text-${props.textColor}`;
});

function flatten(nodes) {
  return nodes.flatMap((node) => {
    if (node.type === Fragment) return flatten(node.children);
    return node.type === Comment ? [] : [node];
  });
}

// like QChatMessage, each child gets its own bubble
function parts() {
  if (slots.default) return flatten(slots.default());
  return props.text ?? [];
}
</script>

<template>
  <div data-slot="message" :class="`q-message q-message-${op} sk:box-border sk:min-w-0 sk:self-stretch sk:text-sm`">
    <!-- the label looks like a separator marker -->
    <div
      v-if="$slots.label || label !== undefined"
      class="q-message-label sk:mx-0 sk:my-4 sk:flex sk:items-center sk:gap-2 sk:text-sm sk:text-muted-foreground sk:before:mr-1 sk:before:h-px sk:before:flex-1 sk:before:bg-border sk:after:ml-1 sk:after:h-px sk:after:flex-1 sk:after:bg-border"
    >
      <slot v-if="$slots.label" name="label" />
      <span v-else-if="labelHtml" v-html="label" />
      <span v-else>{{ label }}</span>
    </div>
    <div :class="['q-message-container row no-wrap sk:items-end sk:gap-2', sent && 'sk:flex-row-reverse']">
      <!-- the avatar stands next to the last bubble, above the line of the stamp -->
      <div
        v-if="$slots.avatar || avatar !== undefined"
        data-slot="message-avatar"
        :class="['sk:flex sk:shrink-0', ($slots.stamp || stamp) && 'sk:mb-6']"
      >
        <slot v-if="$slots.avatar" name="avatar" />
        <img
          v-else
          :class="`q-message-avatar q-message-avatar--${op} sk:m-0 sk:size-8 sk:min-w-8 sk:rounded-full sk:bg-muted sk:object-cover`"
          :src="avatar"
          aria-hidden="true"
        />
      </div>
      <div
        data-slot="message-content"
        :class="[
          'sk:flex sk:min-w-0 sk:flex-col sk:gap-2',
          size !== undefined ? `col-${size}` : 'sk:flex-1',
          sent ? 'sk:items-end' : 'sk:items-start',
        ]"
      >
        <div
          v-if="$slots.name || name !== undefined"
          :class="`q-message-name q-message-name--${op} sk:max-w-full sk:px-3 sk:text-xs sk:font-medium sk:text-muted-foreground`"
        >
          <slot v-if="$slots.name" name="name" />
          <span v-else-if="nameHtml" v-html="name" />
          <template v-else>{{ name }}</template>
        </div>
        <div
          v-for="(part, index) in parts()"
          :key="index"
          data-slot="message-bubble"
          :class="[
            `q-message-text q-message-text--${op} sk:m-0 sk:min-h-0 sk:before:hidden`,
            SURFACE,
            // with a size, the bubbles fill the column
            size !== undefined ? 'sk:w-full' : ['sk:w-fit', MAX_WIDTH],
            bubbleClasses,
          ]"
        >
          <div :class="`q-message-text-content q-message-text-content--${op} ${textColorClass}`">
            <component :is="part" v-if="typeof part === 'object'" />
            <div v-else-if="textHtml" v-html="part" />
            <div v-else>{{ part }}</div>
          </div>
        </div>
        <div
          v-if="$slots.stamp || stamp"
          class="q-message-stamp sk:m-0 sk:block sk:max-w-full sk:px-3 sk:text-xs sk:font-medium sk:text-muted-foreground sk:opacity-100"
        >
          <slot v-if="$slots.stamp" name="stamp" />
          <span v-else-if="stampHtml" v-html="stamp" />
          <template v-else>{{ stamp }}</template>
        </div>
      </div>
    </div>
  </div>
</template>
