import { createFileRoute, notFound } from "@tanstack/react-router";
import { ApostilleView } from "@/components/site/apostille/ApostilleView";
import { apostilleHead } from "@/components/site/apostille/head";
import { findPage } from "@/data/apostille";

export const Route = createFileRoute("/us-apostille/$slug")({
  loader: ({ params }) => {
    if (!findPage("us", params.slug, false)) throw notFound();
  },
  head: ({ params }) => {
    const page = findPage("us", params.slug, false);
    return page ? apostilleHead(page) : {};
  },
  component: View,
});

function View() {
  const { slug } = Route.useParams();
  return <ApostilleView page={findPage("us", slug, false)!} />;
}
