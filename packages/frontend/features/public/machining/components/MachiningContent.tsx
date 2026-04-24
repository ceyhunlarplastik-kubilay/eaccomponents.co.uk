"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: EASE_OUT,
        },
    },
};

export function MachiningContent() {
    return (
        <main className="bg-white">

            {/* HERO */}
            <PageHero
                title="Machining"
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: "Services" },
                ]}
            />
            {/* ================= 1. BLOCK ================= */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

                    {/* TEXT */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        <h4 className="text-xl font-semibold text-[var(--color-brand)]">
                            Services
                        </h4>
                        <h2 className="text-2xl md:text-3xl font-semibold text-neutral-900 -mt-4">
                            What is Machining?
                        </h2>

                        <p className="text-muted-foreground leading-relaxed">
                            Machining is a production method used in the processing of metal and other materials. This method is generally used for shaping and machining metal parts and produces metal chips. Machining includes various sub-processes and generally covers operations such as turning, milling, drilling, grinding.
                        </p>
                    </motion.div>

                    {/* IMAGE */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="relative h-[320px] rounded-2xl overflow-hidden"
                    >
                        <Image
                            src="/logos/machining-1.png"
                            alt="Machining"
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                </div>
            </section>

            {/* ================= 2. BLOCK ================= */}
            <section className="py-20 bg-[var(--color-section-bg)]">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-stretch">

                    {/* IMAGE */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full rounded-2xl overflow-hidden"
                    >
                        <Image
                            src="/logos/machining-2.jpg"
                            alt="Machining"
                            fill
                            className="object-cover"
                        />
                    </motion.div>

                    {/* TEXT */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        <div className="space-y-2 group hover:translate-x-1 transition">
                            {/* ÜST SATIR: ICON + BAŞLIK */}
                            <div className="flex items-center gap-3">
                                <Check className="text-[var(--color-brand)] w-6 h-6 shrink-0" />
                                <h4 className="font-semibold text-[var(--color-brand)]">
                                    Turning:
                                </h4>
                            </div>
                            {/* ALT SATIR: PARAGRAF */}
                            <p className="text-muted-foreground leading-relaxed text-sm pl-9">
                                The turning process involves turning a material on a lathe on a rotating spindle, allowing a cutting tool to form a shape on the material. This method is generally used to produce cylindrical parts.
                            </p>
                        </div>
                        <div className="space-y-2 group hover:translate-x-1 transition">
                            {/* ÜST SATIR: ICON + BAŞLIK */}
                            <div className="flex items-center gap-3">
                                <Check className="text-[var(--color-brand)] w-6 h-6 shrink-0" />
                                <h4 className="font-semibold text-[var(--color-brand)]">
                                    Milling:
                                </h4>
                            </div>
                            {/* ALT SATIR: PARAGRAF */}
                            <p className="text-muted-foreground leading-relaxed text-sm pl-9">
                                Milling involves the movement of a rotating cutting tool on a workbench fixed on a material to create the desired shape. This method is widely used to produce flat surfaces, grooves and complex shapes.
                            </p>
                        </div>
                        <div className="space-y-2 group hover:translate-x-1 transition">
                            {/* ÜST SATIR: ICON + BAŞLIK */}
                            <div className="flex items-center gap-3">
                                <Check className="text-[var(--color-brand)] w-6 h-6 shrink-0" />
                                <h4 className="font-semibold text-[var(--color-brand)]">
                                    Drilling:
                                </h4>
                            </div>
                            {/* ALT SATIR: PARAGRAF */}
                            <p className="text-muted-foreground leading-relaxed text-sm pl-9">
                                Drilling is used to make holes in the material. In drilling, holes are drilled into the material, usually using a rotating drill bit.
                            </p>
                        </div>
                        <div className="space-y-2 group hover:translate-x-1 transition">
                            {/* ÜST SATIR: ICON + BAŞLIK */}
                            <div className="flex items-center gap-3">
                                <Check className="text-[var(--color-brand)] w-6 h-6 shrink-0" />
                                <h4 className="font-semibold text-[var(--color-brand)]">
                                    Grinding:
                                </h4>
                            </div>
                            {/* ALT SATIR: PARAGRAF */}
                            <p className="text-muted-foreground leading-relaxed text-sm pl-9">
                                Grinding is used to smooth, polish or shape the surface of material within a certain tolerance. The grinding process often plays an important role in the production of precision parts and the improvement of surface quality.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
