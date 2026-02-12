import { Helmet } from 'react-helmet-async';

interface SEOProps {
    title?: string;
    description?: string;
    keywords?: string;
    image?: string;
    url?: string;
    type?: string;
}

const SEO: React.FC<SEOProps> = ({
    title,
    description,
    keywords,
    image = '/og-image.jpg',
    url = 'https://temenin.id',
    type = 'website'
}) => {
    const siteTitle = "Temenin | Jasa Sewa Teman Curhat & Jalan 2026 #1 Indonesia";
    const finalTitle = title ? `${title} | Temenin` : siteTitle;
    const finalDesc = description || "Platform booking teman sewaan profesional nomor 1 di Indonesia (2026 trending). Teman curhat, kondangan, movie date, dan tour guide yang aman, verified, dan anti-ribet.";
    const finalKeywords = keywords || "sewa teman, jasa teman curhat, friend rental indonesia 2026, jasa pacar sewaan, teman jalan jakarta, mental health support, introvert friendly companion";

    return (
        <Helmet>
            {/* Standard Metadata */}
            <title>{finalTitle}</title>
            <meta name="description" content={finalDesc} />
            <meta name="keywords" content={finalKeywords} />
            <link rel="canonical" href={url} />

            {/* Social Media Tags (Open Graph) */}
            <meta property="og:title" content={finalTitle} />
            <meta property="og:description" content={finalDesc} />
            <meta property="og:image" content={image} />
            <meta property="og:url" content={url} />
            <meta property="og:type" content={type} />
            <meta property="og:site_name" content="Temenin" />

            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={finalTitle} />
            <meta name="twitter:description" content={finalDesc} />
            <meta name="twitter:image" content={image} />

            {/* Structured Data (Schema.org) for Google Rich Snippets */}
            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "WebSite",
                    "name": "Temenin",
                    "url": "https://temenin.id",
                    "potentialAction": {
                        "@type": "SearchAction",
                        "target": "https://temenin.id/search?q={search_term_string}",
                        "query-input": "required name=search_term_string"
                    }
                })}
            </script>
        </Helmet>
    );
};

export default SEO;
