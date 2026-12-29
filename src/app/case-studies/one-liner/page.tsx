import CaseStudyClient from "./CaseStudyClient";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("Towards a World Without Waste: Coca-Cola Case Study", "How HYBR helped Coca-Cola move from a broad waste-reduction ambition to tested ventures and locally developed waste-to-value innovations.", "/case-studies/one-liner");

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function CaseStudyPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const view = Array.isArray(params?.view) ? params.view[0] : params?.view;
  const caseId = Array.isArray(params?.case) ? params.case[0] : params?.case;

  return (
    <CaseStudyClient
      caseId={caseId === "alitheia" ? "alitheia" : "coca-cola"}
      initialMode={view === "report" ? "report" : "sections"}
    />
  );
}
