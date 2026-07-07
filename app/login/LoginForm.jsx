"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const box = { width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 12, border: "2px solid #16233B", fontWeight: 700, marginBottom: 10 };
const btn = { width: "100%", padding: "12px 0", borderRadius: 14, border: "2px solid #16233B", background: "#17B26A", color: "#fff", fontWeight: 900, fontSize: 15, cursor: "pointer" };

export default function LoginForm() {
  const params = useSearchParams();
  const [mode, setMode] = useState("password"); // password | magic
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [status, setStatus] = useState("idle");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const err = params.get("error");
    if (err) { setStatus("error"); setMsg(`Sign-in link failed: ${err}. Request a new one below.`); setMode("magic"); }
    const remembered = localStorage.getItem("sq-email");
    if (remembered) setEmail(remembered);
  }, [params]);

  const checkAccess = async () => {
    const res = await fetch("/api/check-access", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const j = await res.json();
    return !!j.allowed;
  };

  const loginPassword = async (e) => {
    e.preventDefault();
    setStatus("sending"); setMsg("");
    try {
      if (!(await checkAccess())) {
        setStatus("denied");
        setMsg("That email doesn't have access. Ask the admin to add you.");
        return;
      }
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password: pw });
      if (error) {
        setStatus("error");
        setMsg("Wrong email or password. First time here, or forgot your password? Use the email link below.");
        return;
      }
      localStorage.setItem("sq-email", email);
      window.location.href = "/app";
    } catch (err) {
      setStatus("error"); setMsg(err.message || "Something went wrong.");
    }
  };

  const loginMagic = async (e) => {
    e.preventDefault();
    setStatus("sending"); setMsg("");
    try {
      if (!(await checkAccess())) {
        setStatus("denied");
        setMsg("That email doesn't have access. Ask the admin to add you.");
        return;
      }
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
      localStorage.setItem("sq-email", email);
      setStatus("sent");
      setMsg(`Check ${email} for a sign-in link. After clicking it, you'll set a new password.`);
    } catch (err) {
      setStatus("error"); setMsg(err.message || "Something went wrong.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#F2F5F7" }}>
      <div style={{ background: "#fff", border: "2px solid #16233B", borderRadius: 20, boxShadow: "0 4px 0 #16233B", padding: 28, width: 340 }}>
        <div style={{ fontSize: 26, fontWeight: 900, marginBottom: 4 }}>📈 StockQuest</div>

        {mode === "password" ? (
          <>
            <div style={{ color: "#5B6B82", fontWeight: 700, fontSize: 14, marginBottom: 18 }}>Sign in to continue.</div>
            <form onSubmit={loginPassword}>
              <input type="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} style={box} />
              <input type="password" required placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} style={{ ...box, marginBottom: 12 }} />
              <button type="submit" disabled={status === "sending"} style={btn}>
                {status === "sending" ? "Signing in…" : "Sign in"}
              </button>
            </form>
            <div style={{ textAlign: "center", marginTop: 14 }}>
              <button onClick={() => { setMode("magic"); setStatus("idle"); setMsg(""); }}
                style={{ background: "none", border: "none", color: "#2E6FF2", fontWeight: 800, fontSize: 13, cursor: "pointer", textDecoration: "underline" }}>
                First time here / forgot password? Email me a sign-in link
              </button>
            </div>
          </>
        ) : (
          <>
            <div style={{ color: "#5B6B82", fontWeight: 700, fontSize: 14, marginBottom: 18 }}>
              We'll email you a one-time sign-in link. After clicking it, you'll set a new password for faster sign-ins.
            </div>
            <form onSubmit={loginMagic}>
              <input type="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} style={{ ...box, marginBottom: 12 }} />
              <button type="submit" disabled={status === "sending"} style={btn}>
                {status === "sending" ? "Sending…" : "Send sign-in link"}
              </button>
            </form>
            <div style={{ textAlign: "center", marginTop: 14 }}>
              <button onClick={() => { setMode("password"); setStatus("idle"); setMsg(""); }}
                style={{ background: "none", border: "none", color: "#2E6FF2", fontWeight: 800, fontSize: 13, cursor: "pointer", textDecoration: "underline" }}>
                ← Back to password sign-in
              </button>
            </div>
          </>
        )}

        {msg && (
          <div style={{ marginTop: 14, fontWeight: 700, fontSize: 13.5, color: status === "denied" || status === "error" ? "#C0303B" : "#0E8F51" }}>
            {msg}
          </div>
        )}
      </div>
    </div>
  );
}
