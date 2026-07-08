"use client";
import { useState, useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import StockQuestGame from "./StockQuestGame";

const PROGRESS_KEY = "stockquest-progress-v1";

export default function AppShell({ userEmail, isAdmin }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pwOpen, setPwOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const signOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  const toggleLanguage = async () => {
    try {
      const res = await window.storage.get(PROGRESS_KEY);
      const current = res && res.value ? JSON.parse(res.value) : {};
      const next = { ...current, lang: current.lang === "zh" ? "en" : "zh" };
      await window.storage.set(PROGRESS_KEY, JSON.stringify(next));
      window.location.reload();
    } catch (e) {
      window.location.reload();
    }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px", background: "#16233B", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontWeight: 900, fontSize: 15 }}>📈 StockQuest</span>
        </div>

        <div style={{ position: "relative" }} ref={menuRef}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            style={{ background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer", padding: "2px 6px", lineHeight: 1 }}
          >
            ☰
          </button>

          {menuOpen && (
            <div
              style={{
                position: "absolute", right: 0, top: "calc(100% + 8px)", background: "#fff", color: "#16233B",
                border: "2px solid #16233B", borderRadius: 14, boxShadow: "0 4px 0 #16233B", minWidth: 220, zIndex: 200,
                overflow: "hidden",
              }}
            >
              <div style={{ padding: "12px 16px", fontWeight: 800, fontSize: 12.5, color: "#5B6B82", borderBottom: "1.5px solid #EEF1F4" }}>
                {userEmail}
              </div>

              <MenuItem onClick={toggleLanguage}>🌐 Switch language (EN / 中文)</MenuItem>

              <MenuItem onClick={() => { setMenuOpen(false); setPwOpen(true); }}>🔑 Change password</MenuItem>

              {isAdmin && (
                <MenuItem onClick={() => { window.location.href = "/admin"; }}>👑 Admin</MenuItem>
              )}

              <div style={{ borderTop: "1.5px solid #EEF1F4" }}>
                <MenuItem danger onClick={signOut}>🚪 Sign out</MenuItem>
              </div>
            </div>
          )}
        </div>
      </div>

      <StockQuestGame />

      {pwOpen && <ChangePasswordModal onClose={() => setPwOpen(false)} />}
    </div>
  );
}

function MenuItem({ children, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "block", width: "100%", textAlign: "left", padding: "11px 16px", background: "none", border: "none",
        fontFamily: "inherit", fontWeight: 800, fontSize: 13.5, cursor: "pointer", color: danger ? "#C0303B" : "#16233B",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "#F2F5F7")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
    >
      {children}
    </button>
  );
}

function ChangePasswordModal({ onClose }) {
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [ok, setOk] = useState(false);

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
      setOk(true);
    } catch (err) {
      setMsg(err.message || "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(22,35,59,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 300, padding: 20 }} onClick={onClose}>
      <div style={{ background: "#fff", border: "2px solid #16233B", borderRadius: 20, boxShadow: "0 4px 0 #16233B", padding: 24, width: 320 }} onClick={(e) => e.stopPropagation()}>
        {ok ? (
          <>
            <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 8 }}>✅ Password updated</div>
            <div style={{ color: "#5B6B82", fontWeight: 700, fontSize: 13.5, marginBottom: 16 }}>Use it next time you sign in.</div>
            <button onClick={onClose} style={btnStyle("#17B26A", "#0E8F51")}>Done</button>
          </>
        ) : (
          <>
            <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 10 }}>🔑 Change password</div>
            <form onSubmit={submit}>
              <input type="password" required placeholder="New password (min 8 characters)" value={pw} onChange={(e) => setPw(e.target.value)} style={inputStyle} />
              <input type="password" required placeholder="Repeat password" value={pw2} onChange={(e) => setPw2(e.target.value)} style={{ ...inputStyle, marginBottom: 12 }} />
              <button type="submit" disabled={busy} style={btnStyle("#17B26A", "#0E8F51")}>{busy ? "Saving…" : "Save password"}</button>
            </form>
            {msg && <div style={{ marginTop: 10, fontWeight: 700, fontSize: 13, color: "#C0303B" }}>{msg}</div>}
            <button onClick={onClose} style={{ marginTop: 10, width: "100%", background: "none", border: "none", color: "#5B6B82", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Cancel</button>
          </>
        )}
      </div>
    </div>
  );
}

const inputStyle = { width: "100%", boxSizing: "border-box", padding: "11px 13px", borderRadius: 12, border: "2px solid #16233B", fontWeight: 700, marginBottom: 10 };
const btnStyle = (bg, shadow) => ({ width: "100%", padding: "11px 0", borderRadius: 14, border: "2px solid #16233B", background: bg, boxShadow: `0 3px 0 ${shadow}`, color: "#fff", fontWeight: 900, fontSize: 14.5, cursor: "pointer" });
