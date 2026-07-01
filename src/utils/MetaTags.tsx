
import { Helmet } from 'react-helmet-async';

interface MetaTagsProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImageUrl?: string;
  type?: 'website' | 'article';
  twitterCard?: 'summary' | 'summary_large_image';
}

const SITE_URL = 'https://aitryon.zuhd.store';
const defaultOgImage = `${SITE_URL}/og-image.png`;

// Turn a root-relative path into an absolute URL so crawlers/scrapers
// (Facebook, Twitter, Slack, etc.) can always resolve the image.
const toAbsolute = (url: string) =>
  url.startsWith('http') ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`;

export const MetaTags = ({
  title,
  description,
  canonicalUrl,
  ogImageUrl = defaultOgImage,
  type = 'website',
  twitterCard = 'summary_large_image'
}: MetaTagsProps) => {
  const fullTitle = `${title} | VirtualFit`;
  const absoluteOgImage = toAbsolute(ogImageUrl);

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="VirtualFit" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={absoluteOgImage} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}

      {/* Twitter */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteOgImage} />
    </Helmet>
  );
};
