import { createFileRoute } from "@tanstack/react-router";
import { WorkshopSlugPage } from "@/components/programs/workshop-page";
import { seo } from "@/lib/seo";
import {
  workshopBySlug,
  workshopPreviewDescription,
  workshopShareImage,
} from "@/content/workshops";

const workshop = workshopBySlug("first-paycheck");
if (!workshop) throw new Error("Missing first-paycheck workshop");

export const Route = createFileRoute("/workshops_/first-paycheck")({
  head: () =>
    seo(
      workshop.path,
      workshop.title,
      workshopPreviewDescription(workshop),
      workshopShareImage(workshop),
    ),
  component: FirstPaycheckWorkshopPage,
});

function FirstPaycheckWorkshopPage() {
  return <WorkshopSlugPage slug="first-paycheck" />;
}
