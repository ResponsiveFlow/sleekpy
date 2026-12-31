<script setup>
// Based on the select and combobox of shadcn-vue (MIT, see LICENSE-shadcn-vue) with the interface of Quasar's QSelect.
// The popup is a QMenu, so that it cooperates with Quasar's dialogs and menus.
import { computed, nextTick, onMounted, ref, useAttrs, useId, useSlots, watch } from "vue";
import Field from "../field/Field.vue";
import { fieldProps, ignoredProps, pickFieldProps } from "../field/props.mjs";
import { POPOVER } from "../popover.mjs";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  ...fieldProps,
  ...ignoredProps,
  modelValue: { default: null },
  options: { type: Array, default: () => [] },
  multiple: Boolean,
  useChips: Boolean,
  clearable: Boolean,
  readonly: Boolean,
  autofocus: Boolean,
  displayValue: [String, Number],
  placeholder: String,
  for: String,
  name: String,
  tabindex: { type: [String, Number], default: 0 },
  popupContentClass: [String, Array, Object],
  popupContentStyle: [String, Array, Object],
  hideDropdownIcon: Boolean,
  dropdownIcon: String,
  hideSelected: Boolean,

  // with an input field the options are filtered while typing
  useInput: Boolean,
  newValueMode: String, // "add", "add-unique" or "toggle"
  inputClass: [String, Array, Object],
  inputStyle: [String, Array, Object],

  // props without effect, declared to keep them out of the DOM
  optionsDense: Boolean,
  optionsDark: { type: Boolean, default: null },
  optionsCover: Boolean,
  menuShrink: Boolean,
  fillInput: Boolean,
  inputDebounce: [String, Number],
});
const emit = defineEmits(["update:modelValue", "popup-show", "popup-hide", "clear", "filter", "input-value"]);

const attrs = useAttrs();
const controlAttrs = computed(() => {
  const { class: _class, style: _style, ...rest } = attrs;
  return rest;
});

const control = ref(null);
const list = ref(null);
const isOpen = ref(false);
const setControl = (element) => (control.value = element);
const activeIndex = ref(-1);
const fallbackId = useId();
// the default slot contains the popup as well, so it can't be passed on like the others
const slots = useSlots();
const fieldSlots = computed(() => Object.keys(slots).filter((name) => name !== "default"));
const controlId = computed(() => props.for || fallbackId);
const listId = useId();

const valueOf = (option) => (option !== null && typeof option === "object" ? option.value : option);
const labelOf = (option) => String((option !== null && typeof option === "object" ? option.label : option) ?? "");
const isDisabled = (option) => Boolean(option?.disable);

const selection = computed(() => {
  if (props.multiple) return Array.isArray(props.modelValue) ? props.modelValue : [];
  return props.modelValue === null || props.modelValue === undefined ? [] : [props.modelValue];
});
const selectedValues = computed(() => new Set(selection.value.map(valueOf)));
const text = computed(() => String(props.displayValue ?? selection.value.map(labelOf).join(", ")));
const isInteractive = computed(() => !props.disable && !props.readonly);

// What the user has typed, or null while the input shows the selection. It is never filled for multiple options,
// because these are shown in front of the input.
const query = ref(null);
const restingText = computed(() => (props.multiple ? "" : text.value));
const visibleOptions = computed(() => {
  const needle = query.value?.toLocaleLowerCase();
  if (!needle) return props.options;
  return props.options.filter((option) => labelOf(option).toLocaleLowerCase().includes(needle));
});
// there is nothing to say about missing options if the text can become a new one
const isPopupShown = computed(
  () => isOpen.value && (visibleOptions.value.length > 0 || (props.useInput && !props.newValueMode)),
);

function open() {
  if (!isInteractive.value || isOpen.value || !(props.options.length || props.useInput)) return;
  activeIndex.value = visibleOptions.value.findIndex((option) => selectedValues.value.has(valueOf(option)));
  isOpen.value = true;
}

function close() {
  isOpen.value = false;
}

watch(isPopupShown, (value) => emit(value ? "popup-show" : "popup-hide"));
watch([isPopupShown, activeIndex], async () => {
  await nextTick();
  if (isPopupShown.value) list.value?.children[activeIndex.value]?.scrollIntoView({ block: "nearest" });
});
watch(
  () => props.options.length,
  (length) => {
    if (!length && !props.useInput) close();
  },
);
watch(
  () => visibleOptions.value.map(labelOf).join("\n"),
  () => {
    if (query.value) highlightMatch();
    else if (activeIndex.value >= visibleOptions.value.length) activeIndex.value = -1;
  },
);

function highlightMatch() {
  activeIndex.value = -1;
  if (!props.newValueMode) move(0, 1); // otherwise Enter adds the text, even if it is a part of an option
}

function onInput(event) {
  query.value = event.target.value;
  open();
  if (query.value) highlightMatch();
  else activeIndex.value = -1;
  emit("input-value", query.value);
}

