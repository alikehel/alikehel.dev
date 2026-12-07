import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Card } from "@/components/general/card";
import { Skills } from "@/components/general/skills";
import { HeroLinks } from "@/components/general/work-with-me";
import SparklesText from "@/components/ui/sparkles-text";
import { TypewriterEffect } from "@/components/ui/typewriter-effect";
import { type Entry, resume } from "@/data/resume";
import { formatDate, posts } from "@/lib/content";
import { type Section, dateLabel, entryPath, sections } from "@/lib/entries";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
    head: () =>
        pageHead({
            path: "/",
            title: `${resume.name} | ${resume.title}`,
            description: resume.summary,
            alternates: { en: "/", ar: "/ar" },
        }),
    component: Home,
});

const socialUrl = (name: string) => resume.contact.social.find((item) => item.name === name)?.url;
const githubUrl = socialUrl("GitHub");
const linkedinUrl = socialUrl("LinkedIn");
const emailUrl = socialUrl("Email");

// A job's or school's card shows the role under its name; a project's card shows only what it is
const cardSubtitle = (entry: Entry) => [entry.subtitle, entry.type].filter(Boolean).join(" · ") || undefined;

// One card per entry, each linking to the entry's own page
function EntryCards({ section }: { section: Section }) {
    return (
        <div className="flex flex-col gap-2">
            {sections[section].entries.map((entry) => (
                <Card
                    key={entry.slug}
                    logoUrl={entry.logoUrl}
                    title={entry.title}
                    titleTransitionName={`entry-${entry.slug}`}
                    subtitle={cardSubtitle(entry)}
                    description={entry.summary}
                    href={entryPath(section, entry)}
                    date={dateLabel(entry)}
                />
            ))}
        </div>
    );
}

function Home() {
    return (
        // `relative z-10` keeps the content above Jinx's monkey, which sits in the corner behind it
        <main className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col gap-16 px-6 pt-16 pb-32 md:pt-36 md:pb-44 lg:pb-28">
            {/* Hero */}
            <section className="flex flex-col-reverse items-center justify-between gap-6 sm:flex-row">
                <div className="flex flex-col gap-3 md:max-w-[75%]">
                    <h1 className="sr-only">
                        {resume.name}, {resume.title}
                    </h1>
                    <div aria-hidden="true">
                        <SparklesText sparklesCount={5} seed={1} className="text-4xl font-bold">
                            <TypewriterEffect
                                className="m-[-3px] text-left text-4xl font-bold"
                                words={[
                                    { text: "Hi," },
                                    { text: "I'm" },
                                    ...resume.name.split(" ").map((text) => ({ text, className: "text-[#4177BD]" })),
                                ]}
                            />
                        </SparklesText>
                    </div>
                    <p className="text-2xl text-pretty">{resume.description}</p>
                    <p className="text-lg text-pretty text-neutral-300">{resume.hobbies}</p>
                    <HeroLinks lang="en" className="pt-3" />
                </div>
                {/* A fixed size: 156px wide next to the text, 223px on phones. Left to flex, the text next to it
                    squeezed it to a sliver on tablets. */}
                <div className="relative h-[170px] w-[223px] shrink-0 sm:w-[156px]">
                    <img
                        className="h-full w-full animate-morph border-2 object-cover"
                        src={resume.avatarUrl}
                        alt={resume.name + "'s Photo"}
                        width={223}
                        height={170}
                        fetchPriority="high"
                    />
                </div>
            </section>
            {/* Skills */}
            <section className="flex flex-col gap-6">
                <h2 className="text-2xl font-bold">Skills</h2>
                <Skills />
            </section>
            {/* Work Experience */}
            <section id="work" className="flex scroll-mt-8 flex-col gap-6">
                <h2 className="text-2xl font-bold">{sections.work.label}</h2>
                <EntryCards section="work" />
            </section>
            {/* Freelance */}
            <section id="freelance" className="flex scroll-mt-8 flex-col gap-6">
                <h2 className="text-2xl font-bold">{sections.freelance.label}</h2>
                <EntryCards section="freelance" />
            </section>
            {/* Education */}
            <section id="education" className="flex scroll-mt-8 flex-col gap-6">
                <h2 className="text-2xl font-bold">{sections.education.label}</h2>
                <EntryCards section="education" />
            </section>
            {/* Projects */}
            <section id="projects" className="flex scroll-mt-8 flex-col gap-6">
                <h2 className="text-2xl font-bold">{sections.projects.label}</h2>
                <div className="flex flex-col gap-4">
                    <EntryCards section="projects" />
                    <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link group inline-flex w-fit items-center gap-1.5 text-[#4177BD]"
                    >
                        More on GitHub
                        <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                        <span className="sr-only">(opens in a new tab)</span>
                    </a>
                </div>
            </section>
            {/* Writing */}
            {posts.length > 0 && (
                <section className="flex flex-col gap-6">
                    <h2 className="text-2xl font-bold">Writing</h2>
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-2">
                            {posts.slice(0, 3).map((post) => (
                                <Card
                                    key={post.slug}
                                    title={post.title}
                                    description={post.description}
                                    href={`/blog/${post.slug}`}
                                    date={formatDate(post.date)}
                                />
                            ))}
                        </div>
                        <a href="/blog" className="link group inline-flex w-fit items-center gap-1.5 text-[#4177BD]">
                            All posts
                            <ArrowRight
                                aria-hidden="true"
                                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            />
                        </a>
                    </div>
                </section>
            )}
            {/* Contact */}
            <section className="flex flex-col gap-8 text-center">
                <SparklesText sparklesCount={5} seed={2} className="text-6xl font-bold">
                    <h2 className="self-center text-6xl font-bold">Say hi</h2>
                </SparklesText>
                <p className="text-xl text-pretty sm:text-2xl">
                    Have a project in mind, a role to fill, or just want to talk about anime? Message me on{" "}
                    <a className="link text-[#4177BD]" href={linkedinUrl}>
                        LinkedIn
                    </a>
                    , send me an{" "}
                    <a className="link text-[#4177BD]" href={emailUrl}>
                        email
                    </a>
                    , or use the{" "}
                    <a className="link text-[#4177BD]" href="/contact">
                        contact form
                    </a>
                    . I&apos;m always open to new opportunities and collaborations.
                </p>
            </section>
        </main>
    );
}
