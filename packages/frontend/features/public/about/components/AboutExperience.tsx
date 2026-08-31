"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export default function AboutExperience() {
    return (
        <section className="w-full flex flex-col lg:flex-row">
            {/* LEFT - IMAGE */}
            <div className="relative w-full lg:w-1/2 h-[320px] md:h-[420px] lg:h-auto">
                <Image
                    src="/logos/eac-about-us-2.webp"
                    alt="EAC Components"
                    fill
                    className="object-cover"
                />
            </div>

            {/* RIGHT - CONTENT */}
            <div className="w-full lg:w-1/2 bg-white px-6 md:px-10 lg:px-16 py-16 flex flex-col justify-center">
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="space-y-6"
                >
                    {/* HEADINGS */}
                    <div className="space-y-2">
                        <h3 className="text-lg font-semibold text-[var(--color-brand-blue)]">
                            Over 20 Years of
                        </h3>

                        <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 leading-tight">
                            Value, Mastery, and Experience...
                        </h2>

                        <h3 className="text-3xl md:text-4xl font-semibold text-muted-foreground">
                            About Us
                        </h3>
                    </div>

                    {/* CARDS */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        {/* Card 1 */}
                        <div>
                            <h4 className="font-semibold text-lg text-neutral-900">
                                Experience
                            </h4>
                            <p className="text-muted-foreground mt-2">
                                Since 2001, we have distinguished ourselves in the production of fasteners and accessories, providing services worldwide.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div>
                            <h4 className="font-semibold text-lg text-neutral-900">
                                Customer
                            </h4>
                            <p className="text-muted-foreground mt-2">
                                With over 2,000 partners and more than 30,000 customers, we represent our brand in more than 20 countries.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div>
                            <h4 className="font-semibold text-lg text-neutral-900">
                                Product
                            </h4>
                            <p className="text-muted-foreground mt-2">
                                By continually increasing our production volume, we have set ourselves apart in efficiency, producing over 30,000 product varieties and effectively meeting the needs of all our individual and corporate customers.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div>
                            <h4 className="font-semibold text-lg text-neutral-900">
                                Sector
                            </h4>
                            <p className="text-muted-foreground mt-2">
                                Thanks to our advancing production technologies and ever-expanding product range, we have begun to serve 15 different sectors, including furniture, automotive, medical, defense, construction, electronics, food, and occupational safety.
                            </p>
                        </div>
                    </div>

                    {/* BUTTONS */}
                    <div className="flex flex-col sm:flex-row gap-4 mt-10">
                        <Button
                            asChild
                            size="lg"
                            className="bg-black text-white hover:bg-black/90 w-full sm:w-auto"
                        >
                            <Link href="/sustainability">
                                Sustainability
                            </Link>
                        </Button>

                        {/* <Button
                            asChild
                            size="lg"
                            className="bg-[var(--color-brand-blue)] text-white hover:brightness-90 w-full sm:w-auto"
                        >
                            <Link href="/subsidiaries">
                                Subsidiaries
                            </Link>
                        </Button> */}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}