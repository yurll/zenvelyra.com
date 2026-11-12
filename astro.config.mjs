// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Published at the custom domain root, so no `base` is set.
export default defineConfig({
  site: "https://zenvelyra.com",
  output: "static",
  trailingSlash: "always",
  // `true` is HTML-aware and keeps spaces at line breaks in prose. The Astro 7
  // default (`"jsx"`) drops them next to `{expressions}`, which Prettier reflows freely.
  compressHTML: true,
  build: {
    format: "directory",
  },
  integrations: [sitemap()],
});
