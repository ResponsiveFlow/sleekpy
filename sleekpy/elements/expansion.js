// Quasar's QExpansionItem with the look of the shadcn accordion, see shadcn/src/expansion/style.css.
export default {
  template: `
    <q-expansion-item ref="qRef" data-slot="expansion">
      <template v-for="(_, name) in nonDefaultSlots" :key="name" v-slot:[name]="slotProps">
        <slot :name="name" v-bind="slotProps || {}" />
      </template>
      <div :class="['sleekpy-expansion-content', $legacyNames && 'nicegui-expansion-content']">
        <slot></slot>
      </div>
    </q-expansion-item>
  `,
  computed: {
    nonDefaultSlots() {
      const { default: _, ...rest } = this.$slots;
      return rest;
    },
  },
};
