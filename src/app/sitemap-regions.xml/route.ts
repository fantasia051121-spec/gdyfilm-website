// 区域站点地图：仅收录 5 个区域 × 7 语种 + 区域 Hub，供 GSC 单独提交与分区排查收录。
// 与主 sitemap.xml 使用同一套 hreflang 规则，不新增裸域或非 www URL。
import { languageAlternates, SITE_URL } from "@/lib/seo";
import { locales } from "@/i18n/routing";
import { getRegionSlugs } from "@/lib/geo-regions";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const paths = ["/regions", ...getRegionSlugs().map((s) => `/regions/${s}`)];
  const lines: string[] = [];
  for (const locale of locales) {
    for (const path of paths) {
      const url = `${SITE_URL}/${locale}${path}`;
      lines.push("  <url>");
      lines.push(`    <loc>${esc(url)}</loc>`);
      lines.push("    <changefreq>monthly</changefreq>");
      lines.push("    <priority>0.7</priority>");
      const alts = languageAlternates(path);
      for (const [lang, href] of Object.entries(alts)) {
        lines.push(`    <xhtml:link rel="alternate" hreflang="${lang}" href="${esc(href)}"/>`);
      }
      lines.push("  </url>");
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${lines.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=3600" } });
}
