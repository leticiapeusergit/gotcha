import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const CONTACT_TO = "godoy.cristian.alejandro@gmail.com";

type ContactBody = {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  message?: string;
};

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactBody;
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const company = String(body.company || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !phone || !company || !message) {
      return NextResponse.json(
        { ok: false, error: "Completá todos los campos." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Ingresá un mail válido." },
        { status: 400 }
      );
    }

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

    const formsubmitRes = await fetch(
      `https://formsubmit.co/ajax/${CONTACT_TO}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          message,
          _subject: `Gotcha Studio — contacto de ${name}`,
          _template: "table",
          _replyto: email,
        }),
      }
    );

    if (!formsubmitRes.ok) {
      const text = await formsubmitRes.text();
      console.error("FormSubmit error:", text);
      // Still ok locally — message saved; first FormSubmit use needs email confirm
      return NextResponse.json({
        ok: true,
        warning:
          "Mensaje guardado. Si es el primer envío, FormSubmit pedirá confirmar el mail destino.",
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { ok: false, error: "No se pudo enviar el mensaje." },
      { status: 500 }
    );
  }
}
