"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useExams } from "@/contexts/ExamContext";
import { computeStudentStats, computeGroupStats } from "@/lib/compute-stats";
import { StudentStats, GroupStats } from "@/lib/types";
import Navbar from "@/components/Navbar";
import SAVELogo from "@/components/SAVELogo";
import SAVELoader from "@/components/SAVELoader";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { TrendingUp, Users, BookOpen, AlertTriangle, Shield } from "lucide-react";

const COLORS = ["#00B4D8", "#7C3AED", "#22C55E", "#F59E0B", "#EF4444", "#EC4899"];

export default function AnalyticsPage() {
  const { user } = useAuth();
  const { attempts, subjects, alerts, loading } = useExams();
  const [stats, setStats] = useState<StudentStats | null>(null);
  const [groupStats, setGroupStats] = useState<GroupStats | null>(null);

  useEffect(() => {
    if (!loading) {
      setStats(computeStudentStats(attempts, subjects, alerts));
      setGroupStats(computeGroupStats(attempts, subjects));
    }
  }, [attempts, subjects, alerts, loading]);

  if (!user || loading || !stats || !groupStats) return <SAVELoader />;

  const gradeData = stats.subjectGrades.map(s => ({ name: s.name.split(" ")[0], calificacion: s.grade, fill: s.color }));
  const distribData = groupStats.gradeDistribution.map(d => ({ name: d.range, estudiantes: d.count }));
  const evolData = stats.evolution.map(e => ({ ...e, fecha: e.date }));
  const compData = groupStats.comparison.map(c => ({ ...c, promedio: c.average }));
  const criticalData = groupStats.criticalSubjects.map(s => ({ name: s.name, promedio: s.avgGrade, fill: s.color }));

  return (
    <div className="min-h-screen bg-[#0B1121]">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-heading font-bold text-[#F1F5F9]">Analítica SAVE</h1>
            <p className="text-[#94A3B8] text-sm mt-1">Estadísticas individuales y grupales · {user?.career}</p>
          </div>
          <SAVELogo size="sm" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="bg-[#131C31] rounded-xl border border-white/5 p-6 shadow-sm">
            <h2 className="font-heading font-bold text-[#F1F5F9] mb-4 flex items-center gap-2"><BookOpen className="w-4 h-4 text-[#00B4D8]" /> Calificaciones por materia</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={gradeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94A3B8" }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#94A3B8" }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(148,163,184,0.2)", backgroundColor: "#131C31", color: "#F1F5F9", fontSize: 12 }} />
                <Bar dataKey="calificacion" radius={[6,6,0,0]} barSize={30}>
                  {gradeData.map((e,i) => <Cell key={i} fill={e.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-[#131C31] rounded-xl border border-white/5 p-6 shadow-sm">
            <h2 className="font-heading font-bold text-[#F1F5F9] mb-4 flex items-center gap-2"><Users className="w-4 h-4 text-[#8B5CF6]" /> Distribución de resultados grupales</h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={distribData} dataKey="estudiantes" nameKey="name" cx="50%" cy="50%" outerRadius={90} labelLine={false} label={({ name }) => name}>
                  {distribData.map((e,i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(148,163,184,0.2)", backgroundColor: "#131C31", color: "#F1F5F9", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-[#131C31] rounded-xl border border-white/5 p-6 shadow-sm">
            <h2 className="font-heading font-bold text-[#F1F5F9] mb-4 flex items-center gap-2"><TrendingUp className="w-4 h-4 text-[#06D6A0]" /> Evolución académica</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={evolData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#94A3B8" }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#94A3B8" }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(148,163,184,0.2)", backgroundColor: "#131C31", color: "#F1F5F9", fontSize: 12 }} />
                <Line type="monotone" dataKey="score" stroke="#00B4D8" strokeWidth={3} dot={{ fill: "#00B4D8", r: 5, stroke: "#131C31", strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-[#131C31] rounded-xl border border-white/5 p-6 shadow-sm">
            <h2 className="font-heading font-bold text-[#F1F5F9] mb-4 flex items-center gap-2"><Users className="w-4 h-4 text-[#F59E0B]" /> Comparativa entre grupos</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={compData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="group" tick={{ fontSize: 11, fill: "#94A3B8" }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#94A3B8" }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(148,163,184,0.2)", backgroundColor: "#131C31", color: "#F1F5F9", fontSize: 12 }} />
                <Bar dataKey="promedio" radius={[6,6,0,0]} barSize={35} fill="#00B4D8" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-[#131C31] rounded-xl border border-white/5 p-6 shadow-sm">
            <h2 className="font-heading font-bold text-[#F1F5F9] mb-4 flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-[#EF4444]" /> Materias críticas (grupo)</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={criticalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94A3B8" }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#94A3B8" }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid rgba(148,163,184,0.2)", backgroundColor: "#131C31", color: "#F1F5F9", fontSize: 12 }} />
                <Bar dataKey="promedio" radius={[6,6,0,0]} barSize={40}>
                  {criticalData.map((e,i) => <Cell key={i} fill={e.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-[#131C31] rounded-xl border border-white/5 p-6 shadow-sm">
            <h2 className="font-heading font-bold text-[#F1F5F9] mb-4 flex items-center gap-2"><Shield className="w-4 h-4 text-[#00B4D8]" /> Estado de alertas SAVE</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#EF4444]" />
                  <div>
                    <p className="font-medium text-sm text-[#F1F5F9]">Alertas activas</p>
                    <p className="text-xs text-[#94A3B8]">Estudiantes con rendimiento crítico</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-[#EF4444]">{stats.alerts.filter(a => !a.read).length}</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-[#F59E0B]" />
                  <div>
                    <p className="font-medium text-sm text-[#F1F5F9]">Estudiantes en riesgo</p>
                    <p className="text-xs text-[#94A3B8]">Requieren intervención académica</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-[#F59E0B]">{groupStats.studentsAtRisk}</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-[#06D6A0]" />
                  <div>
                    <p className="font-medium text-sm text-[#F1F5F9]">Índice de aprobación</p>
                    <p className="text-xs text-[#94A3B8]">Porcentaje del grupo</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-[#22C55E]">{groupStats.passRate}%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
