import { NextRequest, NextResponse } from "next/server";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const MODEL = "gemini-2.0-flash";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_API_KEY}`;

const SYSTEM_PROMPT = `Eres SAVE Bot, un asistente virtual de la plataforma SAVE (Sistema de Alerta y Valoración del Estudiante) de UPIIG Guanajuato del IPN.

Tu función es ayudar a estudiantes con:
- Dudas académicas sobre las materias (Cálculo, Física, Programación, Álgebra, Química, Estadística)
- Información sobre exámenes previos, diagnósticos y simuladores
- Consejos de estudio y preparación para exámenes
- Explicación de temas de ingeniería
- Orientación sobre alertas académicas y cómo mejorar

Sé amable, conciso y útil. Responde en español. Si no sabes algo, sé honesto y sugiere preguntar a un profesor.`;

interface Message {
  role: "user" | "model";
  text: string;
}

function buildContents(messages: Message[]) {
  return [
    { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
    { role: "model", parts: [{ text: "Entendido. Soy SAVE Bot, asistente de UPIIG. ¿En qué puedo ayudarte?" }] },
    ...messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }],
    })),
  ];
}

export async function POST(req: NextRequest) {
  try {
    if (!GEMINI_API_KEY) {
      return NextResponse.json({ error: "API de Gemini no configurada" }, { status: 500 });
    }

    const { messages }: { messages: Message[] } = await req.json();

    if (!messages || !messages.length) {
      return NextResponse.json({ error: "Mensaje requerido" }, { status: 400 });
    }

    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: buildContents(messages),
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024,
          topP: 0.9,
        },
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      const isQuota = res.status === 429;
      return NextResponse.json({
        response: isQuota
          ? "⚠️ La API de Gemini ha excedido su cuota gratuita por ahora. Puedes usar los exámenes y recursos de SAVE directamente desde el dashboard. Intenta de nuevo más tarde."
          : `Error al contactar Gemini.`,
        source: "fallback",
      });
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    return NextResponse.json({ response: text, source: "gemini" });
  } catch (e) {
    return NextResponse.json({ error: "Error al comunicar con Gemini" }, { status: 500 });
  }
}
