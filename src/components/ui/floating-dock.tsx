import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface DockItem {
    title: string;
    icon: ReactNode;
    href: string;
    /** This link is the page being viewed */
    current?: boolean;
    /** Show the dot under the icon: the page being viewed, or its section (Blog on a post) */
    active?: boolean;
}

// The site's navigation: pages, a separator, then links out. At the bottom of the screen, and down the left side on
// wide screens, where the space beside the content is empty.
// The magnify effect, tooltips and the active dot are CSS-only (see `.dock-*` in globals.css).
export function FloatingDock({ pages, links }: { pages: DockItem[]; links: DockItem[] }) {
    return (
        // `dock` keeps it in place during page transitions
        <div className="dock pointer-events-auto flex h-14 items-end rounded-2xl bg-neutral-900 px-1.5 pb-2.5 md:h-16 md:px-2 md:pb-3 lg:h-auto lg:w-16 lg:flex-col lg:items-stretch lg:px-3 lg:py-1">
            {pages.map((item) => (
                <DockLink key={item.title} item={item} />
            ))}
            {links.map((item, index) => (
                <DockLink key={item.title} item={item} separator={index === 0} />
            ))}
        </div>
    );
}

function DockLink({ item, separator = false }: { item: DockItem; separator?: boolean }) {
    return (
        // Each link's padding covers the space between icons, so the hover never drops while moving across
        <a
            href={item.href}
            aria-label={item.title}
            aria-current={item.current ? "page" : undefined}
            data-active={item.active ? "" : undefined}
            className={cn(
                "dock-item group relative flex h-full items-end lg:h-auto lg:items-center",
                // Closer together on small phones, so the whole dock fits
                separator
                    ? "dock-separator pr-1 pl-3 max-[400px]:pr-0.5 max-[400px]:pl-2.5 md:pr-2 md:pl-5 lg:px-0 lg:pt-5 lg:pb-2"
                    : "px-1 max-[400px]:px-0.5 md:px-2 lg:px-0 lg:py-2",
            )}
        >
            <span className="dock-circle relative flex shrink-0 items-center justify-center rounded-full bg-neutral-800">
                {/* Above the icon, or to its right when the dock is down the side */}
                <span className="pointer-events-none absolute -top-8 left-1/2 w-fit -translate-x-1/2 translate-y-2.5 rounded-md border border-neutral-900 bg-neutral-800 px-2 py-0.5 text-xs whitespace-pre text-white opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 lg:top-1/2 lg:left-[calc(100%+0.75rem)] lg:-translate-x-2.5 lg:-translate-y-1/2 lg:group-hover:translate-x-0 lg:group-hover:-translate-y-1/2 lg:group-focus-visible:translate-x-0 lg:group-focus-visible:-translate-y-1/2">
                    {item.title}
                </span>
                <span className="dock-icon flex items-center justify-center">{item.icon}</span>
            </span>
        </a>
    );
}
