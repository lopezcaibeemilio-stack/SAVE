"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { User, Mail, BookOpen, Hash, Users, ChevronDown } from "lucide-react";
import SAVELogo from "@/components/SAVELogo";
import { careersList } from "@/lib/mockData";
import { Career } from "@/lib/types";

const semesters = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", boleta: "", career: "", semester: 1, group: "" });
  const [error, setError] = useState("");
  const router = useRouter();
  const { register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password || !form.boleta || !form.career || !form.group) {
      setError("Todos los campos son obligatorios");
      return;
    }
    await register(form as any);
    router.push("/dashboard");
  };

  const update = (field: string, value: any) => setForm(prev => ({ ...prev, [field]: value }));

  return (
    <div className="min-h-screen bg-[#0B1121] flex flex-col">
      <div className="p-6">
        <Link href="/" className="w-fit">
          <SAVELogo size="sm" />
        </Link>
      </div>
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-lg">
          <div className="relative">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#06D6A0]/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#00B4D8]/5 rounded-full blur-3xl" />
            <div className="relative bg-[#131C31] rounded-2xl border border-white/5 shadow-2xl shadow-black/40 backdrop-blur-xl p-8">
              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  <SAVELogo size="md" />
                </div>
                <h1 className="text-2xl font-heading font-bold text-[#F1F5F9]">Crear Cuenta SAVE</h1>
                <p className="text-[#94A3B8] text-sm mt-2">Regístrate como estudiante de la UPIIG — IPN</p>
              </div>

              {error && <div className="bg-red-500/10 text-red-400 text-sm p-3 rounded-lg mb-6 border border-red-500/20">{error}</div>}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#94A3B8] mb-1">Nombre completo</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                    <input type="text" value={form.name} onChange={e => update("name", e.target.value)} placeholder="Ej: Juan Pérez López" className="w-full pl-10 pr-4 py-3 bg-[#1A2744] border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/40 focus:border-[#00B4D8] text-[#F1F5F9] placeholder:text-[#64748B]" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#94A3B8] mb-1">Correo institucional</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                    <input type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="correo@alumno.upiig.ipn.mx" className="w-full pl-10 pr-4 py-3 bg-[#1A2744] border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/40 focus:border-[#00B4D8] text-[#F1F5F9] placeholder:text-[#64748B]" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#94A3B8] mb-1">Número de boleta</label>
                  <div className="relative">
                    <Hash className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                    <input type="text" value={form.boleta} onChange={e => update("boleta", e.target.value)} placeholder="2024UPIIG0001" className="w-full pl-10 pr-4 py-3 bg-[#1A2744] border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/40 focus:border-[#00B4D8] text-[#F1F5F9] placeholder:text-[#64748B]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#94A3B8] mb-1">Ingeniería</label>
                    <div className="relative">
                      <BookOpen className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] z-10" />
                      <select value={form.career} onChange={e => update("career", e.target.value)} className="w-full pl-10 pr-10 py-3 bg-[#1A2744] border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/40 focus:border-[#00B4D8] text-[#F1F5F9] appearance-none cursor-pointer">
                        <option value="" className="bg-[#131C31]">Seleccionar</option>
                        {careersList.map(c => <option key={c} value={c} className="bg-[#131C31]">{c}</option>)}
                      </select>
                      <ChevronDown className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#94A3B8] mb-1">Semestre</label>
                    <div className="relative">
                      <BookOpen className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] z-10" />
                      <select value={form.semester} onChange={e => update("semester", Number(e.target.value))} className="w-full pl-10 pr-10 py-3 bg-[#1A2744] border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/40 focus:border-[#00B4D8] text-[#F1F5F9] appearance-none cursor-pointer">
                        {semesters.map(s => <option key={s} value={s} className="bg-[#131C31]">{s}° Semestre</option>)}
                      </select>
                      <ChevronDown className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#94A3B8] mb-1">Grupo</label>
                  <div className="relative">
                    <Users className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                    <input type="text" value={form.group} onChange={e => update("group", e.target.value)} placeholder="Ej: 1AV1" className="w-full pl-10 pr-4 py-3 bg-[#1A2744] border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/40 focus:border-[#00B4D8] text-[#F1F5F9] placeholder:text-[#64748B]" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#94A3B8] mb-1">Contraseña</label>
                  <input type="password" value={form.password} onChange={e => update("password", e.target.value)} placeholder="Mínimo 8 caracteres" className="w-full pl-4 pr-4 py-3 bg-[#1A2744] border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/40 focus:border-[#00B4D8] text-[#F1F5F9] placeholder:text-[#64748B]" />
                </div>

                <button type="submit" className="w-full py-3 bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#00B4D8]/25 hover:scale-[1.02] transition-all duration-300 mt-2">
                  Crear cuenta en SAVE
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-white/5 text-center">
                <p className="text-sm text-[#64748B]">¿Ya tienes cuenta? <Link href="/login" className="text-[#00B4D8] font-medium hover:underline">Inicia sesión</Link></p>
              </div>

              <p className="text-xs text-[#64748B] text-center mt-4">UPIIG — Instituto Politécnico Nacional</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
