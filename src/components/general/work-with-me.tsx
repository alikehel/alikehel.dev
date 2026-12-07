import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

import { contactPaths, whatsappUrl } from "@/components/general/contact";
import { Page } from "@/components/general/page";
import { Icons } from "@/components/icons";
import { resume } from "@/data/resume";
import { resumeAr } from "@/data/resume-ar";
import { entryPath } from "@/lib/entries";
import type { Lang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

// The page for clients, in English and Arabic: what I build, a client's project for each, how a project goes and what
// the client owns, and how to start one. What it says about a client comes from the client's entry in
// data/resume.tsx. No prices: the contact form asks for a rough budget instead.

export const workWithMePaths = { en: "/work-with-me", ar: "/ar/work-with-me" };

const resumeUrl = resume.contact.social.find((item) => item.name === "Resume")?.url;

/** A client's project, as an example of one kind of work */
interface Example {
    /** The client's entry under freelance in data/resume.tsx, for its logo, its name and the link to its page */
    slug: string;
    /** The live site */
    url: string;
    /** Screenshot of the live site: public/work-with-me/<image>-720.webp and <image>-1440.webp */
    image: string;
    /** The kind of work, and what it means for a client */
    service: string;
    pitch: string;
    /** What the client does */
    about: string;
    problem: string;
    did: string;
    result: string;
    /** The client's own words, added once they send them. Never write one for them. */
    quote?: { text: string; name: string; role: string };
}

const copy = {
    en: {
        name: resume.name,
        home: { href: "/", label: "Home" },
        title: "Work with me",
        description:
            "I build websites and web apps for businesses and individuals. Here's some of my client work, and how a project with me goes.",
        hero: { start: "Start a project", resume: "Resume" },
        newTab: "(opens in a new tab)",
        servicesTitle: "What I build",
        projectsTitle: "Client projects",
        example: (name: string) => `Example: ${name}`,
        labels: { problem: "The problem", did: "What I did", result: "The result" },
        visit: (host: string) => `Visit ${host}`,
        details: "More about this project",
        screenshot: (host: string) => `The home page of ${host}`,
        quoteMarks: ["“", "”"],
        examples: [
            {
                slug: "etqan-cnc",
                url: "https://etqancnc.com/en/",
                image: "etqan-en",
                service: "Business websites",
                pitch: "A site that shows customers what you sell and makes it easy to reach you, in Arabic, English or both.",
                about: "Egyptian company that sells, installs and services laser and CNC machines.",
                problem: "Etqan had no website, only a Facebook page.",
                did: "I built its first website, Arabic first with English and French: pages for its six machines, its services and CNC course, eleven deliveries and fourteen videos. Every button opens WhatsApp with the visitor's question typed in.",
                result: "Live since December 2026 on Etqan's own Cloudflare account, and set up for search engines in all three languages.",
            },
            {
                slug: "studygo",
                url: "https://studygo.info",
                image: "studygo",
                service: "Web apps and backends",
                pitch: "Apps your customers or your team sign in to, and the server, database and payments behind them.",
                about: "Arabic-first learning marketplace for students, parents and teachers in Palestine.",
                problem:
                    "StudyGo needed the system behind its apps: accounts, payments, notifications and an admin dashboard, ready for the mobile apps another developer was building.",
                did: "I designed and built the backend and web apps alone in four months: card payments with wallets and teacher payouts, live notifications, Google and Apple sign-in, an AI tutor, the admin dashboard and the public website. The web apps are Arabic first, right to left.",
                result: "The backend, the admin dashboard and the public website were delivered in four months, and StudyGo's mobile apps, built by another developer, run on that backend.",
            },
            {
                slug: "talabatk",
                url: "https://talabatk.top",
                image: "talabatk",
                service: "Taking over a running system",
                pitch: "Your app already has users, and it needs someone to look after it and fix it. I learn how it works, fix the riskiest parts first, and keep improving it while it runs.",
                about: "Food-delivery platform in six cities in Palestine.",
                problem:
                    "Talabatk was already live and taking orders every day when I took over the backend another developer had built, in February 2026.",
                did: "As its sole backend engineer, I look after the API, the admin dashboard, the landing page and the servers. I made sign-in safer, built wallets for drivers and vendors, cut the database time on every signed-in request from 163 ms to 41 ms, started a test suite from zero, and set up a staging copy of production to try changes on first.",
                result: "Talabatk handles about 100k requests a day from signed-in users and has passed 100k orders. I still run its backend, and every release goes through staging first.",
            },
        ],
        steps: {
            title: "How it works",
            items: [
                { title: "A short call", text: "We talk about your business and what you need." },
                {
                    title: "A written scope and a fixed price",
                    text: "I send you what I'll build and a fixed price for it, before any work starts.",
                },
                {
                    title: "Progress on a preview link",
                    text: "You follow the work on a preview link and tell me what to change.",
                },
                { title: "Launch", text: "Your site or app goes live on your own domain." },
                { title: "Support", text: "After launch, I help with fixes and new changes." },
            ],
        },
        own: {
            title: "What you own",
            text: "Your domain, your hosting account and your code, all in your name. If you ever move to another developer, everything is already yours. Etqan's site, for example, runs on Etqan's own Cloudflare account.",
        },
        start: {
            title: "Start a project",
            text: "Tell me what you need and a rough budget, and I'll reply within a day.",
            message: "Send me a message",
            whatsapp: "Message me on WhatsApp",
        },
    },
    ar: {
        name: resumeAr.name,
        home: { href: "/ar", label: "الرئيسية" },
        title: "لنعمل معًا",
        description:
            "أبني مواقع وتطبيقات ويب للشركات والأفراد. هنا بعض ما بنيته لعملائي، وكيف يسير العمل على مشروعك معي.",
        hero: { start: "ابدأ مشروعك", resume: "السيرة الذاتية" },
        newTab: "(يفتح في نافذة جديدة)",
        servicesTitle: "ما أبنيه",
        projectsTitle: "مشاريع لعملائي",
        example: (name: string) => `مثال: ${name}`,
        labels: { problem: "المشكلة", did: "ما قمت به", result: "النتيجة" },
        visit: (host: string) => `زيارة ${host}`,
        details: "المزيد عن المشروع (بالإنجليزية)",
        screenshot: (host: string) => `الصفحة الرئيسية لموقع ${host}`,
        quoteMarks: ["«", "»"],
        examples: [
            {
                slug: "etqan-cnc",
                url: "https://etqancnc.com/ar/",
                image: "etqan-ar",
                service: "مواقع للشركات",
                pitch: "موقع يعرض لعملائك ما تبيعه ويسهّل عليهم التواصل معك، بالعربية أو الإنجليزية أو بكلتيهما.",
                about: "شركة مصرية تبيع ماكينات الليزر وCNC وتركّبها وتقدّم صيانتها.",
                problem: "لم يكن لإتقان موقع على الإنترنت، بل صفحة على فيسبوك فقط.",
                did: "بنيت أول موقع لها، بالعربية أولًا ومعها الإنجليزية والفرنسية: صفحات لماكيناتها الست وخدماتها ودورة CNC، وإحدى عشرة عملية تسليم، وأربعة عشر فيديو. وكل زر فيه يفتح واتساب وسؤال الزائر مكتوب مسبقًا.",
                result: "يعمل منذ ديسمبر 2026 على حساب Cloudflare الخاص بإتقان، ومهيّأ لمحركات البحث باللغات الثلاث.",
            },
            {
                slug: "studygo",
                url: "https://studygo.info",
                image: "studygo",
                service: "تطبيقات الويب والأنظمة الخلفية",
                pitch: "تطبيقات يسجّل فيها عملاؤك أو فريقك، ومعها الخادم وقاعدة البيانات والمدفوعات التي تعمل خلفها.",
                about: "سوق تعليمي عربي أولًا يجمع الطلاب وأولياء الأمور والمعلمين في فلسطين.",
                problem:
                    "احتاجت StudyGo إلى النظام الذي تعمل عليه تطبيقاتها: الحسابات والمدفوعات والإشعارات ولوحة تحكم للإدارة، جاهزًا لتطبيقات الجوال التي كان يبنيها مطوّر آخر.",
                did: "صمّمت وبنيت النظام الخلفي وتطبيقات الويب وحدي في أربعة أشهر: الدفع بالبطاقات مع المحافظ ومستحقات المعلمين، وإشعارات فورية، وتسجيل الدخول بحسابات Google وApple، ومعلّم بالذكاء الاصطناعي، ولوحة تحكم للإدارة، والموقع العام. وتطبيقات الويب بالعربية أولًا ومن اليمين إلى اليسار.",
                result: "سلّمت النظام الخلفي ولوحة التحكم والموقع العام في أربعة أشهر، وعلى هذا النظام الخلفي تعمل تطبيقات الجوال الخاصة بـ StudyGo، التي بناها مطوّر آخر.",
            },
            {
                slug: "talabatk",
                url: "https://talabatk.top",
                image: "talabatk",
                service: "استلام نظام قائم وإصلاحه",
                pitch: "تطبيقك يعمل ولديه مستخدمون، ويحتاج إلى من يعتني به ويصلحه. أتعرّف على طريقة عمله، وأبدأ بأخطر المشاكل، وأواصل تحسينه وهو يعمل.",
                about: "منصة لتوصيل الطعام في ست مدن في فلسطين.",
                problem:
                    "كانت طلباتك تعمل وتستقبل الطلبات كل يوم عندما استلمت في فبراير 2026 النظام الخلفي الذي بناه مطوّر آخر.",
                did: "بصفتي المهندس الوحيد للنظام الخلفي، أتولى الـ API ولوحة التحكم والموقع التعريفي والخوادم. جعلت تسجيل الدخول أكثر أمانًا، وبنيت محافظ للسائقين والتجار، وخفّضت وقت قاعدة البيانات في كل طلب لمستخدم مسجّل من 163 إلى 41 ملّي ثانية، وبدأت مجموعة اختبارات من الصفر، وأنشأت نسخة تجريبية من بيئة الإنتاج تُجرَّب عليها التغييرات أولًا.",
                result: "تستقبل منصة طلباتك نحو 100 ألف طلب يوميًا من مستخدمين مسجّلين، وتجاوزت 100 ألف طلبية. وما زلت أدير نظامها الخلفي، وكل إصدار يمر على النسخة التجريبية أولًا.",
            },
        ],
        steps: {
            title: "كيف نعمل",
            items: [
                { title: "مكالمة قصيرة", text: "نتحدث عن عملك وما تحتاجه." },
                {
                    title: "نطاق عمل مكتوب وسعر ثابت",
                    text: "أرسل لك ما سأبنيه وسعرًا ثابتًا له، قبل أن يبدأ العمل.",
                },
                {
                    title: "متابعة التقدّم على رابط تجريبي",
                    text: "تتابع العمل على رابط تجريبي وتخبرني بما تريد تغييره.",
                },
                { title: "الإطلاق", text: "يُطلَق موقعك أو تطبيقك على الدومين الخاص بك." },
                { title: "الدعم", text: "بعد الإطلاق، أساعدك في الإصلاحات والتعديلات الجديدة." },
            ],
        },
        own: {
            title: "ما تملكه",
            text: "الدومين وحساب الاستضافة والكود، كلها باسمك. وإن انتقلت يومًا إلى مطوّر آخر، فكل شيء ملكك بالفعل. موقع إتقان مثلًا يعمل على حساب Cloudflare الخاص بإتقان.",
        },
        start: {
            title: "ابدأ مشروعك",
            text: "أخبرني بما تحتاجه وبميزانية تقريبية، وسأرد عليك خلال يوم.",
            message: "أرسل لي رسالة",
            whatsapp: "راسلني على واتساب",
        },
    },
};

// Typed here, so each example is checked against Example
const examples: Record<Lang, Example[]> = { en: copy.en.examples, ar: copy.ar.examples };

export function workWithMeHead(lang: Lang) {
    const t = copy[lang];
    return pageHead({
        path: workWithMePaths[lang],
        title: `${t.title} | ${t.name}`,
        description: t.description,
        alternates: workWithMePaths,
    });
}

const buttonClassName =
    "group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const primaryButtonClassName = cn(buttonClassName, "bg-[#4177BD] hover:bg-[#3a6aa8]");
const secondaryButtonClassName = cn(buttonClassName, "bg-neutral-900 ring-1 ring-neutral-800 hover:bg-neutral-800");

// The ::before stretches the tap area to 44px tall without moving the underline or the layout
const linkClassName =
    "link group relative inline-flex w-fit items-center gap-1.5 text-[#4177BD] before:absolute before:inset-x-0 before:-inset-y-2.5";

// Arrows point the way the text reads, and nudge forward on hover
const arrowClassName =
    "h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5";
const outArrowClassName = cn(arrowClassName, "group-hover:-translate-y-0.5");

/** The home page's links under the intro: one for clients, one for recruiters */
export function HeroLinks({ lang, className }: { lang: Lang; className?: string }) {
    const t = copy[lang];
    return (
        <div className={cn("flex flex-wrap gap-3", className)}>
            <a href={workWithMePaths[lang]} className={primaryButtonClassName}>
                {t.hero.start}
                <ArrowRight aria-hidden="true" className={arrowClassName} />
            </a>
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className={secondaryButtonClassName}>
                {t.hero.resume}
                <ArrowUpRight aria-hidden="true" className={outArrowClassName} />
                <span className="sr-only">{t.newTab}</span>
            </a>
        </div>
    );
}

/** The way to start a project: the contact form, and WhatsApp once there's a number */
function StartLinks({ lang, label, className }: { lang: Lang; label: string; className?: string }) {
    const t = copy[lang];
    const whatsapp = whatsappUrl(lang, "project");
    return (
        <div className={cn("flex flex-wrap gap-3", className)}>
            <a href={contactPaths[lang]} className={primaryButtonClassName}>
                {label}
                <ArrowRight aria-hidden="true" className={arrowClassName} />
            </a>
            {whatsapp && (
                <a href={whatsapp} className={secondaryButtonClassName}>
                    <Icons.whatsapp aria-hidden="true" className="h-4 w-4" />
                    {t.start.whatsapp}
                </a>
            )}
        </div>
    );
}

const textClassName = "max-w-xl text-pretty leading-7 text-neutral-300";

/** The client's entry under freelance, and its name in the page's language */
function client(example: Example, lang: Lang) {
    const entry = resume.freelance.find((item) => item.slug === example.slug);
    if (!entry) throw new Error(`No freelance entry called ${example.slug}`);
    const name = lang === "ar" ? (resumeAr.entries[entry.slug]?.title ?? entry.title) : entry.title;
    return { entry, name };
}

/** The three kinds of work side by side, each linking down to its client's project */
function Services({ lang }: { lang: Lang }) {
    const t = copy[lang];
    return (
        <ul className="flex flex-col divide-y divide-neutral-800">
            {examples[lang].map((example) => (
                <li
                    key={example.slug}
                    className="flex flex-col gap-2 py-6 first:pt-0 last:pb-0 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-8"
                >
                    <h3 className="text-lg leading-7 font-semibold text-balance">{example.service}</h3>
                    <div className="flex flex-col gap-3">
                        <p className={textClassName}>{example.pitch}</p>
                        <a href={`#${example.slug}`} className={linkClassName}>
                            {t.example(client(example, lang).name)}
                            <ArrowDown
                                aria-hidden="true"
                                className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                            />
                        </a>
                    </div>
                </li>
            ))}
        </ul>
    );
}

function Project({ example, lang }: { example: Example; lang: Lang }) {
    const t = copy[lang];
    const { entry, name } = client(example, lang);
    const host = new URL(example.url).hostname;
    const image = `/work-with-me/${example.image}`;
    // The result is what a client cares about most, so it's the brightest row
    const rows = [
        { label: t.labels.problem, text: example.problem, strong: false },
        { label: t.labels.did, text: example.did, strong: false },
        { label: t.labels.result, text: example.result, strong: true },
    ];

    return (
        <article id={example.slug} className="flex scroll-mt-8 flex-col gap-6 py-10 first:pt-0 last:pb-0">
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                    <img
                        src={entry.logoUrl}
                        alt=""
                        width={48}
                        height={48}
                        loading="lazy"
                        decoding="async"
                        className="h-12 w-12 shrink-0 rounded-xl"
                    />
                    <div className="flex min-w-0 flex-col">
                        <h3 className="text-xl font-bold">{name}</h3>
                        <p className="text-sm text-pretty text-neutral-400">{example.about}</p>
                    </div>
                </div>
                <img
                    src={`${image}-1440.webp`}
                    srcSet={`${image}-720.webp 720w, ${image}-1440.webp 1440w`}
                    // The column is 720px wide, less on phones
                    sizes="(min-width: 768px) 720px, calc(100vw - 3rem)"
                    alt={t.screenshot(host)}
                    width={1440}
                    height={810}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full rounded-xl ring-1 ring-neutral-800"
                />
            </div>
            <dl className="flex max-w-xl flex-col gap-4">
                {rows.map(({ label, text, strong }) => (
                    <div key={label} className="flex flex-col gap-1 sm:grid sm:grid-cols-[7rem_1fr] sm:gap-6">
                        <dt
                            className={cn(
                                "text-sm font-semibold sm:leading-7",
                                strong ? "text-white" : "text-neutral-400",
                            )}
                        >
                            {label}
                        </dt>
                        <dd className={cn("leading-7 text-pretty", strong ? "text-white" : "text-neutral-300")}>
                            {text}
                        </dd>
                    </div>
                ))}
            </dl>
            {example.quote && (
                <figure className="flex max-w-xl flex-col gap-2">
                    <blockquote className="text-lg text-pretty text-white">
                        {t.quoteMarks[0]}
                        {example.quote.text}
                        {t.quoteMarks[1]}
                    </blockquote>
                    <figcaption className="text-sm text-neutral-400">
                        {example.quote.name}, {example.quote.role}
                    </figcaption>
                </figure>
            )}
            <div className="flex flex-wrap gap-x-6 gap-y-5">
                <a href={example.url} target="_blank" rel="noopener noreferrer" className={linkClassName}>
                    {t.visit(host)}
                    <ArrowUpRight aria-hidden="true" className={outArrowClassName} />
                    <span className="sr-only">{t.newTab}</span>
                </a>
                <a href={entryPath("freelance", entry)} className={linkClassName}>
                    {t.details}
                    <ArrowRight aria-hidden="true" className={arrowClassName} />
                </a>
            </div>
        </article>
    );
}

export function WorkWithMePage({ lang }: { lang: Lang }) {
    const t = copy[lang];
    return (
        <Page
            back={t.home}
            title={t.title}
            description={t.description}
            meta={<StartLinks lang={lang} label={t.hero.start} className="pt-3" />}
            lang={lang}
        >
            <div className="flex flex-col gap-24">
                <section className="flex flex-col gap-6">
                    <h2 className="text-2xl font-bold">{t.servicesTitle}</h2>
                    <Services lang={lang} />
                </section>
                <section className="flex flex-col gap-6">
                    <h2 className="text-2xl font-bold">{t.projectsTitle}</h2>
                    <div className="flex flex-col divide-y divide-neutral-800">
                        {examples[lang].map((example) => (
                            <Project key={example.slug} example={example} lang={lang} />
                        ))}
                    </div>
                </section>
                <section className="flex flex-col gap-6">
                    <h2 className="text-2xl font-bold">{t.steps.title}</h2>
                    <ol className="flex max-w-xl flex-col gap-4">
                        {t.steps.items.map((step, index) => (
                            <li key={step.title} className="flex gap-4">
                                <span
                                    aria-hidden="true"
                                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-sm font-semibold text-neutral-300 tabular-nums ring-1 ring-neutral-800"
                                >
                                    {index + 1}
                                </span>
                                <div className="flex flex-col">
                                    <p className="leading-7 font-semibold">{step.title}</p>
                                    <p className="leading-7 text-pretty text-neutral-300">{step.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <div className="flex flex-col gap-2 pt-6">
                        <h3 className="text-lg leading-7 font-semibold">{t.own.title}</h3>
                        <p className={textClassName}>{t.own.text}</p>
                    </div>
                </section>
                <section className="flex flex-col gap-6 rounded-2xl bg-neutral-900/70 p-6 ring-1 ring-neutral-800 sm:p-8">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-2xl font-bold">{t.start.title}</h2>
                        <p className={textClassName}>{t.start.text}</p>
                    </div>
                    <StartLinks lang={lang} label={t.start.message} />
                </section>
            </div>
        </Page>
    );
}
