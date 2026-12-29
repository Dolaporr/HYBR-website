import { redirect } from "next/navigation";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("Beyond the Numbers: Alitheia Capital Case Study", "How HYBR helped Alitheia Capital assess the operational and technical readiness of a prospective investment and what it would take to scale.", "/case-studies/alitheia");

export default function AlitheiaCaseStudyPage() {
  redirect("/case-studies/one-liner?case=alitheia");
}
