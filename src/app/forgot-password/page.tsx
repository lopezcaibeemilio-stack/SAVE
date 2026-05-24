"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft, CheckCircle, Loader2 } from "lucide-react";
import SAVELogo from "@/components/SAVELogo";
import { useAuth } from "@/contexts/AuthContext";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setError("");
    const ok = await resetPassword(email);
    if (ok) {
      setSent(true);
    } else {
      setError("No se pudo enviar el correo. Intenta de nuevo.");
    }
    setLoading(false);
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
              {sent ? (
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4 border border-green-500/20"><CheckCircle className="w-8 h-8 text-[#22C55E]" /></div>
                  <h1 className="text-2xl font-heading font-bold text-[#F1F5F9] mb-2">Correo enviado</h1>
                  <p className="text-sm text-[#94A3B8] mb-6">Hemos enviado instrucciones a <strong className="text-[#F1F5F9]">{email}</strong> para restablecer tu contraseña en SAVE.</p>
                  <Link href="/login" className="text-[#00B4D8] text-sm font-medium hover:underline">Volver a inicio de sesión</Link>
                </div>
              ) : (
                <>
                  <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                      <SAVELogo size="md" />
                    </div>
                    <h1 className="text-2xl font-heading font-bold text-[#F1F5F9]">Recuperar contraseña</h1>
                    <p className="text-[#94A3B8] text-sm mt-2">SAVE te enviará instrucciones a tu correo</p>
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
                    <button type="submit" disabled={loading} className="w-full py-3 bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#00B4D8]/25 hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2">{loading && <Loader2 className="w-4 h-4 animate-spin" />}Enviar instrucciones</button>
                  </form>
                  <Link href="/login" className="flex items-center justify-center gap-1.5 mt-6 text-sm text-[#94A3B8] hover:text-[#F1F5F9] transition-colors duration-300"><ArrowLeft className="w-3.5 h-3.5" /> Volver a inicio de sesión</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
