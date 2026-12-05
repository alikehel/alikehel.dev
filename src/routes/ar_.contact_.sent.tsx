import { createFileRoute } from "@tanstack/react-router";

import { ContactResultPage, contactResultHead } from "@/components/general/contact";

export const Route = createFileRoute("/ar_/contact_/sent")({
    head: () => contactResultHead("ar", "sent"),
    component: () => <ContactResultPage lang="ar" result="sent" />,
});
