import type { ReactNode } from "react";

import { Page } from "@/components/general/page";
import { resume } from "@/data/resume";
import type { Lang } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

// The contact page in English and Arabic. The form is plain HTML: it posts to /api/contact (routes/api.contact.ts),
// which emails me and then sends the visitor to the "sent" or "error" page.

export const contactPaths = { en: "/contact", ar: "/ar/contact" };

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
        language: { href: contactPaths.ar, lang: "ar", label: "العربية" } as const,
        title: "Contact",
        description:
            "Have a project, a role, or an idea for a website or app? Send me a message and I'll get back to you soon.",
        fields: { name: "Name", contact: "Email or phone", message: "Message" },
        send: "Send message",
        direct: (
            <>
                Or email me at {emailLink}, or message me on {linkedinLink}.
            </>
        ),
        sent: {
            title: "Message sent",
            description: "Thanks for reaching out. I'll get back to you soon.",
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
        language: { href: contactPaths.en, lang: "en", label: "English" } as const,
        title: "تواصل معي",
        description: "لديك مشروع، أو فرصة عمل، أو فكرة لموقع أو تطبيق؟ اكتب لي رسالة، وسأرد عليك في أقرب وقت.",
        fields: { name: "الاسم", contact: "البريد الإلكتروني أو رقم الهاتف", message: "الرسالة" },
        send: "إرسال الرسالة",
        direct: (
            <>
                أو راسلني مباشرة على {emailLink}، أو على {linkedinLink}.
            </>
        ),
        sent: {
            title: "تم إرسال رسالتك",
            description: "شكرًا لتواصلك معي، سأرد عليك في أقرب وقت.",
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

const fieldClassName =
    "w-full rounded-xl bg-neutral-900 px-4 py-3 text-base text-white ring-1 ring-neutral-800 transition outline-none focus:ring-2 focus:ring-[#4177BD]";

function Field({ label, children }: { label: string; children: ReactNode }) {
    return (
        <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-neutral-300">{label}</span>
            {children}
        </label>
    );
}

export function ContactPage({ lang }: { lang: Lang }) {
    const t = copy[lang];
    return (
        <Page back={t.home} title={t.title} description={t.description} language={t.language} lang={lang}>
            <form method="post" action="/api/contact" className="flex flex-col gap-5">
                <input type="hidden" name="lang" value={lang} />
                {/* A trap for bots, which fill in every field. People never see it. */}
                <div hidden aria-hidden="true">
                    <label>
                        Website
                        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                    </label>
                </div>
                <Field label={t.fields.name}>
                    <input
                        type="text"
                        name="name"
                        required
                        maxLength={100}
                        autoComplete="name"
                        dir="auto"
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
                        className={cn(fieldClassName, "resize-y")}
                    />
                </Field>
                <button
                    type="submit"
                    className="w-full rounded-xl bg-[#4177BD] px-6 py-3 font-semibold text-white transition hover:bg-[#3a6aa8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-fit"
                >
                    {t.send}
                </button>
            </form>
            <p className="opacity-80">{t.direct}</p>
        </Page>
    );
}

export function ContactResultPage({ lang, result }: { lang: Lang; result: "sent" | "error" }) {
    const t = copy[lang];
    return (
        <Page back={t.home} title={t[result].title} description={t[result].description} lang={lang}>
            {result === "error" && (
                <>
                    <a href={contactPaths[lang]} className={cn(linkClassName, "w-fit text-lg")}>
                        {t.error.retry}
                    </a>
                    <p className="opacity-80">{t.direct}</p>
                </>
            )}
        </Page>
    );
}
