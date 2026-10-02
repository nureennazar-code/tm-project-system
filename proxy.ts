/*
Version     Developer       Date          Remarks
1.0.0       Nureen          30 Sep 2026   Initial Next.js Supabase proxy setup

System Name: TM Project Management System
*/

import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};