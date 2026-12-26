import { createFileRoute } from "@tanstack/react-router";
import { NewsItem } from "@/components/site/NewsItem";
import { PageHero, Section } from "@/components/site/ui";
import { publishedNews } from "@/content/news";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/news")({
  head: () =>
    seo(
      "/news",
      "News From a Baltimore Youth Financial Literacy Nonprofit",
      "News and updates from BGWYP, a Baltimore youth financial literacy nonprofit: workshops, in-kind support, and milestones.",
    ),
  component: News,
});

function News() {
  return (
    <>
      <PageHero title="News" intro="Updates from Building Generational Wealth Youth Program." />
      <Section>
        <ul className="mx-auto max-w-3xl space-y-6">
          {publishedNews().map((entry) => (
            <li key={entry.headline}>
              <NewsItem entry={entry} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
