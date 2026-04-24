import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Contact`,
        description: `Contact EAC Components`,
        openGraph: {
            title: `Contact`,
            description: `Contact EAC Components`,
            type: "website",
            url: `https://eaccomponents.co.uk/contact`,
        },
        alternates: {
            canonical: `https://eaccomponents.co.uk/contact`,
        },
    }
}

export default function ContactPage() {
    return <ContactContent />;
}
