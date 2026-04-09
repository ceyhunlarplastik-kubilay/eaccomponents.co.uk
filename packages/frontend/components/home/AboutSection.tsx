"use client";

import { motion } from "motion/react";
import { InfoCard } from "@/components/ui/info-card";
import { StatsBar } from "@/components/icons/StatsBar";

export function AboutSection() {
    return (
        <section className="relative bg-muted/30 pt-12 overflow-hidden">
            <div className="mx-auto max-w-7xl px-6 lg:px-10">
                <div className="flex flex-col lg:flex-row items-stretch justify-between gap-12 lg:gap-20">
                    {/* LEFT – TEXT */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="flex flex-col justify-center lg:w-[45%]"
                    >
                        <h2 className="text-m md:text-l font-bold mb-2 text-[var(--color-brand-blue)]">
                            WHAT IS
                        </h2>

                        <h3 className="text-2xl md:text-3xl font-semibold mb-2">
                            EAC Components?
                        </h3>

                        <h4 className="text-l md:text-l font-semibold text-muted-foreground mb-2">
                            Among the 35.000 item product group within EAC Components products that appeal to the end user and can be considered as spare parts we determine,
                        </h4>

                        <p className="text-lg md:text-l text-muted-foreground leading-relaxed mb-2">
                            Packaged product, which has become the most important sales element of today's trade and the 3S service that wraps, stores and sells in order to be able to provide our customers
                        </p>

                        <p className="text-lg md:text-l text-muted-foreground leading-relaxed mb-6">
                            By analysing the regional usage needs of the products we will sell and we determine the sale to our dealers such as packaging, display and barcoding. We offer a combination of facilitating elements. We package these products in the quantity required by end users and distribute them to our dealers. for sale.
                        </p>

                        <p className="text-lg md:text-l text-muted-foreground leading-relaxed mb-8">
                            In addition, in all our product packaging, the material content of the product certificates, durability test analyses and user manuals We support the comfortable use of our products.
                        </p>
                    </motion.div>

                    {/* RIGHT – INFO CARD */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                        viewport={{ once: true }}
                        className="h-full lg:w-[45%]"
                    >
                        <InfoCard
                            image="/logos/ekibimiz-banner.jpg"
                            title="200+ Employees and the Path to Global Success"
                            description="Since 2001, EAC Components has been carrying the load for our customers with dedication, thanks to our strong infrastructure and innovative stance. We are continuously evolving for all our stakeholders."
                            ctaPrimary="About Us"
                            ctaSecondary="Contact"
                            ctaPrimaryHref="/about-us"
                            ctaSecondaryHref="/contact"
                            className="h-full shadow-2xl"
                        />
                    </motion.div>
                </div>
                <div className="mt-16">
                    <StatsBar />
                </div>
            </div>
        </section>
    );
}
