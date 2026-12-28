import { createFileRoute } from "@tanstack/react-router";
import { WorkshopSlugPage } from "@/components/programs/workshop-page";
import { seo } from "@/lib/seo";
import {
  workshopBySlug,
  workshopPreviewDescription,
  workshopShareImage,
} from "@/content/workshops";

const workshop = workshopBySlug("budgeting");
if (!workshop) throw new Error("Missing budgeting workshop");

export const Route = createFileRoute("/workshops_/budgeting")({
  head: () =>
    seo(
      workshop.path,
      workshop.title,
      workshopPreviewDescription(workshop),
      workshopShareImage(workshop),
    ),
  component: BudgetingWorkshopPage,
});

function BudgetingWorkshopPage() {
  return <WorkshopSlugPage slug="budgeting" />;
}
