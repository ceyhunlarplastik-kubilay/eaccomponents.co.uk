"use client";

import Image from "next/image";
import { motion } from "motion/react";

export default function AboutHero() {
    return (
        <section
            className="
        relative
        min-h-[calc(100dvh-var(--navbar-height))]
        flex
        items-center
        overflow-hidden
      "
        >
            {/* BACKGROUND */}
            <div className="absolute inset-0 -z-10">
                <Image
                    src="/logos/eac-about-us-slider.webp"
                    alt="EAC Components About Us"
                    fill
                    priority
                    className="object-cover scale-105"
                />

                {/* LIGHTER OVERLAY (azaltıldı) */}
                <div className="absolute inset-0 bg-black/35" />

                {/* GRADIENT (daha yumuşak) */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/20" />
            </div>

            {/* CONTENT */}
            <div className="w-full px-6 md:px-10 lg:px-20 text-white pt-24 md:pt-32">
                <div className="max-w-3xl">
                    {/* TITLE */}
                    <motion.h1
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-6xl font-bold leading-tight"
                    >
                        Your Trusted Partner in <br />
                        <span>
                            Custom Production
                        </span>
                    </motion.h1>

                    {/* DESCRIPTION */}
                    <motion.p
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="mt-6 text-lg text-white/90"
                    >
                        Since 2001, EAC Components has been carrying the load for our
                        customers with dedication, thanks to our strong infrastructure and
                        innovative stance. We are continuously evolving for all our
                        stakeholders.
                    </motion.p>
                </div>
            </div>
        </section>
    );
}