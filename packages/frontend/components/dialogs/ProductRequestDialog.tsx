"use client";

import {
    FileText,
    Building,
    UserCircle,
    PhoneCall,
    Mail,
    PackageSearch,
} from "lucide-react";
import { BaseFormDialog } from "@/components/dialogs/BaseFormDialog";
import {
    productRequestSchema,
    type ProductRequestValues,
} from "@/components/dialogs/schemas";
import { FormInputWithIcon } from "@/components/ui/FormInputWithIcon";

type Props = {
    className?: string;
};

export function ProductRequestDialog({ className }: Props) {
    const defaultValues: ProductRequestValues = {
        companyName: "",
        fullName: "",
        phone: "",
        email: "",
        product: "",
    };

    return (
        <BaseFormDialog<ProductRequestValues>
            title="Request a Product"
            description="Share the product information you want, and we will contact you."
            schema={productRequestSchema}
            defaultValues={defaultValues}
            trigger={
                <button
                    className={`flex items-center gap-2 transition ${className ?? "text-white/70 hover:text-white"}`}
                >
                    <FileText className="h-3.5 w-3.5 text-[var(--color-brand)]" />
                    Request a Product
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
                        name="email"
                        placeholder="E-mail address"
                        icon={Mail}
                        type="email"
                    />

                    <FormInputWithIcon
                        control={form.control}
                        name="product"
                        placeholder="Requested product"
                        icon={PackageSearch}
                        type="text"
                    />
                </>
            )}
        </BaseFormDialog>
    );
}