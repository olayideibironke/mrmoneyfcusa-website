import { supabaseProjectUrl, supabasePublishableKey } from "./project";

export type SupabaseHealth = {
  reachable: boolean;
  status: number | null;
};

/**
 * Lightweight integration check without using privileged credentials.
 * It never retrieves or exposes member data.
 */
export async function checkSupabaseConnection(): Promise<SupabaseHealth> {
  try {
    const response = await fetch(`${supabaseProjectUrl}/auth/v1/health`, {
      headers: { apikey: supabasePublishableKey },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    return { reachable: response.ok, status: response.status };
  } catch {
    return { reachable: false, status: null };
  }
}
