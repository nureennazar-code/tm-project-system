/*
Version     Developer       Date          Remarks
1.0.0       Nureen          30 Sep 2026   Initial Supabase client setup

System Name: TM Project Management System
*/

import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );
}