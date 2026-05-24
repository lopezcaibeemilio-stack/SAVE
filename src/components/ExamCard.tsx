"use client";

import { memo } from "react";
import { Exam } from "@/lib/types";
import { ClipboardList, Clock, BarChart3 } from "lucide-react";

const typeLabels: Record<string, string> = {
  unit: "Unidad", partial: "Parcial", final: "Final", diagnostic: "Diagnóstico", previo: "Previo SAVE",
};

const typeColors: Record<string, string> = {
  unit: "bg-[#00B4D8]/15 text-[#00B4D8]",
  partial: "bg-purple-500/15 text-purple-400",
  final: "bg-amber-500/15 text-amber-400",
  diagnostic: "bg-green-500/15 text-[#06D6A0]",
  previo: "bg-[#00B4D8]/10 text-[#00B4D8]",
};

interface Props {
  exam: Exam;
  onClick: () => void;
}

export default memo(function ExamCard({ exam, onClick }: Props) {
  return (
    <button onClick={onClick} className="w-full text-left bg-[#131C31] rounded-xl border border-white/5 p-5 hover:border-[#00B4D8]/30 hover:shadow-lg hover:shadow-[#00B4D8]/5 hover:-translate-y-1 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-3">
        <div className={`px-2.5 py-1 rounded-md text-xs font-semibold ${typeColors[exam.type]}`}>{typeLabels[exam.type]}</div>
        <ClipboardList className="w-4 h-4 text-[#64748B] group-hover:text-[#00B4D8] transition-colors duration-300" />
      </div>
      <h3 className="font-heading font-bold text-[#F1F5F9] text-sm mb-3 group-hover:text-[#00B4D8] transition-colors duration-300">{exam.title}</h3>
      <p className="text-xs text-[#94A3B8] mb-3">{exam.subjectName}</p>
      <div className="flex items-center gap-3 text-xs text-[#64748B]">
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{exam.duration} min</span>
        <span className="flex items-center gap-1"><BarChart3 className="w-3 h-3" />{exam.totalQuestions} preguntas</span>
      </div>
    </button>
  );
});
