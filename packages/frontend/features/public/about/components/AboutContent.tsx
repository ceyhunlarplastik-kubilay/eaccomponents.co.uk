"use client";

import Image from "next/image";
import { motion } from "motion/react";

export default function AboutContent() {
    return (
        <section className="py-20 bg-white">
            <div className="mx-auto max-w-7xl px-6">

                {/* HEADER */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="text-lg font-semibold tracking-wider text-[var(--color-brand-blue)] uppercase">
                        EAC Components
                    </span>

                    <h2 className="mt-2 text-3xl md:text-4xl font-bold text-neutral-900">
                        {/* Global Success and Innovative Production */}
                        About Us
                    </h2>
                </motion.div>

                {/* CONTENT */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.15 } },
                    }}
                    className="mt-8 space-y-6 text-neutral-700"
                >
                    <motion.p
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        className="text-lg font-medium text-neutral-900"
                    >
                        {/* At EAC Components, we laid our foundation and expanded our reach to the global market. Since 2001, we have distinguished ourselves in the production of fastening components and accessories, providing services worldwide. */}
                        EAC Components UK, together with its three sister companies in Turkey, are a family run group, manufacturing and distributing a vast range of plastic, rubber and metal components and accessories.
                    </motion.p>

                    <motion.p
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        className="text-muted-foreground"
                    >
                        {/* With our advancing production technologies and continuously expanding product range, we serve 15 different industries including furniture, automotive, medical, defense, construction, electronics, food, and occupational safety. */}
                        At our modern factories in Turkey we currently manufacture around 30 000 products and distribute them all over the world. Our products are used in equipment manufacturing, automotives, industrial electronics, fabrication, medical devices, renewable energy, production machinery, construction, agriculture and many emerging industries. EAC Components UK offers easy access to these and also custom made products to our UK customers.
                    </motion.p>

                    <motion.p
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        className="text-muted-foreground"
                    >
                        {/* In this process, we associate EAC Components with qualities such as advanced technology, production excellence, timely delivery, and high quality. We are committed to maintaining our mission of achieving flawless customer satisfaction and upholding universal values without compromise. */}
                        Our mission is to offer unbeatable value for money, a tailored technical service and a highly efficient manufacturing, making us one of the leading component and accessories providers in the UK.
                    </motion.p>

                    {/* <motion.p
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        className="text-muted-foreground"
                    >
                        With our increasing production capacity, we stand out in efficiency and have successfully met the needs of both individual and corporate customers with over 30,000 product varieties.
                    </motion.p>

                    <motion.p
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        className="text-muted-foreground"
                    >
                        By utilizing plastic, bakelite, rubber, and metal raw materials at the highest level of efficiency, we offer a wide range of products at our renewable energy-based production facilities. We take pride in meeting the functional and aesthetic needs of various sectors through our extensive product diversity.
                    </motion.p> */}
                </motion.div>

                {/* IMAGE (ALTA) */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-12 relative h-[320px] md:h-[420px] rounded-3xl overflow-hidden shadow-xl"
                >
                    <Image
                        src="/logos/eac-about-us-2.webp"
                        alt="EAC Components Production"
                        fill
                        className="object-cover"
                    />

                    {/* subtle overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </motion.div>
            </div>
        </section>
    );
}
