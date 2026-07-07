import { createClient } from "@/lib/supabase/server";
import AppShell from "./AppShell";

export default async function AppPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return <AppShell userEmail={user?.email} />;
}
