import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import AdminPanel from "./AdminPanel";

export default async function AdminPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const admin = createAdminClient();
  const { data: me } = await admin.from("allowed_emails").select("is_admin").eq("email", (user?.email || "").toLowerCase()).maybeSingle();

  if (!me?.is_admin) {
    return (
      <div style={{ padding: 40, fontFamily: "sans-serif" }}>
        <h2>🚫 Admins only</h2>
        <p>Signed in as {user?.email}, which doesn't have admin access.</p>
        <a href="/app">← Back to StockQuest</a>
      </div>
    );
  }

  const { data: list } = await admin.from("allowed_emails").select("email,is_admin,added_at").order("added_at", { ascending: false });
  return <AdminPanel initialList={list || []} />;
}
