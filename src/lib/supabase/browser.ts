"use client";
import { createBrowserClient } from "@supabase/ssr";
import { supabaseProjectUrl, supabasePublishableKey } from "./project";

export function getSupabaseBrowser() {
  return createBrowserClient(supabaseProjectUrl, supabasePublishableKey);
}
