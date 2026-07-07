"use client";
import { createClient } from "@/lib/supabase/client";
import StockQuestGame from "./StockQuestGame";

export default function AppShell({ userEmail }) {
  const signOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 16px", background: "#16233B", color: "#fff", fontSize: 12.5, fontWeight: 700 }}>
        <span>{userEmail}</span>
        <div style={{ display: "flex", gap: 12 }}>
          <a href="/admin" style={{ color: "#9FD8FF", textDecoration: "none" }}>Admin</a>
          <button onClick={signOut} style={{ background: "none", border: "none", color: "#FFB0B8", fontWeight: 700, fontSize: 12.5, cursor: "pointer" }}>
            Sign out
          </button>
        </div>
      </div>
      <StockQuestGame />
    </div>
  );
}
