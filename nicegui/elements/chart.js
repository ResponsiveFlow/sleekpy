import { echarts } from "nicegui-echart";
import { convertDynamicProperties } from "../../static/utils/dynamic_properties.js";

// Options whose content comes from data, where ":" keys must not be evaluated (same list as in echart.js).
const DATA_KEYS = new Set(
  "data source nodes links edges categories indicator regions nameMap selected selectedMap geoCoord".split(" "),
);

// Charts have to be redrawn when a theme changes (dark mode, ui.colors, added CSS, Tailwind classes), since they
// are painted on a canvas which does not know CSS variables. All charts of the page share one observer.
const listeners = new Set();
let observer = null;
function observeTheme(listener) {
  if (!observer) {
    let pending = false;
    observer = new MutationObserver(() => {
      if (pending) return;
      pending = true;
      setTimeout(() => {
        pending = false;
        listeners.forEach((l) => l());
      }, 50);
    });
    const options = { attributes: true, attributeFilter: ["class", "style"] };
    observer.observe(document.documentElement, options);
    observer.observe(document.body, options);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
  }
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// ECharts can neither resolve CSS variables nor derive hover colors from "oklch(...)", so convert to "rgba(...)".
const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
function toRgba(color) {
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
  return `rgba(${r}, ${g}, ${b}, ${+(a / 255).toFixed(3)})`;
}

function element(className, text) {
  const div = document.createElement("div");
  div.className = className;
  if (text !== undefined) div.textContent = text;
  return div;
}

function formatValue(value) {
  return typeof value === "number" ? value.toLocaleString() : value === null || value === undefined ? "–" : value;
}

export default {
  // ECharts draws into an absolutely positioned element, so that the drawing never determines the size of the chart
  template: '<div><div ref="canvas" role="img" style="position: absolute; inset: 0"></div><span ref="probes" hidden></span></div>',
  mounted() {
    const canvas = this.$refs.canvas;
    const size = { width: canvas.clientWidth || 320, height: canvas.clientHeight || 180 }; // e.g. in a hidden tab
    this.chart = echarts.init(canvas, null, size);
    this.chart.on("click", (e) => e.seriesType === "line" || this.$emit("componentClick", e));
    this.chart.getZr().on("click", (e) => this.click_line(e.offsetX, e.offsetY));
    this.resizeObserver = new ResizeObserver(() => {
      if (canvas.clientWidth && canvas.clientHeight) this.chart.resize({ width: "auto", height: "auto" });
    });
    this.resizeObserver.observe(canvas);
    this.stopObservingTheme = observeTheme(this.refresh_theme);
    document.fonts.ready.then(() => this.chart.isDisposed() || this.update_chart());
    this.update_chart();
  },
  beforeUnmount() {
    this.stopObservingTheme?.();
    this.resizeObserver?.disconnect();
    this.chart?.dispose();
  },
  methods: {
    color(value) {
      if (typeof value !== "string" || ["", "auto", "inherit", "none", "transparent"].includes(value)) return value;
      let probe;
      if (value.startsWith("class:")) {
        // a Quasar or Tailwind color name
        const className = `text-${value.slice(6)}`;
        probe = this.$refs.probes.getElementsByClassName(className)[0];
        if (!probe) {
          probe = this.$refs.probes.appendChild(document.createElement("span"));
          probe.className = className;
        }
      } else {
        probe = this.probe ??= this.$refs.probes.appendChild(document.createElement("span"));
        probe.style.color = "";
        probe.style.color = value;
        if (!probe.style.color) return value;
      }
      const color = toRgba(getComputedStyle(probe).color);
      this.colors.push(color);
      return color;
    },
    resolve_colors(object) {
      for (const [key, value] of Object.entries(object)) {
        if (/colou?r$/i.test(key) && (typeof value === "string" || Array.isArray(value))) {
          object[key] = Array.isArray(value) ? value.map((v) => this.color(v)) : this.color(value);
        } else if (typeof value === "object" && value !== null) {
          this.resolve_colors(value);
        }
      }
      if (object.alpha !== undefined) object.color = object.color.replace(/[\d.]+\)$/, `${object.alpha})`);
    },
    build_options() {
      const options = JSON.parse(JSON.stringify(this.options));
      convertDynamicProperties(options, true, DATA_KEYS);
      this.colors = [];
      this.resolve_colors(options);
      options.textStyle = { fontFamily: getComputedStyle(this.$el).fontFamily, ...options.textStyle };
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) options.animation = false;
      if (options.tooltip) options.tooltip.formatter ??= this.format_tooltip;
      this.signature = JSON.stringify([this.colors, options.textStyle.fontFamily]);
      return options;
    },
    // Lines have no symbols to hit, so a click picks the data point which is closest to it.
    click_line(x, y) {
      const { series, xAxis } = this.chart.getOption();
      if (series[0]?.type !== "line" || !this.chart.containPixel("grid", [x, y])) return;
      const dataIndex = this.chart.convertFromPixel({ xAxisIndex: 0 }, x);
      const stacks = {};
      let closest;
      series.forEach((item, seriesIndex) => {
        const value = item.data[dataIndex];
        if (typeof value !== "number") return;
        const top = item.stack ? (stacks[item.stack] = (stacks[item.stack] ?? 0) + value) : value;
        const distance = Math.abs(this.chart.convertToPixel({ yAxisIndex: 0 }, top) - y);
        if (!closest || distance < closest.distance) closest = { distance, item, seriesIndex, value };
      });
      if (!closest) return;
      this.$emit("componentClick", {
        componentType: "series",
        seriesType: "line",
        seriesIndex: closest.seriesIndex,
        seriesName: closest.item.name,
        name: xAxis[0].data[dataIndex],
        dataIndex,
        data: closest.value,
        value: closest.value,
      });
    },
    format_tooltip(params) {
      const tooltip = element("nicegui-chart-tooltip");
      const items = Array.isArray(params) ? params : [params];
      const type = items[0].seriesType;
      if (type === "radar") tooltip.append(element("nicegui-chart-tooltip-title", items[0].seriesName));
      else if (type !== "pie") tooltip.append(element("nicegui-chart-tooltip-title", items[0].name));
      const rows =
        type === "radar"
          ? this.options.radar.indicator.map((axis, i) => [items[0].color, axis.name, items[0].value[i]])
          : items.map((item) => [item.color, type === "pie" ? item.name : item.seriesName, item.value]);
      for (const [color, label, value] of rows) {
        const row = element("nicegui-chart-tooltip-row");
        const square = element("nicegui-chart-tooltip-square");
        square.style.background = color;
        row.append(
          square,
          element("nicegui-chart-tooltip-label", label),
          element("nicegui-chart-tooltip-value", formatValue(value)),
        );
        tooltip.append(row);
      }
      return tooltip;
    },
    apply_options(options) {
      this.chart.setOption(options, {
        notMerge: this.chart.getOption()?.series?.length !== options.series?.length,
      });
    },
    update_chart() {
      this.apply_options(this.build_options());
    },
    refresh_theme() {
      const previous = this.signature;
      const options = this.build_options();
      if (this.signature !== previous) this.apply_options(options);
    },
    run_chart_method(name, ...args) {
      if (name.startsWith(":")) {
        name = name.slice(1);
        args = args.map((arg) => new Function(`return (${arg})`)());
      }
      return runMethod(this.chart, name, args);
    },
  },
  props: {
    options: Object,
  },
};
