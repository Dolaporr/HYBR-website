import { InsightArticleDetail } from "@/components/InsightArticleDetail";
import { absaDiscoveryNews } from "@/content/insights";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("Beyond the Obvious: How Absa Expanded Its Innovation Radar Across Africa", "From 2021 to 2024, HYBR supported Absa's Digital Partnerships ecosystem to turn a broad market search into a disciplined discovery capability.", "/insights/news/absa-discovery");

export default function AbsaDiscoveryNewsPage() {
  return <InsightArticleDetail article={absaDiscoveryNews} href={absaDiscoveryNews.href} variant="news" />;
}
