"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Users, ShieldCheck, TrendingUp, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const items = [
    {
        icon: Users,
        title: "Strong Team",
        text: "Experienced and supportive team culture",
    },
    {
        icon: ShieldCheck,
        title: "Secure Work",
        text: "Long-term and reliable work environment",
    },
    {
        icon: TrendingUp,
        title: "Career Development",
        text: "Opportunities to develop yourself",
    },
];

export default function HrHero() {
    const scrollToForm = () => {
        document.getElementById("hr-form")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="relative min-h-[90vh] flex items-center">
            {/* Background */}
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/logos/customer.jpg"
                    alt="Ceyhunlar Plastik İnsan Kaynakları"
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-[color-mix(in_oklab,var(--color-brand)_30%,black)]/75" />
            </div>

            <div className="mx-auto max-w-6xl px-6 text-center text-white">
                {/* HERO TEXT */}
                <motion.h1
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-bold"
                >
                    Human Resources
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="mt-6 text-lg text-white/90"
                >
                    Our human resources policy is designed to ensure that the company's operations are conducted in accordance with established objectives, economically, and at the highest level of efficiency. This includes recruiting the most competent personnel for all levels within the organization and determining the methods to be used for the development of staff competencies.
                </motion.p>

                {/* CTA BUTTON */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="mt-10 flex justify-center"
                >
                    <Button
                        size="lg"
                        onClick={scrollToForm}
                        className="
              gap-2
              bg-white text-black
              hover:bg-[var(--color-brand-blue)]
              hover:text-white
            "
                    >
                        Submit Application
                        <ArrowDown className="h-4 w-4" />
                    </Button>
                </motion.div>

                {/* WHY US CARDS */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.12 } },
                    }}
                    className="mt-16 grid gap-6 md:grid-cols-3"
                >
                    {items.map((item, i) => (
                        <motion.div
                            key={i}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0 },
                            }}
                            whileHover={{
                                y: -6,
                                boxShadow: "0 20px 40px -20px rgba(204,179,110,0.45)",
                            }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="
                group
                rounded-2xl
                border border-white/20
                bg-white/5
                backdrop-blur-sm
                p-6
                text-left
                transition-colors
                hover:border-[var(--color-brand-blue)]
              "
                        >
                            <item.icon
                                className="
                  h-8 w-8
                  text-[var(--color-brand-blue)]
                  transition-transform
                  group-hover:scale-110
                "
                            />

                            <h3 className="mt-4 text-lg font-semibold text-white">
                                {item.title}
                            </h3>

                            <p className="mt-2 text-sm text-white/80">{item.text}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
