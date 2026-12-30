<script setup>
// Based on the pagination of shadcn (MIT, see LICENSE-shadcn-vue) with the interface of Quasar's QPagination.
// The computation of the shown page numbers is taken from QPagination (MIT).
// Differences: the buttons wrap into multiple lines if there is not enough space, and `to-fn` renders plain links.
import { computed, getCurrentInstance, nextTick, ref, watch } from "vue";
import Button from "../button/Button.vue";

const props = defineProps({
  modelValue: { type: Number, default: null },
  min: { type: [Number, String], default: 1 },
  max: { type: [Number, String], required: true },
  maxPages: { type: [Number, String], default: 0 },
  boundaryLinks: { type: Boolean, default: null },
  boundaryNumbers: { type: Boolean, default: null },
  directionLinks: { type: Boolean, default: null },
  ellipses: { type: Boolean, default: null },
  disable: Boolean,
  input: Boolean,
  inputStyle: [Array, String, Object],
  inputClass: [Array, String, Object],
  iconPrev: String,
  iconNext: String,
  iconFirst: String,
  iconLast: String,
  toFn: Function,
  color: String,
  textColor: String,
  activeDesign: { type: String, default: "" },
  activeColor: String,
  activeTextColor: String,
  size: String,
  padding: String,
  gutter: String,
  round: Boolean,
  rounded: Boolean,
  flat: Boolean,
  outline: Boolean,
  unelevated: Boolean,
  push: Boolean,

  // props without effect, declared to keep them out of the DOM
  glossy: Boolean,
  ripple: { type: [Boolean, Object], default: null },
  dark: { type: Boolean, default: null },
});
const emit = defineEmits(["update:modelValue"]);

const $q = getCurrentInstance().proxy.$q;
const root = ref(null);

const min = computed(() => parseInt(props.min, 10));
const max = computed(() => parseInt(props.max, 10));
const boundaryLinks = computed(() => props.boundaryLinks ?? props.input);
const boundaryNumbers = computed(() => props.boundaryNumbers ?? !props.input);
const directionLinks = computed(() => props.directionLinks ?? props.input);
const ellipses = computed(() => props.ellipses ?? !props.input);

function set(value) {
  const page = parseInt(value, 10);
  if (props.disable || !Number.isFinite(page)) return;
  const clamped = max.value <= min.value ? min.value : Math.min(max.value, Math.max(min.value, page));
  if (props.modelValue !== clamped) emit("update:modelValue", clamped);
}
const setByOffset = (offset) => set(props.modelValue + offset);
defineExpose({ set, setByOffset });

watch([min, max], () => set(props.modelValue));

// a button loses the focus when it gets disabled (e.g. "next" on the last page), so move it to the current page
watch(
  () => [props.modelValue, props.disable],
  () => {
    if (!root.value?.contains(document.activeElement)) return;
    nextTick(() => {
      const element = document.activeElement;
      if (root.value?.contains(element) && !element.disabled) return;
      root.value?.querySelector('[aria-current="page"]')?.focus();
    });
  },
);

// the page numbers between the boundaries and ellipses, exactly as in QPagination
const range = computed(() => {
  const maxPagesProp = parseInt(props.maxPages, 10);
  const acc = { from: min.value, to: max.value };
  let maxPages = Math.max(maxPagesProp, 1 + (ellipses.value ? 2 : 0) + (boundaryNumbers.value ? 2 : 0));
  if (!maxPagesProp || maxPages >= max.value - min.value + 1) return acc;
  maxPages = 1 + Math.floor(maxPages / 2) * 2;
  acc.from = Math.max(min.value, Math.min(max.value - maxPages + 1, props.modelValue - Math.floor(maxPages / 2)));
  acc.to = Math.min(max.value, acc.from + maxPages - 1);
  if (boundaryNumbers.value) {
    acc.boundaryStart = true;
    acc.from++;
  }
  if (ellipses.value && acc.from > min.value + (boundaryNumbers.value ? 1 : 0)) {
    acc.ellipsisStart = true;
    acc.from++;
  }
  if (boundaryNumbers.value) {
    acc.boundaryEnd = true;
    acc.to--;
  }
  if (ellipses.value && acc.to < max.value - (boundaryNumbers.value ? 1 : 0)) {
    acc.ellipsisEnd = true;
    acc.to--;
  }
  return acc;
});

const formatNumber = (value) => $q.lang.formatNumber?.(String(value)) ?? String(value);

