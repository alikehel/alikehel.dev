// Types for the Cloudflare bindings in wrangler.jsonc that the contact form uses
declare module "cloudflare:workers" {
    interface SendEmail {
        send(message: {
            to: string;
            from: { email: string; name: string };
            replyTo?: string;
            subject: string;
            text: string;
        }): Promise<{ messageId: string }>;
    }

    interface RateLimit {
        limit(options: { key: string }): Promise<{ success: boolean }>;
    }

    export const env: {
        /** Sends email to the address set in wrangler.jsonc, through Cloudflare Email Routing */
        EMAIL: SendEmail;
        /** A few messages a minute per visitor */
        CONTACT_RATE_LIMIT: RateLimit;
    };
}
