import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/ui";
import { Workshops } from "@/components/programs/Workshops";

export const Route = createFileRoute("/workshops")({
  head: () =>
    seo(
      "/workshops",
      "Upcoming Workshops",
      "Three free Saturday Money and Careers workshops for Baltimore teens ages 14 to 18.",
    ),
  component: WorkshopsPage,
});

function WorkshopsPage() {
  return (
    <>
      <PageHero
        title="Upcoming Workshops"
        intro="Three free Saturday workshops for Baltimore teens ages 14 to 18."
      />
      <Workshops />
    </>
  );
}
