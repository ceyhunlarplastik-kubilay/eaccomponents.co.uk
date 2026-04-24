import type { Metadata } from "next";
import AboutHero from "@/features/public/about/components/AboutHero";
import AboutContent from "@/features/public/about/components/AboutContent";
import AboutCategories from "@/features/public/about/components/AboutCategories";
import { AboutDetails } from "@/features/public/about/components/AboutDetails";
import AboutExperience from "@/features/public/about/components/AboutExperience";

export const metadata: Metadata = {
    title: "About Us",
    description: "Since 2001, EAC Components has been carrying the load for our customers with dedication, thanks to our strong infrastructure and innovative stance. We are continuously evolving for all our stakeholders.",
    openGraph: {
        title: "About Us",
        description: "Since 2001, EAC Components has been carrying the load for our customers with dedication, thanks to our strong infrastructure and innovative stance. We are continuously evolving for all our stakeholders.",
        type: "website",
        url: "https://eaccomponents.co.uk/about-us",
        images: [
            {
                url: "/logos/eac-about-us-slider.webp",
                width: 1200,
                height: 630,
                alt: "EAC Components",
            },
        ],
    },
};

export default function AboutPage() {
    return (
        <main>
            <AboutHero />
            <AboutContent />
            <AboutCategories />
            <AboutDetails />
            <AboutExperience />
            {/* diğer 4 component buraya gelecek */}
        </main>
    );
}