import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react()],
  // Só para gerar as páginas no fim do build (scripts/prerender.mjs).
  ssr: { noExternal: ["react-helmet-async", "react-router-dom", "react-router", "@remix-run/router"] },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
