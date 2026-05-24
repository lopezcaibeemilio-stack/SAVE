"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { BarChart3, Mail, Bell, Brain, Users, ArrowRight, CheckCircle, AlertTriangle } from "lucide-react";
import SAVELogo from "@/components/SAVELogo";

const features = [
  { icon: Brain, title: "Exámenes Previos Inteligentes", desc: "Simuladores por materia, unidad, parcial y final con temporizador y retroalimentación automática." },
  { icon: BarChart3, title: "Analítica Académica", desc: "Estadísticas individuales y grupales con gráficas dinámicas y detección de áreas de oportunidad." },
  { icon: Mail, title: "Reportes Automáticos", desc: "Resultados enviados al profesor y al estudiante con recomendaciones personalizadas vía correo." },
  { icon: Bell, title: "Alertas SAVE", desc: "Detección temprana de riesgo académico con notificaciones automáticas a docentes." },
  { icon: Brain, title: "Diagnóstico Preventivo", desc: "Identifica temas con bajo rendimiento antes de los exámenes oficiales." },
  { icon: Users, title: "Gestión por Ingenierías", desc: "Paneles específicos para Aeronáutica, Industrial y Sistemas Automotrices." },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B1121]">
      <Navbar />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1121] via-[#111B2E] to-[#1A2744] pt-20 pb-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMEI0RDgiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-[#00B4D8]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-[#8B5CF6]/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#00B4D8]/10 rounded-full text-sm font-medium text-[#00B4D8] mb-6 backdrop-blur-sm border border-[#00B4D8]/20">
                <SAVELogo size="sm" showText={false} />
                SAVE — Sistema de Alerta y Valoración del Estudiante
              </div>
              <h1 className="text-5xl lg:text-6xl font-heading font-extrabold text-[#F1F5F9] leading-tight mb-6">
                Prepara tus<br />
                <span className="text-[#00B4D8]">exámenes</span> con<br />
                SAVE
              </h1>
              <p className="text-lg text-[#94A3B8] mb-8 max-w-lg leading-relaxed">
                Plataforma inteligente de evaluación diagnóstica para estudiantes de la UPIIG — IPN. Mide tu nivel antes de los exámenes oficiales y recibe alertas preventivas.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/register" className="px-8 py-3.5 bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#00B4D8]/30 hover:scale-105 transition-all duration-300 flex items-center gap-2">
                  Comenzar ahora <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/login" className="px-8 py-3.5 bg-[#1A2744] text-[#F1F5F9] font-semibold rounded-xl border border-white/10 hover:border-[#00B4D8]/40 hover:bg-[#1E3055] transition-all duration-300">
                  Iniciar sesión
                </Link>
              </div>
              <div className="flex items-center gap-6 mt-10">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map((i) => (
                    <div key={i} className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1A2744] to-[#1E3055] border-2 border-[#0B1121] flex items-center justify-center text-xs font-bold text-[#00B4D8]">
                      {String(i)+'°'}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-[#94A3B8]">+100 estudiantes activos en SAVE</p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }} className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#00B4D8]/10 to-[#8B5CF6]/10 rounded-2xl blur-xl" />
                <div className="relative bg-[#131C31] rounded-2xl shadow-2xl shadow-black/40 border border-white/5 overflow-hidden backdrop-blur-sm">
                  <div className="bg-[#0B1121] px-6 py-4 flex items-center gap-2 border-b border-white/5">
                    <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-500" /><div className="w-3 h-3 rounded-full bg-yellow-500" /><div className="w-3 h-3 rounded-full bg-green-500" /></div>
                    <span className="text-white/40 text-xs font-mono ml-2">Dashboard SAVE</span>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex gap-4">
                      <div className="flex-1 bg-[#1A2744] rounded-xl p-4 border border-white/5">
                        <p className="text-xs text-[#94A3B8] font-medium">Promedio General</p>
                        <p className="text-2xl font-bold text-[#F1F5F9]">86.4</p>
                      </div>
                      <div className="flex-1 bg-[#1A2744] rounded-xl p-4 border border-white/5">
                        <p className="text-xs text-[#94A3B8] font-medium">Exámenes Previos</p>
                        <p className="text-2xl font-bold text-[#F1F5F9]">12</p>
                      </div>
                      <div className="flex-1 bg-[#1A2744] rounded-xl p-4 border border-white/5">
                        <p className="text-xs text-[#94A3B8] font-medium">Alertas Activas</p>
                        <p className="text-2xl font-bold text-[#EF4444]">2</p>
                      </div>
                    </div>
                    <div className="h-3 bg-[#1A2744] rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] rounded-full" />
                    </div>
                    <div className="grid grid-cols-6 gap-2">
                      {["Cálculo","Álgebra","Física","Progra","Química","Com."].map((m,i) => (
                        <div key={m} className="text-center p-2 rounded-lg bg-[#1A2744]">
                          <p className="text-[10px] text-[#94A3B8] font-medium">{m}</p>
                          <p className="text-sm font-bold text-[#F1F5F9]">{85 - i*5 + 7}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0B1121]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-[#F1F5F9] mb-4">¿Qué es SAVE?</h2>
            <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">Un sistema inteligente de prevención académica para estudiantes de la UPIIG</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-[#131C31] hover:bg-[#1A2744] border border-white/5 hover:border-[#00B4D8]/20 transition-all duration-300 hover:shadow-lg hover:shadow-[#00B4D8]/5 hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#00B4D8]/10 flex items-center justify-center mb-4 group-hover:bg-[#00B4D8]/20 transition-colors duration-300">
                  <f.icon className="w-6 h-6 text-[#00B4D8]" />
                </div>
                <h3 className="text-lg font-heading font-bold text-[#F1F5F9] mb-2">{f.title}</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#111B2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-[#F1F5F9] mb-6">Diseñado para la<br/>UPIIG <span className="text-[#00B4D8]">Guanajuato</span></h2>
              <p className="text-lg text-[#94A3B8] mb-8 leading-relaxed">
                SAVE está creado específicamente para las ingenierías de la Unidad Profesional Interdisciplinaria de Ingeniería Campus Guanajuato del IPN.
              </p>
              <div className="space-y-4">
                {["Ingeniería Aeronáutica", "Ingeniería Industrial", "Ingeniería en Sistemas Automotrices"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#06D6A0] flex-shrink-0" />
                    <span className="text-[#F1F5F9] font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-3">
                {["Exámenes previos por materia y parcial", "Alertas académicas automáticas", "Reportes a profesores con estadísticas grupales", "Detección temprana de riesgo de reprobación"].map((item, i) => (
                  <div key={`f${i}`} className="flex items-center gap-3 text-sm text-[#94A3B8]">
                    <AlertTriangle className="w-4 h-4 text-[#00B4D8]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {["Aeronáutica","Industrial","Sist. Automotrices","IPN"].map((m, i) => (
                <motion.div
                  key={m}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-[#131C31] rounded-xl p-6 border border-white/5 hover:border-[#00B4D8]/20 transition-all duration-300 hover:-translate-y-1"
                >
                  <p className="text-3xl font-bold text-[#00B4D8] mb-1">{85 + i * 3}</p>
                  <p className="text-sm text-[#94A3B8] font-medium">{m}</p>
                  <div className="mt-3 h-2 bg-[#1A2744] rounded-full">
                    <div className="h-full w-3/4 bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] rounded-full" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0B1121]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-heading font-bold text-[#F1F5F9] mb-4">¿Cómo funciona SAVE?</h2>
          <p className="text-lg text-[#94A3B8] mb-12 max-w-2xl mx-auto">Tres pasos para mejorar tu rendimiento académico</p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Presenta exámenes previos", desc: "Resuelve simuladores por materia con temporizador y preguntas aleatorias." },
              { step: "2", title: "Recibe retroalimentación", desc: "Obtén resultados automáticos con detección de temas débiles y fuertes." },
              { step: "3", title: "Actúa con alertas SAVE", desc: "Si estás en riesgo, el sistema alerta a tu profesor y recomienda reforzamiento." },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} viewport={{ once: true }} className="relative">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold shadow-lg shadow-[#00B4D8]/20">{item.step}</div>
                <h3 className="text-xl font-heading font-bold text-[#F1F5F9] mb-2">{item.title}</h3>
                <p className="text-[#94A3B8]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#0B1121] border-t border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
              <SAVELogo size="md" />
              </div>
              <p className="text-[#64748B] text-sm leading-relaxed">
                Sistema de Alerta y Valoración del Estudiante — Plataforma académica inteligente para la Unidad Profesional Interdisciplinaria de Ingeniería Campus Guanajuato del Instituto Politécnico Nacional.
              </p>
            </div>
            <div>
              <h4 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wider text-[#64748B]">Plataforma</h4>
              <ul className="space-y-2 text-sm text-[#94A3B8]">
                <li><Link href="/login" className="hover:text-[#00B4D8] transition-colors duration-300">Iniciar Sesión</Link></li>
                <li><Link href="/register" className="hover:text-[#00B4D8] transition-colors duration-300">Registrarse en SAVE</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wider text-[#64748B]">UPIIG</h4>
              <ul className="space-y-2 text-sm text-[#94A3B8]">
                <li>Guanajuato, México</li>
                <li>Instituto Politécnico Nacional</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 mt-10 pt-8 text-center text-sm text-[#64748B]">
            © 2026 SAVE — Sistema de Alerta y Valoración del Estudiante | UPIIG IPN
          </div>
        </div>
      </footer>
    </div>
  );
}