function resetQuery() {
  if (query.value === null) return;
  const hasChanged = query.value !== restingText.value;
  query.value = null;
  if (hasChanged) emit("input-value", restingText.value);
}

function onMenuToggle(value) {
  isOpen.value = value;
  if (!value && !props.newValueMode) resetQuery();
}

function onBlur() {
  if (!props.useInput) return;
  close();
  resetQuery();
}

function addNewValue() {
  const value = query.value;
  query.value = null;
  emit("update:modelValue", props.multiple ? [...selection.value, value] : value);
  if (!props.multiple) close();
}

function select(option) {
  if (isDisabled(option)) return;
  const isSelected = selectedValues.value.has(valueOf(option));
  if (props.multiple) {
    emit("update:modelValue", isSelected ? without(option) : [...selection.value, option]);
    return;
  }
  query.value = null;
  if (!isSelected) emit("update:modelValue", option);
  close();
}

function without(option) {
  return selection.value.filter((other) => valueOf(other) !== valueOf(option));
}

function clear() {
  query.value = null;
  emit("update:modelValue", null);
  emit("clear", props.modelValue);
  control.value?.focus();
}

function onBoxClick(event) {
  if (event.target.closest("[data-slot=input-addon], [data-slot=input-clear], [data-slot=chip-remove]")) return;
  control.value?.focus();
  if (!props.useInput) return isOpen.value ? close() : open();
  if (isOpen.value && event.target.closest("[data-slot=select-indicator]")) return close();
  if (isOpen.value) return;
  open();
  if (query.value === null) control.value?.select(); // so that typing replaces the text of the selection
}

function move(start, step) {
  for (let i = start; i >= 0 && i < visibleOptions.value.length; i += step) {
    if (!isDisabled(visibleOptions.value[i])) {
      activeIndex.value = i;
      return;
    }
  }
}

const comboboxAttrs = computed(() => ({
  "data-slot": "select-trigger",
  "data-control": "",
  role: "combobox",
  "aria-haspopup": "listbox",
  "aria-label": props.label,
  "aria-expanded": isPopupShown.value,
  "aria-controls": isPopupShown.value ? listId : undefined,
  "aria-activedescendant": isPopupShown.value && activeIndex.value >= 0 ? `${listId}-${activeIndex.value}` : undefined,
  "aria-required": props.required || undefined,
  "aria-invalid": props.error || undefined,
  "aria-disabled": props.disable || undefined,
  "aria-readonly": props.readonly || undefined,
  "aria-describedby": props.error || props.hint ? `${controlId.value}-description` : undefined,
  "data-autofocus": props.autofocus || undefined,
  ...controlAttrs.value,
  id: controlId.value,
  tabindex: props.disable ? -1 : props.tabindex,
}));

let typed = "";
let typedTimer;
function typeahead(character) {
  clearTimeout(typedTimer);
  typedTimer = setTimeout(() => (typed = ""), 500);
  typed += character.toLocaleLowerCase();
  const matches = (option) => !isDisabled(option) && labelOf(option).toLocaleLowerCase().startsWith(typed);
  const start = typed.length === 1 ? activeIndex.value + 1 : Math.max(activeIndex.value, 0);
  const index = props.options.findIndex((option, i) => i >= start && matches(option));
  open();
  const match = index >= 0 ? index : props.options.findIndex(matches);
  if (match >= 0) activeIndex.value = match;
}

function onKeydown(event) {
  if (!isInteractive.value || event.ctrlKey || event.metaKey || event.isComposing) return;
  const last = visibleOptions.value.length - 1;
  if (event.key === "Tab") {
    if (query.value && !props.multiple && !event.shiftKey) commit();
    return close();
  }
  if (event.key === "ArrowDown") isOpen.value && !event.altKey ? move(activeIndex.value + 1, 1) : open();
  else if (event.key === "ArrowUp")
    isOpen.value ? (event.altKey ? close() : move(activeIndex.value < 0 ? last : activeIndex.value - 1, -1)) : open();
  else if (props.useInput) {
    if (event.key === "Enter") isOpen.value || query.value ? commit() : open();
    else if (event.key === "Backspace" && !query.value && props.multiple && (props.useChips || props.clearable)) {
      if (selection.value.length) emit("update:modelValue", selection.value.slice(0, -1));
      return;
    } else return;
  } else if (event.key === "Home" && isOpen.value) move(0, 1);
  else if (event.key === "End" && isOpen.value) move(last, -1);
  else if (event.key === "Enter" || (event.key === " " && !typed)) {
    if (!isOpen.value) open();
    else if (activeIndex.value >= 0) select(props.options[activeIndex.value]);
  } else if (event.key.length === 1 && !event.altKey) typeahead(event.key);
  else return;
  event.preventDefault();
}

function commit() {
  if (activeIndex.value >= 0) select(visibleOptions.value[activeIndex.value]);
  else if (query.value && props.newValueMode) addNewValue();
}

defineExpose({
  focus: () => control.value?.focus(),
  blur: () => control.value?.blur(),
  showPopup: open,
  hidePopup: close,
});

