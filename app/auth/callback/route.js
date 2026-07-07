import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type") || "email";
  const code = searchParams.get("code"); // legacy fallback

  const supabase = createClient();
  let error = null;

  if (token_hash) {
    const res = await supabase.auth.verifyOtp({ token_hash, type });
    error = res.error;
  } else if (code) {
    const res = await supabase.auth.exchangeCodeForSession(code);
    error = res.error;
  } else {
    error = new Error("No token_hash or code in the link.");
  }

  if (error) {
    return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(error.message)}`);
  }
  // Every magic-link login must set a fresh password (first-timers AND forgot-password users)
  return NextResponse.redirect(`${origin}/setup-password`);
}
