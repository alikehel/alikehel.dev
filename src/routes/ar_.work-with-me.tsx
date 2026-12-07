import { createFileRoute } from "@tanstack/react-router";

import { WorkWithMePage, workWithMeHead } from "@/components/general/work-with-me";

export const Route = createFileRoute("/ar_/work-with-me")({
    head: () => workWithMeHead("ar"),
    component: () => <WorkWithMePage lang="ar" />,
});
