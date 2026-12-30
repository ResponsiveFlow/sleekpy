import { Radio } from "nicegui-shadcn";

export default {
  components: { "shadcn-radio": Radio },
  template: `
    <component :is="needsQuasar ? 'q-option-group' : 'shadcn-radio'" ref="qRef">
      <template v-for="(_, slot) in $slots" v-slot:[slot]="slotProps">
        <slot :name="slot" v-bind="slotProps || {}" />
      </template>
    </component>
  `,
  computed: {
    needsQuasar() {
      return ["checkbox", "toggle"].includes(this.$attrs.type);
    },
  },
};
