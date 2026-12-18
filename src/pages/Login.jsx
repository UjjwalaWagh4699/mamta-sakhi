import { useState } from "react";
import { Link } from "react-router-dom";
import Field from "../components/Field";
import PwInput from "../components/PwInput";

export default function Login({ t, users, onLogin, notice }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const submit = () => {
    const u = users.find((x) => x.email.toLowerCase() === email.trim().toLowerCase() && x.password === pass);
    if (!u) return setErr(t("eLogin"));
    if (u.blocked) return setErr(t("blockedMsg"));
    onLogin(u);
  };
  return (
    <div className="narrow">
      <h2 style={{ marginTop: 0 }}>{t("loginTitle")}</h2>
      {notice && <p className="muted">{t("loginFirst")}</p>}
      <div className="card">
        <Field label={t("fEmail")}><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
        <div style={{ marginTop: 10 }}><Field label={t("fPass")} error={err}><PwInput t={t} value={pass} onChange={(e) => setPass(e.target.value)} /></Field></div>
        <div className="actions"><button className="primary" onClick={submit}>{t("loginBtn")}</button></div>
      </div>
      <p className="muted">{t("noAcc")} <Link to="/join-mom">{t("navJoinMom")}</Link> · <Link to="/join-sakhi">{t("navJoinSakhi")}</Link></p>
      <p className="muted">{t("demoHint")}</p>
    </div>
  );
}
