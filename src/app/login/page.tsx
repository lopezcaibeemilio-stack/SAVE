"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import SAVELogo from "@/components/SAVELogo";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { login, user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Todos los campos son obligatorios");
      return;
    }
    const success = await login(email, password);
    if (success) {
      router.push(user?.role === "professor" ? "/professor" : "/dashboard");
    } else {
      setError("Credenciales inválidas. Prueba con: cmendoza@upiig.ipn.mx");
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1121] flex flex-col">
      <div className="p-6">
        <Link href="/" className="w-fit">
          <SAVELogo size="sm" />
        </Link>
      </div>
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="relative">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#00B4D8]/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[#8B5CF6]/5 rounded-full blur-3xl" />
            <div className="relative bg-[#131C31] rounded-2xl border border-white/5 shadow-2xl shadow-black/40 backdrop-blur-xl p-8">
              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  <SAVELogo size="md" />
                </div>
                <h1 className="text-2xl font-heading font-bold text-[#F1F5F9]">Iniciar Sesión</h1>
                <p className="text-[#94A3B8] text-sm mt-2">Accede a tu cuenta SAVE</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && <p className="text-sm text-[#EF4444] bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20">{error}</p>}
                <div>
                  <label className="block text-sm font-medium text-[#94A3B8] mb-1.5">Correo institucional</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="correo@upiig.ipn.mx" className="w-full pl-10 pr-4 py-3 bg-[#1A2744] border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/40 focus:border-[#00B4D8] text-[#F1F5F9] placeholder:text-[#64748B]" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#94A3B8] mb-1.5">Contraseña</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                    <input type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Contraseña" className="w-full pl-10 pr-10 py-3 bg-[#1A2744] border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/40 focus:border-[#00B4D8] text-[#F1F5F9] placeholder:text-[#64748B]" />
                    <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#F1F5F9]">{showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Link href="/forgot-password" className="text-xs text-[#64748B] hover:text-[#00B4D8] transition-colors duration-300">¿Olvidaste tu contraseña?</Link>
                </div>
                <button type="submit" className="w-full py-3 bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#00B4D8]/25 hover:scale-[1.02] transition-all duration-300">Iniciar Sesión</button>
              </form>
              <p className="text-center mt-6 text-sm text-[#64748B]">¿No tienes cuenta?{" "}<Link href="/register" className="text-[#00B4D8] font-medium hover:underline">Regístrate en SAVE</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
