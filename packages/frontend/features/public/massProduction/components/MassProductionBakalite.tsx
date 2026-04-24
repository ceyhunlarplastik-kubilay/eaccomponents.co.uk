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

export function MassProductionBakalite() {
    return (
        <>
            <section id="bakelite" className="py-20">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-stretch">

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
                            Bakalite
                        </h4>

                        <p className="leading-relaxed">
                            Bakalite is a hard thermosetting plastic resistant to heat and chemicals. Due to its electrical insulation properties, it is widely used in the electrical and electronics industry. It is also preferred in kitchenware, telephone bodies and various industrial equipment.
                        </p>
                        <p className="leading-relaxed">
                            Bakalite, which can be easily converted into the desired shape by molding method, maintains its mechanical strength even at high temperatures. Thanks to these properties, it holds an important place in the industry as a durable, reliable and cost-effective material.
                        </p>
                        <p className="leading-relaxed">
                            Although modern plastics have emerged today, bakelite is still preferred in some special applications.
                        </p>
                    </motion.div>

                    {/* IMAGE */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="relative w-full aspect-[3/4] lg:aspect-auto lg:h-full rounded-2xl overflow-hidden"
                    >
                        <Image
                            src="/logos/bakalite.png"
                            alt="Bakalit Seri Üretim"
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                </div>
            </section>
        </>
    );
}
