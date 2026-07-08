import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import AppShell from "./AppShell";

export default async function AppPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const adminEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const email = (user?.email || "").toLowerCase();
  let isAdmin = email === adminEmail;
  if (!isAdmin) {
    const admin = createAdminClient();
    const { data } = await admin.from("allowed_emails").select("is_admin").eq("email", email).maybeSingle();
    isAdmin = !!data?.is_admin;
  }

  return <AppShell userEmail={user?.email} isAdmin={isAdmin} />;
}
