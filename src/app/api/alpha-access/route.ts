import { leadRoute } from "@/lib/leadGuard";

// ALPHA access form. Used to post straight from the browser to n8n; now checked here first.
export const POST = leadRoute({
  encoding: "form",
  extra: {
    "form-name": "hybr-alpha-access",
    form_name: "hybr-alpha-access",
    lead_type: "ALPHA access request",
    product: "ALPHA",
    subject: "New HYBR ALPHA access request",
  },
  required: [],
  webhook: () => process.env.N8N_ALPHA_ACCESS_WEBHOOK ?? "https://hybrgroup.app.n8n.cloud/webhook/hybr-alpha-access",
});
