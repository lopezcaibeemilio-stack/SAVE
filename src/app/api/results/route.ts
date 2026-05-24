// =============================================================
// SAVE — API /api/results (GET + POST) — Intentos de examen
// GET:  Obtiene intentos (SELECT desde Supabase si configurado)
// POST: Guarda un intento (INSERT en Supabase si configurado)
// =============================================================

import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase-server";
import { mockAttempts } from "@/lib/mockData";

export async function GET(req: NextRequest) {
  try {
    const sb = await createServerSupabase();
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("user_id");

    if (sb) {
      let query = (sb.from("intentos") as any)
        .select("*, examenes!inner(titulo, tipo)");
      if (userId) query = query.eq("estudiante_id", userId);
      query = query.order("fecha", { ascending: false });

      const { data } = await query;
      if (data && data.length > 0) {
        const transformed = data.map((i: any) => ({
          id: i.id,
          examId: i.examen_id,
          userId: i.estudiante_id,
          score: i.puntuacion,
          total: i.total_preguntas,
          percentage: i.porcentaje,
          duration: Math.round((i.tiempo_segundos || 0) / 60),
          date: i.fecha?.split("T")[0] || "",
          answers: typeof i.respuestas === "string" ? JSON.parse(i.respuestas) : (i.respuestas || []),
          topics: typeof i.temas === "string" ? JSON.parse(i.temas) : (i.temas || {}),
        }));
        return NextResponse.json({ data: transformed, source: "supabase" });
      }
    }

    let results = mockAttempts;
    if (userId) results = results.filter(a => a.userId === userId);

    return NextResponse.json({ data: results, source: "mock" });
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const sb = await createServerSupabase();
    const body = await req.json();

    if (sb) {
      const { data, error } = await (sb.from("intentos") as any).insert({
        estudiante_id: body.estudiante_id,
        examen_id: body.examen_id,
        puntuacion: body.puntuacion,
        total_preguntas: body.total_preguntas,
        porcentaje: body.porcentaje,
        tiempo_segundos: body.tiempo_segundos,
        respuestas: body.respuestas,
        temas: body.temas,
      }).select().single();

      if (!error && data) return NextResponse.json({ data, source: "supabase" });
    }

    return NextResponse.json({ success: true, source: "mock" });
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 500 });
  }
}
