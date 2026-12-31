export default {
  template: `
    <Teleport :to="target">
      <slot></slot>
    </Teleport>
  `,
  props: {
    anchorSelector: String,
  },
  data() {
    return { target: "#sleekpy-keep-alive-cache" };
  },
  methods: {
    setAnchorReady(ready) {
      this.target = ready ? this.anchorSelector : "#sleekpy-keep-alive-cache";
    },
  },
};
