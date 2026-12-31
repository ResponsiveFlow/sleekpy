import { Pagination } from "sleekpy-shadcn";

export default {
  components: { "shadcn-pagination": Pagination },
  // a custom "ellipsis" slot expects the props of a QBtn, so it keeps the Quasar component
  template: `
    <component :is="$slots.ellipsis ? 'q-pagination' : 'shadcn-pagination'" ref="qRef">
      <template v-for="(_, slot) in $slots" v-slot:[slot]="slotProps">
        <slot :name="slot" v-bind="slotProps || {}" />
      </template>
    </component>
  `,
};
