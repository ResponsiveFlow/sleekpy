import { convertDynamicProperties } from "../../static/utils/dynamic_properties.js";

// Quasar's QTable with the look of the shadcn table, see shadcn/src/table/style.css.
export default {
  template: `
    <q-table
      ref="qRef"
      data-slot="table"
      :data-theme="dark === null ? undefined : dark ? 'dark' : 'light'"
      :columns="convertedColumns"
      :color="color"
      :dark="dark"
      :dense="dense"
      :virtual-scroll-item-size="virtualScrollItemSize ?? (dense ? 29 : 37)"
      @fullscreen="setFullscreenClass"
      @click="markMenu"
      @keyup="markMenu"
    >
      <template v-for="(_, slot) in $slots" v-slot:[slot]="slotProps">
        <slot :name="slot" v-bind="slotProps || {}" />
      </template>
    </q-table>
  `,
  props: {
    columns: Array,
    color: { type: String, default: "primary" },
    dark: { type: Boolean, default: null },
    dense: Boolean,
    virtualScrollItemSize: [Number, String],
  },
  computed: {
    convertedColumns() {
      this.columns.forEach((column) => convertDynamicProperties(column, false));
      return this.columns;
    },
  },
  methods: {
    async markMenu() {
      // The popup for the rows per page is created by Quasar outside of the table, so mark it for the stylesheet.
      await this.$nextTick();
      const select = this.$el.querySelector?.(":scope > .q-table__bottom .q-table__select [aria-controls]");
      const menu = select && document.getElementById(select.getAttribute("aria-controls"))?.closest(".q-menu");
      menu?.setAttribute("data-slot", "table-menu");
    },
    setFullscreenClass(isFullscreen) {
      // Prevent the page from smooth-scrolling when the table exits fullscreen;
      // Quasar restores the scroll position in exitFullscreen via nextTick and requestAnimationFrame,
      // so we remove the class in an animation frame requested after that one.
      if (isFullscreen) {
        document.documentElement.classList.add("sleekpy-table-fullscreen");
      } else {
        this.$nextTick(() =>
          requestAnimationFrame(() => document.documentElement.classList.remove("sleekpy-table-fullscreen"))
        );
      }
    },
  },
  unmounted() {
    this.setFullscreenClass(false);
  },
};
