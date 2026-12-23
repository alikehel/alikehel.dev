import type { ReactNode } from "react";

import { LoaderCircle, Mail, Send } from "lucide-react";

import { Page } from "@/components/general/page";
import { Icons } from "@/components/icons";
import { resume } from "@/data/resume";
import type { Lang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

// The contact page in English and Arabic. The form is plain HTML: it posts to /api/contact (routes/api.contact.ts),
// which emails me and then sends the visitor to the "sent" or "error" page.

export const contactPaths = { en: "/contact", ar: "/ar/contact" };

// What the visitor needs, picked on the form. All optional; the email names the choice (see needLabel).
const needs = ["website", "web-app", "takeover", "other"] as const;
type Need = (typeof needs)[number];

const email = resume.contact.social.find((item) => item.name === "Email")?.url.replace("mailto:", "") ?? "";
const linkedinUrl = resume.contact.social.find((item) => item.name === "LinkedIn")?.url;

const linkClassName = "link text-[#4177BD]";
const emailLink = (
    // Kept left to right inside Arabic text
    <a className={linkClassName} href={`mailto:${email}`} dir="ltr">
        {email}
    </a>
);
const linkedinLink = (
    <a className={linkClassName} href={linkedinUrl}>
        LinkedIn
    </a>
);

const copy = {
    en: {
        name: resume.name,
        home: { href: "/", label: "Home" },
        title: "Contact",
        description:
            "Have a project, a role, or an idea for a website or app? Send me a message and I'll reply within a day.",
        to: `To: ${resume.name}`,
        about: "Software Engineer",
        fields: { name: "Name", contact: "Email or phone", budget: "Rough budget", message: "Message" },
        optional: "(optional)",
        placeholders: {
            name: "Your name",
            contact: "So I can reply to you",
            budget: "A rough amount, in any currency",
            message: "A project, a role, or just a hello",
        },
        need: {
            label: "What do you need?",
            options: {
                website: "A website",
                "web-app": "A web app or backend",
                takeover: "Fixing or taking over a system",
                other: "Something else",
            } satisfies Record<Need, string>,
        },
        send: "Send message",
        sending: "Sending…",
        whatsapp: {
            hello: "Hi Ali, I found you on alikehel.dev.",
            project: "Hi Ali, I found you on alikehel.dev and I'd like to talk about a project.",
        },
        direct: (
            <>
                Or email me at {emailLink}, or message me on {linkedinLink}.
            </>
        ),
        sent: {
            title: "Message sent",
            description: "Thanks for reaching out. I'll reply within a day.",
        },
        error: {
            title: "Your message wasn't sent",
            description: "Something went wrong. Please try again, or email me directly.",
            retry: "Try again",
        },
    },
    ar: {
        name: "علي كحيل",
        home: { href: "/ar", label: "الرئيسية" },
        title: "تواصل معي",
        description: "لديك مشروع، أو فرصة عمل، أو فكرة لموقع أو تطبيق؟ اكتب لي رسالة، وسأرد عليك خلال يوم.",
        to: "إلى: علي كحيل",
        about: "مهندس برمجيات",
        fields: {
            name: "الاسم",
            contact: "البريد الإلكتروني أو رقم الهاتف",
            budget: "الميزانية التقريبية",
            message: "الرسالة",
        },
        optional: "(اختياري)",
        placeholders: {
            name: "اسمك",
            contact: "لأتمكن من الرد عليك",
            budget: "مبلغ تقريبي، بأي عملة",
            message: "مشروع، أو فرصة عمل، أو مجرد تحية",
        },
        need: {
            label: "ما الذي تحتاجه؟",
            options: {
                website: "موقع",
                "web-app": "تطبيق ويب أو نظام خلفي",
                takeover: "إصلاح نظام قائم أو استلامه",
                other: "شيء آخر",
            } satisfies Record<Need, string>,
        },
        send: "إرسال الرسالة",
        sending: "جارٍ الإرسال…",
        whatsapp: {
            hello: "مرحبًا علي، وصلت إليك من موقعك alikehel.dev.",
            project: "مرحبًا علي، وصلت إليك من موقعك alikehel.dev، وأود أن أحدثك عن مشروع.",
        },
        direct: (
            <>
                أو راسلني مباشرة على {emailLink}، أو على {linkedinLink}.
            </>
        ),
        sent: {
            title: "تم إرسال رسالتك",
            description: "شكرًا لتواصلك معي، سأرد عليك خلال يوم.",
        },
        error: {
            title: "لم تُرسَل رسالتك",
            description: "حدث خطأ ما. حاول مرة أخرى، أو راسلني مباشرة على البريد الإلكتروني.",
            retry: "حاول مرة أخرى",
        },
    },
};

export function contactHead(lang: Lang) {
    const t = copy[lang];
    return pageHead({
        path: contactPaths[lang],
        title: `${t.title} | ${t.name}`,
        description: t.description,
        alternates: contactPaths,
    });
}

export function contactResultHead(lang: Lang, result: "sent" | "error") {
    const t = copy[lang];
    return pageHead({
        path: `${contactPaths[lang]}/${result}`,
        title: `${t[result].title} | ${t.name}`,
        description: t[result].description,
        noindex: true,
    });
}

/** The need picked on the form, in English for the email. Undefined when nothing, or something unknown, was sent. */
export function needLabel(value: string) {
    const need = needs.find((option) => option === value);
    return need && copy.en.need.options[need];
}

/** A WhatsApp chat with me, with a first message typed in. Undefined while data/resume.tsx has no number. */
export function whatsappUrl(lang: Lang, topic: "hello" | "project") {
    const number = resume.contact.whatsapp;
    return number ? `https://wa.me/${number}?text=${encodeURIComponent(copy[lang].whatsapp[topic])}` : undefined;
}

// Darker than the card they sit on. The fields take their direction from what's typed (`dir="auto"`), which is left
// to right while they're empty, so on Arabic pages they're aligned right to keep the placeholders on the right side.
const fieldClassName =
    "w-full rounded-xl bg-black px-4 py-3 text-base text-white ring-1 ring-neutral-800 transition outline-none placeholder:text-neutral-500 focus:ring-2 focus:ring-[#4177BD] rtl:text-right";

const directLinkClassName = "link inline-flex items-center gap-1.5 [--link-base:transparent] hover:text-white";

// The only JavaScript the site adds itself, a few lines inlined after the form. While a message is on its way, the
// button shows that it's sending, and a second click doesn't send it twice. Coming back with the back button restores
// the page as it was left, so the button starts over then. CSS alone can't tell: Safari doesn't focus a clicked button,
// and on iPhones a tapped button doesn't match :active.
// It also marks the form once someone types in it (or a browser fills it in for them), which keeps out most bots: the
// endpoint turns away forms without the mark.
const sendingScript = `{
const form = document.getElementById("contact-form");
const button = form.querySelector("button");
form.addEventListener("input", (event) => {
    if (event.isTrusted) form.elements.typed.value = "1";
});
form.addEventListener("submit", (event) => {
    if ("sending" in button.dataset) return event.preventDefault();
    button.dataset.sending = "";
    button.setAttribute("aria-disabled", "true");
});
addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    delete button.dataset.sending;
    button.removeAttribute("aria-disabled");
});
}`;

const labelClassName = "text-sm font-semibold text-neutral-300";

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
    return (
        <label className="flex flex-col gap-2">
            <span className={labelClassName}>
                {label} {hint && <span className="font-normal text-neutral-400">{hint}</span>}
            </span>
            {children}
        </label>
    );
}

