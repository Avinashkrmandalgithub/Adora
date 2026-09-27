const API_BASE_URL = (
  process.env.BACKEND_API_URL ||
  "https://adora-one.vercel.app/api"
).replace(/\/$/, "");

const SITE_URL = (
  process.env.VITE_SITE_URL ||
  "https://adoraindia.com"
).replace(/\/$/, "");

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const cleanText = (value = "") =>
  String(value)
    .replace(/\s+/g, " ")
    .trim();

export default async function handler(req, res) {
  const { id } = req.query;

  if (!id || typeof id !== "string") {
    return res.status(400).send("Invalid ad ID");
  }

  try {
    // --------------------------------------------------
    // 1. Fetch the ad from the existing backend
    // --------------------------------------------------

    const apiResponse = await fetch(
      `${API_BASE_URL}/ads/${encodeURIComponent(id)}`,
      {
        headers: {
          Accept: "application/json",
        },
      },
    );

    if (!apiResponse.ok) {
      return res.status(404).send("Ad not found");
    }

    const result = await apiResponse.json();

    if (!result?.success || !result?.data) {
      return res.status(404).send("Ad not found");
    }

    const ad = result.data;

    // --------------------------------------------------
    // 2. Build SEO values
    // --------------------------------------------------

    const city = cleanText(
      ad.location?.city || "India",
    );

    const category = cleanText(
      ad.category || "Adult Services",
    );

    const title = cleanText(
      ad.title || `${category} in ${city}`,
    );

    const pageTitle = `${title} in ${city} | Adora India`;

    const description = cleanText(
      ad.description ||
        `View ${category} listing in ${city} on Adora India.`,
    ).slice(0, 160);

    const canonical =
      `${SITE_URL}/ads/${encodeURIComponent(id)}`;

    const image =
      cleanText(ad.images?.[0]?.url) ||
      `${SITE_URL}/adora-og.png`;

    // --------------------------------------------------
    // 3. Get current production index.html
    // --------------------------------------------------

    const deploymentHost = process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : SITE_URL;

    const indexResponse = await fetch(
      `${deploymentHost}/index.html`,
      {
        headers: {
          Accept: "text/html",
        },
      },
    );

    if (!indexResponse.ok) {
      console.error(
        "Failed to fetch production index.html:",
        indexResponse.status,
      );

      return res.status(500).send(
        "Failed to load application shell",
      );
    }

    let html = await indexResponse.text();

    // --------------------------------------------------
    // 4. Replace SEO placeholders
    // --------------------------------------------------

    html = html
      .replaceAll(
        "__SEO_TITLE__",
        escapeHtml(pageTitle),
      )
      .replaceAll(
        "__SEO_DESCRIPTION__",
        escapeHtml(description),
      )
      .replaceAll(
        "__SEO_ROBOTS__",
        "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
      )
      .replaceAll(
        "__SEO_CANONICAL__",
        escapeHtml(canonical),
      )
      .replaceAll(
        "__SEO_IMAGE__",
        escapeHtml(image),
      );

    // --------------------------------------------------
    // 5. Add server-rendered SEO content
    // --------------------------------------------------

    const serverRenderedContent = `
      <main
        id="seo-content"
        style="
          max-width: 1200px;
          margin: 0 auto;
          padding: 24px;
        "
      >
        <h1>${escapeHtml(pageTitle)}</h1>

        <p>
          ${escapeHtml(description)}
        </p>

        <p>
          ${escapeHtml(category)}
          in
          ${escapeHtml(city)}
        </p>
      </main>
    `;

    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${serverRenderedContent}</div>`,
    );

    // --------------------------------------------------
    // 6. Cache
    // --------------------------------------------------

    res.setHeader(
      "Content-Type",
      "text/html; charset=utf-8",
    );

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=300, stale-while-revalidate=600",
    );

    return res.status(200).send(html);
  } catch (error) {
    console.error(
      "SEO ad page error:",
      error,
    );

    return res.status(500).send(
      "Internal server error",
    );
  }
}
