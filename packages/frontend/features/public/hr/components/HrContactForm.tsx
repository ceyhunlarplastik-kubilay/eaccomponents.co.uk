"use client";

import { useState } from "react";
import Link from "next/link";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import {
    User,
    Mail,
    PhoneCall,
    MapPin,
    GraduationCap,
    Building2,
    MessageSquare,
    FileUp,
} from "lucide-react";

import { hrFormSchema, type HrFormValues } from "@/features/public/hr/schema";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Checkbox } from "@/components/ui/checkbox";

import { FormInputWithIcon } from "@/components/ui/FormInputWithIcon";
import { FormFileUpload } from "@/components/ui/FormFileUpload";

export default function HrContactForm() {
    const [accepted, setAccepted] = useState(false);

    const form = useForm<HrFormValues>({
        resolver: zodResolver(hrFormSchema),
        defaultValues: {
            fullName: "",
            email: "",
            phone: "",
            address: "",
            education: "",
            department: "",
            message: "",
            cv: undefined,
        },
    });

    const {
        handleSubmit,
        control,
        formState: { isSubmitting },
    } = form;

    const onSubmit = async (data: HrFormValues) => {
        if (!accepted) return; // ekstra güvenlik

        if (data.website) return;

        await new Promise((r) => setTimeout(r, 1200));
        console.log("HR FORM:", data);
    };

    return (
        <section id="hr-form" className="relative pb-24 bg-neutral-50">
            <div className="mx-auto max-w-2xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="rounded-3xl bg-white shadow-xl p-8 md:p-10"
                >
                    <h2 className="text-3xl font-semibold text-neutral-900 text-center">
                        Human Resources Form
                    </h2>

                    <Form {...form}>
                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="mt-10 space-y-6"
                        >
                            <FormInputWithIcon
                                control={control}
                                name="fullName"
                                placeholder="Full Name"
                                icon={User}
                            />

                            <FormInputWithIcon
                                control={control}
                                name="email"
                                type="email"
                                placeholder="E-mail Address"
                                icon={Mail}
                            />

                            <FormInputWithIcon
                                control={control}
                                name="phone"
                                mask="+44 (000) 000-0000"
                                placeholder="+44 (000) 000-0000"
                                icon={PhoneCall}
                            />

                            <FormInputWithIcon
                                control={control}
                                name="address"
                                placeholder="Address"
                                icon={MapPin}
                            />

                            <FormInputWithIcon
                                control={control}
                                name="education"
                                placeholder="Education Status"
                                icon={GraduationCap}
                            />

                            <FormInputWithIcon
                                control={control}
                                name="department"
                                placeholder="Department"
                                icon={Building2}
                            />

                            <FormInputWithIcon
                                control={control}
                                name="message"
                                textarea
                                rows={5}
                                placeholder="Tell us about yourself and your application"
                                icon={MessageSquare}
                            />

                            <FormFileUpload
                                control={control}
                                name="cv"
                                icon={FileUp}
                                label="Upload CV (PDF · max 5MB)"
                            />

                            {/* Honeypot */}
                            <input
                                type="text"
                                tabIndex={-1}
                                autoComplete="off"
                                className="hidden"
                                {...form.register("website")}
                            />

                            {/* ✅ CHECKBOX */}
                            <div className="flex items-start gap-3">
                                <Checkbox
                                    checked={accepted}
                                    onCheckedChange={(val) => setAccepted(Boolean(val))}
                                />

                                <Link
                                    href="/privacy-policy"
                                    target="_blank"
                                    className="text-sm text-muted-foreground hover:text-neutral-900 underline cursor-pointer"
                                >
                                    I have read and accept the Privacy Policy.
                                </Link>
                            </div>

                            {/* BUTTON */}
                            <Button
                                type="submit"
                                disabled={isSubmitting || !accepted}
                                className="
                  w-full rounded-xl py-6 text-base font-semibold
                  bg-[var(--color-brand-blue)] text-white
                  hover:bg-black hover:text-white
                  transition
                "
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center gap-2">
                                        <Spinner className="h-5 w-5" />
                                        Submitting...
                                    </span>
                                ) : (
                                    "Submit Application"
                                )}
                            </Button>
                        </form>
                    </Form>
                </motion.div>
            </div>
        </section>
    );
}