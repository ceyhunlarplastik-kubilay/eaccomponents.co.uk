import { FileText } from "lucide-react"
import ProductAssetFeatureSection from "@/features/public/products/components/ProductAssetFeatureSection"

type Asset = {
    id: string
    role?: string
    mimeType?: string
    url?: string
}

type Props = {
    product: {
        name: string
        assets?: Asset[]
    }
}

export default function ProductTechnicalDrawingSection({ product }: Props) {
    return (
        <ProductAssetFeatureSection
            productName={product.name}
            assets={product.assets}
            role="TECHNICAL_DRAWING"
            badgeIcon={<FileText size={14} />}
            badgeLabel="Technical Drawing"
            title="Technical Drawing"
            description="You can review the dimension and form details on the technical drawing of the product. For more comprehensive technical documentation and special requests, please contact our team."
            openButtonLabel="Open Technical Drawing"
            missingMessage="Technical drawing has not been added for this product yet. You can request the technical drawing by creating a request."
        />
    )
}
