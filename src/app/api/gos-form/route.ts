import { leadRoute } from "@/lib/leadGuard";

// Growth Opportunity Sprint form. Checked by leadGuard before anything reaches n8n.
export const POST = leadRoute({
  encoding: "json",
  required: ["name", "company"],
  webhook: () => process.env.N8N_GOS_WEBHOOK ?? "https://hybrgroup.app.n8n.cloud/webhook/hybr-gos-form",
});
