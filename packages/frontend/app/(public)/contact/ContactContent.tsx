"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import {
    Phone,
    Mail,
    MapPin,
    Navigation,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Spinner } from "@/components/ui/spinner";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
    suggestionFormSchema,
    type SuggestionFormValues,
} from "@/features/public/suggestion/schema";

export default function ContactContent() {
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
        register,
        formState: { isSubmitting },
        watch,
        setValue,
    } = form;

    const consent = watch("consent");

    const onSubmit = async (data: SuggestionFormValues) => {
        if (!data.consent) return;
        if (data.website) return;

        console.log("CONTACT FORM:", data);
        await new Promise((r) => setTimeout(r, 1200));
    };

    return (
        <main className="bg-white">
            {/* MAP */}
            <section className="w-full h-[520px] md:h-[600px]">
                <iframe
                    src="https://www.google.com/maps?q=EAC+Components&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    title="EAC Components Location"
                />
            </section>

            {/* CONTACT */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid lg:grid-cols-2 gap-12 items-stretch">

                    {/* LEFT */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="rounded-3xl border border-neutral-200 p-8 md:p-10 shadow-sm bg-white h-full flex flex-col">
                            <h2 className="text-3xl font-semibold mb-6">
                                Contact Information
                            </h2>

                            <p className="text-muted-foreground leading-relaxed mb-10">
                                Catalogue request, product request, stock status, need determination,
                                certificate inquiry, special production, mass production, shipment
                                status, import regulations, customs processes, etc.
                            </p>

                            <div className="space-y-8 text-neutral-700 mb-10">
                                <div className="flex gap-4 items-start">
                                    <div className="bg-[var(--color-brand-blue)]/10 p-3 rounded-xl">
                                        <Phone className="text-[var(--color-brand-blue)] w-6 h-6" />
                                    </div>

                                    <a
                                        href="https://wa.me/447876730554"
                                        target="_blank"
                                        className="flex items-center gap-2 font-medium text-neutral-900 hover:text-green-600 transition"
                                        rel="noreferrer"
                                    >
                                        <SiWhatsapp className="w-4 h-4 text-green-500" />
                                        +44 (0) 7876 730554
                                    </a>
                                </div>

                                <div className="flex gap-4 items-start">
                                    <div className="bg-[var(--color-brand-blue)]/10 p-3 rounded-xl">
                                        <Mail className="text-[var(--color-brand-blue)] w-6 h-6" />
                                    </div>
                                    <div>
                                        <p>sales@eaccomponents.co.uk</p>
                                        <p>info@eaccomponents.co.uk</p>
                                    </div>
                                </div>

                                <div className="flex gap-4 items-start">
                                    <div className="bg-[var(--color-brand-blue)]/10 p-3 rounded-xl">
                                        <MapPin className="text-[var(--color-brand-blue)] w-6 h-6" />
                                    </div>
                                    <p>
                                        20 Pinfold Lane,<br />
                                        Sleaford, Lincolnshire England NG34 8QE
                                    </p>
                                </div>
                            </div>

                            <div className="mt-auto">
                                <Button
                                    className="w-full bg-[var(--color-brand-blue)] text-white hover:bg-black py-6 rounded-xl"
                                    onClick={() =>
                                        window.open(
                                            "https://www.google.com/maps?q=EAC+Components",
                                            "_blank"
                                        )
                                    }
                                >
                                    <Navigation className="w-5 h-5 mr-2" />
                                    Get Directions
                                </Button>
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT FORM */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="rounded-3xl border border-neutral-200 p-8 md:p-10 shadow-sm bg-white h-full flex flex-col">
                            <h3 className="text-3xl font-semibold mb-2">
                                Contact Form
                            </h3>

                            <p className="text-muted-foreground mb-10">
                                Fill out the form to start an interaction with us.
                            </p>

                            <Form {...form}>
                                <form
                                    onSubmit={handleSubmit(onSubmit)}
                                    className="space-y-5 flex flex-col flex-1"
                                >
                                    <Input
                                        {...register("fullName")}
                                        placeholder="Full Name"
                                        className="w-full rounded-xl h-12 bg-neutral-50/50 focus-visible:ring-[var(--color-brand-blue)]"
                                    />

                                    <Input
                                        {...register("email")}
                                        type="email"
                                        placeholder="Email"
                                        className="w-full rounded-xl h-12 bg-neutral-50/50 focus-visible:ring-[var(--color-brand-blue)]"
                                    />

                                    <Input
                                        {...register("phone")}
                                        placeholder="Phone"
                                        className="w-full rounded-xl h-12 bg-neutral-50/50 focus-visible:ring-[var(--color-brand-blue)]"
                                    />

                                    <Textarea
                                        {...register("message")}
                                        rows={4}
                                        placeholder="Message"
                                        className="w-full rounded-xl bg-neutral-50/50 focus-visible:ring-[var(--color-brand-blue)]"
                                    />

                                    {/* CONSENT */}
                                    <div className="flex items-start gap-3">
                                        <Checkbox
                                            checked={consent}
                                            onCheckedChange={(val) =>
                                                setValue("consent", Boolean(val))
                                            }
                                        />

                                        <Link
                                            href="/privacy-policy"
                                            target="_blank"
                                            className="text-sm text-muted-foreground underline"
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

                                    <div className="mt-auto pt-4">
                                        <Button
                                            type="submit"
                                            disabled={isSubmitting || !consent}
                                            className="w-full py-6 bg-[var(--color-brand-blue)] text-white hover:bg-black"
                                        >
                                            {isSubmitting ? <Spinner /> : "Send"}
                                        </Button>
                                    </div>
                                </form>
                            </Form>
                        </div>
                    </motion.div>

                </div>
            </section>
        </main>
    );
}
