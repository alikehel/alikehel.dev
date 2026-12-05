import { cn } from "@/lib/utils";

interface Word {
    text: string;
    className?: string;
}

export function TypewriterEffect({
    words,
    className,
    byWord = false,
}: {
    words: Word[];
    className?: string;
    /** Fade in whole words instead of letters, for Arabic, whose letters join up */
    byWord?: boolean;
}) {
    // Index of each word's first character, used to stagger the per-character animation
    const starts: number[] = [];
    let total = 0;
    for (const word of words) {
        starts.push(total);
        total += word.text.length;
    }

    return (
        <div className={className}>
            {words.map((word, wordIndex) => (
                <span key={wordIndex} className="inline-block">
                    {byWord ? (
                        <span
                            className={cn("typewriter-char", word.className)}
                            style={{ animationDelay: `${wordIndex * 0.3}s` }}
                        >
                            {word.text}
                        </span>
                    ) : (
                        word.text.split("").map((char, charIndex) => (
                            <span
                                key={charIndex}
                                className={cn("typewriter-char", word.className)}
                                style={{ animationDelay: `${(starts[wordIndex] + charIndex) * 0.1}s` }}
                            >
                                {char}
                            </span>
                        ))
                    )}
                    &nbsp;
                </span>
            ))}
        </div>
    );
}