onMounted(() => {
  if (props.autofocus) control.value?.focus();
});
</script>

<template>
  <Field
    v-bind="pickFieldProps(props)"
    :for="controlId"
    :control-id="controlId"
    :show-clear="clearable && selection.length > 0 && isInteractive"
    :class="attrs.class"
    :style="attrs.style"
    @clear="clear"
    @box-click="onBoxClick"
  >
    <template #control>
      <component
        :is="useInput ? 'span' : 'div'"
        :ref="useInput ? undefined : setControl"
        v-bind="useInput ? {} : comboboxAttrs"
        :class="[
          'sk:flex sk:min-h-5 sk:min-w-8 sk:flex-1 sk:items-center sk:outline-none',
          useInput ? 'sk:flex-wrap sk:gap-1' : 'sk:select-none',
          useInput && multiple && 'sk:py-1',
          isInteractive && !useInput && 'sk:cursor-pointer',
        ]"
        @keydown="onKeydown"
      >
        <span
          v-if="useChips && selection.length && !hideSelected"
          :class="useInput ? 'sk:contents' : 'sk:flex sk:flex-wrap sk:gap-1 sk:py-1'"
          @mousedown="useInput && $event.preventDefault()"
        >
          <span
            v-for="option in selection"
            :key="valueOf(option)"
            class="sk:inline-flex sk:items-center sk:gap-1 sk:rounded-sm sk:bg-secondary sk:px-1.5 sk:py-0.5 sk:text-xs sk:font-medium sk:text-secondary-foreground"
          >
            <span>{{ labelOf(option) }}</span>
            <q-icon
              v-if="isInteractive"
              name="cancel"
              data-slot="chip-remove"
              class="sk:cursor-pointer sk:opacity-60 sk:hover:opacity-100"
              @click="emit('update:modelValue', multiple ? without(option) : null)"
            />
          </span>
        </span>
        <span v-else-if="text && !hideSelected && (multiple || !useInput)" class="sk:truncate">{{ text }}</span>
        <span v-else-if="placeholder && !useInput" class="sk:truncate sk:text-muted-foreground">{{ placeholder }}</span>
        <input
          v-if="useInput"
          :ref="setControl"
          v-bind="comboboxAttrs"
          type="text"
          autocomplete="off"
          aria-autocomplete="list"
          :value="query ?? restingText"
          :placeholder="selection.length ? undefined : placeholder"
          :disabled="disable"
          :readonly="readonly"
          :class="[
            'sk:min-w-8 sk:flex-1 sk:basis-0 sk:text-ellipsis sk:placeholder:text-muted-foreground',
            inputClass,
          ]"
          :style="inputStyle"
          @input="onInput"
          @blur="onBlur"
        />
      </component>
      <input v-if="name" type="hidden" :name="name" :value="text" :disabled="disable" />
    </template>
    <template v-if="!hideDropdownIcon" #indicator>
      <q-icon
        v-if="dropdownIcon"
        :name="dropdownIcon"
        data-slot="select-indicator"
        class="sk:text-lg sk:text-muted-foreground"
        aria-hidden="true"
        @mousedown.prevent
      />
      <svg
        v-else
        data-slot="select-indicator"
        :class="['sk:size-4 sk:shrink-0 sk:text-muted-foreground', isInteractive && 'sk:cursor-pointer']"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        @mousedown.prevent
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </template>
    <slot />
    <q-menu
      :model-value="isPopupShown"
      fit
      no-parent-event
      no-focus
      no-refocus
      :offset="[0, 4]"
      :transition-duration="100"
      data-slot="popover"
      :class="[POPOVER, popupContentClass]"
      :style="popupContentStyle"
      @update:model-value="onMenuToggle"
    >
      <div
        :id="listId"
        ref="list"
        role="listbox"
        :aria-label="label"
        :aria-multiselectable="multiple || undefined"
        @mousedown.prevent
      >
        <div
          v-for="(option, index) in visibleOptions"
          :id="`${listId}-${index}`"
          :key="valueOf(option)"
          role="option"
          :aria-selected="selectedValues.has(valueOf(option))"
          :aria-disabled="isDisabled(option) || undefined"
          :class="[
            'sk:relative sk:flex sk:min-h-7 sk:cursor-default sk:items-center sk:rounded-md sk:py-1 sk:pr-8 sk:pl-1.5 sk:select-none',
            isDisabled(option) && 'sk:opacity-50',
            index === activeIndex && 'sk:bg-accent sk:text-accent-foreground',
          ]"
          @mousemove="isDisabled(option) || (activeIndex = index)"
          @click="select(option)"
        >
          {{ labelOf(option) }}
          <svg
            v-if="selectedValues.has(valueOf(option))"
            class="sk:absolute sk:right-2 sk:size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
      </div>
      <div v-if="!visibleOptions.length" role="status" class="sk:py-2 sk:text-center sk:text-muted-foreground">
        {{ $q.lang.table.noResults }}
      </div>
    </q-menu>
    <template v-for="name in fieldSlots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps || {}" />
    </template>
  </Field>
</template>
