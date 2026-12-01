import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getSiteText, site } from "@/content/site";
import { isLocale, type Locale, locales } from "@/i18n/config";

/**
 * The picture shown when someone shares a link to the site (LinkedIn, WhatsApp, Slack…), per language.
 * Pages with their own image (a case study with a cover) use that instead.
 */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — Full-stack developer`;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const lines: Record<Locale, { role: string; seeking: string }> = {
  nl: { role: "Student Toegepaste Informatica · Odisee", seeking: "Op zoek naar een stage vanaf februari 2027" },
  en: { role: "Applied Computer Science student · Odisee", seeking: "Looking for an internship from February 2027" },
};

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "nl";
  const text = lines[locale];
  const photo = await readFile(path.join(process.cwd(), "public", site.photos.hero));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const host = new URL(site.url).host;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#131110", color: "#f0eadf" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 56px 56px 72px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, letterSpacing: 3, textTransform: "uppercase", color: "rgba(240,234,223,.64)" }}>
            <div style={{ width: 14, height: 14, background: "#ff4f1f" }} />
            {getSiteText(locale).location}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 92, lineHeight: 1, letterSpacing: -2, fontWeight: 600 }}>{site.name}</div>
            <div style={{ fontSize: 40, marginTop: 18 }}>Full-stack developer</div>
            <div style={{ fontSize: 26, marginTop: 28, color: "rgba(240,234,223,.64)" }}>{text.role}</div>
            <div style={{ display: "flex", marginTop: 14 }}>
              <div style={{ fontSize: 26, padding: "8px 14px", background: "#ff4f1f", color: "#131110" }}>{text.seeking}</div>
            </div>
          </div>
          <div style={{ fontSize: 24, color: "rgba(240,234,223,.64)" }}>{host}</div>
        </div>
        <img src={photoSrc} width={420} height={630} alt="" style={{ objectFit: "cover", objectPosition: "center" }} />
      </div>
    ),
    size,
  );
}
