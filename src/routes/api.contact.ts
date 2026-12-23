import { createFileRoute } from "@tanstack/react-router";

import { needLabel } from "@/components/general/contact";
import { resume } from "@/data/resume";

// Receives the contact form (components/general/contact.tsx), emails it to me through Cloudflare Email Routing,
// then sends the visitor to the "sent" or "error" page. The bindings are set up in wrangler.jsonc.

const ownerEmail = resume.contact.social.find((item) => item.name === "Email")?.url.replace("mailto:", "") ?? "";

// A text field, trimmed and cut to a length. Anything else (a file, or nothing) counts as empty.
function field(form: FormData, name: string, maxLength: number) {
    const value = form.get(name);
    return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

// Advertising sent through contact forms ends with a link to opt out of it. People asking for work don't write one.
const isAdvertising = (message: string) => /https?:\/\/\S*(unsubscribe|opt-?out)/i.test(message);

// Used in email headers, which can't contain line breaks
const singleLine = (text: string) => text.replace(/[\r\n]+/g, " ");

export const Route = createFileRoute("/api/contact")({
    server: {
        handlers: {
            POST: async ({ request }) => {
                const form = await request.formData();
                const page = form.get("lang") === "ar" ? "/ar/contact" : "/contact";
                const redirect = (result: "sent" | "error") =>
                    new Response(null, { status: 303, headers: { location: `${page}/${result}` } });

                // Bots fill in the hidden "website" field. Act as if it worked, so they don't try again.
                if (field(form, "website", 200)) return redirect("sent");

                // Only accept the form from this site's own pages
                const origin = request.headers.get("origin");
                if (origin && origin !== new URL(request.url).origin) return redirect("error");

                const name = singleLine(field(form, "name", 100));
                const contact = singleLine(field(form, "contact", 200));
                const message = field(form, "message", 5000);
                if (!name || !contact || !message) return redirect("error");
                if (isAdvertising(message)) return redirect("sent");
                // Set by the form's script once someone types in it. Bots that post the form without a browser don't
                // have it. Someone with JavaScript turned off gets the error page, which has my email address.
                if (!field(form, "typed", 1)) return redirect("error");
                // Both optional: what they need (one of the form's choices) and a rough budget
                const need = needLabel(field(form, "need", 20));
                const budget = singleLine(field(form, "budget", 100));

                const { env } = await import("cloudflare:workers");
                const visitor = request.headers.get("cf-connecting-ip") ?? "unknown";
                const { success } = await env.CONTACT_RATE_LIMIT.limit({ key: visitor });
                if (!success) return redirect("error");

                const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
                const country = request.headers.get("cf-ipcountry");
                try {
                    await env.EMAIL.send({
                        to: ownerEmail,
                        from: { email: "contact@alikehel.dev", name: "alikehel.dev" },
                        // Replying to the email answers the visitor directly
                        ...(isEmail ? { replyTo: contact } : {}),
                        subject: need ? `Message from ${name}: ${need}` : `Message from ${name}`,
                        text: [
                            `Name: ${name}`,
                            `Email or phone: ${contact}`,
                            ...(need ? [`Needs: ${need}`] : []),
                            ...(budget ? [`Budget: ${budget}`] : []),
                            `Sent from: alikehel.dev${page}`,
                            ...(country ? [`Country: ${country}`] : []),
                            "",
                            message,
                        ].join("\n"),
                    });
                } catch (error) {
                    console.error("The contact form couldn't send its email", error);
                    return redirect("error");
                }
                return redirect("sent");
            },
        },
    },
});
