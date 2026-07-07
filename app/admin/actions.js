"use server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

async function requireAdmin() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in");
  const admin = createAdminClient();
  const { data } = await admin.from("allowed_emails").select("is_admin").eq("email", user.email.toLowerCase()).maybeSingle();
  if (!data?.is_admin) throw new Error("Not an admin");
  return { user, admin };
}

export async function listAccess() {
  const { admin } = await requireAdmin();
  const { data, error } = await admin.from("allowed_emails").select("email,is_admin,added_at").order("added_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
}

export async function addAccess(email) {
  const { admin } = await requireAdmin();
  const normalized = email.trim().toLowerCase();
  if (!normalized.includes("@")) throw new Error("Enter a valid email");
  const { error } = await admin.from("allowed_emails").upsert({ email: normalized, is_admin: false });
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
}

export async function removeAccess(email) {
  const { user, admin } = await requireAdmin();
  const normalized = email.trim().toLowerCase();
  if (normalized === user.email.toLowerCase()) throw new Error("You can't remove your own admin access");
  const { error } = await admin.from("allowed_emails").delete().eq("email", normalized);
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
}
