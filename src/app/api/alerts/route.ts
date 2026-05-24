// =============================================================
// SAVE — API /api/alerts (GET + POST) — Alertas académicas
// GET:  Obtiene alertas (SELECT desde Supabase si configurado)
// POST: Crea una alerta (INSERT en Supabase si configurado)
// =============================================================

import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase-server";
import { mockAlerts } from "@/lib/mockData";

export async function GET(req: NextRequest) {
  try {
    const sb = await createServerSupabase();
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("user_id");
    const noLeidas = searchParams.get("no_leidas") === "true";

    if (sb) {
      let query = (sb.from("alertas") as any)
        .select("*, usuarios!inner(nombre_completo)");
      if (userId) query = query.eq("estudiante_id", userId);
      if (noLeidas) query = query.eq("leida", false);
      query = query.order("fecha", { ascending: false }).limit(50);

      const { data } = await query;
      if (data && data.length > 0) {
        const transformed = data.map((a: any) => ({
          id: a.id,
          userId: a.estudiante_id,
          examId: a.examen_id || "",
          level: a.nivel,
          message: a.mensaje,
          topics: a.temas || [],
          date: a.fecha?.split("T")[0] || "",
          read: a.leida || false,
        }));
        return NextResponse.json({ data: transformed, source: "supabase" });
      }
    }

    let alerts = mockAlerts;
    if (userId) alerts = alerts.filter(a => a.userId === userId);
    if (noLeidas) alerts = alerts.filter(a => !a.read);

    return NextResponse.json({ data: alerts, source: "mock" });
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const sb = await createServerSupabase();
    const body = await req.json();

    if (sb) {
      const { data, error } = await (sb.from("alertas") as any).insert({
        estudiante_id: body.estudiante_id,
        examen_id: body.examen_id || null,
        nivel: body.nivel,
        mensaje: body.mensaje,
        temas: body.temas || [],
      }).select().single();

      if (!error) return NextResponse.json({ data, source: "supabase" });
    }

    return NextResponse.json({ success: true, source: "mock" });
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 500 });
  }
}
