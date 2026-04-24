import { ArgeContent } from "@/features/public/arge/components/ArgeContent";
import type { Metadata } from "next";

const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "R&D and Prototyping",
    description:
        "EAC Components provides research, development, and prototyping services for innovative plastic components and industrial solutions.",
    provider: {
        "@type": "Organization",
        name: "EAC Components",
        url: "https://eaccomponents.co.uk",
    },
    areaServed: "Worldwide",
    url: "https://eaccomponents.co.uk/rd-and-prototyping",
};

export const metadata: Metadata = {
    title: "R&D and Prototyping",
    description:
        "Discover EAC Components' R&D and prototyping capabilities. We develop innovative plastic components through advanced research, testing, and prototype production processes.",
    keywords: [
        "EAC Components",
        "R&D",
        "Research and Development",
        "Prototyping",
        "Plastic Components",
        "Product Development",
        "Engineering Solutions",
        "Industrial Design",
    ],
    openGraph: {
        title: "R&D and Prototyping",
        description:
            "Explore our research and development processes, prototype production, and innovative engineering solutions for plastic components.",
        type: "website",
        url: "https://eaccomponents.co.uk/rd-and-prototyping",
        images: [
            {
                url: "/logos/arge-1.webp",
                width: 1200,
                height: 630,
                alt: "EAC Components R&D and Prototyping",
            },
        ],
    },
    alternates: {
        canonical: "https://eaccomponents.co.uk/rd-and-prototyping",
    },
    other: {
        "application/ld+json": JSON.stringify(structuredData),
    },
};

export default function ArgePage() {
    return (
        <main>
            <ArgeContent />
        </main>
    );
}
