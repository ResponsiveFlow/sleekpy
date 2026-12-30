export default {
  template: `<div><slot></slot></div>`,
  mounted() {
    if (!navigator.clipboard) this.$el.querySelector("[data-slot=button]").style.display = "none";
  },
  props: {
    content: String,
  },
};
