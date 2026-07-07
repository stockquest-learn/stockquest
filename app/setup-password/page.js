"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SetupPasswordPage() {
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    if (pw.length < 8) { setMsg("Password must be at least 8 characters."); return; }
    if (pw !== pw2) { setMsg("Passwords don't match."); return; }
    setBusy(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password: pw });
      if (error) throw error;
      window.location.href = "/app";
    } catch (err) {
      setMsg(err.message || "Something went wrong.");
      setBusy(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#F2F5F7" }}>
      <div style={{ background: "#fff", border: "2px solid #16233B", borderRadius: 20, boxShadow: "0 4px 0 #16233B", padding: 28, width: 340 }}>
        <div style={{ fontSize: 24, fontWeight: 900, marginBottom: 4 }}>🔐 Set a new password</div>
        <div style={{ color: "#5B6B82", fontWeight: 700, fontSize: 13.5, marginBottom: 18 }}>
          You signed in with an email link. Choose a password so next time you can sign in instantly — no email needed.
        </div>
        <form onSubmit={submit}>
          <input
            type="password" required placeholder="New password (min 8 characters)"
            value={pw} onChange={(e) => setPw(e.target.value)}
            style={{ width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 12, border: "2px solid #16233B", fontWeight: 700, marginBottom: 10 }}
          />
          <input
            type="password" required placeholder="Repeat password"
            value={pw2} onChange={(e) => setPw2(e.target.value)}
            style={{ width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 12, border: "2px solid #16233B", fontWeight: 700, marginBottom: 12 }}
          />
          <button type="submit" disabled={busy}
            style={{ width: "100%", padding: "12px 0", borderRadius: 14, border: "2px solid #16233B", background: "#17B26A", color: "#fff", fontWeight: 900, fontSize: 15, cursor: "pointer" }}>
            {busy ? "Saving…" : "Save & continue"}
          </button>
        </form>
        {msg && <div style={{ marginTop: 12, fontWeight: 700, fontSize: 13.5, color: "#C0303B" }}>{msg}</div>}
      </div>
    </div>
  );
}
