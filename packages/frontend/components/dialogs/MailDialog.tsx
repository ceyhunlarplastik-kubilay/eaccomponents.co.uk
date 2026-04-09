"use client";

import { Mail, UserCircle, PhoneCall, MessageSquareText } from "lucide-react";

import { BaseFormDialog } from "@/components/dialogs/BaseFormDialog";
import { mailSchema, type MailValues } from "@/components/dialogs/schemas";

import { FormInputWithIcon } from "@/components/ui/FormInputWithIcon";

export function MailDialog() {
    const defaultValues: MailValues = {
        fullName: "",
        phone: "",
        email: "",
        message: "",
    };

    return (
        <BaseFormDialog<MailValues>
            title="Send Mail"
            description="Send your message, we will get back to you as soon as possible."
            schema={mailSchema}
            defaultValues={defaultValues}
            submitLabel="Send Mail"
            trigger={
                <button className="flex items-center justify-center lg:justify-start gap-2 text-white/70 hover:text-white transition">
                    <Mail className="h-3.5 w-3.5 text-[var(--color-brand)]" />
                    Send Mail
                </button>
            }
        >
            {(form) => (
                <>
                    {/* Ad Soyad */}
                    <FormInputWithIcon
                        control={form.control}
                        name="fullName"
                        placeholder="Full Name"
                        icon={UserCircle}
                    />

                    {/* Telefon */}
                    <FormInputWithIcon
                        control={form.control}
                        name="phone"
                        placeholder="Phone (e.g., +44 7700 900123)"
                        icon={PhoneCall}
                        mask="+44 000 000 0000"
                    />

                    {/* Email */}
                    <FormInputWithIcon
                        control={form.control}
                        name="email"
                        placeholder="Your Email Address"
                        icon={Mail}
                        type="email"
                    />

                    {/* Mesaj (TEXTAREA) */}
                    <FormInputWithIcon
                        control={form.control}
                        name="message"
                        placeholder="Your Message"
                        icon={MessageSquareText}
                        textarea
                        rows={6}
                    />
                </>
            )}
        </BaseFormDialog>
    );
}
