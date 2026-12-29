import { InsightArticleDetail } from "@/components/InsightArticleDetail";
import { fromGuessingToKnowingArticle, innovationSweetSpotArticle } from "@/content/insights";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("The Innovation Sweet Spot: 5 Practical Ways to Confirm Problem-Solution Fit", "Five practical ways to confirm problem-solution fit before a good idea becomes an expensive detour.", "/insights/articles/specific-article");

export default function ArticleTemplatePage() {
  return <InsightArticleDetail article={innovationSweetSpotArticle} relatedArticle={fromGuessingToKnowingArticle} relatedHref="/insights/articles/from-guessing-to-knowing" />;
}
