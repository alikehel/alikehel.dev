import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Card } from "@/components/general/card";
import { Skills } from "@/components/general/skills";
import { HeroLinks } from "@/components/general/work-with-me";
import SparklesText from "@/components/ui/sparkles-text";
import { TypewriterEffect } from "@/components/ui/typewriter-effect";
import { resume } from "@/data/resume";
import { resumeAr } from "@/data/resume-ar";
import { type Section, entryPath, sections } from "@/lib/entries";
import { arabicDate } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

// The home page in Arabic. Its cards link to the entries' pages, which are in English for now.
export const Route = createFileRoute("/ar")({
    head: () =>
        pageHead({
            path: "/ar",
            title: `${resumeAr.name} | ${resumeAr.title}`,
            description: resumeAr.summary,
            alternates: { en: "/", ar: "/ar" },
        }),
    component: ArabicHome,
});

const socialUrl = (name: string) => resume.contact.social.find((item) => item.name === name)?.url;
const githubUrl = socialUrl("GitHub");
const linkedinUrl = socialUrl("LinkedIn");

function EntryCards({ section }: { section: Section }) {
    return (
        <div className="flex flex-col gap-2">
            {sections[section].entries.map((entry) => {
                const ar = resumeAr.entries[entry.slug];
                return (
                    <Card
                        key={entry.slug}
                        logoUrl={entry.logoUrl}
                        title={ar?.title ?? entry.title}
                        subtitle={[ar?.subtitle, resumeAr.type(entry.type)].filter(Boolean).join(" · ") || undefined}
                        description={ar?.summary ?? entry.summary}
                        href={entryPath(section, entry)}
                        date={
                            entry.end
                                ? `${arabicDate(entry.start)} – ${arabicDate(entry.end)}`
                                : arabicDate(entry.start)
                        }
                    />
                );
            })}
        </div>
    );
}

function ArabicHome() {
    return (
        // `relative z-10` keeps the content above Jinx's monkey, which sits in the corner behind it
        <main className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col gap-16 px-6 pt-16 pb-32 md:pt-36 md:pb-44 lg:pb-28">
            {/* Hero */}
            <section className="flex flex-col-reverse items-center justify-between gap-6 sm:flex-row">
                <div className="flex flex-col gap-3 md:max-w-[75%]">
                    <h1 className="sr-only">
                        {resumeAr.name}، {resumeAr.title}
                    </h1>
                    <div aria-hidden="true">
                        <SparklesText sparklesCount={5} seed={1} className="text-4xl font-bold">
                            <TypewriterEffect
                                byWord
                                className="m-[-3px] text-start text-4xl leading-normal font-bold"
                                words={[
                                    ...resumeAr.greeting.map((text) => ({ text })),
                                    ...resumeAr.name.split(" ").map((text) => ({ text, className: "text-[#4177BD]" })),
                                ]}
                            />
                        </SparklesText>
                    </div>
                    <p className="text-2xl leading-relaxed text-pretty">{resumeAr.description}</p>
                    <p className="text-lg leading-relaxed text-pretty text-neutral-300">{resumeAr.hobbies}</p>
                    <HeroLinks lang="ar" className="pt-3" />
                </div>
                {/* A fixed size: 156px wide next to the text, 223px on phones */}
                <div className="relative h-[170px] w-[223px] shrink-0 sm:w-[156px]">
                    <img
                        className="h-full w-full animate-morph border-2 object-cover"
                        src={resume.avatarUrl}
                        alt={`صورة ${resumeAr.name}`}
                        width={223}
                        height={170}
                        fetchPriority="high"
                    />
                </div>
            </section>
            {/* Skills */}
            <section className="flex flex-col gap-6">
                <h2 className="text-2xl font-bold">{resumeAr.sections.skills}</h2>
                <Skills labels={resumeAr.skillGroups} />
            </section>
            {/* Work Experience */}
            <section className="flex flex-col gap-6">
                <h2 className="text-2xl font-bold">{resumeAr.sections.work}</h2>
                <EntryCards section="work" />
            </section>
            {/* Freelance */}
            <section className="flex flex-col gap-6">
                <h2 className="text-2xl font-bold">{resumeAr.sections.freelance}</h2>
                <EntryCards section="freelance" />
            </section>
            {/* Education */}
            <section className="flex flex-col gap-6">
                <h2 className="text-2xl font-bold">{resumeAr.sections.education}</h2>
                <EntryCards section="education" />
            </section>
            {/* Projects */}
            <section className="flex flex-col gap-6">
                <h2 className="text-2xl font-bold">{resumeAr.sections.projects}</h2>
                <div className="flex flex-col gap-4">
                    <EntryCards section="projects" />
                    <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link group inline-flex w-fit items-center gap-1.5 text-[#4177BD]"
                    >
                        المزيد على GitHub
                        <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                        />
                        <span className="sr-only">(يفتح في نافذة جديدة)</span>
                    </a>
                </div>
            </section>
            {/* Contact */}
            <section className="flex flex-col gap-8 text-center">
                <SparklesText sparklesCount={5} seed={2} className="text-6xl font-bold">
                    <h2 className="self-center text-6xl leading-normal font-bold">تواصل معي</h2>
                </SparklesText>
                <p className="text-xl leading-relaxed text-pretty sm:text-2xl">
                    لديك مشروع، أو فرصة عمل، أو تريد الحديث عن الأنمي؟{" "}
                    <a className="link text-[#4177BD]" href="/ar/contact">
                        اكتب لي رسالة
                    </a>{" "}
                    أو راسلني على{" "}
                    <a className="link text-[#4177BD]" href={linkedinUrl}>
                        LinkedIn
                    </a>
                    . أرحّب دائمًا بالفرص الجديدة والتعاون.
                </p>
            </section>
        </main>
    );
}
