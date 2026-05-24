// =============================================================
// SAVE — Cliente Supabase (server-side, para API Routes)
// =============================================================
// ⚠️ CREDENCIALES: Configura en .env.local:
//   NEXT_PUBLIC_SUPABASE_URL  = https://tu-proyecto.supabase.co
//   NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJ... (anon key pública)
//   SUPABASE_SERVICE_ROLE_KEY = eyJ... (service key, solo server-side)
// Si faltan, las API routes devuelven datos mock.

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { Database } from "./database.types";

export async function createServerSupabase() {
  const cookieStore = await cookies();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

  if (!supabaseUrl || !supabaseAnonKey || supabaseUrl === "tu_supabase_url_aqui") return null;

  return createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) =>
          cookieStore.set(name, value, options)
        );
      },
    },
  });
}

export async function createServiceSupabase() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

  if (!supabaseUrl || !serviceKey || supabaseUrl === "tu_supabase_url_aqui") return null;

  return createServerClient<Database>(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    cookies: { getAll: () => [], setAll: () => {} },
  });
}
