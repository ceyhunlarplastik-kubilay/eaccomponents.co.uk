"use client";

import {
    BookOpen,
    Building,
    UserCircle,
    PhoneCall,
    MapPin,
} from "lucide-react";
import { BaseFormDialog } from "@/components/dialogs/BaseFormDialog";
import {
    catalogRequestSchema,
    type CatalogRequestValues,
} from "@/components/dialogs/schemas";
import { FormInputWithIcon } from "@/components/ui/FormInputWithIcon";

type Props = {
    className?: string;
};

export function CatalogRequestDialog({ className }: Props) {
    const defaultValues: CatalogRequestValues = {
        companyName: "",
        fullName: "",
        phone: "",
        address: "",
    };

    return (
        <BaseFormDialog<CatalogRequestValues>
            title="Request a Catalog"
            description="Submit your catalog request, and we will send it to you by email."
            schema={catalogRequestSchema}
            defaultValues={defaultValues}
            trigger={
                <button
                    className={`flex items-center gap-2 transition ${className ?? "text-white/70 hover:text-white"}`}
                >
                    <BookOpen className="h-3.5 w-3.5 text-[var(--color-brand)]" />
                    Request a Catalog
                </button>
            }
        >
            {(form) => (
                <>
                    <FormInputWithIcon
                        control={form.control}
                        name="companyName"
                        placeholder="Company Name"
                        icon={Building}
                        type="text"
                    />

                    <FormInputWithIcon
                        control={form.control}
                        name="fullName"
                        placeholder="Full Name"
                        icon={UserCircle}
                        type="text"
                    />

                    <FormInputWithIcon
                        control={form.control}
                        name="phone"
                        placeholder="Phone (e.g., +44 (0) 7876 730554)"
                        icon={PhoneCall}
                        mask="+44 (0) 0000 000000"
                    />

                    <FormInputWithIcon
                        control={form.control}
                        name="address"
                        placeholder="Address"
                        icon={MapPin}
                        type="text"
                    />
                </>
            )}
        </BaseFormDialog>
    );
}