import { WorkshopDetail } from "@/components/programs/WorkshopDetail";
import { workshopBySlug, type WorkshopSlug } from "@/content/workshops";

export function WorkshopSlugPage({ slug }: { slug: WorkshopSlug }) {
  const workshop = workshopBySlug(slug);
  if (!workshop) return null;
  return <WorkshopDetail workshop={workshop} />;
}
