import type { Metadata } from "next";
import AboutHero from "@/features/public/about/components/AboutHero";
import AboutContent from "@/features/public/about/components/AboutContent";
import AboutCategories from "@/features/public/about/components/AboutCategories";
import { AboutDetails } from "@/features/public/about/components/AboutDetails";
import AboutExperience from "@/features/public/about/components/AboutExperience";

export const metadata: Metadata = {
    title: "About Us | EAC Components",
    /* description: "Ceyhunlar Plastik hakkında detaylı bilgi. 2001’den beri üretim, kalite ve güven.", */
    openGraph: {
        title: "About Us | EAC Components",
        /* description: "Ceyhunlar Plastik hakkında bilgi alın.", */
        type: "website",
        // url: "https://ceyhunlarplastik.com.tr/hakkimizda",
        url: "/hakkimizda.jpg",
        images: [
            {
                url: "/hakkimizda.jpg",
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