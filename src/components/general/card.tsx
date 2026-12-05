import { TitleWithArrow } from "@/components/general/title-arrow";
import { cn } from "@/lib/utils";

interface CardProps {
    className?: string;
    logoUrl?: string;
    title: string;
    /** view-transition-name for the title, so it flies into place on the page it links to (see `.shared-title`) */
    titleTransitionName?: string;
    /** Small line under the title, e.g. the role */
    subtitle?: string;
    description?: string;
    href?: string;
    date?: string;
}

export function Card({ className, logoUrl, title, titleTransitionName, subtitle, href, description, date }: CardProps) {
    // Links to other sites open in a new tab and get a diagonal arrow; links within the site get a straight one
    const external = href ? /^https?:/.test(href) : false;

    // The text is as tall as the logo: three 24px lines, one each for the title, the subtitle and the description,
    // which gets two lines when there's no subtitle. Longer text ends in an ellipsis; hovering shows more, and the page
    // the card links to has all of it.
    const content = (
        <>
            <div className="flex min-w-0 flex-row items-center gap-4">
                {logoUrl && (
                    <img
                        src={logoUrl}
                        alt=""
                        width={72}
                        height={72}
                        loading="lazy"
                        decoding="async"
                        className="h-18 w-18 shrink-0 rounded-xl"
                    />
                )}
                {/* At least as tall as the logo too, so every title starts level with its logo's top */}
                <div className={cn("min-w-0", logoUrl && "min-h-18")}>
                    <h3
                        className={cn("line-clamp-1 text-xl leading-6", titleTransitionName && "shared-title w-fit")}
                        style={titleTransitionName ? { viewTransitionName: titleTransitionName } : undefined}
                    >
                        {href ? <TitleWithArrow title={title} external={external} className="h-4 w-4" /> : title}
                    </h3>
                    {subtitle && description ? (
                        // Hovering or focusing the card fades the role out and shows the whole description in its place,
                        // so the card stays the same size
                        <div className="relative">
                            <div className="transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0">
                                <p className="line-clamp-1 text-sm leading-6 text-neutral-400">{subtitle}</p>
                                <p className="line-clamp-1 leading-6 text-neutral-300">{description}</p>
                            </div>
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 flex flex-col justify-end opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                            >
                                <p className="line-clamp-2 leading-6 text-neutral-300">{description}</p>
                            </div>
                        </div>
                    ) : (
                        <>
                            {subtitle && <p className="line-clamp-1 text-sm leading-6 text-neutral-400">{subtitle}</p>}
                            {description && <p className="line-clamp-2 leading-6 text-neutral-300">{description}</p>}
                        </>
                    )}
                </div>
            </div>
            {/* As narrow as the longest date, so the description gets the rest of the width */}
            {date && (
                <p className="hidden min-w-40 shrink-0 text-end whitespace-nowrap text-neutral-300 tabular-nums sm:block">
                    {date}
                </p>
            )}
        </>
    );

    // Padding stays constant (offset by the negative margin) so hovering only changes the background, not the layout
    const layout = "-mx-4 flex flex-row items-center justify-between gap-6 rounded-xl px-4 py-2";

    if (href) {
        return (
            <a
                // Lifts a little on hover. The strip under it keeps the hover while the card is raised.
                className={cn(
                    layout,
                    "group relative transition duration-200 after:absolute after:inset-x-0 after:top-full after:h-1 hover:-translate-y-0.5 hover:bg-[#70707050]",
                    className,
                )}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
                {content}
                {external && <span className="sr-only">(opens in a new tab)</span>}
            </a>
        );
    }

    // Cards without a link don't highlight or lift on hover, so they don't look clickable
    return <div className={cn(layout, className)}>{content}</div>;
}
