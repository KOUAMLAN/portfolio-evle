import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  base: "/", // ← RETOUR À "/" pour evle-dev.fr (custom domain)
  resolve: {
    alias: [
      { find: "framer-motion", replacement: path.resolve(rootDir, "src/motion-shim.tsx") },
      { find: "react-dom/client", replacement: "preact/compat/client" },
      { find: "react-dom", replacement: "preact/compat" },
      { find: "react/jsx-runtime", replacement: "preact/jsx-runtime" },
      { find: "react/jsx-dev-runtime", replacement: "preact/jsx-dev-runtime" },
      { find: "react", replacement: "preact/compat" },
    ],
  },
  
  // Développement localhost (inchangé ✅)
  server: {
    port: 5173,
    open: true,  // ouvre auto le navigateur
    host: true   // permet localhost ET 127.0.0.1
  },

  // Build production (inchangé ✅)
  build: {
    outDir: "dist",
    sourcemap: true
  }
});