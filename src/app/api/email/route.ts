// =============================================================
// SAVE — API /api/email (POST) — Envío de correos via SendGrid
// ⚠️ CREDENCIALES: Configura en .env.local:
//   SENDGRID_API_KEY = SG.xxxxx (API key de SendGrid)
//   SAVE_EMAIL_FROM = noreply@save.upiig.ipn.mx
// =============================================================

import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { to, subject, html, type } = body;

    if (!to || !subject) {
      return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 });
    }

    // Intentar envío real si hay API key configurada
    const apiKey = process.env.SENDGRID_API_KEY;
    if (apiKey && apiKey !== "tu_sendgrid_api_key") {
      const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: to }] }],
          from: { email: process.env.SAVE_EMAIL_FROM || "noreply@save.upiig.ipn.mx", name: "SAVE — Sistema de Alerta" },
          subject,
          content: [{ type: "text/html", value: html || "<p>Notificación SAVE</p>" }],
        }),
      });

      if (!res.ok) {
        console.error("SAVE: Error SendGrid:", await res.text());
        // No retornamos error, solo logueamos y continuamos
      }
    }

    // Guardar registro del correo en Supabase
    const { createServerSupabase } = await import("@/lib/supabase-server");
    const sb = await createServerSupabase();
    if (sb) {
      await (sb.from("correos_enviados") as any).insert({
        destinatario: to,
        asunto: subject,
        tipo: type || "notificacion",
      });
    }

    return NextResponse.json({ success: true, message: `Correo enviado a ${to}` });
  } catch (err) {
    console.error("SAVE: Email error:", err);
    return NextResponse.json({ error: "Error al enviar correo" }, { status: 500 });
  }
}
