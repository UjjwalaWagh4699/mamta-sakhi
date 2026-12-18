import { useState } from "react";
import UserForm from "../components/UserForm";

export default function Profile({ t, user, users, setUsers, requests, setRequests, onDeleted }) {
  const [msg, setMsg] = useState("");
  const [sure, setSure] = useState(false);
  const initial = { ...user, confirm: "", about: user.aboutKey ? t(user.aboutKey) : user.about || "" };

  const update = (data) => {
    setUsers(users.map((u) => (u.id === user.id ? { ...u, ...data, aboutKey: undefined } : u)));
    setMsg(t("saved"));
  };
  const deleteAccount = () => {
    setRequests(requests.filter((r) => r.momId !== user.id && r.sakhiId !== user.id));
    setUsers(users.filter((u) => u.id !== user.id));
    onDeleted();
  };

  return (
    <div className="narrow">
      <h2 style={{ marginTop: 0 }}>{t("profileTitle")} · {user.role === "mom" ? "👩‍🍼" : "🌸"}</h2>
      {user.role === "sakhi" && !user.approved && <div className="card"><strong>⏳ {t("pendingVerify")}</strong><p className="muted">{t("pendingNote")}</p></div>}
      {user.role === "sakhi" && user.approved && <p className="ok">{t("verified")}</p>}
      <UserForm key={user.id} t={t} role={user.role} initial={initial} editing users={users} submitLabel={t("save")} onSubmit={update} />
      {msg && <p className="ok">{msg}</p>}
      <div className="actions">
        {sure ? (
          <>
            <span className="muted">{t("delSure")}</span>
            <button className="danger" onClick={deleteAccount}>{t("yesDel")}</button>
            <button onClick={() => setSure(false)}>{t("no")}</button>
          </>
        ) : <button className="danger" onClick={() => setSure(true)}>{t("delAcc")}</button>}
      </div>
    </div>
  );
}
