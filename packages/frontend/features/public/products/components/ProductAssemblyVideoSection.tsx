import { Clapperboard } from "lucide-react"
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

export default function ProductAssemblyVideoSection({ product }: Props) {
    return (
        <ProductAssetFeatureSection
            productName={product.name}
            assets={product.assets}
            role="ASSEMBLY_VIDEO"
            badgeIcon={<Clapperboard size={14} />}
            badgeLabel="Assembly Video"
            title="Assembly Video"
            description="Watch the installation and assembly steps in the video to complete the application faster. You can contact our team for special assembly needs."
            openButtonLabel="Open Assembly Video"
            missingMessage="Assembly video has not been added for this product yet. You can request the assembly video by creating a request."
        />
    )
}
