"use client";

import { Truck, BadgeCheck, FlaskConical, Headset } from "lucide-react";

export function ProductHighlights() {
    const items = [
        {
            icon: Truck,
            title: "Ready to Ship",
            description: "Fast delivery from stock for top-selling products.",
        },
        {
            icon: BadgeCheck,
            title: "Certified Products",
            description: "All products are tested and certified for global standards.",
        },
        {
            icon: FlaskConical,
            title: "Free Sample",
            description: "Request samples to test our quality before you buy.",
        },
        {
            icon: Headset,
            title: "Technical Support",
            description: "Expert support at every stage of your project.",
        },
    ];

    return (
        <section className="bg-[var(--color-section-bg)] py-12">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center text-center gap-4"
                        >
                            {/* Icon */}
                            <item.icon className="h-12 w-12 text-gray-900" />

                            {/* Title */}
                            <h3 className="text-lg font-semibold text-gray-900">
                                {item.title}
                            </h3>

                            {/* Description */}
                            <p className="text-sm text-gray-600 max-w-xs">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
