import { createFileRoute, notFound } from "@tanstack/react-router";
import { ApostilleView } from "@/components/site/apostille/ApostilleView";
import { apostilleHead } from "@/components/site/apostille/head";
import { findPage } from "@/data/apostille";

export const Route = createFileRoute("/us-apostille/for/$country")({
  loader: ({ params }) => {
    if (!findPage("us", params.country, true)) throw notFound();
  },
  head: ({ params }) => {
    const page = findPage("us", params.country, true);
    return page ? apostilleHead(page) : {};
  },
  component: View,
});

function View() {
  const { country } = Route.useParams();
  return <ApostilleView page={findPage("us", country, true)!} />;
}
