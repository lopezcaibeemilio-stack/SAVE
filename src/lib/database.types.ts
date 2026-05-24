// =============================================================
// SAVE — Tipos de base de datos generados desde Supabase
// =============================================================

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      carreras: {
        Row: { id: string; nombre: string; created_at: string };
        Insert: { id?: string; nombre: string; created_at?: string };
        Update: { id?: string; nombre?: string; created_at?: string };
      };
      usuarios: {
        Row: {
          id: string; nombre_completo: string; boleta: string; correo: string;
          carrera_id: string | null; semestre: number | null; grupo: string | null;
          rol: 'estudiante' | 'profesor' | 'administrador';
          created_at: string; updated_at: string;
        };
        Insert: {
          id: string; nombre_completo: string; boleta: string; correo: string;
          carrera_id?: string | null; semestre?: number | null; grupo?: string | null;
          rol?: 'estudiante' | 'profesor' | 'administrador';
        };
        Update: {
          id?: string; nombre_completo?: string; boleta?: string; correo?: string;
          carrera_id?: string | null; semestre?: number | null; grupo?: string | null;
          rol?: 'estudiante' | 'profesor' | 'administrador';
        };
      };
      materias: {
        Row: { id: string; nombre: string; codigo: string; carrera_id: string | null; creditos: number; created_at: string };
        Insert: { id?: string; nombre: string; codigo: string; carrera_id?: string | null; creditos?: number };
        Update: { id?: string; nombre?: string; codigo?: string; carrera_id?: string | null; creditos?: number };
      };
      examenes: {
        Row: { id: string; materia_id: string; titulo: string; tipo: string; duracion_minutos: number; created_by: string | null; activo: boolean; created_at: string };
        Insert: { id?: string; materia_id: string; titulo: string; tipo: string; duracion_minutos: number; created_by?: string | null; activo?: boolean };
        Update: { id?: string; materia_id?: string; titulo?: string; tipo?: string; duracion_minutos?: number; activo?: boolean };
      };
      preguntas: {
        Row: { id: string; examen_id: string; pregunta: string; opciones: Json; indice_correcto: number; tema: string; dificultad: string; created_at: string };
        Insert: { id?: string; examen_id: string; pregunta: string; opciones: Json; indice_correcto: number; tema: string; dificultad?: string };
        Update: { id?: string; examen_id?: string; pregunta?: string; opciones?: Json; indice_correcto?: number; tema?: string; dificultad?: string };
      };
      intentos: {
        Row: { id: string; estudiante_id: string; examen_id: string; puntuacion: number; total_preguntas: number; porcentaje: number; tiempo_segundos: number; respuestas: Json; temas: Json; fecha: string };
        Insert: { id?: string; estudiante_id: string; examen_id: string; puntuacion: number; total_preguntas: number; porcentaje: number; tiempo_segundos: number; respuestas: Json; temas: Json };
        Update: { id?: string; puntuacion?: number; porcentaje?: number };
      };
      alertas: {
        Row: { id: string; estudiante_id: string; examen_id: string | null; nivel: string; mensaje: string; temas: string[]; leida: boolean; fecha: string };
        Insert: { id?: string; estudiante_id: string; examen_id?: string | null; nivel: string; mensaje: string; temas?: string[]; leida?: boolean };
        Update: { id?: string; leida?: boolean };
      };
      estadisticas_grupales: {
        Row: { id: string; materia_id: string | null; promedio: number | null; porcentaje_aprobacion: number | null; total_estudiantes: number | null; preguntas_mas_falladas: Json; fecha_calculo: string };
        Insert: { id?: string; materia_id?: string | null; promedio?: number | null; porcentaje_aprobacion?: number | null; total_estudiantes?: number | null; preguntas_mas_falladas?: Json };
        Update: { id?: string; promedio?: number | null; porcentaje_aprobacion?: number | null };
      };
      correos_enviados: {
        Row: { id: string; destinatario: string; asunto: string; tipo: string; intento_id: string | null; enviado: boolean; fecha: string };
        Insert: { id?: string; destinatario: string; asunto: string; tipo: string; intento_id?: string | null; enviado?: boolean };
        Update: { id?: string; enviado?: boolean };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
