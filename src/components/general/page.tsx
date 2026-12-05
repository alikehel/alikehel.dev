import type { ReactNode } from "react";

import { ArrowLeft } from "lucide-react";

import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// Shell for content pages (blog, uses, entries): a link back to the parent page, the heading, then the content.
// `relative z-10` keeps the content above Jinx's monkey, which sits in the corner behind it.
export function Page({
    back,
    logoUrl,
    title,
    titleTransitionName,
    description,
    meta,
    lang = "en",
    children,
}: {
    /** The parent page, e.g. { href: "/blog", label: "Blog" } */
    back: { href: string; label: string };
    /** Shown next to the heading, like on the cards */
    logoUrl?: string;
    title: string;
    /** view-transition-name for the heading, so a title can fly in from a list (see `.shared-title`) */
    titleTransitionName?: string;
    description?: string;
    /** Extra line under the description, e.g. a date */
    meta?: ReactNode;
    /** The page's language, for the screen-reader text of the back link */
    lang?: Lang;
    children: ReactNode;
}) {
    const heading = (
        <h1
            className={cn(
                "text-4xl font-bold text-balance rtl:leading-snug",
                titleTransitionName && "shared-title w-fit",
            )}
            style={titleTransitionName ? { viewTransitionName: titleTransitionName } : undefined}
        >
            {title}
        </h1>
    );

    return (
        <main className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col gap-12 px-6 pt-16 pb-32 md:pt-28 md:pb-44 lg:pb-28">
            <header className="flex flex-col gap-3">
                <a
                    href={back.href}
                    className="link group inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-neutral-400 [--link-base:transparent] hover:text-white"
                >
                    <ArrowLeft
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:translate-x-0.5"
                    />
                    <span className="sr-only">{lang === "ar" ? "العودة إلى" : "Back to"}</span> {back.label}
                </a>
                {logoUrl ? (
                    <div className="flex items-center gap-4">
                        <img
                            src={logoUrl}
                            alt=""
                            width={64}
                            height={64}
                            fetchPriority="high"
                            className="h-16 w-16 shrink-0 rounded-xl"
                        />
                        {heading}
                    </div>
                ) : (
                    heading
                )}
                {description && (
                    <p className="text-xl text-pretty text-neutral-300 rtl:leading-relaxed">{description}</p>
                )}
                {meta}
            </header>
            {children}
        </main>
    );
}
