import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    outDir: "dist",
    sourcemap: true,
    lib: { entry: "src/index.mjs", formats: ["es"], fileName: () => "index.js", cssFileName: "style" },
    // Vue must stay external: the page's import map provides the one instance shared with NiceGUI and Quasar.
    rollupOptions: { external: ["vue"] },
  },
});
