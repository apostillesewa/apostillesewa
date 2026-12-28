import { createFileRoute } from "@tanstack/react-router";
import { ApostilleHubView } from "@/components/site/apostille/ApostilleView";
import { hubHead } from "@/components/site/apostille/head";

export const Route = createFileRoute("/uk-apostille/")({
  head: () => hubHead("uk"),
  component: () => <ApostilleHubView region="uk" />,
});
