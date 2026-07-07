"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm() {
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | denied | error
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const err = params.get("error");
    if (err) {
      setStatus("error");
      setMsg(`Sign-in link failed: ${err}. Please request a new one below.`);
    }
  }, [params]);

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setMsg("");
    try {
      const checkRes = await fetch("/api/check-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const check = await checkRes.json();
      if (!check.allowed) {
        setStatus("denied");
        setMsg("That email doesn't have access yet. Ask the admin to add you.");
        return;
      }
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
      setStatus("sent");
      setMsg(`Check ${email} for a sign-in link.`);
    } catch (err) {
      setStatus("error");
      setMsg(err.message || "Something went wrong.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#F2F5F7" }}>
      <div style={{ background: "#fff", border: "2px solid #16233B", borderRadius: 20, boxShadow: "0 4px 0 #16233B", padding: 28, width: 340 }}>
        <div style={{ fontSize: 26, fontWeight: 900, marginBottom: 4 }}>📈 StockQuest</div>
        <div style={{ color: "#5B6B82", fontWeight: 700, fontSize: 14, marginBottom: 18 }}>Sign in with a magic link — no password needed.</div>
        <form onSubmit={submit}>
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 12, border: "2px solid #16233B", fontWeight: 700, marginBottom: 12 }}
          />
          <button
            type="submit"
            disabled={status === "sending"}
            style={{ width: "100%", padding: "12px 0", borderRadius: 14, border: "2px solid #16233B", background: "#17B26A", color: "#fff", fontWeight: 900, fontSize: 15, cursor: "pointer" }}
          >
            {status === "sending" ? "Sending…" : "Send magic link"}
          </button>
        </form>
        {msg && (
          <div style={{ marginTop: 14, fontWeight: 700, fontSize: 13.5, color: status === "denied" || status === "error" ? "#C0303B" : "#0E8F51" }}>
            {msg}
          </div>
        )}
      </div>
    </div>
  );
}
