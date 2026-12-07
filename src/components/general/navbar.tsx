import { useLocation } from "@tanstack/react-router";
import { Briefcase, House, NotebookPen, Send, Wrench } from "lucide-react";

import { FloatingDock } from "@/components/ui/floating-dock";
import { resume } from "@/data/resume";
import { langFromPath } from "@/lib/i18n";

const iconClassName = "h-full w-full text-neutral-300";

const pages = [
    { title: "Home", href: "/", icon: <House className={iconClassName} /> },
    { title: "Blog", href: "/blog", icon: <NotebookPen className={iconClassName} /> },
    { title: "Uses", href: "/uses", icon: <Wrench className={iconClassName} /> },
    { title: "Work with me", href: "/work-with-me", icon: <Briefcase className={iconClassName} /> },
    { title: "Contact", href: "/contact", icon: <Send className={iconClassName} /> },
];

const links = resume.contact.social.map((item) => ({
    title: item.name,
    href: item.url,
    icon: item.icon({ className: iconClassName }),
}));

// Tooltips on the Arabic pages
const arabic: Record<string, string> = {
    Home: "الرئيسية",
    Blog: "المدونة",
    Uses: "أدواتي",
    "Work with me": "لنعمل معًا",
    Contact: "تواصل معي",
    Email: "البريد",
    Resume: "السيرة الذاتية",
};

// Pages that have an Arabic version, which the Arabic pages link to instead
const arabicHref: Record<string, string> = {
    "/": "/ar",
    "/work-with-me": "/ar/work-with-me",
    "/contact": "/ar/contact",
};

export function Navbar() {
    const pathname = useLocation({ select: (location) => location.pathname });
    const ar = langFromPath(pathname) === "ar";
    const translate = <T extends { title: string }>(item: T) =>
        ar ? { ...item, title: arabic[item.title] ?? item.title } : item;

    return (
        <nav
            aria-label={ar ? "القائمة الرئيسية" : "Main"}
            // The dock keeps its left-to-right order on Arabic pages too
            dir="ltr"
            className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center md:bottom-5 lg:inset-x-auto lg:inset-y-0 lg:left-5 lg:items-center"
        >
            <FloatingDock
                pages={pages.map((page) => {
                    const href = (ar && arabicHref[page.href]) || page.href;
                    return {
                        ...translate(page),
                        href,
                        current: pathname === href,
                        active:
                            page.href === "/"
                                ? pathname === href
                                : pathname === href || pathname.startsWith(`${href}/`),
                    };
                })}
                links={links.map(translate)}
            />
        </nav>
    );
}
