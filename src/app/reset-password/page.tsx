"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Lock, Eye, EyeOff, CheckCircle, Loader2 } from "lucide-react";
import SAVELogo from "@/components/SAVELogo";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const code = searchParams.get("code");

  useEffect(() => {
    if (!code) {
      setError("Enlace inválido o expirado. Solicita un nuevo restablecimiento.");
    }
  }, [code]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!password || password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }
    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, password }),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setTimeout(() => router.push("/login"), 3000);
      } else {
        setError(data.error || "Error al restablecer la contraseña");
      }
    } catch {
      setError("Error de conexión. Intenta de nuevo.");
    } finally {
      setLoading(false);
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
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#06D6A0]/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[#00B4D8]/5 rounded-full blur-3xl" />
            <div className="relative bg-[#131C31] rounded-2xl border border-white/5 shadow-2xl shadow-black/40 backdrop-blur-xl p-8">
              {success ? (
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4 border border-green-500/20"><CheckCircle className="w-8 h-8 text-[#22C55E]" /></div>
                  <h1 className="text-2xl font-heading font-bold text-[#F1F5F9] mb-2">Contraseña actualizada</h1>
                  <p className="text-sm text-[#94A3B8] mb-6">Redirigiendo al inicio de sesión...</p>
                </div>
              ) : (
                <>
                  <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                      <SAVELogo size="md" />
                    </div>
                    <h1 className="text-2xl font-heading font-bold text-[#F1F5F9]">Nueva contraseña</h1>
                    <p className="text-[#94A3B8] text-sm mt-2">Ingresa tu nueva contraseña para SAVE</p>
                  </div>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {error && <p className="text-sm text-[#EF4444] bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20">{error}</p>}
                    <div>
                      <label className="block text-sm font-medium text-[#94A3B8] mb-1.5">Nueva contraseña</label>
                      <div className="relative">
                        <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                        <input type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Mínimo 6 caracteres" className="w-full pl-10 pr-10 py-3 bg-[#1A2744] border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/40 focus:border-[#00B4D8] text-[#F1F5F9] placeholder:text-[#64748B]" />
                        <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#F1F5F9]">{showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#94A3B8] mb-1.5">Confirmar contraseña</label>
                      <div className="relative">
                        <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
                        <input type={showPw ? "text" : "password"} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Repite la contraseña" className="w-full pl-10 pr-4 py-3 bg-[#1A2744] border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/40 focus:border-[#00B4D8] text-[#F1F5F9] placeholder:text-[#64748B]" />
                      </div>
                    </div>
                    <button type="submit" disabled={loading || !code} className="w-full py-3 bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#00B4D8]/25 hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2">{loading && <Loader2 className="w-4 h-4 animate-spin" />}Actualizar contraseña</button>
                  </form>
                  <Link href="/login" className="block text-center mt-6 text-sm text-[#94A3B8] hover:text-[#F1F5F9] transition-colors duration-300">Volver a inicio de sesión</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
