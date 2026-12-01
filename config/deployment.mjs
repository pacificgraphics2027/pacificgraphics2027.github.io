export function deploymentSettings(env = process.env) {
  const rawSite = env.SITE_URL?.trim();
  let site;
  if (rawSite) {
    const url = new URL(rawSite);
    if (
      !["https:", "http:"].includes(url.protocol) ||
      url.pathname !== "/" ||
      url.search ||
      url.hash ||
      url.username ||
      url.password
    ) {
      throw new Error(
        "SITE_URL must be an HTTP(S) origin without a path, query, or credentials.",
      );
    }
    site = url.origin;
  }
  return {
    site,
    indexable: Boolean(site && env.INDEX_SITE === "true"),
  };
}
