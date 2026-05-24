import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase-server";

export async function POST(req: NextRequest) {
  try {
    const sb = await createServerSupabase();
    if (!sb) {
      return NextResponse.json({ success: true, offline: true });
    }

    const body = await req.json();

    if (body.email) {
      const { error } = await sb.auth.resetPasswordForEmail(body.email, {
        redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/reset-password`,
      });
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ success: true });
    }

    if (body.code && body.password) {
      const { error } = await sb.auth.exchangeCodeForSession(body.code);
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      const { error: updateError } = await sb.auth.updateUser({ password: body.password });
      if (updateError) {
        return NextResponse.json({ error: updateError.message }, { status: 400 });
      }
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
