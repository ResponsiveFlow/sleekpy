import { InputOtp } from "sleekpy-shadcn";

export default {
  components: { "shadcn-input-otp": InputOtp },
  template: `
    <shadcn-input-otp ref="qRef" v-bind="$attrs" :model-value="inputValue" @update:model-value="update">
      <template v-for="(_, slot) in $slots" v-slot:[slot]="slotProps">
        <slot :name="slot" v-bind="slotProps || {}" />
      </template>
    </shadcn-input-otp>
  `,
  props: {
    value: String,
  },
  data() {
    return {
      inputValue: this.value,
    };
  },
  beforeUnmount() {
    const element = mounted_app.elements[parseHtmlId(this.$attrs.id)];
    if (element) element.props.value = this.inputValue;
  },
  watch: {
    value(newValue) {
      this.inputValue = newValue;
    },
  },
  methods: {
    update(value) {
      this.inputValue = value;
      this.$emit("update:value", value);
    },
    updateValue() {
      this.inputValue = this.value;
    },
  },
};
