import { createFileRoute } from "@tanstack/react-router";

import { ContactResultPage, contactResultHead } from "@/components/general/contact";

export const Route = createFileRoute("/contact_/error")({
    head: () => contactResultHead("en", "error"),
    component: () => <ContactResultPage lang="en" result="error" />,
});
