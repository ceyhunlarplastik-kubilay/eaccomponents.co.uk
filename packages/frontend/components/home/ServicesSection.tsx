"use client"

import ColorChangeCards from "@/components/ui/color-change-card";
import { motion } from "motion/react";

export function ServicesSection() {
    return (
        <section className="relative bg-[var(--color-section-bg)] pb-14 md:pb-20 lg:pb-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                {/* LEFT – TEXT CONTENT */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    viewport={{ once: true }}
                    animate={{ opacity: 1 }}
                    className="mb-8 md:mb-10 lg:mb-12 max-w-3xl"
                >
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[var(--color-brand-blue)] mb-2">
                        OUR SERVICES
                    </h2>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-2 leading-tight">
                        From Prototype to Mass Production
                    </h3>
                </motion.div>
                <ColorChangeCards />
            </div>
        </section>
    );
}
