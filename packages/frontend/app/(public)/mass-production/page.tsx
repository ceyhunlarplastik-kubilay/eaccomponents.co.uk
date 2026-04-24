import type { Metadata } from "next";
import { MassProductionPageClient } from "./MassProductionPageClient";

const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Mass Production Services",
    description:
        "EAC Components provides high-volume mass production services for metal, plastic, rubber, and bakelite parts.",
    provider: {
        "@type": "Organization",
        name: "EAC Components",
        url: "https://eaccomponents.co.uk",
    },
    areaServed: "Worldwide",
    url: "https://eaccomponents.co.uk/mass-production",
};

export const metadata: Metadata = {
    title: "Mass Production Services",
    description:
        "Explore EAC Components mass production capabilities for metal, plastic, rubber, and bakelite components with reliable quality and scale.",
    keywords: [
        "Mass Production",
        "Metal Parts",
        "Plastic Parts",
        "Rubber Parts",
        "Bakelite Parts",
        "Industrial Manufacturing",
        "EAC Components",
    ],
    openGraph: {
        title: "Mass Production Services",
        description:
            "High-volume production solutions for metal, plastic, rubber, and bakelite industrial parts.",
        type: "website",
        url: "https://eaccomponents.co.uk/mass-production",
        images: [
            {
                url: "/logos/customer.jpg",
                width: 1200,
                height: 630,
                alt: "EAC Components Mass Production",
            },
        ],
    },
    alternates: {
        canonical: "https://eaccomponents.co.uk/mass-production",
    },
    other: {
        "application/ld+json": JSON.stringify(structuredData),
    },
};

export default function MassProductionPage() {
    return <MassProductionPageClient />;
}
