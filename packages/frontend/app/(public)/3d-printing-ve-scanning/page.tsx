import { DContent } from "@/features/public/3d/components/3DContent";
import type { Metadata } from "next";

const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "3D Printing and Scanning",
    description:
        "EAC Components provides advanced 3D printing and scanning services for rapid prototyping, product development, and industrial applications.",
    provider: {
        "@type": "Organization",
        name: "EAC Components",
        url: "https://eaccomponents.co.uk",
    },
    areaServed: "Worldwide",
    url: "https://eaccomponents.co.uk/3d-printing-ve-scanning",
};

export const metadata: Metadata = {
    title: "3D Printing and Scanning",
    description:
        "Explore EAC Components' 3D printing and scanning services. We deliver rapid prototyping, custom production, and high-precision manufacturing solutions.",
    keywords: [
        "3D Printing",
        "3D Scanning",
        "Rapid Prototyping",
        "Additive Manufacturing",
        "Plastic Components",
        "Industrial Design",
        "EAC Components",
    ],
    openGraph: {
        title: "3D Printing and Scanning",
        description:
            "Advanced 3D printing and scanning services for prototyping, product development, and industrial applications.",
        type: "website",
        url: "https://eaccomponents.co.uk/3d-printing-ve-scanning",
        images: [
            {
                url: "/logos/printer.jpg",
                width: 1200,
                height: 630,
                alt: "EAC Components 3D Printing",
            },
        ],
    },
    alternates: {
        canonical: "https://eaccomponents.co.uk/3d-printing-ve-scanning",
    },
    other: {
        "application/ld+json": JSON.stringify(structuredData),
    },
};

export default function DPage() {
    return (
        <main>
            <DContent />
        </main>
    );
}