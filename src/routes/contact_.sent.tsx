import { createFileRoute } from "@tanstack/react-router";

import { ContactResultPage, contactResultHead } from "@/components/general/contact";

export const Route = createFileRoute("/contact_/sent")({
    head: () => contactResultHead("en", "sent"),
    component: () => <ContactResultPage lang="en" result="sent" />,
});
