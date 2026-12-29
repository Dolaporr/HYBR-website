import { InsightArticleDetail } from "@/components/InsightArticleDetail";
import { fastestWayToWasteIdeaArticle, innovationSweetSpotArticle } from "@/content/insights";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("The Fastest Way to Waste a Good Idea", "A practical guide to moving quickly with evidence instead of racing ahead on assumptions.", "/insights/articles/fastest-way-to-waste-a-good-idea");

export default function FastestWayToWasteAGoodIdeaPage() {
  return (
    <InsightArticleDetail
      article={fastestWayToWasteIdeaArticle}
      relatedArticle={innovationSweetSpotArticle}
      relatedHref="/insights/articles/specific-article"
    />
  );
}
