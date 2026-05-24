"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useExams } from "@/contexts/ExamContext";
import { Exam, ExamAttempt, AcademicAlert } from "@/lib/types";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ArrowLeft, ArrowRight, CheckCircle, XCircle, Send, AlertCircle, Mail, Bell } from "lucide-react";
import SAVELogo from "@/components/SAVELogo";

export default function ExamPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const { getExamById, addAttempt, addAlert, addEmail, attempts } = useExams();

  const [exam, setExam] = useState<Exam | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [finished, setFinished] = useState(false);
  const [results, setResults] = useState<{ score: number; total: number; percentage: number; topics: Record<string, { correct: number; total: number }> } | null>(null);
  const [started, setStarted] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [alertGenerated, setAlertGenerated] = useState(false);

  useEffect(() => {
    if (!user || user.role !== "student") { router.push("/login"); return; }
    const e = getExamById(params.id);
    if (e) {
      setExam(e);
      setAnswers(new Array(e.questions.length).fill(-1));
    }
  }, [params.id, user, router, getExamById]);

  const handleFinish = useCallback(() => {
    if (!exam) return;
    const topicMap: Record<string, { correct: number; total: number }> = {};
    let score = 0;
    exam.questions.forEach((q, i) => {
      if (!topicMap[q.topic]) topicMap[q.topic] = { correct: 0, total: 0 };
      topicMap[q.topic].total += 1;
      if (answers[i] === q.correctIndex) {
        score += 1;
        topicMap[q.topic].correct += 1;
      }
    });
    const percentage = Math.round((score / exam.questions.length) * 100);

    const attempt: ExamAttempt = {
      id: "",
      examId: exam.id,
      userId: user!.id,
      score,
      total: exam.questions.length,
      percentage,
      duration: exam.duration - Math.floor(timeLeft / 60),
      date: new Date().toISOString().split("T")[0],
      answers,
      topics: topicMap,
    };

    addAttempt(attempt);

    const weakTopics = Object.entries(topicMap)
      .filter(([_, d]) => d.correct / d.total < 0.6)
      .map(([t]) => t);

    if (percentage < 60 || weakTopics.length >= 2) {
      const alert: AcademicAlert = {
        id: "",
        userId: user!.id,
        examId: exam.id,
        level: percentage < 50 ? "high" : "medium",
        message: percentage < 50
          ? `Rendimiento crítico en ${exam.subjectName}. Se requiere intervención académica.`
          : `Dificultad detectada en ${exam.subjectName}. Temas a reforzar: ${weakTopics.join(", ")}.`,
        topics: weakTopics,
        date: new Date().toISOString().split("T")[0],
        read: false,
      };
      addAlert(alert);
      setAlertGenerated(true);
    }

    setResults({ score, total: exam.questions.length, percentage, topics: topicMap });
    setFinished(true);
    setEmailSent(true);
  }, [exam, answers, timeLeft, user, addAttempt, addAlert]);

  useEffect(() => {
    if (!started || finished || !exam) return;
    setTimeLeft(exam.duration * 60);
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(interval); handleFinish(); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [started, finished, exam, handleFinish]);

  const selectAnswer = (index: number) => {
    setAnswers(prev => {
      const next = [...prev];
      next[currentQ] = index;
      return next;
    });
  };

  if (!exam) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-2 border-[#00B4D8] border-t-transparent rounded-full" /></div>;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const unanswered = answers.filter(a => a === -1).length;
  const progress = ((exam.totalQuestions - unanswered) / exam.totalQuestions) * 100;

  if (!started && !finished) {
    return (
      <div className="min-h-screen bg-[#0B1121] flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-[#131C31] rounded-2xl shadow-2xl shadow-black/40 border border-white/5 p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 rounded-full bg-[#1A2744] flex items-center justify-center mx-auto mb-6">
            <SAVELogo size="sm" showText={false} />
          </div>
          <h1 className="text-2xl font-heading font-bold text-[#F1F5F9] mb-2">{exam.title}</h1>
          <p className="text-[#94A3B8] text-sm mb-6">{exam.subjectName}</p>
          <div className="bg-[#1A2744] rounded-xl p-4 mb-6 text-left space-y-2 text-sm text-[#94A3B8] border border-white/5">
            <div className="flex justify-between"><span>Tipo:</span><span className="font-medium text-[#F1F5F9] capitalize">{exam.type === "previo" ? "Examen Previo SAVE" : exam.type}</span></div>
            <div className="flex justify-between"><span>Preguntas:</span><span className="font-medium text-[#F1F5F9]">{exam.totalQuestions}</span></div>
            <div className="flex justify-between"><span>Duración:</span><span className="font-medium text-[#F1F5F9]">{exam.duration} minutos</span></div>
            <div className="flex justify-between"><span>Calificación:</span><span className="font-medium text-[#F1F5F9]">Automática</span></div>
            <div className="flex justify-between"><span>Alertas SAVE:</span><span className="font-medium text-[#00B4D8]">Activadas</span></div>
          </div>
          <button onClick={() => setStarted(true)} className="w-full py-3.5 bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#00B4D8]/25 hover:scale-[1.02] transition-all duration-300">
            Comenzar examen previo
          </button>
          <button onClick={() => router.push("/dashboard")} className="mt-3 text-sm text-[#94A3B8] hover:text-[#F1F5F9] transition-colors duration-300">Volver al dashboard</button>
        </motion.div>
      </div>
    );
  }

  if (finished && results) {
    const passed = results.percentage >= 60;
    return (
      <div className="min-h-screen bg-[#0B1121] flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-[#131C31] rounded-2xl shadow-2xl shadow-black/40 border border-white/5 p-8 max-w-lg w-full">
          <div className="text-center mb-8">
            <div className={`w-20 h-20 rounded-full ${passed ? "bg-green-500/10" : "bg-red-500/10"} flex items-center justify-center mx-auto mb-4 border ${passed ? "border-green-500/20" : "border-red-500/20"}`}>
              {passed ? <CheckCircle className="w-10 h-10 text-[#22C55E]" /> : <XCircle className="w-10 h-10 text-[#EF4444]" />}
            </div>
            <h1 className="text-2xl font-heading font-bold text-[#F1F5F9]">{passed ? "¡Excelente trabajo!" : "Sigue practicando"}</h1>
            <p className="text-[#94A3B8] text-sm mt-1">Examen previo completado · SAVE</p>
          </div>

          <div className="bg-[#1A2744] rounded-xl p-6 mb-6 text-center border border-white/5">
            <p className="text-5xl font-heading font-extrabold text-[#F1F5F9]">{results.percentage}%</p>
            <p className="text-[#94A3B8] text-sm mt-1">{results.score} de {results.total} respuestas correctas</p>
          </div>

          <div className="space-y-3 mb-6">
            <p className="font-semibold text-sm text-[#F1F5F9]">Desempeño por tema:</p>
            {Object.entries(results.topics).map(([topic, data]) => {
              const pct = data.correct / data.total;
              return (
                <div key={topic} className="flex items-center justify-between text-sm">
                  <span className="text-[#94A3B8]">{topic}</span>
                  <div className="flex items-center gap-2">
                    <span className={pct >= 0.6 ? "text-[#22C55E] font-medium" : "text-[#EF4444] font-medium"}>
                      {data.correct}/{data.total}
                    </span>
                    <div className="w-20 h-1.5 bg-[#1A2744] rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${pct >= 0.6 ? "bg-[#22C55E]" : pct >= 0.4 ? "bg-[#F59E0B]" : "bg-[#EF4444]"}`} style={{ width: `${pct * 100}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <AnimatePresence>
            {emailSent && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="bg-[#1A2744] border border-[#00B4D8]/30 rounded-xl p-4 mb-4 flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#00B4D8] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-[#F1F5F9]">Correo enviado</p>
                  <p className="text-xs text-[#94A3B8] mt-0.5">Se ha enviado un reporte a <strong className="text-[#F1F5F9]">{user?.email}</strong> y al profesor con los resultados.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {alertGenerated && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-4 flex items-start gap-3">
                <Bell className="w-5 h-5 text-[#EF4444] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-red-400">Alerta SAVE generada</p>
                  <p className="text-xs text-red-400/80 mt-0.5">Se ha notificado al profesor sobre tu rendimiento para seguimiento académico.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mb-6 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold text-amber-300 text-sm">Recomendaciones SAVE</p>
              <p className="text-amber-400 text-xs mt-1">
                {Object.entries(results.topics)
                  .filter(([_, d]) => d.correct / d.total < 0.6)
                  .map(([t]) => t)
                  .join(", ") || "¡Buen trabajo! Sigue practicando para mantener tu nivel."}
              </p>
            </div>
          </div>

          <button onClick={() => router.push("/dashboard")} className="w-full py-3 bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#00B4D8]/25 hover:scale-[1.02] transition-all duration-300">
            Volver al dashboard SAVE
          </button>
        </motion.div>
      </div>
    );
  }

  const q = exam.questions[currentQ];

  return (
    <div className="min-h-screen bg-[#0B1121]">
      <div className="bg-[#131C31]/80 border-b border-white/5 sticky top-0 z-40 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={() => setShowConfirm(true)} className="flex items-center gap-1.5 text-sm text-[#94A3B8] hover:text-[#F1F5F9] transition-colors duration-300">
            <ArrowLeft className="w-4 h-4" /> Salir
          </button>
          <div className="flex items-center gap-1">
            <SAVELogo size="sm" showText={false} />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-sm">
              <Clock className="w-4 h-4 text-[#00B4D8]" />
              <span className={`font-mono font-bold ${timeLeft < 60 ? "text-[#EF4444]" : "text-[#F1F5F9]"}`}>
                {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
              </span>
            </div>
            <div className="text-sm text-[#94A3B8]">
              <span className="font-medium text-[#F1F5F9]">{currentQ + 1}</span> / {exam.totalQuestions}
            </div>
          </div>
        </div>
        <div className="h-1 bg-[#1A2744]">
          <div className="h-full bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mb-2">
              <span className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold bg-[#00B4D8]/15 text-[#00B4D8]">{q.topic}</span>
              <span className={`ml-2 inline-block px-2.5 py-1 rounded-md text-xs font-semibold ${q.difficulty === "easy" ? "bg-green-500/15 text-[#22C55E]" : q.difficulty === "medium" ? "bg-amber-500/15 text-[#F59E0B]" : "bg-red-500/15 text-[#EF4444]"}`}>
                {q.difficulty === "easy" ? "Fácil" : q.difficulty === "medium" ? "Media" : "Difícil"}
              </span>
            </div>
            <h2 className="text-xl font-heading font-bold text-[#F1F5F9] mb-6">{q.text}</h2>
            <div className="space-y-3">
              {q.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => selectAnswer(i)}
                  className={`w-full text-left p-4 rounded-xl border-2 text-sm font-medium transition-all duration-300 ${
                    answers[currentQ] === i
                      ? "border-[#00B4D8] bg-[#00B4D8]/10 text-[#F1F5F9]"
                      : "border-white/5 bg-[#131C31] text-[#94A3B8] hover:border-[#00B4D8]/30 hover:bg-[#1A2744]"
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-xs font-bold mr-3 transition-all duration-300 ${
                    answers[currentQ] === i ? "bg-[#00B4D8] text-white" : "bg-[#1A2744] text-[#64748B]"
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between mt-8">
          <button
            onClick={() => setCurrentQ(prev => Math.max(0, prev - 1))}
            disabled={currentQ === 0}
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#94A3B8] disabled:opacity-30 hover:text-[#F1F5F9] transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4" /> Anterior
          </button>

          <div className="flex gap-1">
            {exam.questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentQ(i)}
                className={`w-7 h-7 rounded-lg text-xs font-medium transition-all duration-300 ${
                  currentQ === i ? "bg-[#00B4D8] text-white" :
                  answers[i] !== -1 ? "bg-[#00B4D8]/20 text-[#00B4D8]" : "bg-[#1A2744] text-[#64748B]"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          {currentQ < exam.totalQuestions - 1 ? (
            <button
              onClick={() => setCurrentQ(prev => Math.min(exam.totalQuestions - 1, prev + 1))}
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#F1F5F9] hover:text-[#00B4D8] transition-colors duration-300"
            >
              Siguiente <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="flex items-center gap-1.5 px-6 py-2 bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-[#00B4D8]/25 hover:scale-105 transition-all duration-300"
            >
              <Send className="w-4 h-4" /> Finalizar
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showConfirm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-[#131C31] rounded-2xl p-6 max-w-sm w-full shadow-2xl shadow-black/40 border border-white/5">
              <h3 className="text-lg font-heading font-bold text-[#F1F5F9] mb-2">¿Salir del examen previo?</h3>
              <p className="text-sm text-[#94A3B8] mb-6">Tu progreso se perderá si no has finalizado.</p>
              <div className="flex gap-3">
                <button onClick={() => setShowConfirm(false)} className="flex-1 py-2.5 bg-[#1A2744] text-[#F1F5F9] font-medium rounded-xl text-sm hover:bg-[#1E3055] transition-all duration-300 border border-white/5">Continuar</button>
                <button onClick={() => router.push("/dashboard")} className="flex-1 py-2.5 bg-[#EF4444] text-white font-medium rounded-xl text-sm hover:bg-red-500 transition-all duration-300">Salir</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
