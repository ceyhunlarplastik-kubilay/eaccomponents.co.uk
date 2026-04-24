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

export function ArgeContent() {
    return (
        <main className="bg-white">

            {/* HERO */}
            <PageHero
                title="R&D and Prototyping"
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
                        className="space-y-5"
                    >
                        <h2 className="text-2xl md:text-3xl font-semibold text-neutral-900">
                            R&D and Prototype Development Processes
                        </h2>

                        <p className="text-muted-foreground leading-relaxed">
                            R&D (Research and Development) and prototype development is the process of innovation and progress of an organisation or company. plays a critical role in the process. These processes include the creation of new products, services or business processes, is used for optimisation and testing.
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
                            src="/logos/arge-1.webp"
                            alt="Ar-Ge"
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                </div>
            </section>

            {/* ================= 2. BLOCK ================= */}
            <section className="py-20 bg-[var(--color-section-bg)]">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

                    {/* IMAGE */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="relative h-[320px] rounded-2xl overflow-hidden"
                    >
                        <Image
                            src="/logos/arge-2.webp"
                            alt="Prototipleme"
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
                        <h2 className="text-2xl md:text-3xl font-semibold text-neutral-900">
                            R&D (Research and Development)
                        </h2>

                        <div className="flex gap-3 items-start">
                            <Check className="text-green-500 mt-1 w-6 h-6 shrink-0" />
                            <p className="text-muted-foreground leading-relaxed">
                                Innovation and Progress: R&D means the discovery and development of new ideas and technologies. This is critical for the company to maintain its competitive advantage.
                            </p>
                        </div>
                        <div className="flex gap-3 items-start">
                            <Check className="text-green-500 mt-1 w-6 h-6 shrink-0" />
                            <p className="text-muted-foreground leading-relaxed">
                                Product and Process Development: R&D activities can be carried out to improve existing products or business processes and make them more efficient. This can improve the quality of products and optimise production processes.
                            </p>
                        </div>
                        <div className="flex gap-3 items-start">
                            <Check className="text-green-500 mt-1 w-6 h-6 shrink-0" />
                            <p className="text-muted-foreground leading-relaxed">
                                Market Analysis: R&D can be used to understand market trends and customer needs. This can help in the development of products and services in line with future demands.
                            </p>
                        </div>
                        <div className="flex gap-3 items-start">
                            <Check className="text-green-500 mt-1 w-6 h-6 shrink-0" />
                            <p className="text-muted-foreground leading-relaxed">
                                Technological Competition: R&D activities can be used to gain a technological competitive advantage. Innovative technologies and solutions can help the company maintain its leadership in its industry.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ================= 3. BLOCK ================= */}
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
                        <h2 className="text-2xl md:text-3xl font-semibold text-neutral-900">
                            Prototype Development:
                        </h2>

                        <div className="flex gap-3 items-start">
                            <Check className="text-green-500 mt-1 w-6 h-6 shrink-0" />
                            <p className="text-muted-foreground leading-relaxed">
                                Physical Product or Process Modelling: Prototype development involves creating a physical model of an idea or concept. This is important for identifying design flaws and making improvements.
                            </p>
                        </div>
                        <div className="flex gap-3 items-start">
                            <Check className="text-green-500 mt-1 w-6 h-6 shrink-0" />
                            <p className="text-muted-foreground leading-relaxed">
                                Testing and Feedback: Prototypes can be tested under real world conditions. This is used to evaluate the performance of the product or process and to gather customer feedback.
                            </p>
                        </div>
                        <div className="flex gap-3 items-start">
                            <Check className="text-green-500 mt-1 w-6 h-6 shrink-0" />
                            <p className="text-muted-foreground leading-relaxed">
                                Cost and Time Savings: The prototype development phase can help avoid costly errors and save time in the final product or process. Early detection of errors that are difficult to correct in later stages is possible.
                            </p>
                        </div>
                        <div className="flex gap-3 items-start">
                            <Check className="text-green-500 mt-1 w-6 h-6 shrink-0" />
                            <p className="text-muted-foreground leading-relaxed">
                                Fostering Innovation: Prototypes foster a culture of innovation within the company. It allows creative ideas to be expressed in a concrete way and allows team members to see their contributions.
                            </p>
                        </div>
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
                            src="/logos/arge-3.png"
                            alt="Planlama"
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                </div>
            </section>

            {/* ================= 4. BLOCK ================= */}
            <section className="py-20 bg-[var(--color-section-bg)]">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="text-xl md:text-lg font-medium text-[var(--color-brand)] leading-relaxed"
                    >
                        R&D and prototype development processes ensure the sustainability of an organisation and provide competitive advantage. and to better respond to customer needs. Well-planned R&D and effective prototype development processes can contribute to the growth and success of a company.
                    </motion.p>
                </div>
            </section>

        </main>
    );
}
