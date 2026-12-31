import { Select } from "sleekpy-shadcn";

// features of QSelect without a shadcn-style implementation
const QUASAR_PROPS = [
  "behavior",
  "display-value-html",
  "emit-value",
  "hide-selected",
  "map-options",
  "max-values",
  "new-value-mode",
  "option-disable",
  "option-label",
  "option-value",
  "options-html",
  "rules",
  "use-input",
];
const QUASAR_SLOTS = [
  "after-options",
  "before-options",
  "loading-options",
  "no-option",
  "option",
  "selected",
  "selected-item",
];

export default {
  components: { "shadcn-select": Select },
  props: ["options"],
  template: `
    <component
      :is="needsQuasar ? 'q-select' : 'shadcn-select'"
      ref="qRef"
      :options="filteredOptions"
      :[quasarLabelProp]="$attrs.label + ' *'"
      @filter="filterFn"
      @popup-show="addClass"
      @popup-hide="removeClass"
      @input-value="forwardInputValue"
      @update:model-value="forwardModelValue"
    >
      <template v-for="(_, slot) in $slots" v-slot:[slot]="slotProps">
        <slot :name="slot" v-bind="slotProps || {}" />
      </template>
    </component>
  `,
  emits: ["input-value", "update:model-value"],
  data() {
    return {
      filteredOptions: this.options,
      modelValueChanged: false,
    };
  },
  computed: {
    needsQuasar() {
      return (
        Object.keys(this.$attrs).some((key) =>
          QUASAR_PROPS.includes(key.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase())),
        ) || QUASAR_SLOTS.some((slot) => slot in this.$slots)
      );
    },
    quasarLabelProp() {
      return this.needsQuasar && this.$attrs.required && this.$attrs.label ? "label" : null;
    },
  },
  methods: {
    forwardModelValue(...args) {
      this.modelValueChanged = true;
      this.$emit("update:model-value", ...args);
    },
    async forwardInputValue(value) {
      this.modelValueChanged = false;
      await this.$nextTick(); // wait for a possible "update:model-value" event indicating a selection
      if (!this.modelValueChanged) {
        this.$emit("input-value", value); // suppress selection-induced events which would re-trigger filtering (#4420)
      }
    },
    filterFn(val, update, abort) {
      update(() => (this.filteredOptions = val ? this.findFilteredOptions() : this.options));
    },
    findFilteredOptions() {
      const needle = this.$el.querySelector("input[type=search]")?.value.toLocaleLowerCase();
      return needle
        ? this.options.filter((v) => String(v.label).toLocaleLowerCase().indexOf(needle) > -1)
        : this.options;
    },
    addClass() {
      // prevent the page from scrolling when the select popup is closed (#5031)
      document.documentElement.classList.add("sleekpy-select-popup-open");
    },
    async removeClass() {
      await this.$nextTick();
      document.documentElement.classList.remove("sleekpy-select-popup-open");
    },
  },
  updated() {
    if (!this.$attrs.multiple) return;
    const newFilteredOptions = this.findFilteredOptions();
    if (newFilteredOptions.length !== this.filteredOptions.length) {
      this.filteredOptions = newFilteredOptions;
    }
  },
  unmounted() {
    this.removeClass();
  },
  watch: {
    options(newOptions) {
      this.filteredOptions = newOptions;
    },
  },
};
