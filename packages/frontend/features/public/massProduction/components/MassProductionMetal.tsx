"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Check } from "lucide-react";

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

export function MassProductionMetal() {
    return (
        <>
            {/* ================= 1. BLOCK ================= */}
            <section id="metal" className="py-20">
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
                            Mass Production
                        </h2>
                        <h4 className="text-xl font-semibold text-[var(--color-brand-blue)] -mt-4">
                            Metal
                        </h4>

                        <p className="text-muted-foreground leading-relaxed">
                            Sheet metal,” is a term that usually refers to metal sheets or plates. In the metal industry, it is usually refers to metal sheets made of materials such as steel, aluminium or copper. These metal sheets, can be of various thicknesses and specifications and are used in industrial applications, construction industry, automotive industry, shipbuilding and many other fields.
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
                            src="/logos/metal.png"
                            alt="Talaşlı İmalat"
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
                            src="/logos/metal2.png"
                            alt="Talaşlı İmalat"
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
                                    Materials:
                                </h4>
                            </div>
                            {/* ALT SATIR: PARAGRAF */}
                            <p className="text-muted-foreground leading-relaxed text-sm pl-9">
                                Sheet metal is usually made from metal materials such as steel, aluminium, copper, stainless steel. The choice of material can vary depending on a number of criteria such as application, durability and cost factors.
                            </p>
                        </div>
                        <div className="space-y-2 group hover:translate-x-1 transition">
                            {/* ÜST SATIR: ICON + BAŞLIK */}
                            <div className="flex items-center gap-3">
                                <Check className="text-[var(--color-brand)] w-6 h-6 shrink-0" />
                                <h4 className="font-semibold text-[var(--color-brand)]">
                                    Production Process:
                                </h4>
                            </div>
                            {/* ALT SATIR: PARAGRAF */}
                            <p className="text-muted-foreground leading-relaxed text-sm pl-9">
                                Sheet metal is produced by forming metal plates to the desired thickness and shape using various production processes such as rolling or pressing. The metal sheets are shaped by rolling machines or pressing equipment.
                            </p>
                        </div>
                        <div className="space-y-2 group hover:translate-x-1 transition">
                            {/* ÜST SATIR: ICON + BAŞLIK */}
                            <div className="flex items-center gap-3">
                                <Check className="text-[var(--color-brand)] w-6 h-6 shrink-0" />
                                <h4 className="font-semibold text-[var(--color-brand)]">
                                    Areas of Use:
                                </h4>
                            </div>
                            {/* ALT SATIR: PARAGRAF */}
                            <p className="text-muted-foreground leading-relaxed text-sm pl-9">
                                Sheet metal has a wide range of uses in many industries and sectors. For example, it is used in many areas such as roof coverings in the construction industry, vehicle body parts in the automotive industry, coating panels in white goods production.
                            </p>
                        </div>
                        <div className="space-y-2 group hover:translate-x-1 transition">
                            {/* ÜST SATIR: ICON + BAŞLIK */}
                            <div className="flex items-center gap-3">
                                <Check className="text-[var(--color-brand)] w-6 h-6 shrink-0" />
                                <h4 className="font-semibold text-[var(--color-brand)]">
                                    Various Thicknesses and Sizes:
                                </h4>
                            </div>
                            {/* ALT SATIR: PARAGRAF */}
                            <p className="text-muted-foreground leading-relaxed text-sm pl-9">
                                Sheet metal can be found in a wide variety of thicknesses and sizes. This means that it can be selected in accordance with specific application requirements.
                            </p>
                        </div>
                        <div className="space-y-2 group hover:translate-x-1 transition">
                            {/* ÜST SATIR: ICON + BAŞLIK */}
                            <div className="flex items-center gap-3">
                                <Check className="text-[var(--color-brand)] w-6 h-6 shrink-0" />
                                <h4 className="font-semibold text-[var(--color-brand)]">
                                    Rustproofing and Coating:
                                </h4>
                            </div>
                            {/* ALT SATIR: PARAGRAF */}
                            <p className="text-muted-foreground leading-relaxed text-sm pl-9">
                                Some types, such as stainless steel sheet metal, have stainless properties to increase their durability. They can also be subjected to special coating processes in some cases.
                            </p>
                        </div>
                        <div className="space-y-2 group hover:translate-x-1 transition">
                            {/* ÜST SATIR: ICON + BAŞLIK */}
                            <div className="flex items-center gap-3">
                                <Check className="text-[var(--color-brand)] w-6 h-6 shrink-0" />
                                <h4 className="font-semibold text-[var(--color-brand)]">
                                    Sustainability:
                                </h4>
                            </div>
                            {/* ALT SATIR: PARAGRAF */}
                            <p className="text-muted-foreground leading-relaxed text-sm pl-9">
                                Recycling metal can improve the sustainability of sheet metal. The use of recyclable metal can reduce environmental impacts and utilise natural resources more efficiently.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ================= 3. BLOCK (Centered Summary) ================= */}
            <section className="py-24 bg-neutral-900 text-white overflow-hidden relative">
                {/* Subtle Background Pattern or Decor */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-brand)]/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-brand)]/10 rounded-full -ml-32 -mb-32 blur-3xl" />

                <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        <h4 className="text-xl md:text-2xl font-semibold text-white]">
                            Sheet Metal Usage in Industry
                        </h4>
                        <p className="text-lg md:text-xl text-neutral-300 leading-relaxed font-light italic">
                            Sheet metal is used in many industries due to its advantages such as durability, strength and formability. is a widely preferred material. The use of this material, together with technological developments continuously evolve and diversify in accordance with industry needs.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="w-20 h-1 bg-[var(--color-brand)] mx-auto rounded-full"
                    />

                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="text-neutral-400 leading-relaxed max-w-2xl mx-auto"
                    >
                        Mould design is the design of moulds used for the mass production of products, usually from materials such as metal or plastic. refers to the design process of the mould or matrix. This design process involves the design of a predetermined product is carried out in order to ensure that it is produced in a form, size and material. Mould design is usually includes the following steps:
                    </motion.p>
                </div>
            </section>


            {/* ================= 4. BLOCK ================= */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-stretch">
                    {/* TEXT */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="space-y-4"
                    >
                        <div className="flex gap-3 items-start group hover:translate-x-1 transition">
                            <Check className="text-[var(--color-brand)] w-5 h-5 shrink-0 mt-1" />
                            <p className="text-muted-foreground leading-relaxed text-sm">
                                Needs Analysis: The first step is to conduct an analysis on the needs and requirements of the part to be manufactured. This includes the dimensions, material, durability and other features of the part.
                            </p>
                        </div>
                        <div className="flex gap-3 items-start group hover:translate-x-1 transition">
                            <Check className="text-[var(--color-brand)] w-5 h-5 shrink-0 mt-1" />
                            <p className="text-muted-foreground leading-relaxed text-sm">
                                Design Concepts: Based on the needs analysis, different design concepts are developed. These concepts include factors such as the shape, dimensions, material and production process of the product.
                            </p>
                        </div>
                        <div className="flex gap-3 items-start group hover:translate-x-1 transition">
                            <Check className="text-[var(--color-brand)] w-5 h-5 shrink-0 mt-1" />
                            <p className="text-muted-foreground leading-relaxed text-sm">
                                CAD (Computer Aided Design) Modelling: Selected design concepts are digitally modelled using CAD software. This step involves the creation of a three-dimensional design of the product.
                            </p>
                        </div>
                        <div className="flex gap-3 items-start group hover:translate-x-1 transition">
                            <Check className="text-[var(--color-brand)] w-5 h-5 shrink-0 mt-1" />
                            <p className="text-muted-foreground leading-relaxed text-sm">
                                Analysis and Optimisation: Analyses are performed on the CAD model and factors such as durability of the design, fluidity, temperature distribution are examined. If necessary, the design is optimised.
                            </p>
                        </div>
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
                            src="/logos/fire.png"
                            alt="Talaşlı İmalat"
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                </div>
            </section>

            {/* ================= 5. BLOCK ================= */}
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
                            src="/logos/profile.jpeg"
                            alt="Talaşlı İmalat"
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
                        <div className="flex gap-3 items-start group hover:translate-x-1 transition">
                            <Check className="text-[var(--color-brand)] w-5 h-5 shrink-0 mt-1" />
                            <p className="text-muted-foreground leading-relaxed text-sm">
                                Detailed Design: A detailed study is carried out on the selected design. In this step, each detail of the part, tolerances, assembly points and material selection are determined.
                            </p>
                        </div>
                        <div className="flex gap-3 items-start group hover:translate-x-1 transition">
                            <Check className="text-[var(--color-brand)] w-5 h-5 shrink-0 mt-1" />
                            <p className="text-muted-foreground leading-relaxed text-sm">
                                Determination of the Production Process: Mould design involves determining the manufacturing process. This includes factors such as which material will be used, the mould manufacturing process and the equipment required for mould production.
                            </p>
                        </div>
                        <div className="flex gap-3 items-start group hover:translate-x-1 transition">
                            <Check className="text-[var(--color-brand)] w-5 h-5 shrink-0 mt-1" />
                            <p className="text-muted-foreground leading-relaxed text-sm">
                                Prototype Production and Testing: A prototype of the design is produced and tested. This is important to evaluate how the design performs in real world conditions.
                            </p>
                        </div>
                        <div className="flex gap-3 items-start group hover:translate-x-1 transition">
                            <Check className="text-[var(--color-brand)] w-5 h-5 shrink-0 mt-1" />
                            <p className="text-muted-foreground leading-relaxed text-sm">
                                Mould Production: After prototype testing, mould production is carried out according to the approved design. This is usually done using high precision manufacturing methods such as CNC (Computerised Numerical Control) machines or electrical discharge processes.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ================= 6. BLOCK ================= */}
            <section className="py-20 bg-[var(--color-section-bg)]">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="text-xl md:text-lg font-medium text-[var(--color-brand)] leading-relaxed"
                    >
                        Mould design plays a critical role in industrial manufacturing processes and is essential for the quality, cost and production of products. has a great influence on the speed. A good mould design allows products to be manufactured more efficiently. production and marketing.
                    </motion.p>
                </div>
            </section>
        </>
    );
}
