import { h, resolveComponent } from "vue";
import ShadcnSlider from "./Slider.vue";

// features of QSlider and QRange without a shadcn-style implementation
const QUASAR_PROPS = ["markerLabels", "trackImg", "innerTrackImg", "selectionImg", "thumbPath"];
const QUASAR_SLOTS = ["marker-label", "marker-label-group"];

const isSet = (value) => value !== undefined && value !== null && value !== false;
const camelize = (key) => key.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());

function createSlider(quasarTag, range) {
  return {
    inheritAttrs: false,
    setup(_, { attrs, slots }) {
      return () => {
        const needsQuasar =
          Object.entries(attrs).some(([key, value]) => QUASAR_PROPS.includes(camelize(key)) && isSet(value)) ||
          QUASAR_SLOTS.some((slot) => slot in slots);
        return needsQuasar ? h(resolveComponent(quasarTag), attrs, slots) : h(ShadcnSlider, { ...attrs, range });
      };
    },
  };
}

export const Slider = createSlider("q-slider", false);
export const Range = createSlider("q-range", true);
