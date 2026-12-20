import { NextResponse } from "next/server";
import { buildWhatsAppUrl } from "@/data/site-config";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot spam check
    if (body.company_website) {
      return NextResponse.json({ ok: true, delivered: true });
    }

    const fullName = String(body.fullName ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const service = String(body.service ?? "").trim();
    const projectType = String(body.projectType ?? "").trim();
    const location = String(body.location ?? "").trim();
    const details = String(body.details ?? "").trim();

    if (
      fullName.length < 2 ||
      phone.length < 8 ||
      !service ||
      !projectType ||
      location.length < 2 ||
      details.length < 5
    ) {
      return NextResponse.json(
        { error: "Missing or invalid required fields." },
        { status: 400 }
      );
    }

    const payload = {
      type: "enquiry",
      fullName,
      phone,
      email: email || null,
      service,
      projectType,
      location,
      details,
      submittedAt: new Date().toISOString(),
    };

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        return NextResponse.json(
          { error: "Webhook delivery failed." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true, delivered: true, id: crypto.randomUUID() });
    }

    const waText = [
      `New Enquiry — RIYADH TILE MASTERS`,
      `Name: ${fullName}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      `Service: ${service}`,
      `Type: ${projectType}`,
      `Location: ${location}`,
      `Details: ${details}`,
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json({
      ok: true,
      delivered: false,
      whatsappFallbackUrl: buildWhatsAppUrl(waText),
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process enquiry." },
      { status: 500 }
    );
  }
}
