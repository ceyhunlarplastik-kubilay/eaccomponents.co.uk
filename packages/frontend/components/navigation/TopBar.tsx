"use client";

import Link from "next/link";

import {
    /* SiFacebook, */
    SiInstagram,
    SiYoutube,
    SiWhatsapp,
    /* SiLinkedin */
} from "react-icons/si";

import { Phone, PackageSearch, BookOpenText } from "lucide-react";

import { ProductRequestDialog } from "@/components/dialogs/ProductRequestDialog";
import { CatalogRequestDialog } from "@/components/dialogs/CatalogRequestDialog";

export function TopBar() {
    return (
        <div className="w-full bg-neutral-100 border-b text-[12px] text-neutral-700">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 md:py-0 md:h-[34px] flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-0">

                {/* LEFT */}
                <div className="flex items-center justify-between md:justify-start gap-4">

                    {/* SOCIAL */}
                    <div className="flex items-center gap-3 text-neutral-500">
                        {/* <Link
                            href="https://www.facebook.com/Ceyhunlarplastik/"
                            target="_blank"
                            className="hover:text-[var(--color-brand)]"
                        >
                            <SiFacebook size={14} />
                        </Link> */}

                        <Link
                            href="https://www.instagram.com/eaccomponents/"
                            target="_blank"
                            className="hover:text-[var(--color-brand)]"
                        >
                            <SiInstagram size={14} />
                        </Link>

                        <Link
                            href="https://www.youtube.com/@EACComponents"
                            target="_blank"
                            className="hover:text-[var(--color-brand)]"
                        >
                            <SiYoutube size={14} />
                        </Link>

                        {/* <Link
                            href="https://www.linkedin.com/company/eaccomponents/"
                            target="_blank"
                            className="hover:text-[var(--color-brand)]"
                        >
                            <SiLinkedin size={14} />
                        </Link> */}
                    </div>

                    {/* PHONES */}
                    <div className="flex items-center gap-3 md:gap-4 text-[11px] sm:text-[12px]">

                        {/* FIXED PHONE */}
                        <Link
                            href="tel:+902327002946"
                            className="link-underline flex items-center gap-2 hover:text-[var(--color-brand)]"
                        >
                            <Phone size={14} />
                            <span className="hidden sm:inline">+44 (0) 7876 730554</span>
                        </Link>

                        <div className="hidden sm:block w-px h-3 bg-neutral-300" />

                        {/* WHATSAPP */}
                        <Link
                            href="https://wa.me/905530602946"
                            target="_blank"
                            className="link-underline flex items-center gap-2 hover:text-[var(--color-brand)]"
                        >
                            <SiWhatsapp size={14} className="text-green-600" />
                            <span className="hidden sm:inline">+44 (0) 7876 730554</span>
                        </Link>

                    </div>

                </div>

                {/* RIGHT */}
                <div className="flex items-center justify-end gap-4 sm:gap-6">

                    <div className="flex items-center gap-1 text-black">
                        <PackageSearch className="w-3.5 h-3.5" />
                        <ProductRequestDialog className="link-underline text-black hover:text-[var(--color-brand)]" />
                    </div>

                    <div className="flex items-center gap-1 text-black">
                        <BookOpenText className="w-3.5 h-3.5" />
                        <CatalogRequestDialog className="link-underline text-black hover:text-[var(--color-brand)]" />
                    </div>

                </div>

            </div>
        </div>
    );
}
