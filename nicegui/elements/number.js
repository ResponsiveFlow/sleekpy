import { Number as NumberInput } from "nicegui-shadcn";

export default {
  components: { "shadcn-number": NumberInput },
  inheritAttrs: false,
  template: `
    <component
      :is="needsQuasar ? 'q-input' : 'shadcn-number'"
      ref="qRef"
      v-bind="$attrs"
      :[quasarLabelProp]="$attrs.label + ' *'"
    >
      <template v-for="(_, slot) in $slots" v-slot:[slot]="slotProps">
        <slot :name="slot" v-bind="slotProps || {}" />
      </template>
    </component>
  `,
  computed: {
    needsQuasar() {
      // these features of QInput have no shadcn-style implementation yet
      return (
        ["textarea", "file"].includes(this.$attrs.type) ||
        ["autogrow", "debounce", "mask", "rules"].some((prop) => prop in this.$attrs)
      );
    },
    quasarLabelProp() {
      return this.needsQuasar && this.$attrs.required && this.$attrs.label ? "label" : null;
    },
  },
};
