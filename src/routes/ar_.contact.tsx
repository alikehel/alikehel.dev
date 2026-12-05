import { createFileRoute } from "@tanstack/react-router";

import { ContactPage, contactHead } from "@/components/general/contact";

export const Route = createFileRoute("/ar_/contact")({
    head: () => contactHead("ar"),
    component: () => <ContactPage lang="ar" />,
});
