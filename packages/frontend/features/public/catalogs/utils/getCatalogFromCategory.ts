export function getCatalogFromCategory(category: any) {
    return category.assets?.find(
        (a: any) =>
            (a.type === "PDF" || a.mimeType === "application/pdf") &&
            (a.role === "DOCUMENT" || a.role === "PRIMARY")
    )
}

export function getCatalogCoverFromCategory(category: any) {
    const assets = category?.assets ?? [];
    return (
        assets.find((a: any) => a.type === "IMAGE" && a.role === "CATALOG_COVER") ??
        assets.find((a: any) => a.type === "IMAGE" && a.role === "GALLERY") ??
        assets.find((a: any) => a.type === "IMAGE" && a.role !== "PRIMARY") ??
        null
    );
}
