// =============================================================
// SAVE — API /api/exams (GET) — Lista exámenes
// Consulta Supabase si hay credenciales, sino devuelve datos mock.
// =============================================================

import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase-server";
import { mockExams, mockPrevios, mockQuestions } from "@/lib/mockData";

export async function GET(req: NextRequest) {
  try {
    const sb = await createServerSupabase();
    const { searchParams } = new URL(req.url);
    const tipo = searchParams.get("tipo");
    const materiaId = searchParams.get("materia_id");

    if (sb) {
      let query = (sb.from("examenes") as any)
        .select("*, materias!inner(nombre, codigo), preguntas(*)");
      if (tipo) query = query.eq("tipo", tipo);
      if (materiaId) query = query.eq("materia_id", materiaId);
      query = query.eq("activo", true);

      const { data } = await query;
      if (data && data.length > 0) {
        // Mapear al formato Exam de types.ts
        const transformed = data.map((exam: any) => ({
          id: exam.id,
          title: exam.titulo,
          subjectId: exam.materia_id,
          subjectName: exam.materias?.nombre || "",
          type: exam.tipo,
          duration: exam.duracion_minutos,
          totalQuestions: exam.preguntas?.length || 0,
          questions: (exam.preguntas || []).map((q: any) => ({
            id: q.id,
            text: q.pregunta,
            options: q.opciones,
            correctIndex: q.indice_correcto,
            topic: q.tema,
            difficulty: q.dificultad || "medium",
          })),
        }));
        return NextResponse.json({ data: transformed, source: "supabase" });
      }
    }

    let exams = [...mockExams, ...mockPrevios];
    if (tipo) exams = exams.filter(e => e.type === tipo);
    if (materiaId) exams = exams.filter(e => e.subjectId === materiaId);

    return NextResponse.json({ data: exams, source: "mock" });
  } catch {
    return NextResponse.json({ error: "Error al obtener exámenes" }, { status: 500 });
  }
}
