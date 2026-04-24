import { MachiningContent } from "@/features/public/machining/components/MachiningContent";
import type { Metadata } from "next";

const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Machining Services",
    description:
        "EAC Components provides precision machining services including turning, milling, drilling, and grinding for industrial manufacturing.",
    provider: {
        "@type": "Organization",
        name: "EAC Components",
        url: "https://eaccomponents.co.uk",
    },
    areaServed: "Worldwide",
    url: "https://eaccomponents.co.uk/machining",
};

export const metadata: Metadata = {
    title: "Machining Services",
    description:
        "Discover precision machining services at EAC Components. We offer turning, milling, drilling, and grinding solutions for high-quality industrial parts.",
    keywords: [
        "Machining",
        "CNC Machining",
        "Turning",
        "Milling",
        "Drilling",
        "Grinding",
        "Precision Manufacturing",
        "EAC Components",
    ],
    openGraph: {
        title: "Machining Services",
        description:
            "Precision machining solutions including turning, milling, drilling, and grinding for industrial applications.",
        type: "website",
        url: "https://eaccomponents.co.uk/machining",
        images: [
            {
                url: "/logos/machining-1.png",
                width: 1200,
                height: 630,
                alt: "EAC Components Machining",
            },
        ],
    },
    alternates: {
        canonical: "https://eaccomponents.co.uk/machining",
    },
    other: {
        "application/ld+json": JSON.stringify(structuredData),
    },
};

export default function MachiningPage() {
    return (
        <main>
            <MachiningContent />
        </main>
    );
}