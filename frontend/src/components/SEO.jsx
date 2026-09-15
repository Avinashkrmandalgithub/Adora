import { Helmet } from "react-helmet-async";

const SITE_URL = (
  import.meta.env.VITE_SITE_URL ||
  "https://adoraindia.com"
).replace(/\/$/, "");

const DEFAULT_TITLE =
  "Escort Services & Call Girls in India | Adora India";

const DEFAULT_DESCRIPTION =
  "Discover escort services, call girls, male escorts, transgender escorts and adult meeting listings across India on Adora India.";

const SEO = ({
  title,
  description = DEFAULT_DESCRIPTION,
  canonical,
  image,
  noIndex = false,
}) => {
  const pageTitle = title
    ? `${title} | Adora India`
    : DEFAULT_TITLE;

  const cleanDescription = String(description)
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);

  const canonicalUrl = canonical || SITE_URL;

  const imageUrl =
    image || `${SITE_URL}/adora-og.png`;

  return (
    <Helmet>
      <title>{pageTitle}</title>

      <meta
        name="description"
        content={cleanDescription}
      />

      <meta
        name="robots"
        content={
          noIndex
            ? "noindex,nofollow"
            : "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"
        }
      />

      <link
        rel="canonical"
        href={canonicalUrl}
      />

      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:title"
        content={pageTitle}
      />

      <meta
        property="og:description"
        content={cleanDescription}
      />

      <meta
        property="og:url"
        content={canonicalUrl}
      />

      <meta
        property="og:image"
        content={imageUrl}
      />

      <meta
        property="og:site_name"
        content="Adora India"
      />

      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={pageTitle}
      />

      <meta
        name="twitter:description"
        content={cleanDescription}
      />

      <meta
        name="twitter:image"
        content={imageUrl}
      />
    </Helmet>
  );
};

export default SEO;
