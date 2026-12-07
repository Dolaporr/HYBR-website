import { NextRequest, NextResponse } from 'next/server';

const N8N_WEBHOOK = 'https://hybrgroup.app.n8n.cloud/webhook/hybr-gos-form';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const response = await fetch(N8N_WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      return NextResponse.json({ error: 'Upstream error' }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Failed to forward submission' }, { status: 500 });
  }
}
