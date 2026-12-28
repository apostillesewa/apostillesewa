import { createFileRoute, notFound } from "@tanstack/react-router";
import { ApostilleView } from "@/components/site/apostille/ApostilleView";
import { apostilleHead } from "@/components/site/apostille/head";
import { findPage } from "@/data/apostille";

export const Route = createFileRoute("/uk-apostille/for/$country")({
  loader: ({ params }) => {
    if (!findPage("uk", params.country, true)) throw notFound();
  },
  head: ({ params }) => {
    const page = findPage("uk", params.country, true);
    return page ? apostilleHead(page) : {};
  },
  component: View,
});

function View() {
  const { country } = Route.useParams();
  return <ApostilleView page={findPage("uk", country, true)!} />;
}
