// =============================================================
// SAVE — API /api/exams/[id] (GET) — Detalle de un examen con preguntas
// Consulta Supabase si hay credenciales, sino devuelve datos mock.
// =============================================================

import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase-server";
import { mockExams, mockPrevios, mockQuestions } from "@/lib/mockData";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const sb = await createServerSupabase();

    if (sb) {
      const { data: exam } = await (sb.from("examenes") as any)
        .select("*, materias!inner(nombre, codigo)")
        .eq("id", id)
        .single();

      if (exam) {
        const { data: preguntas } = await (sb.from("preguntas") as any)
          .select("*")
          .eq("examen_id", id);

        const transformed = {
          id: exam.id,
          title: exam.titulo,
          subjectId: exam.materia_id,
          subjectName: exam.materias?.nombre || "",
          type: exam.tipo,
          duration: exam.duracion_minutos,
          totalQuestions: (preguntas || []).length,
          questions: (preguntas || []).map((q: any) => ({
            id: q.id,
            text: q.pregunta,
            options: q.opciones,
            correctIndex: q.indice_correcto,
            topic: q.tema,
            difficulty: q.dificultad || "medium",
          })),
        };

        return NextResponse.json({ data: transformed, source: "supabase" });
      }
    }

    const allExams = [...mockExams, ...mockPrevios];
    const exam = allExams.find(e => e.id === id);
    if (!exam) return NextResponse.json({ error: "Examen no encontrado" }, { status: 404 });

    return NextResponse.json({ data: exam, source: "mock" });
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 500 });
  }
}
