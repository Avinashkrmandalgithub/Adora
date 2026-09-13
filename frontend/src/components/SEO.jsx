import { Helmet } from "react-helmet-async";

const SITE_URL = import.meta.env.VITE_SITE_URL || "https://adoraindia.com";

const DEFAULT_TITLE = "Escort service and Adult meetings in India - Adora";

const DEFAULT_DESCRIPTION =
  "Discover classified ads, local listings, escort services, call girl, male escort, transexual, adult meeting, and more across India on Adora.";

const SEO = ({
  title,
  description = DEFAULT_DESCRIPTION,
  canonical,
  image,
  noIndex = false,
}) => {
  const pageTitle = title ? `${title} | Adora India` : DEFAULT_TITLE;

  const canonicalUrl = canonical || SITE_URL;

  const imageUrl = image || `${SITE_URL}/adora-og.png`;

  return (
    <Helmet>
      <title>{pageTitle}</title>

      <meta name="description" content={description} />

      <meta
        name="robots"
        content={noIndex ? "noindex,nofollow" : "index,follow"}
      />

      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />

      <meta property="og:title" content={pageTitle} />

      <meta property="og:description" content={description} />

      <meta property="og:url" content={canonicalUrl} />

      <meta property="og:image" content={imageUrl} />

      <meta property="og:site_name" content="Adora India" />

      <meta name="twitter:card" content="summary_large_image" />

      <meta name="twitter:title" content={pageTitle} />

      <meta name="twitter:description" content={description} />

      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
};

export default SEO;
