import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero"
import { CatalogsGridClient } from "@/features/public/catalogs/components/CatalogsGridClient"
import { getCategories } from "@/features/public/categories/server/getCategories"

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Catalogs`,
        description: `Explore EAC Components product catalogs.`,
        openGraph: {
            title: `Catalogs`,
            description: `Explore EAC Components product catalogs.`,
            type: "website",
            url: `https://eaccomponents.co.uk/catalogs`,
        },
        alternates: {
            canonical: `https://eaccomponents.co.uk/catalogs`,
        },
    }
}

export default async function CatalogPage() {
    const initialCategories = await getCategories()

    return (
        <main className="bg-neutral-50/30 min-h-screen">
            <PageHero
                title="Catalogs"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Catalogs" }
                ]}
            />

            <section
                className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-8"
                aria-labelledby="catalogs-heading"
            >
                <CatalogsGridClient initialCategories={initialCategories} />
            </section>
        </main>
    )
}
