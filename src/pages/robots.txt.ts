import type { APIRoute } from "astro";
import { sitePath } from "../lib/site-path";
import { deploymentSettings } from "../../config/deployment.mjs";

export const GET: APIRoute = () => {
  const { indexable, site } = deploymentSettings();
  const content = indexable
    ? `User-agent: *\nAllow: /\nSitemap: ${site}${sitePath("/sitemap-index.xml")}\n`
    : "User-agent: *\nDisallow: /\n";
  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
