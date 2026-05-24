// =============================================================
// SAVE — API /api/subjects (GET) — Lista materias
// Consulta Supabase si hay credenciales, sino devuelve datos mock.
// =============================================================

import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase-server";
import { mockSubjects } from "@/lib/mockData";

export async function GET() {
  try {
    const sb = await createServerSupabase();

    if (sb) {
      const { data } = await (sb.from("materias") as any)
        .select("*, carreras(nombre)");
      if (data && data.length > 0) {
        const transformed = data.map((s: any) => ({
          id: s.id,
          name: s.nombre,
          code: s.codigo,
          professor: "", // Las materias no tienen profesor en la BD aún
          credits: s.creditos || 0,
          progress: 0,
          grade: 0,
          color: "#00B4D8",
        }));
        return NextResponse.json({ data: transformed, source: "supabase" });
      }
    }

    return NextResponse.json({ data: mockSubjects, source: "mock" });
  } catch {
    return NextResponse.json({ error: "Error" }, { status: 500 });
  }
}
