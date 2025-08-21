// Lightweight Supabase client + helpers for analytics/lead capture.
// Replace YOUR_SUPABASE_URL and YOUR_SUPABASE_ANON_KEY with real values after connecting.
// If you use the Figma Make Supabase connection, these can be injected for you.

import { createClient, SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

export function getSupabaseClient() {
  if (client) return client;
  const url = (globalThis as any).SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "YOUR_SUPABASE_URL";
  const key = (globalThis as any).SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "YOUR_SUPABASE_ANON_KEY";
  client = createClient(url, key, {
    auth: { persistSession: true, autoRefreshToken: true },
  });
  return client;
}

export async function logEvent(type: string, payload?: Record<string, any>) {
  try {
    const sb = getSupabaseClient();
    const { error } = await sb.from("events").insert({ type, payload: payload || {}, ts: new Date().toISOString() });
    if (error) throw error;
  } catch (e) {
    // No-op in demo; analytics is optional.
  }
}

export async function upsertLead(name: string, email: string) {
  try {
    const sb = getSupabaseClient();
    const { error } = await sb.from("leads").upsert({ name, email }, { onConflict: "email" });
    if (error) throw error;
  } catch (e) {
    // No-op
  }
}

export async function createCheckoutIntent({
  name,
  email,
  product,
  price,
}: {
  name?: string;
  email: string;
  product: string;
  price: number;
}) {
  try {
    const sb = getSupabaseClient();
    const { error } = await sb
      .from("checkout_intents")
      .insert({ name: name || null, email, product, price, status: "initiated", ts: new Date().toISOString() });
    if (error) throw error;
  } catch (e) {
    // No-op
  }
}
