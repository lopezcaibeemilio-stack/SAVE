// =============================================================
// SAVE — Cliente Supabase (client-side)
// =============================================================
// ⚠️ CREDENCIALES: Configura en .env.local:
//   NEXT_PUBLIC_SUPABASE_URL  = https://tu-proyecto.supabase.co
//   NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJ... (anon key pública)
// Si faltan, la app opera offline con datos mock.

import { createBrowserClient } from "@supabase/ssr";
import { Database } from "./database.types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export function createClient() {
  // Sin credenciales → modo offline
  if (!supabaseUrl || !supabaseAnonKey || supabaseUrl === "tu_supabase_url_aqui") {
    if (typeof window !== "undefined") {
      console.warn("SAVE: Supabase no configurado. Modo offline activo.");
    }
    return null;
  }
  return createBrowserClient<Database>(supabaseUrl, supabaseAnonKey);
}

let clientInstance: ReturnType<typeof createClient> | null = null;

export function getSupabase() {
  if (!clientInstance) {
    clientInstance = createClient();
  }
  return clientInstance;
}
