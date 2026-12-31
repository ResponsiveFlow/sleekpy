import { convertDynamicProperties } from "../../static/utils/dynamic_properties.js";

const TYPES = ["positive", "negative", "warning", "info", "ongoing"];

// Replace Quasar's default colors with those of the theme, see "shadcn/src/notify/style.css" (same logic as in "notify.py").
// Quasar merges the options of an update into the previous ones, so both colors and the attributes are always set.
function withDefaultColors(options, defaults = {}) {
  const { type, color, textColor, closeBtn } = options;
  const attrs = {};
  if (TYPES.includes(type) && type !== "ongoing" && !(options.icon ?? defaults.icon)) attrs["data-icon"] = type;
  if (closeBtn) attrs["data-close"] = "";
  const result = (colors) => ({ ...options, ...colors, attrs: { ...attrs, ...colors.attrs, ...options.attrs } });
  if (type && !TYPES.includes(type)) return result({});
  if (color !== undefined && color !== null) {
    return result({ textColor: textColor ?? (type === "warning" ? "dark" : (defaults.textColor ?? "white")) });
  }
  if (type) {
    return result({ color: "popover", textColor: textColor ?? "popover-foreground", attrs: { "data-type": type } });
  }
  if (defaults.type || defaults.color || defaults.textColor) return result({});
  return result({ color: undefined, textColor: textColor ?? "popover-foreground" });
}

export default {
  mounted() {
    this.notification = Quasar.Notify.create(this.convertedOptions);
  },
  methods: {
    update_notification() {
      this.notification(this.convertedOptions);
    },
    dismiss() {
      this.notification();
    },
  },
  computed: {
    convertedOptions() {
      convertDynamicProperties(this.options, true);
      return { ...withDefaultColors(this.options, this.$q.config.notify), onDismiss: () => this.$emit("dismiss") };
    },
  },
  props: {
    options: Object,
  },
};
