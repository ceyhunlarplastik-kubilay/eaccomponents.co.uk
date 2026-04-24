"use client"

import { motion } from "motion/react"
import { CatalogCard } from "@/features/public/catalogs/components/CatalogCard"
import { useCategories } from "@/features/public/categories/hooks/useCategories"
import { getCatalogFromCategory } from "@/features/public/catalogs/utils/getCatalogFromCategory"
import type { Category } from "@/features/public/categories/types"

function CatalogCardSkeleton() {
    return (
        <article className="rounded-xl border border-neutral-200 bg-white p-4 md:p-5 animate-pulse">
            <div className="aspect-[210/297] max-w-[250px] mx-auto rounded-lg bg-neutral-200" />
            <div className="mt-4 h-4 w-3/4 mx-auto rounded bg-neutral-200" />
            <div className="mt-4 h-9 rounded bg-neutral-200" />
        </article>
    )
}

export function CatalogsGridClient({
    initialCategories,
}: {
    initialCategories?: Category[];
}) {
    const { data: categories, isLoading, isFetching, isError } = useCategories(initialCategories)
    const catalogs = (categories ?? []).filter((category) => Boolean(getCatalogFromCategory(category)))

    if (isLoading || (isFetching && catalogs.length === 0)) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
                {Array.from({ length: 8 }).map((_, idx) => (
                    <CatalogCardSkeleton key={idx} />
                ))}
            </div>
        )
    }

    if (isError) {
        return (
            <div className="text-center text-sm text-neutral-600 py-10">
                Catalogs yüklenemedi. Lütfen sayfayı yenileyin.
            </div>
        )
    }

    if (catalogs.length === 0) {
        return (
            <div className="text-center text-sm text-neutral-600 py-10">
                Henüz yayınlanmış katalog bulunmuyor.
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
            {catalogs.map((category, index) => (
                <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 22, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                        type: "spring",
                        stiffness: 180,
                        damping: 24,
                        delay: index * 0.06,
                    }}
                >
                    <CatalogCard category={category} index={index} />
                </motion.div>
            ))}
        </div>
    )
}
