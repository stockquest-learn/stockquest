import { createAdminClient } from "@/lib/supabase/admin";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { email } = await req.json();
  if (!email) return NextResponse.json({ allowed: false }, { status: 400 });
  const normalized = email.trim().toLowerCase();
  const admin = createAdminClient();

  // Auto-seed the very first admin from the ADMIN_EMAIL env var, on first login attempt.
  const adminEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  if (adminEmail && normalized === adminEmail) {
    await admin.from("allowed_emails").upsert({ email: normalized, is_admin: true });
    return NextResponse.json({ allowed: true });
  }

  const { data } = await admin.from("allowed_emails").select("email").eq("email", normalized).maybeSingle();
  return NextResponse.json({ allowed: !!data });
}
