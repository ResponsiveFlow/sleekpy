import { Questionnaire } from "sleekpy-shadcn";

export default {
  components: { "shadcn-questionnaire": Questionnaire },
  template: `
    <shadcn-questionnaire v-bind="$attrs" :model-value="inputValue" @update:model-value="update" @submit="$emit('submit')">
      <slot />
    </shadcn-questionnaire>
  `,
  props: {
    value: Object,
  },
  emits: ["update:value", "submit"],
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
  },
};
