import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { deploymentSettings } from "./config/deployment.mjs";

if (existsSync(".env")) loadEnvFile(".env");
const deployment = deploymentSettings();

export default defineConfig({
  site: deployment.site,
  base: process.env.SITE_BASE || "/",
  output: "static",
  trailingSlash: "always",
  vite: {
    build: {
      // Target older engines for both script output and CSS minification.
      target: ["chrome90", "edge90", "firefox90", "safari15", "ios15"],
    },
  },
  integrations:
    deployment.site
      ? [
          sitemap({
            filter: (page) =>
              !page.endsWith("/404/") && !page.endsWith("/404.html"),
          }),
        ]
      : [],
});
