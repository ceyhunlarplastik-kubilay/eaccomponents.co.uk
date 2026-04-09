import type { Metadata } from "next";
import { HrHero, HrContactForm } from "@/features/public/hr";

const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Human Resources",
    description:
        "EAC Components Human Resources application form.",
    url: "https://eaccomponents.co.uk/human-resources",
};

export const metadata: Metadata = {
    title: "Human Resources | EAC Components",
    description:
        "Join the EAC Components family. Submit your CV through the Human Resources application form.",
    keywords: [
        "EAC Components",
        "Human Resources",
        "Job Application",
        "Career",
        "Plastic Industry",
    ],
    openGraph: {
        title: "Human Resources | EAC Components",
        description:
            "Join the EAC Components family. Submit your CV through the Human Resources application form.",
        type: "website",
        url: "https://eaccomponents.co.uk/human-resources",
        images: [
            {
                url: "/logos/customer.jpg",
                width: 1200,
                height: 630,
                alt: "EAC Components Human Resources",
            },
        ],
    },
    alternates: {
        canonical: "https://eaccomponents.co.uk/human-resources",
    },
    other: {
        "application/ld+json": JSON.stringify(structuredData),
    },
};

export default function HumanResources() {
    return (
        <main>
            <HrHero />
            <HrContactForm />
        </main>
    );
}