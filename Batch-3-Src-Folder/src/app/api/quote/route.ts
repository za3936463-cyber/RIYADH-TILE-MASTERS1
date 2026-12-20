import { NextResponse } from "next/server";
import { buildWhatsAppUrl } from "@/data/site-config";

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    // Honeypot spam check
    if (formData.get("company_website")) {
      return NextResponse.json({ ok: true, delivered: true });
    }

    const customerName = String(formData.get("customerName") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const service = String(formData.get("service") ?? "").trim();
    const projectType = String(formData.get("projectType") ?? "").trim();
    const area = String(formData.get("area") ?? "").trim();
    const preferredMethod = String(formData.get("preferredMethod") ?? "whatsapp").trim();
    const description = String(formData.get("description") ?? "").trim();
    const file = formData.get("projectImage") as File | null;

    if (
      customerName.length < 2 ||
      phone.length < 8 ||
      !service ||
      !projectType ||
      description.length < 5
    ) {
      return NextResponse.json(
        { error: "Missing or invalid required quote fields." },
        { status: 400 }
      );
    }

    let attachmentInfo: { name: string; size: number; type: string } | null = null;
    if (file && file.size > 0) {
      if (file.size > MAX_FILE_BYTES || !ALLOWED_TYPES.has(file.type)) {
        return NextResponse.json(
          { error: "Invalid image attachment (JPG, PNG, WEBP up to 5MB)." },
          { status: 400 }
        );
      }
      attachmentInfo = { name: file.name, size: file.size, type: file.type };
    }

    const payload = {
      type: "quote",
      customerName,
      phone,
      email: email || null,
      service,
      projectType,
      area: area || null,
      preferredMethod,
      description,
      attachmentInfo,
      submittedAt: new Date().toISOString(),
    };

    const webhookUrl = process.env.QUOTE_WEBHOOK_URL;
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
      `Quote Request — RIYADH TILE MASTERS`,
      `Name: ${customerName}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      `Service: ${service}`,
      `Type: ${projectType}`,
      area ? `Approx. Area: ${area}` : null,
      `Preferred Contact: ${preferredMethod}`,
      `Details: ${description}`,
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
      { error: "Unable to process quote request." },
      { status: 500 }
    );
  }
}
