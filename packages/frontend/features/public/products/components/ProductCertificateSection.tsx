import { ShieldCheck } from "lucide-react"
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

export default function ProductCertificateSection({ product }: Props) {
    return (
        <ProductAssetFeatureSection
            productName={product.name}
            assets={product.assets}
            role="CERTIFICATE"
            badgeIcon={<ShieldCheck size={14} />}
            badgeLabel="Certificate"
            title="Certificate"
            description="You can review the quality and compliance certificates of the product in this section. If you need detailed documents, our team will be happy to assist you."
            openButtonLabel="Open Certificate"
            missingMessage="Certificate has not been added for this product yet. You can request the certificate by creating a request."
        />
    )
}
