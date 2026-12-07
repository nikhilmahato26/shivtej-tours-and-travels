import React from 'react';
import { Helmet } from 'react-helmet-async';
import { BUSINESS_CONFIG } from '@/config/business';

interface SeoHeadProps {
  canonicalUrl?: string;
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  canonicalUrl = BUSINESS_CONFIG.canonicalUrlPlaceholder,
}) => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'TravelAgency'],
    name: BUSINESS_CONFIG.name,
    description: BUSINESS_CONFIG.description,
    url: canonicalUrl,
    telephone: '+918412805326',
    email: BUSINESS_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'At Soregaon, Near VVP College, Vijapur Road',
      addressLocality: 'Solapur',
      addressRegion: 'Maharashtra',
      postalCode: '413004',
      addressCountry: 'IN',
    },
    areaServed: [
      'Solapur',
      'Akkalkot',
      'Tuljapur',
      'Pandharpur',
      'Ganagapur',
      'Kolhapur',
      'Pune',
      'Hyderabad',
      'India',
    ],
  };

  return (
    <Helmet>
      <html lang="en" />
      <title>{BUSINESS_CONFIG.seo.title}</title>
      <meta name="description" content={BUSINESS_CONFIG.seo.description} />
      <meta name="keywords" content={BUSINESS_CONFIG.seo.keywords.join(', ')} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:site_name" content={BUSINESS_CONFIG.name} />
      <meta property="og:title" content={BUSINESS_CONFIG.seo.title} />
      <meta property="og:description" content={BUSINESS_CONFIG.seo.description} />
      <meta property="og:url" content={canonicalUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={BUSINESS_CONFIG.seo.title} />
      <meta name="twitter:description" content={BUSINESS_CONFIG.seo.description} />

      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
};
