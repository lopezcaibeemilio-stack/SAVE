// =============================================================
// SAVE — Contexto de autenticación con Supabase Auth
// =============================================================
// ⚠️ CREDENCIALES: Configura en .env.local:
//   NEXT_PUBLIC_SUPABASE_URL  = https://tu-proyecto.supabase.co
//   NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJ... (anon key pública)
// Si faltan, la autenticación usa datos mock en memoria.

"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback, useMemo } from "react";
import { User as AppUser, CAREERS } from "@/lib/types";
import { mockUsers } from "@/lib/mockData";
import { getSupabase } from "@/lib/supabase";
import SAVELoader from "@/components/SAVELoader";

interface AuthContextType {
  user: AppUser | null;
  loading: boolean;
  isOffline: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: Partial<AppUser> & { password: string }) => Promise<boolean>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<boolean>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isOffline: true,
  login: async () => false,
  register: async () => false,
  logout: async () => {},
  resetPassword: async () => false,
  refreshUser: async () => {},
});

let mockNextId = 4;

// Mapa de carreras para resolver carrera_id → nombre
const carreraMap: Record<string, string> = {
  "aeronautica": CAREERS[0],
  "industrial": CAREERS[1],
  "automotrices": CAREERS[2],
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(true);

  const isSupabaseAvailable = useCallback(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    return !!(url && key && url !== "tu_supabase_url_aqui" && key !== "tu_anon_key_aqui");
  }, []);

  const refreshUser = useCallback(async () => {
    const sb = getSupabase();
    if (!sb) {
      setIsOffline(true);
      setLoading(false);
      return;
    }

    const { data: { session } } = await sb.auth.getSession();
    if (session?.user) {
      const { data: profile } = await (sb.from("usuarios") as any)
        .select("*, carreras!left(nombre)")
        .eq("id", session.user.id)
        .single();

      if (profile) {
        const carreraNombre = profile.carreras?.nombre ||
          carreraMap[profile.carrera_id] || undefined;
        setUser({
          id: profile.id,
          name: profile.nombre_completo,
          email: profile.correo,
          role: profile.rol as AppUser["role"],
          boleta: profile.boleta,
          career: carreraNombre as AppUser["career"],
          semester: profile.semestre ?? undefined,
          group: profile.grupo ?? undefined,
        });
      }
    }
    setIsOffline(false);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!isSupabaseAvailable()) {
      setIsOffline(true);
      setLoading(false);
      return;
    }

    refreshUser();

    const sb = getSupabase();
    if (!sb) { setLoading(false); return; }

    const { data: { subscription } } = sb.auth.onAuthStateChange(() => {
      refreshUser();
    });

    return () => subscription?.unsubscribe();
  }, [refreshUser, isSupabaseAvailable]);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    const sb = getSupabase();
    if (sb) {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (!error) {
        await refreshUser();
        return true;
      }
    }

    const found = mockUsers.find(u => u.email === email);
    if (found) {
      setUser(found);
      return true;
    }
    return false;
  }, [refreshUser]);

  const register = useCallback(async (data: Partial<AppUser> & { password: string }): Promise<boolean> => {
    const sb = getSupabase();
    if (sb) {
      const { data: authData, error } = await sb.auth.signUp({
        email: data.email || "",
        password: data.password,
        options: { data: { nombre: data.name, boleta: data.boleta } },
      });

      if (!error && authData.user) {
        await (sb.from("usuarios") as any).insert({
          id: authData.user.id,
          nombre_completo: data.name || "",
          boleta: data.boleta || "",
          correo: data.email || "",
          semestre: data.semester || 1,
          grupo: data.group || "",
          rol: "estudiante",
        });
        await refreshUser();
        return true;
      }
    }

    const newUser: AppUser = {
      id: String(mockNextId++),
      name: data.name || "",
      email: data.email || "",
      role: "student",
      boleta: data.boleta,
      career: data.career,
      semester: data.semester,
      group: data.group,
    };
    mockUsers.push(newUser);
    setUser(newUser);
    return true;
  }, [refreshUser]);

  const logout = useCallback(async () => {
    const sb = getSupabase();
    if (sb) await sb.auth.signOut();
    setUser(null);
  }, []);

  const resetPassword = useCallback(async (email: string): Promise<boolean> => {
    const sb = getSupabase();
    if (sb) {
      const { error } = await sb.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      return !error;
    }
    return true;
  }, []);

  const value = useMemo(() => ({
    user, loading, isOffline, login, register, logout, resetPassword, refreshUser
  }), [user, loading, isOffline, login, register, logout, resetPassword, refreshUser]);

  if (loading) return <SAVELoader />;

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
