import { createFileRoute } from "@tanstack/react-router";

import { WorkWithMePage, workWithMeHead } from "@/components/general/work-with-me";

export const Route = createFileRoute("/work-with-me")({
    head: () => workWithMeHead("en"),
    component: () => <WorkWithMePage lang="en" />,
});
