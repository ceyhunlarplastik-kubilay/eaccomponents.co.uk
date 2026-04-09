"use client";

import Image from "next/image";
import { motion } from "motion/react";

export function AboutDetails() {
    return (
        <div>

            {/* ================= DEVELOPMENT ================= */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">

                    {/* IMAGE */}
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="relative w-full max-w-4xl mx-auto h-[300px] md:h-[380px] rounded-3xl overflow-hidden mb-12"
                    >
                        <Image
                            src="/logos/eac-about-us-3.webp"
                            alt="EAC Components Production"
                            fill
                            className="object-cover transition-transform duration-700 hover:scale-105"
                        />
                    </motion.div>

                    {/* TEXT */}
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="max-w-5xl mx-auto space-y-6 leading-relaxed text-muted-foreground"
                    >

                        <p className="text-lg md:text-xl text-neutral-900 font-medium">
                            Additionally, when customers request custom products in plastic, bakelite, rubber, and metal accessories and fasteners, we conduct R&D, produce prototypes, prepare molds for serial production, and manage serial manufacturing. This allows us to oversee the entire product development process from start to finish.
                        </p>

                        <p>
                            Bu doğrultuda günümüz ticaretinin ihtiyaçlarını karşılama amacıyla da
                            girişimlerde bulunduk.
                        </p>

                        <p>
                            We continuously monitor technological advancements and industry trends, ensuring that we keep up with developments. To address current trade needs, we have increased our R&D investments and launched our R&D and 3D unit in 2018. We now offer free R&D and planning services to our clients.
                        </p>

                        <p>
                            As a company encompassing 3D printing, planning, molding, serial production, assembly, packaging, and shipping processes, we successfully meet the prototyping and research and development needs of our customers before production.
                        </p>

                        <p>
                            At EAC Components, we focus on bringing your ideas to life and continue to deliver exceptional service.
                        </p>
                        <p>
                            You think, we decide together, we produce.
                        </p>
                    </motion.div>

                </div>
            </section>


            {/* ================= MOTTO ================= */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

                    {/* BACKGROUND QUOTE */}
                    <div className="absolute right-10 top-10 text-[200px] text-neutral-200/40 blur-[2px] font-serif select-none pointer-events-none hidden lg:block">
                        “”
                    </div>

                    {/* IMAGE (VERTICAL FULL) */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        className="relative h-[420px] md:h-[520px] w-full rounded-3xl overflow-hidden"
                    >
                        <Image
                            src="/logos/eac-about-us-4.webp"
                            alt="EAC Components Motto"
                            fill
                            className="object-contain transition-transform duration-700 hover:scale-105"
                        />
                    </motion.div>

                    {/* TEXT */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        className="space-y-6 relative z-10"
                    >
                        <h2 className="text-3xl md:text-5xl font-semibold text-neutral-900 leading-tight">
                            Your{" "}
                            <span className="text-[var(--color-brand-blue)]">Leading</span>{" "}
                            Solution Partner for Plastic Needs!
                        </h2>

                        <p className="italic text-xl md:text-2xl font-bold tracking-wide">
                            “With High Quality and Safety Standards…”
                        </p>

                        <p className="text-muted-foreground leading-relaxed text-lg md:text-xl">
                            The heart and soul of a company lie in creativity and innovation. However,
                            without perseverance and a love for the work, success is unattainable.
                            Since the day we started, EAC Components has been crowning our passion for
                            our work with determination.
                        </p>
                    </motion.div>

                </div>
            </section>

        </div>
    );
}
