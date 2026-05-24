"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useExams } from "@/contexts/ExamContext";
import { computeGroupStats } from "@/lib/compute-stats";
import { GroupStats, User } from "@/lib/types";
import { mockUsers } from "@/lib/mockData";
import Navbar from "@/components/Navbar";
import SAVELogo from "@/components/SAVELogo";
import SAVELoader from "@/components/SAVELoader";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Users, BookOpen, TrendingUp, Download, FileText, AlertTriangle, BarChart3, GraduationCap, Mail, Bell } from "lucide-react";

const COLORS = ["#00B4D8", "#7C3AED", "#22C55E", "#F59E0B", "#EF4444"];

export default function ProfessorPage() {
  const { user } = useAuth();
  const { subjects, previos, attempts, alerts, emails, loading } = useExams();
  const router = useRouter();
  const [stats, setStats] = useState<GroupStats | null>(null);

  const students: User[] = mockUsers.filter(u => u.role === "student");

  useEffect(() => {
    if (user && user.role !== "professor" && user.role !== "admin") router.push("/dashboard");
  }, [user, router]);

  useEffect(() => {
    if (!loading) {
      setStats(computeGroupStats(attempts, subjects));
    }
  }, [attempts, subjects, loading]);

  if (!user || loading) return <SAVELoader />;
  if (!stats) return null;

  const unreadAlerts = alerts.filter(a => !a.read);

  return (
    <div className="min-h-screen bg-[#0B1121]">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-heading font-bold text-[#F1F5F9]">Panel Docente — SAVE</h1>
            <p className="text-[#94A3B8] text-sm mt-1">Sistema de Alerta y Valoración del Estudiante · UPIIG IPN</p>
          </div>
          <SAVELogo size="sm" />
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-[#131C31] rounded-xl p-4 border border-white/5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Estudiantes</p>
              <Users className="w-4 h-4 text-[#00B4D8]" />
            </div>
            <p className="text-2xl font-bold text-[#F1F5F9]">{students.length}</p>
          </div>
          <div className="bg-[#131C31] rounded-xl p-4 border border-white/5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Materias</p>
              <BookOpen className="w-4 h-4 text-[#8B5CF6]" />
            </div>
            <p className="text-2xl font-bold text-[#F1F5F9]">{subjects.length}</p>
          </div>
          <div className="bg-[#131C31] rounded-xl p-4 border border-white/5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Promedio Gral</p>
              <TrendingUp className="w-4 h-4 text-[#06D6A0]" />
            </div>
            <p className="text-2xl font-bold text-[#F1F5F9]">{stats.average}%</p>
          </div>
          <div className="bg-[#131C31] rounded-xl p-4 border border-white/5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Alertas SAVE</p>
              <Bell className="w-4 h-4 text-[#EF4444]" />
            </div>
            <p className="text-2xl font-bold text-[#EF4444]">{unreadAlerts.length}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="bg-[#131C31] rounded-xl border border-white/5 p-6">
            <h2 className="font-heading font-bold text-[#F1F5F9] mb-4 flex items-center gap-2"><BarChart3 className="w-4 h-4 text-[#00B4D8]" /> Distribución de calificaciones</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={stats.gradeDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="range" tick={{ fontSize: 11, fill: "#94A3B8" }} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(148,163,184,0.2)", backgroundColor: "#131C31", color: "#F1F5F9" }} />
                <Bar dataKey="count" radius={[6,6,0,0]} barSize={40}>
                  {stats.gradeDistribution.map((e,i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-[#131C31] rounded-xl border border-white/5 p-6">
            <h2 className="font-heading font-bold text-[#F1F5F9] mb-4 flex items-center gap-2"><Users className="w-4 h-4 text-[#8B5CF6]" /> Comparativa entre grupos</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={stats.comparison} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "#94A3B8" }} />
                <YAxis type="category" dataKey="group" tick={{ fontSize: 11, fill: "#94A3B8" }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(148,163,184,0.2)", backgroundColor: "#131C31", color: "#F1F5F9" }} />
                <Bar dataKey="average" radius={[0,6,6,0]} barSize={25} fill="#00B4D8" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-[#131C31] rounded-xl border border-white/5 p-6">
            <h2 className="font-heading font-bold text-[#F1F5F9] mb-4 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-[#EF4444]" /> Alertas SAVE activas</h2>
            {unreadAlerts.length === 0 ? (
              <p className="text-sm text-[#64748B] text-center py-8">No hay alertas activas</p>
            ) : (
              <div className="space-y-3">
                {unreadAlerts.slice(0, 5).map((alert) => {
                  const student = mockUsers.find(u => u.id === alert.userId);
                  return (
                    <div key={alert.id} className={`p-4 rounded-lg border ${alert.level === "high" ? "bg-red-500/10 border-red-500/20" : "bg-amber-500/10 border-amber-500/20"}`}>
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-sm text-[#F1F5F9]">{student?.name || "Estudiante"}</p>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded ${alert.level === "high" ? "bg-red-500/20 text-red-400" : "bg-amber-500/20 text-amber-400"}`}>
                          {alert.level === "high" ? "Crítica" : "Media"}
                        </span>
                      </div>
                      <p className="text-xs text-[#94A3B8]">{alert.message}</p>
                      <p className="text-xs text-[#64748B] mt-1">{alert.date} · {alert.topics.join(", ")}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-[#131C31] rounded-xl border border-white/5 p-6">
            <h2 className="font-heading font-bold text-[#F1F5F9] mb-4 flex items-center gap-2"><GraduationCap className="w-4 h-4 text-[#F59E0B]" /> Materias críticas</h2>
            <div className="space-y-4">
              {stats.criticalSubjects.map((s, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-2 h-8 rounded-full" style={{ backgroundColor: s.color }} />
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-[#F1F5F9]">{s.name}</span>
                      <span className="text-sm font-bold text-[#94A3B8]">{s.avgGrade}%</span>
                    </div>
                    <div className="h-2 bg-[#1A2744] rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${s.avgGrade}%`, backgroundColor: s.avgGrade < 70 ? "#EF4444" : s.avgGrade < 80 ? "#F59E0B" : "#22C55E" }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
              <p className="text-xs text-red-400"><strong className="text-red-300">{stats.studentsAtRisk}</strong> estudiantes requieren intervención académica</p>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-[#131C31] rounded-xl border border-white/5 p-6">
            <h2 className="font-heading font-bold text-[#F1F5F9] mb-4 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-[#EF4444]" /> Preguntas más falladas</h2>
            <div className="space-y-4">
              {stats.hardestQuestions.map((q, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="text-sm font-mono text-[#64748B] w-6">#{i+1}</span>
                  <div className="flex-1">
                    <p className="text-sm text-[#F1F5F9]">{q.question}</p>
                    <div className="mt-1.5 h-2 bg-[#1A2744] rounded-full overflow-hidden">
                      <div className="h-full bg-[#EF4444] rounded-full" style={{ width: `${q.failRate}%` }} />
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#EF4444]">{q.failRate}%</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-[#131C31] rounded-xl border border-white/5 p-6">
            <h2 className="font-heading font-bold text-[#F1F5F9] mb-4 flex items-center gap-2"><Mail className="w-4 h-4 text-[#00B4D8]" /> Correos enviados por SAVE</h2>
            {emails.length === 0 ? (
              <div className="text-center py-8">
                <Mail className="w-8 h-8 text-[#64748B] mx-auto mb-2" />
                <p className="text-sm text-[#64748B]">Los correos automáticos se enviarán cuando los estudiantes completen exámenes previos</p>
              </div>
            ) : (
              <div className="space-y-2">
                {emails.slice().reverse().map((e, i) => (
                  <div key={e.id} className="flex items-center justify-between p-3 rounded-lg bg-[#1A2744] text-sm">
                    <div>
                      <p className="font-medium text-[#F1F5F9]">{e.subject}</p>
                      <p className="text-xs text-[#94A3B8]">Para: {e.to} · {e.sentAt}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded ${e.type === "alert" ? "bg-red-500/20 text-[#EF4444]" : "bg-[#00B4D8]/15 text-[#00B4D8]"}`}>
                      {e.type === "alert" ? "Alerta" : "Reporte"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-[#131C31] rounded-xl border border-white/5 p-6">
            <h2 className="font-heading font-bold text-[#F1F5F9] mb-4 flex items-center gap-2"><FileText className="w-4 h-4 text-[#F59E0B]" /> Exámenes Previos SAVE disponibles</h2>
            <div className="space-y-2">
              {previos.map((e) => (
                <div key={e.id} className="flex items-center justify-between p-3 rounded-lg bg-[#1A2744] hover:bg-[#1E3055] transition-all duration-300">
                  <div>
                    <p className="text-sm font-medium text-[#F1F5F9]">{e.title}</p>
                    <p className="text-xs text-[#94A3B8]">{e.subjectName} · {e.totalQuestions} preguntas · {e.duration} min</p>
                  </div>
                  <span className="px-2 py-0.5 rounded text-xs font-medium bg-[#00B4D8]/15 text-[#00B4D8]">Previo</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-[#131C31] rounded-xl border border-white/5 p-6">
            <h2 className="font-heading font-bold text-[#F1F5F9] mb-4 flex items-center gap-2"><Users className="w-4 h-4 text-[#8B5CF6]" /> Estudiantes por ingeniería</h2>
            <div className="space-y-3">
              {["Ingeniería Aeronáutica", "Ingeniería Industrial", "Ingeniería en Sistemas Automotrices"].map((career, i) => {
                const count = students.filter(s => s.career === career).length;
                return (
                  <div key={career} className="flex items-center justify-between p-3 rounded-lg bg-[#1A2744]">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${["bg-[#00B4D8]", "bg-[#8B5CF6]", "bg-[#06D6A0]"][i]}`} />
                      <span className="text-sm text-[#F1F5F9]">{career}</span>
                    </div>
                    <span className="text-sm font-bold text-[#94A3B8]">{count || 1}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] text-white font-medium rounded-xl hover:shadow-lg hover:shadow-[#00B4D8]/25 hover:scale-105 transition-all duration-300">
            <Download className="w-4 h-4" /> Descargar reporte SAVE (PDF)
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-[#1A2744] text-[#F1F5F9] font-medium rounded-xl border border-white/10 hover:border-[#00B4D8]/30 hover:bg-[#1E3055] transition-all duration-300">
            <Download className="w-4 h-4" /> Exportar estadísticas (Excel)
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-[#1A2744] text-[#F1F5F9] font-medium rounded-xl border border-white/10 hover:border-[#00B4D8]/30 hover:bg-[#1E3055] transition-all duration-300">
            <Mail className="w-4 h-4" /> Enviar reporte grupal por correo
          </button>
        </motion.div>
      </main>
    </div>
  );
}
