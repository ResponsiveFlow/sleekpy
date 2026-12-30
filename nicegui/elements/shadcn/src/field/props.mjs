// The props of Quasar's QField which are handled by Field.vue
export const fieldProps = {
  label: String,
  required: Boolean,
  hint: String,
  hideHint: Boolean,
  prefix: String,
  suffix: String,
  error: { type: Boolean, default: null },
  errorMessage: String,
  clearIcon: { type: String, default: "cancel" },
  loading: Boolean,
  disable: Boolean,
  labelColor: String,
  bgColor: String,

  // Quasar's design props translated to the shadcn look
  dense: Boolean,
  rounded: Boolean,
  square: Boolean,
  borderless: Boolean,
  filled: Boolean,
  standout: { type: [Boolean, String], default: false },
};

// props without effect, declared to keep them out of the DOM
export const ignoredProps = {
  color: String,
  dark: { type: Boolean, default: null },
  outlined: Boolean,
  stackLabel: Boolean,
  labelSlot: Boolean,
  bottomSlots: Boolean,
  hideBottomSpace: Boolean,
  itemAligned: Boolean,
  noErrorIcon: Boolean,
  lazyRules: [Boolean, String],
  loopback: Boolean,
};

export function pickFieldProps(props) {
  return Object.fromEntries(Object.keys(fieldProps).map((key) => [key, props[key]]));
}
