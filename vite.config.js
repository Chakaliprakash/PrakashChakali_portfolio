import fs from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = fs.realpathSync.native(process.cwd());

export default defineConfig({
  root,
  plugins: [react()],
  build: {
    rollupOptions: {
      input: resolve(root, "index.html"),
    },
  },
});
