"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// ✅ DOĞRU WORKER (Next 16 uyumlu)
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
).toString();

export function PdfPreview({ url }: { url: string }) {
    const file = useMemo(() => ({ url }), [url]);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [width, setWidth] = useState(0);
    const [inView, setInView] = useState(false);
    const [pageRendered, setPageRendered] = useState(false);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const observer = new ResizeObserver((entries) => {
            const nextWidth = Math.floor(entries[0]?.contentRect.width ?? 0);
            if (nextWidth > 0) setWidth(nextWidth);
        });

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "120px" }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        setPageRendered(false);
        setHasError(false);
    }, [url]);

    return (
        <div ref={containerRef} className="relative w-full h-full overflow-hidden bg-white">
            {!pageRendered && !hasError && (
                <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-neutral-100 via-neutral-200 to-neutral-100" />
            )}

            {hasError && (
                <div className="absolute inset-0 flex items-center justify-center text-[11px] text-neutral-500 px-3 text-center">
                    Preview yüklenemedi
                </div>
            )}

            {width > 0 && inView && !hasError && (
                <Document
                    file={file}
                    loading={null}
                    onLoadError={() => setHasError(true)}
                >
                    <Page
                        pageNumber={1}
                        width={width}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                        className="!w-full !h-auto"
                        onRenderSuccess={() => setPageRendered(true)}
                        onRenderError={() => setHasError(true)}
                    />
                </Document>
            )}
        </div>
    );
}
