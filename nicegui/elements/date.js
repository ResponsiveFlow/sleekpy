// Quasar's QDate with the look of the shadcn calendar, see shadcn/src/date/style.css.
export default {
  template: `
    <q-date
      ref="qRef"
      data-slot="calendar"
      :data-theme="dark === null ? undefined : dark ? 'dark' : 'light'"
      :dark="dark"
      :landscape="landscape"
      :minimal="minimal ?? !hasHeaderContent"
      :subtitle="subtitle"
      :title="title"
      :today-btn="todayBtn"
    >
      <template v-for="(_, slot) in $slots" v-slot:[slot]="slotProps">
        <slot :name="slot" v-bind="slotProps || {}" />
      </template>
    </q-date>
  `,
  props: {
    dark: { type: Boolean, default: null },
    landscape: Boolean,
    minimal: { type: Boolean, default: null },
    subtitle: String,
    title: String,
    todayBtn: Boolean,
  },
  computed: {
    // the header is only shown if there is something in it which the calendar itself cannot show
    hasHeaderContent() {
      return Boolean(this.title || this.subtitle || this.todayBtn || this.landscape);
    },
  },
};
