import type { Metadata } from "next";
import { SuggestionForm } from "@/features/public/suggestion/components/SuggestionForm";

export const metadata: Metadata = {
    title: "Suggestion & Complaint",
    description:
        "EAC Components suggestion and complaint form. Share your feedback with us.",
};

export default function SuggestionPage() {
    return (
        <main>
            <SuggestionForm />
        </main>
    );
}