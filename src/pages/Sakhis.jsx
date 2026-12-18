import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Avatar from "../components/Avatar";
import Field from "../components/Field";
import { SKILLS } from "../i18n/translations";
import { todayStr } from "../utils/storage";

export default function Sakhis({ t, user, users, requests, setRequests }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [skillFilter, setSkillFilter] = useState("All");
  const [bookFor, setBookFor] = useState(null);
  const [bk, setBk] = useState({ date: "", note: "" });
  const [dateErr, setDateErr] = useState("");

  const sakhis = users.filter((u) => u.role === "sakhi" && u.approved && !u.blocked);
  const shown = sakhis.filter((s) =>
    (skillFilter === "All" || s.skill === skillFilter) &&
    (s.name + " " + s.place).toLowerCase().includes(search.toLowerCase())
  );

  const send = (s) => {
    if (!bk.date || bk.date < todayStr()) return setDateErr(t("eDate"));
    setRequests([{ id: Date.now(), sakhiId: s.id, momId: user.id, date: bk.date, note: bk.note, status: "pending" }, ...requests]);
    setBookFor(null); setBk({ date: "", note: "" }); setDateErr("");
    navigate("/requests");
  };

  return (
    <>
      <div className="grid" style={{ marginBottom: 12 }}>
        <input placeholder={t("searchPh")} value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={skillFilter} onChange={(e) => setSkillFilter(e.target.value)}>
          <option value="All">{t("all")}</option>{SKILLS.map((k) => <option key={k} value={k}>{t(k)}</option>)}
        </select>
      </div>
      {shown.length === 0 && <p className="muted">{t("none")}</p>}
      {shown.map((s) => (
        <div className="card" key={s.id}>
          <div className="row">
            <div>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><Avatar u={s} size={44} /><strong>{s.name}</strong></span> <span className="muted">· {s.place}</span> <span className="badge">{t("verified")}</span>
              <div><span className="badge">{t(s.skill)}</span><span className="badge">{s.years} {t("yrs")}</span></div>
            </div>
            <strong>₹{s.rate}{t("perVisit")}</strong>
          </div>
          {(s.aboutKey || s.about) && <p className="muted" style={{ margin: "8px 0 0" }}>{s.aboutKey ? t(s.aboutKey) : s.about}</p>}

          {bookFor === s.id && user && user.role === "mom" && (
            <div style={{ marginTop: 10 }}>
              <div className="grid">
                <Field label={t("date")} error={dateErr}><input type="date" min={todayStr()} value={bk.date} onChange={(e) => setBk({ ...bk, date: e.target.value })} /></Field>
                <Field label={t("note")}><input value={bk.note} maxLength="100" onChange={(e) => setBk({ ...bk, note: e.target.value })} /></Field>
              </div>
              <div className="actions">
                <button className="primary" onClick={() => send(s)}>{t("send")}</button>
                <button onClick={() => { setBookFor(null); setDateErr(""); }}>{t("close")}</button>
              </div>
            </div>
          )}

          <div className="actions">
            {!user && <button className="primary" onClick={() => navigate("/login")}>{t("loginToBook")}</button>}
            {user && user.role === "mom" && bookFor !== s.id && <button className="primary" onClick={() => setBookFor(s.id)}>{t("book")}</button>}
            {user && user.role === "sakhi" && <span className="muted">{t("momOnly")}</span>}
          </div>
        </div>
      ))}
    </>
  );
}
