// =============================================================
// SAVE — Contexto de exámenes con persistencia en Supabase
// =============================================================
// Los datos se cargan desde la API (que consulta Supabase si hay
// credenciales configuradas, o devuelve datos mock si no).
// addAttempt / addAlert / addEmail → POST a la API → INSERT en Supabase.

"use client";

import { createContext, useContext, useState, ReactNode, useCallback, useMemo, useEffect } from "react";
import { Exam, ExamAttempt, AcademicAlert, EmailRecord, Subject } from "@/lib/types";
import { mockExams, mockAttempts, mockPrevios, mockAlerts, mockSubjects } from "@/lib/mockData";

interface ExamContextType {
  exams: Exam[];
  previos: Exam[];
  attempts: ExamAttempt[];
  alerts: AcademicAlert[];
  emails: EmailRecord[];
  subjects: Subject[];
  loading: boolean;
  currentExam: Exam | null;
  setCurrentExam: (exam: Exam | null) => void;
  addAttempt: (attempt: ExamAttempt) => Promise<ExamAttempt>;
  addAlert: (alert: AcademicAlert) => Promise<void>;
  addEmail: (email: EmailRecord) => Promise<void>;
  getExamById: (id: string) => Exam | undefined;
  refreshData: () => Promise<void>;
}

const ExamContext = createContext<ExamContextType>({
  exams: [],
  previos: [],
  attempts: [],
  alerts: [],
  emails: [],
  subjects: [],
  loading: true,
  currentExam: null,
  setCurrentExam: () => {},
  addAttempt: async () => ({} as ExamAttempt),
  addAlert: async () => {},
  addEmail: async () => {},
  getExamById: () => undefined,
  refreshData: async () => {},
});

let tempId = 1000;

function generateId(): string {
  return `tmp_${Date.now()}_${tempId++}`;
}

export function ExamProvider({ children }: { children: ReactNode }) {
  const [exams, setExams] = useState<Exam[]>([]);
  const [previos, setPrevios] = useState<Exam[]>([]);
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);
  const [alerts, setAlerts] = useState<AcademicAlert[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [emails, setEmails] = useState<EmailRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentExam, setCurrentExam] = useState<Exam | null>(null);

  // Carga inicial desde la API (GET) — consulta Supabase si configurado
  const refreshData = useCallback(async () => {
    setLoading(true);
    try {
      const [examsRes, subjectsRes, resultsRes, alertsRes] = await Promise.all([
        fetch("/api/exams"),
        fetch("/api/subjects"),
        fetch("/api/results"),
        fetch("/api/alerts"),
      ]);

      const [examsData, subjectsData, resultsData, alertsData] = await Promise.all([
        examsRes.json(),
        subjectsRes.json(),
        resultsRes.json(),
        alertsRes.json(),
      ]);

      const allExams: Exam[] = examsData.data || [];
      setExams(allExams.filter((e: Exam) => e.type !== "previo"));
      setPrevios(allExams.filter((e: Exam) => e.type === "previo"));
      setSubjects(subjectsData.data || []);
      setAttempts(resultsData.data || []);
      setAlerts(alertsData.data || []);
    } catch {
      // Fallback a datos mock si la API falla
      setExams(mockExams);
      setPrevios(mockPrevios);
      setSubjects(mockSubjects);
      setAttempts(mockAttempts);
      setAlerts(mockAlerts);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // addAttempt → POST a /api/results → INSERT en Supabase (intentos)
  const addAttempt = useCallback(async (attempt: ExamAttempt): Promise<ExamAttempt> => {
    const newAttempt: ExamAttempt = {
      ...attempt,
      id: attempt.id || generateId(),
    };

    try {
      const res = await fetch("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          estudiante_id: attempt.userId,
          examen_id: attempt.examId,
          puntuacion: attempt.score,
          total_preguntas: attempt.total,
          porcentaje: attempt.percentage,
          tiempo_segundos: attempt.duration * 60,
          respuestas: attempt.answers,
          temas: attempt.topics,
        }),
      });
      const data = await res.json();
      if (data.data?.id) {
        newAttempt.id = data.data.id;
      }
    } catch (err) {
      console.warn("SAVE: No se pudo guardar en Supabase, se guarda localmente.", err);
    }

    setAttempts(prev => [...prev, newAttempt]);
    return newAttempt;
  }, []);

  // addAlert → POST a /api/alerts → INSERT en Supabase (alertas)
  const addAlert = useCallback(async (alert: AcademicAlert): Promise<void> => {
    const newAlert: AcademicAlert = {
      ...alert,
      id: alert.id || generateId(),
    };

    try {
      const res = await fetch("/api/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          estudiante_id: alert.userId,
          examen_id: alert.examId || null,
          nivel: alert.level,
          mensaje: alert.message,
          temas: alert.topics || [],
        }),
      });
      const data = await res.json();
      if (data.data?.id) {
        newAlert.id = data.data.id;
      }
    } catch (err) {
      console.warn("SAVE: No se pudo guardar alerta en Supabase.", err);
    }

    setAlerts(prev => [...prev, newAlert]);
  }, []);

  // addEmail → POST a /api/email → INSERT en Supabase (correos_enviados)
  const addEmail = useCallback(async (email: EmailRecord): Promise<void> => {
    const newEmail: EmailRecord = {
      ...email,
      id: email.id || generateId(),
    };

    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: email.to,
          subject: email.subject,
          type: email.type,
          html: `<p>Notificación SAVE</p>`,
        }),
      });
      await res.json();
    } catch (err) {
      console.warn("SAVE: No se pudo enviar correo.", err);
    }

    setEmails(prev => [...prev, newEmail]);
  }, []);

  const getExamById = useCallback((id: string): Exam | undefined => {
    return [...exams, ...previos].find(e => e.id === id);
  }, [exams, previos]);

  const value = useMemo(() => ({
    exams,
    previos,
    attempts,
    alerts,
    emails,
    subjects,
    loading,
    currentExam,
    setCurrentExam,
    addAttempt,
    addAlert,
    addEmail,
    getExamById,
    refreshData,
  }), [
    exams, previos, attempts, alerts, emails, subjects, loading,
    currentExam, addAttempt, addAlert, addEmail, getExamById, refreshData,
  ]);

  return (
    <ExamContext.Provider value={value}>
      {children}
    </ExamContext.Provider>
  );
}

export const useExams = () => useContext(ExamContext);
