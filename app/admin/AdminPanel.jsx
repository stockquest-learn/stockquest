"use client";
import { useState } from "react";
import { addAccess, removeAccess } from "./actions";

export default function AdminPanel({ initialList }) {
  const [list, setList] = useState(initialList);
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const add = async (e) => {
    e.preventDefault();
    setErr(""); setBusy(true);
    try {
      await addAccess(email);
      setList([{ email: email.trim().toLowerCase(), is_admin: false, added_at: new Date().toISOString() }, ...list]);
      setEmail("");
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (em) => {
    if (!confirm(`Remove access for ${em}?`)) return;
    setErr("");
    try {
      await removeAccess(em);
      setList(list.filter((r) => r.email !== em));
    } catch (e2) {
      setErr(e2.message);
    }
  };

  return (
    <div style={{ maxWidth: 560, margin: "40px auto", padding: 20, fontFamily: "sans-serif" }}>
      <h2>👑 StockQuest — Access Admin</h2>
      <a href="/app" style={{ fontSize: 13 }}>← Back to app</a>

      <form onSubmit={add} style={{ display: "flex", gap: 8, margin: "24px 0" }}>
        <input
          type="email"
          required
          placeholder="friend@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
        />
        <button disabled={busy} type="submit" style={{ padding: "10px 16px", borderRadius: 8, border: "none", background: "#17B26A", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
          {busy ? "Adding…" : "＋ Add access"}
        </button>
      </form>
      {err && <div style={{ color: "#C0303B", marginBottom: 12, fontWeight: 700 }}>⚠️ {err}</div>}

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "2px solid #16233B" }}>
            <th style={{ padding: 8 }}>Email</th>
            <th style={{ padding: 8 }}>Role</th>
            <th style={{ padding: 8 }}>Added</th>
            <th style={{ padding: 8 }}></th>
          </tr>
        </thead>
        <tbody>
          {list.map((row) => (
            <tr key={row.email} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: 8 }}>{row.email}</td>
              <td style={{ padding: 8 }}>{row.is_admin ? "👑 Admin" : "Member"}</td>
              <td style={{ padding: 8, fontSize: 12, color: "#666" }}>{new Date(row.added_at).toLocaleDateString()}</td>
              <td style={{ padding: 8 }}>
                {!row.is_admin && (
                  <button onClick={() => remove(row.email)} style={{ background: "none", border: "1px solid #C0303B", color: "#C0303B", borderRadius: 6, padding: "4px 10px", cursor: "pointer" }}>
                    Remove
                  </button>
                )}
              </td>
            </tr>
          ))}
          {list.length === 0 && (
            <tr><td colSpan={4} style={{ padding: 16, textAlign: "center", color: "#888" }}>No one has access yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
