import Ad from "../models/Ad.model.js";

const SITE_URL = (
  process.env.SITE_URL || "https://adoraindia.com"
).replace(/\/$/, "");

export const getSitemap = async (req, res) => {
  try {
    const ads = await Ad.find(
      { status: "active" },
      {
        _id: 1,
        createdAt: 1,
        updatedAt: 1,
      },
    )
      .sort({ updatedAt: -1 })
      .lean();

    const staticUrls = [
      "/",
      "/ads",
      "/terms",
      "/privacy",
      "/cookies",
      "/contact",
      "/help",
      "/security",
    ];

    const staticXml = staticUrls
      .map(
        (path) => `
  <url>
    <loc>${SITE_URL}${path}</loc>
  </url>`,
      )
      .join("");

    const adXml = ads
      .map((ad) => {
        const lastmod = ad.updatedAt || ad.createdAt;

        return `
  <url>
    <loc>${SITE_URL}/ads/${ad._id}</loc>
    ${
      lastmod
        ? `<lastmod>${new Date(lastmod).toISOString()}</lastmod>`
        : ""
    }
  </url>`;
      })
      .join("");

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticXml}
${adXml}
</urlset>`;

    res
      .status(200)
      .set("Content-Type", "application/xml; charset=utf-8")
      .send(sitemap);
  } catch (error) {
    console.error("Sitemap generation failed:", error);

    res.status(500).type("application/xml").send(
      `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
</urlset>`,
    );
  }
};
