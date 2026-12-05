import { createFileRoute } from "@tanstack/react-router";

import { ContactPage, contactHead } from "@/components/general/contact";

export const Route = createFileRoute("/contact")({
    head: () => contactHead("en"),
    component: () => <ContactPage lang="en" />,
});
