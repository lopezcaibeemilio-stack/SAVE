"use client";

import { memo } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { LogOut, User, LayoutDashboard, BarChart3 } from "lucide-react";
import SAVELogo from "./SAVELogo";

export default memo(function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-[rgba(11,17,33,0.85)] border-b border-white/5 sticky top-0 z-50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="group">
            <SAVELogo size="sm" />
          </Link>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                {user.role === "student" && (
                  <Link href="/dashboard" className="flex items-center gap-1.5 text-sm font-medium text-[#94A3B8] hover:text-[#00B4D8] transition-all duration-300">
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Link>
                )}
                {user.role === "student" && (
                  <Link href="/dashboard/analytics" className="flex items-center gap-1.5 text-sm font-medium text-[#94A3B8] hover:text-[#00B4D8] transition-all duration-300">
                    <BarChart3 className="w-4 h-4" />
                    Analítica
                  </Link>
                )}
                {user.role === "professor" && (
                  <Link href="/professor" className="flex items-center gap-1.5 text-sm font-medium text-[#94A3B8] hover:text-[#00B4D8] transition-all duration-300">
                    <LayoutDashboard className="w-4 h-4" />
                    Panel Docente
                  </Link>
                )}
                <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                  <div className="text-right">
                    <p className="text-sm font-medium text-[#F1F5F9]">{user.name}</p>
                    <p className="text-xs text-[#94A3B8]">{user.role === "student" ? `Boleta: ${user.boleta}` : user.role}</p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#1A2744] flex items-center justify-center">
                    <User className="w-4 h-4 text-[#00B4D8]" />
                  </div>
                  <button onClick={logout} className="p-2 rounded-lg hover:bg-red-500/10 text-[#94A3B8] hover:text-red-400 transition-all duration-300">
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="px-4 py-2 text-sm font-medium text-[#94A3B8] hover:text-[#F1F5F9] transition-all duration-300">
                  Iniciar Sesión
                </Link>
                <Link href="/register" className="px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-[#00B4D8] to-[#06D6A0] rounded-xl hover:shadow-lg hover:shadow-[#00B4D8]/25 hover:scale-105 transition-all duration-300">
                  Registrarse
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
});
