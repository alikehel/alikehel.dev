import type { Lang } from "@/lib/i18n";

// A link to the same page in the other language, in the top corner of the page (its parent must be positioned)
export function LanguageLink({ href, lang, label }: { href: string; lang: Lang; label: string }) {
    return (
        <a
            href={href}
            hrefLang={lang}
            lang={lang}
            className="link absolute end-6 top-6 text-sm font-semibold text-neutral-400 [--link-base:transparent] hover:text-white"
        >
            {label}
        </a>
    );
}
