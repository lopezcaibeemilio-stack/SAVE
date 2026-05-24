"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useExams } from "@/contexts/ExamContext";
import { computeStudentStats } from "@/lib/compute-stats";
import { StudentStats } from "@/lib/types";
import Navbar from "@/components/Navbar";
import StatsCard from "@/components/StatsCard";
import ExamCard from "@/components/ExamCard";
import SAVELogo from "@/components/SAVELogo";
import SAVELoader from "@/components/SAVELoader";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, BarChart3, Clock, TrendingUp, AlertTriangle, Award, Bell, ChevronRight } from "lucide-react";

const riskColors = { low: "text-[#22C55E]", medium: "text-[#F59E0B]", high: "text-[#EF4444]" };
const riskBg = { low: "bg-green-500/10 border-green-500/20", medium: "bg-amber-500/10 border-amber-500/20", high: "bg-red-500/10 border-red-500/20" };

export default function DashboardPage() {
  const { user } = useAuth();
  const { exams, attempts, previos, subjects, alerts, loading } = useExams();
  const router = useRouter();
  const [stats, setStats] = useState<StudentStats | null>(null);
  const [showAlerts, setShowAlerts] = useState(true);

  useEffect(() => {
    if (user && user.role !== "student") {
      if (user?.role === "professor") router.push("/professor");
      return;
    }
    if (!loading) {
      setStats(computeStudentStats(attempts, subjects, alerts));
    }
  }, [user, router, attempts, subjects, alerts, loading]);

  if (!user || loading) return <SAVELoader />;
  if (!stats) return null;

  return (
    <div className="min-h-screen bg-[#0B1121]">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-heading font-bold text-[#F1F5F9]">Bienvenido, {user.name}</h1>
            <p className="text-[#94A3B8] text-sm mt-1">Boleta: {user.boleta} | {user.career} | {user.semester}° Semestre | Grupo: {user.group}</p>
          </div>
          <SAVELogo size="sm" />
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatsCard icon={Award} label="Promedio General" value={`${stats.average}%`} color="text-[#00B4D8]" bg="bg-[#131C31]" />
          <StatsCard icon={BookOpen} label="Exámenes Realizados" value={String(stats.totalExams)} color="text-[#8B5CF6]" bg="bg-[#131C31]" />
          <StatsCard icon={Clock} label="Tiempo Promedio" value={`${stats.timeAverage} min`} color="text-[#F59E0B]" bg="bg-[#131C31]" />
          <StatsCard icon={TrendingUp} label="Temas Fuertes" value={String(stats.strongTopics.length)} color="text-[#06D6A0]" bg="bg-[#131C31]" />
        </div>

        <AnimatePresence>
          {stats.alerts.filter(a => !a.read).length > 0 && showAlerts && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-heading font-bold text-sm text-[#F1F5F9] flex items-center gap-1.5"><Bell className="w-4 h-4 text-[#EF4444]" /> Alertas SAVE</h3>
                <button onClick={() => setShowAlerts(false)} className="text-xs text-[#94A3B8] hover:text-[#F1F5F9] transition-colors duration-300">Cerrar</button>
              </div>
              {stats.alerts.filter(a => !a.read).map(alert => (
                <div key={alert.id} className={`p-4 rounded-xl border mb-2 flex items-start gap-3 ${riskBg[alert.level]}`}>
                  <AlertTriangle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${riskColors[alert.level]}`} />
                  <div>
                    <p className="font-semibold text-sm text-[#F1F5F9]">Alerta {alert.level === "high" ? "Crítica" : alert.level === "medium" ? "Media" : "Baja"}</p>
                    <p className="text-sm text-[#94A3B8] mt-0.5">{alert.message}</p>
                    <p className="text-xs text-[#64748B] mt-1">{alert.date} · Temas: {alert.topics.join(", ")}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {stats.weakTopics.length > 0 && (
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mb-8 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold text-amber-300 text-sm">Áreas de oportunidad detectadas por SAVE</p>
              <p className="text-amber-400 text-sm mt-1">Enfócate en: <strong className="text-amber-300">{stats.weakTopics.join(", ")}</strong></p>
            </div>
          </motion.div>
        )}

        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-heading font-bold text-[#F1F5F9] flex items-center gap-2"><SAVELogo size="sm" showText={false} /> Exámenes Previos</h2>
            <span className="text-xs text-[#64748B] font-medium">Prepárate antes del examen oficial</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {previos.map((exam, i) => (
              <motion.div key={exam.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <ExamCard exam={exam} onClick={() => router.push(`/dashboard/exam/${exam.id}`)} />
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-heading font-bold text-[#F1F5F9]">Exámenes de diagnóstico</h2>
            <span className="text-xs text-[#64748B] font-medium">Evaluaciones generales</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {exams.filter(e => e.type !== "previo").map((exam, i) => (
              <motion.div key={exam.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <ExamCard exam={exam} onClick={() => router.push(`/dashboard/exam/${exam.id}`)} />
              </motion.div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-heading font-bold text-[#F1F5F9] mb-4">Historial de intentos</h2>
          <div className="bg-[#131C31] rounded-xl border border-white/5 overflow-hidden shadow-sm">
            {attempts.slice().reverse().map((a, i) => {
              const exam = [...exams, ...previos].find(e => e.id === a.examId);
              return (
                <div key={a.id} className={`flex items-center justify-between p-4 ${i > 0 ? "border-t border-white/5" : ""} hover:bg-[#1A2744] transition-colors duration-300`}>
                  <div>
                    <p className="font-medium text-[#F1F5F9] text-sm">{exam?.title || "Examen"}</p>
                    <p className="text-xs text-[#94A3B8] mt-0.5">{a.date} · {a.duration} min</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className={`font-bold text-sm ${a.percentage >= 80 ? "text-[#22C55E]" : a.percentage >= 60 ? "text-[#F59E0B]" : "text-[#EF4444]"}`}>{a.score}/{a.total}</p>
                      <p className="text-xs text-[#64748B]">{a.percentage}%</p>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${a.percentage >= 80 ? "bg-[#22C55E]" : a.percentage >= 60 ? "bg-[#F59E0B]" : "bg-[#EF4444]"}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
