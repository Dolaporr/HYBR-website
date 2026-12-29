import { InsightArticleDetail } from "@/components/InsightArticleDetail";
import { fromGuessingToKnowingArticle, innovationSweetSpotArticle } from "@/content/insights";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("From Guessing to Knowing", "How leaders can replace confidence that has not been tested with evidence that can guide a major decision.", "/insights/articles/from-guessing-to-knowing");

export default function FromGuessingToKnowingPage() {
  return <InsightArticleDetail article={fromGuessingToKnowingArticle} relatedArticle={innovationSweetSpotArticle} relatedHref="/insights/articles/specific-article" />;
}
