import Image from "next/image";
import { FaRecycle, FaLeaf, FaBolt, FaGlobeEurope } from "react-icons/fa";

export function SustainabilityImpact() {
    const items = [
        { icon: FaRecycle, label: "Recycling" },
        { icon: FaLeaf, label: "Zero Waste" },
        { icon: FaBolt, label: "Sustainable Production" },
        { icon: FaGlobeEurope, label: "Respect for Nature" },
    ];

    return (
        <section className="bg-white py-20">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

                {/* LEFT BOX */}
                <div className="space-y-8">

                    {/* TEXT */}
                    <div className="space-y-4">
                        <h3 className="text-3xl font-semibold text-neutral-900">
                            Recyclable Plastic
                        </h3>

                        <p className="text-muted-foreground leading-relaxed">
                            Plastic is a component of many consumer products and constitutes the majority of outputs and final products in the manufacturing industry. However, not all plastics are created equal, and this means that not all can be disposed of or recycled in the same manner.
                        </p>

                        <p className="text-muted-foreground leading-relaxed">
                            At EAC Components, we produce products designed for recycling. We are committed to using renewable energy sources in our production processes to align with our respect for nature.
                        </p>
                    </div>

                    {/* ICON GRID */}
                    <div className="grid grid-cols-2 gap-6 pt-2">

                        {items.map((item, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-3"
                            >
                                <item.icon className="text-green-600 text-4xl" />

                                <span className="text-sm text-neutral-700">
                                    {item.label}
                                </span>
                            </div>
                        ))}

                    </div>

                </div>

                {/* RIGHT IMAGE */}
                <div className="relative w-full h-[420px] rounded-2xl overflow-hidden">
                    <Image
                        src="/logos/sustainability3.webp"
                        alt="Sürdürülebilirlik"
                        fill
                        className="object-cover"
                    />
                </div>

            </div>
        </section>
    );
}
