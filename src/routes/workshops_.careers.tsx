import { createFileRoute } from "@tanstack/react-router";
import { WorkshopSlugPage } from "@/components/programs/workshop-page";
import { seo } from "@/lib/seo";
import {
  workshopBySlug,
  workshopPreviewDescription,
  workshopShareImage,
} from "@/content/workshops";

const workshop = workshopBySlug("careers");
if (!workshop) throw new Error("Missing careers workshop");

export const Route = createFileRoute("/workshops_/careers")({
  head: () =>
    seo(
      workshop.path,
      workshop.title,
      workshopPreviewDescription(workshop),
      workshopShareImage(workshop),
    ),
  component: CareersWorkshopPage,
});

function CareersWorkshopPage() {
  return <WorkshopSlugPage slug="careers" />;
}
