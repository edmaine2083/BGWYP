import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/site/ui";
import { Workshops } from "@/components/programs/Workshops";
import { WORKSHOP_EVENTS, workshopBySlug, workshopImageUrl } from "@/content/workshops";

const listingImage = workshopBySlug("careers");
if (!listingImage) throw new Error("Missing careers workshop");

export const Route = createFileRoute("/workshops")({
  head: () => ({
    ...seo(
      "/workshops",
      "Free Financial Literacy Workshops for Baltimore Teens",
      "Three free Saturday Money and Careers workshops for Baltimore teens ages 14 to 18.",
      { url: workshopImageUrl(listingImage), alt: listingImage.alt },
    ),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(WORKSHOP_EVENTS) }],
  }),
  component: WorkshopsPage,
});

function WorkshopsPage() {
  return (
    <>
      <PageHero title="Free Money & Careers Workshops for Baltimore Teens" />
      <Workshops />
    </>
  );
}