export function ContactPage({ lang }: { lang: Lang }) {
    const t = copy[lang];
    const whatsapp = whatsappUrl(lang, "hello");
    return (
        <Page back={t.home} title={t.title} description={t.description} lang={lang}>
            <div className="flex flex-col gap-5">
                {/* A card addressed to me, like a letter */}
                <form
                    id="contact-form"
                    method="post"
                    action="/api/contact"
                    className="flex flex-col gap-5 rounded-2xl bg-neutral-900/70 p-5 ring-1 ring-neutral-800 sm:p-6"
                >
                    <input type="hidden" name="lang" value={lang} />
                    <input type="hidden" name="typed" />
                    {/* A trap for bots, which fill in every field. People never see it. */}
                    <div hidden aria-hidden="true">
                        <label>
                            Website
                            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                        </label>
                    </div>
                    <div className="flex items-center gap-3">
                        <img
                            src={resume.avatarUrl}
                            alt=""
                            width={48}
                            height={48}
                            decoding="async"
                            className="h-12 w-12 shrink-0 rounded-full object-cover"
                        />
                        <div>
                            <p className="font-semibold">{t.to}</p>
                            <p className="text-sm text-neutral-400">{t.about}</p>
                        </div>
                    </div>
                    <div className="h-px bg-neutral-800" />
                    <div className="grid gap-5 sm:grid-cols-2">
                        <Field label={t.fields.name}>
                            <input
                                type="text"
                                name="name"
                                required
                                maxLength={100}
                                autoComplete="name"
                                dir="auto"
                                placeholder={t.placeholders.name}
                                className={fieldClassName}
                            />
                        </Field>
                        <Field label={t.fields.contact}>
                            <input
                                type="text"
                                name="contact"
                                required
                                maxLength={200}
                                autoComplete="email"
                                dir="auto"
                                placeholder={t.placeholders.contact}
                                className={fieldClassName}
                            />
                        </Field>
                    </div>
                    {/* Radio buttons drawn as chips; the chosen one turns blue */}
                    <fieldset>
                        <legend className={cn(labelClassName, "mb-2")}>
                            {t.need.label} <span className="font-normal text-neutral-400">{t.optional}</span>
                        </legend>
                        <div className="flex flex-wrap gap-2">
                            {needs.map((need) => (
                                <label
                                    key={need}
                                    className="cursor-pointer rounded-full bg-black px-4 py-2.5 text-sm text-neutral-300 ring-1 ring-neutral-800 transition select-none hover:text-white hover:ring-neutral-600 has-checked:bg-[#4177BD]/20 has-checked:text-white has-checked:ring-[#4177BD] has-focus-visible:ring-2 has-focus-visible:ring-white"
                                >
                                    <input type="radio" name="need" value={need} className="sr-only" />
                                    {t.need.options[need]}
                                </label>
                            ))}
                        </div>
                    </fieldset>
                    <Field label={t.fields.budget} hint={t.optional}>
                        <input
                            type="text"
                            name="budget"
                            maxLength={100}
                            autoComplete="off"
                            dir="auto"
                            placeholder={t.placeholders.budget}
                            className={fieldClassName}
                        />
                    </Field>
                    <Field label={t.fields.message}>
                        <textarea
                            name="message"
                            required
                            maxLength={5000}
                            rows={6}
                            dir="auto"
                            placeholder={t.placeholders.message}
                            className={cn(fieldClassName, "resize-y")}
                        />
                    </Field>
                    {/* While it sends (see sendingScript), a spinner and "Sending…" take the place of the label and the arrow */}
                    <button
                        type="submit"
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4177BD] px-6 py-3 font-semibold text-white transition hover:bg-[#3a6aa8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white data-sending:cursor-progress"
                    >
                        <LoaderCircle
                            aria-hidden="true"
                            className="hidden h-4 w-4 group-data-sending:block motion-safe:animate-spin"
                        />
                        <span className="hidden group-data-sending:inline">{t.sending}</span>
                        <span className="group-data-sending:hidden">{t.send}</span>
                        <Send
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-data-sending:hidden rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                        />
                    </button>
                </form>
                <script dangerouslySetInnerHTML={{ __html: sendingScript }} />
                {/* Or skip the form */}
                <p className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-neutral-400">
                    {whatsapp && (
                        <a href={whatsapp} className={directLinkClassName}>
                            <Icons.whatsapp aria-hidden="true" className="h-4 w-4" />
                            WhatsApp
                        </a>
                    )}
                    <a href={`mailto:${email}`} className={directLinkClassName}>
                        <Mail aria-hidden="true" className="h-4 w-4" />
                        {/* The address stays left to right inside Arabic text; the icon still comes first */}
                        <span dir="ltr">{email}</span>
                    </a>
                    <a href={linkedinUrl} className={directLinkClassName}>
                        <Icons.linkedin aria-hidden="true" className="h-4 w-4" />
                        LinkedIn
                    </a>
                </p>
            </div>
        </Page>
    );
}

export function ContactResultPage({ lang, result }: { lang: Lang; result: "sent" | "error" }) {
    const t = copy[lang];
    return (
        <Page back={t.home} title={t[result].title} description={t[result].description} lang={lang}>
            {result === "error" && (
                <div className="flex flex-col gap-3">
                    <a href={contactPaths[lang]} className={cn(linkClassName, "w-fit text-xl")}>
                        {t.error.retry}
                    </a>
                    <p className="text-neutral-300">{t.direct}</p>
                </div>
            )}
        </Page>
    );
}
