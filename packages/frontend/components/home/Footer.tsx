"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCategories } from "@/features/public/categories/hooks/useCategories";
import { Phone, MapPin } from "lucide-react";
import {
    /* SiFacebook, */
    SiInstagram,
    SiYoutube,
} from "react-icons/si";
import { ProductRequestDialog } from "@/components/dialogs/ProductRequestDialog";
import { CatalogRequestDialog } from "@/components/dialogs/CatalogRequestDialog";
import { MailDialog } from "@/components/dialogs/MailDialog";

export function Footer() {
    const { data } = useCategories();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const categories = mounted ? (data?.slice(0, 5) ?? []) : [];

    return (
        <footer className="bg-[#1f2428] text-white/80">
            {/* Top */}
            <div className="mx-auto max-w-7xl px-6 py-14">
                <div className="grid gap-x-8 gap-y-12 lg:grid-cols-6 text-[13px] text-center lg:text-left">
                    {/* Logo & description */}
                    <div className="lg:col-span-2 flex flex-col items-center lg:items-start">
                        <Image
                            src="/logos/logo-white.png"
                            alt="Ceyhunlar"
                            width={80}
                            height={20}
                            className="mb-4"
                        />

                        <p className="max-w-xs text-xs leading-relaxed text-white/70">
                            We specialize in the production of fastening components and accessories, offering our expertise to clients around the globe.
                        </p>

                        {/* Social */}
                        <div className="mt-5 flex items-center justify-center lg:justify-start gap-4">
                            {/* <Link
                                href="https://www.facebook.com/Ceyhunlarplastik/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-white/60 transition hover:bg-[var(--color-brand)] hover:text-white"
                            >
                                <SiFacebook className="h-4 w-4" />
                            </Link> */}
                            <Link
                                href="https://www.instagram.com/eaccomponents/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-white/60 transition hover:bg-[var(--color-brand)] hover:text-white"
                            >
                                <SiInstagram className="h-4 w-4" />
                            </Link>
                            <Link
                                href="https://www.youtube.com/@EACComponents"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="YouTube"
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-white/60 transition hover:bg-[var(--color-brand)] hover:text-white"
                            >
                                <SiYoutube className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    {/* Kurumsal */}
                    <div>
                        <h4 className="mb-3 text-sm font-semibold text-white">Corporate</h4>
                        <ul className="space-y-1.5 text-white/70">
                            <li>
                                <Link
                                    href="/about-us"
                                    className="hover:text-[var(--color-brand-blue)]"
                                >
                                    About Us
                                </Link>
                            </li>
                            {/* <li>
                                <Link href="/urunler" className="hover:text-[var(--color-brand)]">
                                    Production Groups
                                </Link>
                            </li> */}
                            <li>
                                <Link href="/sustainability" className="hover:text-[var(--color-brand-blue)]">
                                    Sustainability
                                </Link>
                            </li>
                            <li>
                                <Link href="/human-resources" className="hover:text-[var(--color-brand-blue)]">
                                    Human Resources
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy-policy" className="hover:text-[var(--color-brand-blue)]">
                                    Privacy policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-[var(--color-brand-blue)]">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Hizmetler */}
                    <div>
                        <h4 className="mb-3 text-sm font-semibold text-white">Services</h4>
                        <ul className="space-y-1.5 text-white/70">
                            <li>
                                <Link
                                    href="/rd-and-prototyping"
                                    className="hover:text-[var(--color-brand-blue)]"
                                >
                                    R&D and Prototyping
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/3d-printing-ve-scanning"
                                    className="hover:text-[var(--color-brand-blue)]"
                                >
                                    3D Printing and Scanning
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/machining"
                                    className="hover:text-[var(--color-brand-blue)]"
                                >
                                    Machining
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/mass-production"
                                    className="hover:text-[var(--color-brand-blue)]"
                                >
                                    Mass Production
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Ürünler */}
                    <div className="flex flex-col items-center lg:items-start">
                        <h4 className="mb-3 text-sm font-semibold text-white text-center lg:text-left">
                            Products
                        </h4>

                        <ul className="space-y-1.5 text-white/70 w-full">
                            {categories.map((category) => (
                                <li key={category.id}>
                                    <Link
                                        // href={`/product-category/${category.slug}`}
                                        href="/products"
                                        className="flex items-center justify-center gap-2 lg:justify-start hover:text-[var(--color-brand-blue)] transition"
                                    >
                                        {/* CODE */}
                                        <span className="text-white/50 font-medium">
                                            {category.code}.
                                        </span>

                                        {/* NAME */}
                                        <span>{category.name}</span>
                                    </Link>
                                </li>
                            ))}

                            <li className="pt-1 text-center lg:text-left">
                                <Link
                                    href="/products"
                                    className="text-white/50 hover:text-white transition"
                                >
                                    View All Products
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="mb-3 text-sm font-semibold text-white">
                            Contact Us
                        </h4>

                        <ul className="space-y-2 text-white/70">
                            <li className="flex items-center justify-center lg:justify-start gap-2">
                                <Phone className="h-3.5 w-3.5 text-[var(--color-brand)]" />
                                {/* (0 232) 700 29 46 */}
                                +44 (0) 7876 730554
                            </li>
                            <li className="flex items-center justify-center lg:justify-start gap-2">
                                <Phone className="h-3.5 w-3.5 text-[var(--color-brand)]" />
                                {/* (0 553) 060 29 46 */}
                                +44 (0) 7876 730554
                            </li>
                            <li className="flex items-center justify-center lg:justify-start gap-2">
                                <ProductRequestDialog />
                            </li>
                            <li className="flex items-center justify-center lg:justify-start gap-2">
                                <CatalogRequestDialog />
                            </li>
                            <li className="flex items-center justify-center lg:justify-start gap-2">
                                <MailDialog />
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Soft divider (NO harsh white line) */}
            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* Bottom */}
            <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between text-[14px] text-white/70 text-center md:text-left">
                <a
                    href="https://www.google.com/maps/place/EAC+Components/@52.9959981,-0.469376,17z/data=!4m6!3m5!1s0x48783f1cbb381f47:0x3d772698e3086c44!8m2!3d52.9959949!4d-0.4668011!16s%2Fg%2F11yj63qd3r?entry=ttu&g_ep=EgoyMDI2MDQwNy4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center md:justify-start gap-2 hover:text-white transition"
                >
                    <MapPin className="h-3.5 w-3.5" />
                    20 Pinfold Lane, Sleaford, Lincolnshire England NG34 8QE
                </a>

                <div>Copyright © EAC Components – All rights reserved.</div>
            </div>
        </footer>
    );
}
