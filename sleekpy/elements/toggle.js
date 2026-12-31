import { Toggle } from "sleekpy-shadcn";

export default {
  components: { "shadcn-toggle": Toggle },
  template: `
    <component :is="needsQuasar ? 'q-btn-toggle' : 'shadcn-toggle'" ref="qRef">
      <template v-for="(_, slot) in $slots" v-slot:[slot]="slotProps">
        <slot :name="slot" v-bind="slotProps || {}" />
      </template>
    </component>
  `,
  computed: {
    needsQuasar() {
      // links and loading indicators inside of a toggle have no shadcn-style implementation
      return !!this.$attrs.options?.some((option) => option.href || option.to || option.loading);
    },
  },
};
