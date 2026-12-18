import { useState } from "react";
import Avatar from "../components/Avatar";

export default function Admin({ t, users, setUsers, requests, setRequests }) {
  const [tab, setTab] = useState("users");
  const [role, setRole] = useState("all");
  const [delId, setDelId] = useState(null);
  const people = users.filter((u) => u.role !== "admin" && (role === "all" || u.role === role));
  const pending = users.filter((u) => u.role === "sakhi" && !u.approved).length;
  const upd = (id, patch) => setUsers(users.map((u) => (u.id === id ? { ...u, ...patch } : u)));
  const delUser = (id) => {
    setRequests(requests.filter((r) => r.momId !== id && r.sakhiId !== id));
    setUsers(users.filter((u) => u.id !== id));
    setDelId(null);
  };
  const nameOf = (id) => { const u = users.find((x) => x.id === id); return u ? u.name : "—"; };

  return (
    <>
      <h2 style={{ marginTop: 0 }}>{t("adminTitle")}</h2>
      <div className="grid3">
        <div className="card stat"><b>{users.filter((u) => u.role === "sakhi").length}</b>{t("statSakhis")}</div>
        <div className="card stat"><b>{users.filter((u) => u.role === "mom").length}</b>{t("statMoms")}</div>
        <div className="card stat"><b>{pending}</b>{t("statPending")}</div>
      </div>
      <div className="actions" style={{ marginBottom: 12 }}>
        <button className={tab === "users" ? "primary" : ""} onClick={() => setTab("users")}>{t("tabUsers")}</button>
        <button className={tab === "requests" ? "primary" : ""} onClick={() => setTab("requests")}>{t("tabRequests")} ({requests.length})</button>
      </div>

      {tab === "users" && (
        <>
          <select value={role} onChange={(e) => setRole(e.target.value)} style={{ marginBottom: 12 }}>
            <option value="all">{t("allRoles")}</option>
            <option value="sakhi">{t("roleSakhi")}</option>
            <option value="mom">{t("roleMom")}</option>
          </select>
          {people.map((u) => (
            <div className="card" key={u.id}>
              <div className="row">
                <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <Avatar u={u} size={44} />
                  <span><strong>{u.name}</strong><div className="muted">{u.email} · {u.phone}</div></span>
                </span>
                <div>
                  <span className="badge">{u.role === "mom" ? t("roleMom") : t("roleSakhi")}</span>
                  {u.role === "sakhi" && <span className="badge">{u.approved ? t("verified") : t("pendingVerify")}</span>}
                  {u.blocked && <span className="badge">{t("blocked")}</span>}
                </div>
              </div>
              <div className="actions">
                {u.role === "sakhi" && (
                  <button className={u.approved ? "" : "primary"} onClick={() => upd(u.id, { approved: !u.approved })}>{u.approved ? t("revoke") : t("approve")}</button>
                )}
                <button onClick={() => upd(u.id, { blocked: !u.blocked })}>{u.blocked ? t("unblock") : t("block")}</button>
                {delId === u.id ? (
                  <>
                    <button className="danger" onClick={() => delUser(u.id)}>{t("yesDel")}</button>
                    <button onClick={() => setDelId(null)}>{t("no")}</button>
                  </>
                ) : <button className="danger" onClick={() => setDelId(u.id)}>{t("delUser")}</button>}
              </div>
            </div>
          ))}
        </>
      )}

      {tab === "requests" && (
        <>
          {requests.length === 0 && <p className="muted">{t("reqEmpty")}</p>}
          {requests.map((r) => (
            <div className="card" key={r.id}>
              <div className="row">
                <div><strong>{nameOf(r.momId)}</strong> → {nameOf(r.sakhiId)}<div className="muted">📅 {r.date}</div></div>
                <span className={r.status === "confirmed" ? "ok" : "muted"}>{t(r.status)}</span>
              </div>
              <div className="actions"><button className="danger" onClick={() => setRequests(requests.filter((x) => x.id !== r.id))}>{t("delUser")}</button></div>
            </div>
          ))}
        </>
      )}
    </>
  );
}
