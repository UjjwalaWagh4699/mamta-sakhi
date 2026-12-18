import { Link } from "react-router-dom";
import Avatar from "../components/Avatar";
import { SKILLS } from "../i18n/translations";

export default function Home({ t, user, users, requests }) {
  const sakhis = users.filter((u) => u.role === "sakhi" && u.approved && !u.blocked);
  const featured = [...sakhis].sort((x, y) => y.years - x.years).slice(0, 3);
  const icons = { skill_bath: "🛁", skill_massage: "💆", skill_mom: "🤱", skill_night: "🌙", skill_cook: "🍲" };
  const steps = [["📝", "s1t", "s1d"], ["🔍", "s2t", "s2d"], ["🤱", "s3t", "s3d"]];
  return (
    <>
      <div className="hero">
        <h1>{t("heroTitle")}</h1>
        <p>{t("heroText")}</p>
        {!user && (
          <>
            <Link className="cta" to="/join-mom">{t("ctaMom")}</Link>
            <Link className="cta alt" to="/join-sakhi">{t("ctaSakhi")}</Link>
          </>
        )}
        {user && user.role !== "admin" && <Link className="cta" to="/sakhis">{t("ctaFind")}</Link>}
      </div>

      <div className="grid3">
        <div className="card stat"><b>{sakhis.length}</b>{t("statSakhis")}</div>
        <div className="card stat"><b>{users.filter((u) => u.role === "mom").length}</b>{t("statMoms")}</div>
        <div className="card stat"><b>{requests.length}</b>{t("statRequests")}</div>
      </div>

      <h2>{t("svcTitle")}</h2>
      <div className="tiles">
        {SKILLS.map((k) => <Link key={k} className="tile" to="/sakhis"><span>{icons[k]}</span>{t(k)}</Link>)}
      </div>

      <h2>{t("featTitle")}</h2>
      <div className="grid3">
        {featured.map((s) => (
          <div className="card center" key={s.id}>
            <Avatar u={s} size={72} />
            <div><strong>{s.name}</strong> <span className="badge">{t("verified")}</span></div>
            <div className="muted">{s.place} · {s.years} {t("yrs")}</div>
            <span className="badge">{t(s.skill)}</span>
          </div>
        ))}
      </div>
      <p className="center"><Link className="cta alt" to="/sakhis">{t("viewAll")}</Link></p>

      <h2>{t("howTitle")}</h2>
      <div className="grid3">
        {steps.map(([ic, a, b]) => (
          <div className="card center" key={a}><div style={{ fontSize: 28 }}>{ic}</div><strong>{t(a)}</strong><div className="muted">{t(b)}</div></div>
        ))}
      </div>
    </>
  );
}
