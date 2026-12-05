import { createFileRoute } from "@tanstack/react-router";

import { ContactResultPage, contactResultHead } from "@/components/general/contact";

export const Route = createFileRoute("/ar_/contact_/error")({
    head: () => contactResultHead("ar", "error"),
    component: () => <ContactResultPage lang="ar" result="error" />,
});
