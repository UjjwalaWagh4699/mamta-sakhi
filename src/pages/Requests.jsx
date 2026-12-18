import { useState } from "react";
import Field from "../components/Field";
import { todayStr } from "../utils/storage";

export default function Requests({ t, user, users, requests, setRequests }) {
  const isMom = user.role === "mom";
  const mine = requests.filter((r) => (isMom ? r.momId === user.id : r.sakhiId === user.id));
  const [editId, setEditId] = useState(null);
  const [newDate, setNewDate] = useState("");
  const [err, setErr] = useState("");

  const setStatus = (id, status) => setRequests(requests.map((r) => (r.id === id ? { ...r, status } : r)));
  const cancel = (id) => setRequests(requests.filter((r) => r.id !== id));
  const saveDate = (id) => {
    if (!newDate || newDate < todayStr()) return setErr(t("eDate"));
    setRequests(requests.map((r) => (r.id === id ? { ...r, date: newDate, status: "pending" } : r)));
    setEditId(null); setErr("");
  };

  return (
    <>
      <h2 style={{ marginTop: 0 }}>{isMom ? t("reqMine") : t("reqForMe")}</h2>
      {mine.length === 0 && <p className="muted">{t("reqEmpty")}</p>}
      {mine.map((r) => {
        const other = users.find((u) => u.id === (isMom ? r.sakhiId : r.momId));
        return (
          <div className="card" key={r.id}>
            <div className="row">
              <div>
                <strong>{other ? other.name : "—"}</strong>
                <div className="muted">📅 {r.date}</div>
                {r.note && <div className="muted">📝 {r.note}</div>}
                {r.status === "confirmed" && other && <div className="muted">📞 {t("contact")}: {other.phone}</div>}
              </div>
              <span className={r.status === "confirmed" ? "ok" : "muted"}>{t(r.status)}</span>
            </div>

            {editId === r.id && (
              <div style={{ marginTop: 10 }}>
                <Field error={err}><input type="date" min={todayStr()} value={newDate} onChange={(e) => setNewDate(e.target.value)} /></Field>
                <div className="actions">
                  <button className="primary" onClick={() => saveDate(r.id)}>{t("save")}</button>
                  <button onClick={() => { setEditId(null); setErr(""); }}>{t("close")}</button>
                </div>
              </div>
            )}

            <div className="actions">
              {isMom ? (
                <>
                  <button onClick={() => { setEditId(r.id); setNewDate(r.date); }}>{t("changeDate")}</button>
                  <button className="danger" onClick={() => cancel(r.id)}>{t("cancelReq")}</button>
                </>
              ) : (
                <>
                  {r.status !== "confirmed" && <button className="primary" onClick={() => setStatus(r.id, "confirmed")}>{t("confirm")}</button>}
                  {r.status !== "declined" && <button className="danger" onClick={() => setStatus(r.id, "declined")}>{t("decline")}</button>}
                </>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
}
