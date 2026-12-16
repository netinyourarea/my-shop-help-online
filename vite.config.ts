import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import viteTsConfigPaths from "vite-tsconfig-paths";

// GitHub Pages serves static files only, so every route is prerendered at build time
// and the static site is written to dist/client.
export default defineConfig(() => ({
  server: { host: "::", port: 8080 },
  plugins: [
    viteTsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    tanstackStart({
      server: { entry: "server" },
      prerender: { enabled: true, crawlLinks: false, autoSubfolderIndex: true, failOnError: true },
      pages: [
        { path: "/" },
        { path: "/contact" },
        { path: "/disclaimer" },
        { path: "/privacy-policy" },
        { path: "/terms-of-service" },
      ],
    }),
    viteReact(),
  ],
}));
