"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import {
    User,
    Mail,
    PhoneCall,
    MessageSquare,
} from "lucide-react";

import {
    suggestionFormSchema,
    type SuggestionFormValues,
} from "../schema";

import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Checkbox } from "@/components/ui/checkbox";
import { FormInputWithIcon } from "@/components/ui/FormInputWithIcon";

export function SuggestionForm() {
    const form = useForm<SuggestionFormValues>({
        resolver: zodResolver(suggestionFormSchema),
        defaultValues: {
            fullName: "",
            email: "",
            phone: "",
            type: "suggestion",
            message: "",
            consent: false,
        },
    });

    const {
        handleSubmit,
        control,
        formState: { isSubmitting },
        register,
        watch,
        setValue,
    } = form;

    const consent = watch("consent");

    const onSubmit = async (data: SuggestionFormValues) => {
        if (!data.consent) return;
        if (data.website) return;

        console.log("FORM:", data);
        await new Promise((r) => setTimeout(r, 1200));
    };

    return (
        <div className="bg-neutral-50">
            {/* ================= HERO ================= */}
            <section className="relative h-[35vh] min-h-[260px] overflow-hidden">
                <img
                    src="/logos/hr.jpg"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60" />

                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
                    <h1 className="text-white text-3xl md:text-4xl font-semibold">
                        Suggestion & Complaint
                    </h1>

                    <p className="mt-4 text-white/90 max-w-2xl leading-relaxed">
                        Your feedback is of great importance to us in order to provide you with better service.
                        You can send your opinions, suggestions and complaints about our business through this form.
                    </p>
                </div>
            </section>

            {/* ================= FORM ================= */}
            <section className="relative pb-24 px-6">
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-2xl mx-auto -mt-12 md:-mt-16"
                >
                    <div className="rounded-3xl bg-white shadow-2xl p-8 md:p-10">
                        <Form {...form}>
                            <form
                                onSubmit={handleSubmit(onSubmit)}
                                className="mt-8 space-y-6"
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
                                    placeholder="E-mail"
                                    icon={Mail}
                                />

                                <FormInputWithIcon
                                    control={control}
                                    name="phone"
                                    mask="+44 (000) 000-0000"
                                    placeholder="+44 (000) 000-0000"
                                    icon={PhoneCall}
                                />

                                {/* TYPE */}
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">
                                        Notification Type
                                    </p>

                                    <div className="flex gap-4">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="radio" value="suggestion" {...register("type")} />
                                            Suggestion
                                        </label>

                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input type="radio" value="complaint" {...register("type")} />
                                            Complaint
                                        </label>
                                    </div>
                                </div>

                                <FormInputWithIcon
                                    control={control}
                                    name="message"
                                    textarea
                                    rows={5}
                                    placeholder="Your message"
                                    icon={MessageSquare}
                                />

                                {/* ✅ CONSENT */}
                                <div className="flex items-start gap-3">
                                    <Checkbox
                                        checked={consent}
                                        onCheckedChange={(val) => setValue("consent", Boolean(val))}
                                    />

                                    <Link
                                        href="/privacy-policy"
                                        target="_blank"
                                        className="text-sm text-muted-foreground hover:text-neutral-900 underline cursor-pointer"
                                    >
                                        I have read and accept the Privacy Policy.
                                    </Link>
                                </div>

                                {/* honeypot */}
                                <input
                                    type="text"
                                    className="hidden"
                                    {...register("website")}
                                />

                                {/* BUTTON */}
                                <Button
                                    type="submit"
                                    disabled={isSubmitting || !consent}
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
                                        "Submit"
                                    )}
                                </Button>
                            </form>
                        </Form>
                    </div>
                </motion.div>
            </section>
        </div>
    );
}
