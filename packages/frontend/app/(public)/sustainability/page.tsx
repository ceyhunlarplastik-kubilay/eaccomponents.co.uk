import type { Metadata } from "next";
import { Enviroment } from "@/components/home/Enviroment";
import { SustainabilityIntro } from "@/features/public/sustainability/components/SustainabilityIntro";
import { SustainabilityImpact } from "@/features/public/sustainability/components/SustainabilityImpact";
import { SustainabilityEnergy } from "@/features/public/sustainability/components/SustainabilityEnergy";

export const metadata: Metadata = {
    title: "Sustainability | EAC Components",
    description:
        "EAC Components sustainable production and eco-friendly approach.",
    openGraph: {
        title: "Sustainability | EAC Components",
        description:
            "EAC Components sustainable production and eco-friendly approach.",
        type: "website",
        url: "/sustainability",
        images: [
            {
                url: "/logos/eac-sustainability-sliderr.webp",
                width: 1200,
                height: 630,
                alt: "EAC Components",
            },
        ],
    },
};

export default function SustainabilityPage() {
    return (
        <main>
            <Enviroment fullScreen />
            <SustainabilityIntro />
            <SustainabilityImpact />
            <SustainabilityEnergy />
        </main>
    );
}
