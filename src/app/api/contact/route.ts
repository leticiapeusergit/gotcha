import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { clientIp, rateLimit } from "@/lib/rateLimit";

const CONTACT_TO = "godoy.cristian.alejandro@gmail.com";
const IS_DEV = process.env.NODE_ENV === "development";

type ContactBody = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
};

/**
 * Validates + rate-limits contact submissions.
 * Email delivery is done client-side via FormSubmit (server-side calls are blocked).
 */
export async function POST(request: NextRequest) {
  try {
    const ip = clientIp(request);
    const ipLimit = rateLimit({
      key: `contact:ip:${ip}`,
      limit: 5,
      windowMs: 15 * 60 * 1000,
    });
    if (!ipLimit.ok) {
      return NextResponse.json(
        { ok: false, error: "Demasiados envíos. Probá de nuevo en unos minutos." },
        {
          status: 429,
          headers: { "Retry-After": String(ipLimit.retryAfterSec) },
        }
      );
    }

    const body = (await request.json()) as ContactBody;
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const company = String(body.company || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !email) {
      return NextResponse.json(
        { ok: false, error: "Nombre y mail son obligatorios." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Ingresá un mail válido." },
        { status: 400 }
      );
    }

    const emailLimit = rateLimit({
      key: `contact:email:${email}`,
      limit: 3,
      windowMs: 60 * 60 * 1000,
    });
    if (!emailLimit.ok) {
      return NextResponse.json(
        { ok: false, error: "Demasiados envíos desde este mail. Probá más tarde." },
        {
          status: 429,
          headers: { "Retry-After": String(emailLimit.retryAfterSec) },
        }
      );
    }

    if (IS_DEV) {
      try {
        const entry = {
          to: CONTACT_TO,
          name,
          email,
          phone,
          company,
          message,
          createdAt: new Date().toISOString(),
        };
        const messagesPath = path.join(process.cwd(), "src/data/messages.json");
        let messages: unknown[] = [];
        try {
          const raw = await fs.readFile(messagesPath, "utf8");
          messages = JSON.parse(raw) as unknown[];
        } catch {
          messages = [];
        }
        messages.push(entry);
        await fs.writeFile(messagesPath, JSON.stringify(messages, null, 2), "utf8");
      } catch (error) {
        console.error("Local message backup failed:", error);
      }
    }

    return NextResponse.json({
      ok: true,
      deliver: {
        endpoint: `https://formsubmit.co/ajax/${CONTACT_TO}`,
        payload: {
          name,
          email,
          phone,
          company,
          message,
          _subject: `Gotcha Studio — contacto de ${name}`,
          _template: "table",
          _replyto: email,
          _captcha: "false",
        },
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { ok: false, error: "No se pudo enviar el mensaje." },
      { status: 500 }
    );
  }
}
