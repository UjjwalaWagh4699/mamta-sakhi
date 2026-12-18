import { Link } from "react-router-dom";
import UserForm from "../components/UserForm";
import { EMPTY_MOM, EMPTY_SAKHI } from "../data/seed";

export default function Register({ t, role, users, onDone }) {
  const title = role === "mom" ? "joinMomTitle" : "joinSakhiTitle";
  const sub = role === "mom" ? "joinMomSub" : "joinSakhiSub";
  return (
    <div className="narrow">
      <h2 style={{ marginTop: 0 }}>{t(title)}</h2>
      <p className="muted">{t(sub)}</p>
      <UserForm t={t} role={role} initial={{ ...(role === "mom" ? EMPTY_MOM : EMPTY_SAKHI), id: "u" + Date.now() }}
        users={users} submitLabel={t("create")} onSubmit={onDone} />
      <p className="muted">{t("haveAcc")} <Link to="/login">{t("navLogin")}</Link></p>
    </div>
  );
}
