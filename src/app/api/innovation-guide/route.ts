import { leadRoute } from "@/lib/leadGuard";

// Innovation Guide download form. Used to post straight from the browser to n8n; now checked here first.
export const POST = leadRoute({
  encoding: "form",
  extra: { form_name: "hybr-innovation-guide" },
  required: [],
  webhook: () =>
    process.env.N8N_INNOVATION_GUIDE_WEBHOOK ?? "https://hybrgroup.app.n8n.cloud/webhook/hybr-innovation-guide",
});
