import { Box } from "lucide-react"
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

export default function Product3DModelSection({ product }: Props) {
    return (
        <ProductAssetFeatureSection
            productName={product.name}
            assets={product.assets}
            role="MODEL_3D"
            badgeIcon={<Box size={14} />}
            badgeLabel="3D Model"
            title="3D Model"
            description="You can review the dimension and form details on the 3D model of the product. For more comprehensive technical documentation and special requests, please contact our team."
            openButtonLabel="Open 3D Model"
            missingMessage="3D model has not been added for this product yet. You can request the 3D model by creating a request."
        />
    )
}
