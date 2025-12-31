import { Helmet } from 'react-helmet-async';

const SEOHead = ({ title, description, image, url, type = 'website' }) => {
    const siteName = "Pub n' Grub lakefront pub";
    const fullTitle = `${title} | ${siteName}`;

    return (
        <Helmet>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />

            {/* Open Graph */}
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            {image && <meta property="og:image" content={image} />}
            {url && <meta property="og:url" content={url} />}
            <meta property="og:type" content={type} />
            <meta property="og:site_name" content={siteName} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            {image && <meta name="twitter:image" content={image} />}

            {/* Structured Data */}
            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "LocalBusiness",
                    "name": "Pub n' Grub",
                    "image": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1000&auto=format&fit=crop",
                    "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "123 Lakefront View",
                        "addressLocality": "Lake City",
                        "addressRegion": "WI",
                        "postalCode": "54321",
                        "addressCountry": "US"
                    },
                    "telephone": "+15551234567",
                    "openingHours": "Mo-Su 11:00-22:00"
                })}
            </script>
        </Helmet>
    );
};

export default SEOHead;
