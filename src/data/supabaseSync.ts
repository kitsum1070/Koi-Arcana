import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { PersistedArcanaState } from "./types";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

let cachedClient: SupabaseClient | null = null;

export function isCloudSyncConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export function getSupabaseClient(): SupabaseClient | null {
  if (!isCloudSyncConfigured()) return null;
  if (!cachedClient && SUPABASE_URL && SUPABASE_ANON_KEY) {
    cachedClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return cachedClient;
}

export async function pushSnapshotIfSignedIn(
  snapshot: PersistedArcanaState
): Promise<{ ok: boolean; reason?: string }> {
  const client = getSupabaseClient();
  if (!client) return { ok: false, reason: "offline_local_only" };

  const { data: userData } = await client.auth.getUser();
  if (!userData.user) return { ok: false, reason: "not_signed_in" };

  const { error } = await client.from("arcana_snapshots").upsert(
    {
      user_id: userData.user.id,
      version: snapshot.version,
      payload: snapshot,
      updated_at: new Date().toISOString()
    },
    { onConflict: "user_id" }
  );

  if (error) return { ok: false, reason: error.message };
  return { ok: true };
}
