export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { canSendEmail, sendContactEmail } from "@/lib/mail";

const ContactSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  message: z.string().min(1).max(5000),
  website: z.string().optional(), // honeypot
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = ContactSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid input" },
        { status: 400 }
      );
    }

    // Honeypot: silently accept spam without saving or sending
    if (parsed.data.website?.trim()) {
      return NextResponse.json({ ok: true, emailed: false, previewUrl: null });
    }

    const { name, email, message } = parsed.data;
    const hasDb = Boolean(process.env.DATABASE_URL);
    const hasEmail = canSendEmail();

    if (!hasDb && !hasEmail) {
      return NextResponse.json(
        { ok: false, error: "Contact service is not configured yet." },
        { status: 503 }
      );
    }

    let saved = false;
    if (hasDb) {
      await prisma.contactMessage.create({ data: { name, email, message } });
      saved = true;
    }

    if (hasEmail) {
      try {
        const { previewUrl, messageId } = await sendContactEmail({
          name,
          email,
          message,
        });
        return NextResponse.json({
          ok: true,
          saved,
          emailed: true,
          previewUrl,
          messageId,
        });
      } catch (err) {
        console.error("[contact] Email send failed:", err);
        if (!saved) {
          return NextResponse.json(
            { ok: false, error: "Unable to send message right now." },
            { status: 502 }
          );
        }
        return NextResponse.json({
          ok: true,
          saved,
          emailed: false,
          previewUrl: null,
        });
      }
    }

    return NextResponse.json({
      ok: true,
      saved,
      emailed: false,
      previewUrl: null,
    });
  } catch (err) {
    console.error("Contact POST error:", err);
    return NextResponse.json(
      { ok: false, error: "Server error" },
      { status: 500 }
    );
  }
}