const items = computed(() => {
  const { from, to, boundaryStart, boundaryEnd, ellipsisStart, ellipsisEnd } = range.value;
  const labels = $q.lang.pagination;
  const icons = ["first", "prev", "next", "last"].map(
    (name) => props[`icon${name[0].toUpperCase()}${name.slice(1)}`] || $q.iconSet.pagination[name],
  );
  if ($q.lang.rtl) icons.reverse();

  const atStart = props.modelValue <= min.value;
  const atEnd = props.modelValue >= max.value;
  const link = (key, page, icon, label, disable) => ({ key, page, icon, ariaLabel: label, disable });
  const number = (key, page) => ({
    key,
    page,
    label: formatNumber(page),
    ariaLabel: formatNumber(page),
    active: page === props.modelValue,
  });
  const ellipsis = (key, page) => ({ key, page, icon: "more_horiz", ariaLabel: formatNumber(page) });

  const result = [];
  if (boundaryLinks.value) result.push(link("bls", min.value, icons[0], labels.first, atStart));
  if (directionLinks.value) result.push(link("bdp", props.modelValue - 1, icons[1], labels.prev, atStart));
  if (props.input) {
    result.push({ key: "input", input: true });
  } else {
    if (boundaryStart) result.push(number("bns", min.value));
    if (ellipsisStart) result.push(ellipsis("bes", from - 1));
    for (let page = from; page <= to; page++) result.push(number(`bpg${page}`, page));
    if (ellipsisEnd) result.push(ellipsis("bee", to + 1));
    if (boundaryEnd) result.push(number("bne", max.value));
  }
  if (directionLinks.value) result.push(link("bdn", props.modelValue + 1, icons[2], labels.next, atEnd));
  if (boundaryLinks.value) result.push(link("ble", max.value, icons[3], labels.last, atEnd));
  return result;
});

// without any color from the user the buttons are ghost buttons and the current page is an outline button
const design = computed(() => ["flat", "outline", "push", "unelevated"].find((name) => props[name]) ?? "flat");
const userColor = computed(() => props.activeColor || props.color);

function appearance(active) {
  if (!active) {
    const filled = props.color ? "default" : "secondary";
    const variant = { flat: "ghost", outline: "outline" }[design.value] ?? filled;
    return { variant, color: props.color, textColor: props.textColor };
  }
  const fallback = userColor.value || design.value !== "flat" ? "default" : "outline";
  const variant = { flat: "ghost", outline: "outline", push: "default", unelevated: "default" }[props.activeDesign];
  return {
    variant: variant ?? fallback,
    color: userColor.value,
    textColor: props.activeTextColor || props.textColor,
    class: variant === "ghost" ? "sk:bg-muted" : undefined,
  };
}

// named sizes produce square buttons, CSS sizes like "12px" scale the whole button
const buttonSize = computed(() => {
  if (!props.size) return "icon";
  return ["xs", "sm", "md", "lg", "xl"].includes(props.size) ? `icon-${props.size}` : props.size;
});

// long numbers get a common width, so that the buttons don't move while paging
const numberStyle = computed(() => {
  const digits = String(max.value).length;
  return digits > 2 ? { minWidth: `calc(${digits}ch + 0.75rem)` } : undefined;
});

function linkAttributes(page) {
  if (!props.toFn) return { onClick: () => set(page) };
  const to = props.toFn(page);
  return { href: typeof to === "string" ? to : to?.path };
}

const PADDINGS = { none: 0, xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
const gap = computed(() => (props.gutter in PADDINGS ? `${PADDINGS[props.gutter]}px` : props.gutter));

const newPage = ref("");
const placeholder = computed(() => `${props.modelValue} / ${max.value}`);

function submitInput() {
  set(newPage.value);
  newPage.value = "";
  if ($q.platform.is.mobile) document.activeElement.blur();
}
</script>

<template>
  <nav
    ref="root"
    data-slot="pagination"
    :aria-label="$q.lang.pagination.label"
    :aria-disabled="disable || undefined"
    class="sk:flex sk:max-w-full sk:min-w-0"
  >
    <ul
      data-slot="pagination-content"
      class="sk:m-0 sk:flex sk:min-w-0 sk:list-none sk:flex-wrap sk:items-center sk:gap-0.5 sk:p-0"
      :style="{ gap }"
    >
      <li v-for="item in items" :key="item.key" data-slot="pagination-item" class="sk:flex">
        <input
          v-if="item.input"
          v-model="newPage"
          type="number"
          data-slot="pagination-input"
          :min="min"
          :max="max"
          :placeholder="placeholder"
          :aria-label="$q.lang.pagination.label"
          :disabled="disable"
          :class="[
            'sk:m-0 sk:box-content sk:h-7.5 sk:appearance-none sk:rounded-lg sk:border sk:border-solid sk:border-input',
            'sk:bg-transparent sk:px-1.5 sk:py-0 sk:text-center sk:text-sm sk:text-foreground sk:tabular-nums',
            'sk:outline-none sk:placeholder:text-muted-foreground sk:dark:bg-input/30',
            'sk:[appearance:textfield] sk:[&::-webkit-inner-spin-button]:appearance-none',
            'sk:focus-visible:border-ring sk:focus-visible:ring-3 sk:focus-visible:ring-ring/50',
            'sk:disabled:cursor-not-allowed! sk:disabled:opacity-50!',
            inputClass,
          ]"
          :style="[{ width: `${placeholder.length + 1}ch` }, inputStyle]"
          @keyup.enter="submitInput"
          @blur="submitInput"
        />
        <Button
          v-else
          v-bind="{ ...appearance(item.active), ...linkAttributes(item.page) }"
          :label="item.label"
          :icon="item.icon"
          :size="buttonSize"
          :padding="padding"
          :round="round"
          :rounded="rounded"
          :disable="disable || item.disable"
          :aria-label="item.ariaLabel"
          :aria-current="item.active ? 'page' : undefined"
          :style="item.label ? numberStyle : undefined"
          class="sk:tabular-nums"
        />
      </li>
    </ul>
  </nav>
</template>
