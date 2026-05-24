// =============================================================
// SAVE — API /api/stats (GET) — Estadísticas de estudiante
// Consulta Supabase si hay credenciales, sino computa desde datos mock.
// =============================================================

import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase-server";
import { mockSubjects, mockAlerts } from "@/lib/mockData";
import { computeStudentStats } from "@/lib/compute-stats";

export async function GET(req: NextRequest) {
  try {
    const sb = await createServerSupabase();
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("user_id");

    if (sb && userId) {
      const { data: intentos } = await (sb.from("intentos") as any)
        .select("*")
        .eq("estudiante_id", userId);

      const { data: alertas } = await (sb.from("alertas") as any)
        .select("*")
        .eq("estudiante_id", userId);

      const { data: materias } = await (sb.from("materias") as any)
        .select("*");

      if (intentos) {
        const attempts = intentos.map((i: any) => ({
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

        const subjects = (materias || []).map((s: any) => ({
          id: s.id,
          name: s.nombre,
          code: s.codigo,
          professor: "",
          credits: s.creditos || 0,
          progress: 0,
          grade: 0,
          color: "#00B4D8",
        }));

        const alerts = (alertas || []).map((a: any) => ({
          id: a.id,
          userId: a.estudiante_id,
          examId: a.examen_id || "",
          level: a.nivel,
          message: a.mensaje,
          topics: a.temas || [],
          date: a.fecha?.split("T")[0] || "",
          read: a.leida || false,
        }));

        const stats = computeStudentStats(attempts, subjects, alerts);
        return NextResponse.json({ data: stats, source: "supabase" });
      }
    }

    // Fallback mock
    const { createStudentStats } = await import("@/lib/mockData");
    return NextResponse.json({ data: createStudentStats(), source: "mock" });
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 500 });
  }
}
