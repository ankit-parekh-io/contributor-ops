import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/contributor-ops/",
  plugins: [react()],
  server: {
    port: 4174
  }
});
