// =============================================================
// SAVE — API /api/auth/login (POST) — Inicio de sesión
// Autentica via Supabase Auth si configurado.
// =============================================================

import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase-server";

export async function POST(req: NextRequest) {
  try {
    const sb = await createServerSupabase();
    if (!sb) {
      return NextResponse.json({ success: true, offline: true, message: "Modo offline" });
    }

    const { email, password } = await req.json();
    const { data, error } = await sb.auth.signInWithPassword({ email, password });

    if (error) {
      return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 });
    }

    return NextResponse.json({ success: true, session: data.session });
  } catch {
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}
