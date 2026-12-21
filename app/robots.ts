import { origin, released } from "@/lib/site";
export default function robots() {
  return released
    ? {
        rules: { userAgent: "*", allow: "/" },
        sitemap: origin + "/sitemap.xml",
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
