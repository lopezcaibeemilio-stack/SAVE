// =============================================================
// SAVE — API /api/auth/register (POST) — Registro de usuario
// Crea usuario en Supabase Auth + perfil en tabla usuarios.
// =============================================================

import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase-server";

export async function POST(req: NextRequest) {
  try {
    const sb = await createServerSupabase();
    if (!sb) {
      return NextResponse.json({ success: true, offline: true, message: "Modo offline" });
    }

    const { email, password, nombre, boleta, carrera_id, semestre, grupo } = await req.json();

    const { data: authData, error: authError } = await sb.auth.signUp({
      email,
      password,
      options: { data: { nombre, boleta } },
    });

    if (authError) {
      return NextResponse.json({ error: authError.message }, { status: 400 });
    }

    if (authData.user) {
      await (sb.from("usuarios") as any).insert({
        id: authData.user.id,
        nombre_completo: nombre,
        boleta,
        correo: email,
        carrera_id: carrera_id || null,
        semestre: semestre || 1,
        grupo: grupo || null,
        rol: "estudiante",
      });
    }

    return NextResponse.json({ success: true, user: authData.user });
  } catch (err) {
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}
