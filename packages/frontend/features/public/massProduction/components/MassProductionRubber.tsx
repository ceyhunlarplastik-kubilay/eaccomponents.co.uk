"use client";

import Image from "next/image";
import { motion } from "motion/react";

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

export function MassProductionRubber() {
    return (
        <>
            <section id="rubber" className="py-20">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-stretch">
                    {/* IMAGE */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="relative w-full aspect-[3/4] lg:aspect-auto lg:h-full rounded-2xl overflow-hidden"
                    >
                        <Image
                            src="/logos/rubber.png"
                            alt="Rubber Mass Production"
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
                            Mass Production
                        </h2>
                        <h4 className="text-xl font-semibold text-[var(--color-brand-blue)] -mt-4">
                            Rubber
                        </h4>

                        <p className="leading-relaxed">
                            Hydraulic presses are used in the mass production process, especially for the production of rubber products. Rubber is an elastic and durable material and is used in a number of industries, particularly in automotive, electronics, medical and construction widely used in industries.
                        </p>
                        <p className="leading-relaxed">
                            Hydraulic presses provide an effective and efficient method for mass production of rubber products. This process widely used in the production of rubber gaskets, gasket profiles, rubber parts and similar products.
                        </p>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
