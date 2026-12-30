// Quasar's QTime in the look of shadcn, see shadcn/src/time/style.css.
export default {
  template: `
    <q-time
      ref="qRef"
      data-slot="time"
      :data-theme="dark === null ? undefined : dark ? 'dark' : 'light'"
      :dark="dark"
    >
      <template v-for="(_, slot) in $slots" v-slot:[slot]="slotProps">
        <slot :name="slot" v-bind="slotProps || {}" />
      </template>
    </q-time>
  `,
  props: {
    dark: { type: Boolean, default: null },
  },
};
