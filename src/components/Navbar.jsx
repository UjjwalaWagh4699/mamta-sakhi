import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar({ t, lang, setLang, user, onLogout }) {
  const [menu, setMenu] = useState(false);

  // Which links to show depends on who is logged in
  const items = user && user.role === "admin"
    ? [["/", "navHome"], ["/admin", "navAdmin"]]
    : user
    ? [["/", "navHome"], ["/sakhis", "navSakhis"], ["/requests", "navRequests"], ["/profile", "navProfile"]]
    : [["/", "navHome"], ["/sakhis", "navSakhis"], ["/login", "navLogin"], ["/join-mom", "navJoinMom"], ["/join-sakhi", "navJoinSakhi"]];

  return (
    <nav>
      <Link className="brand" to="/">Mamta Sakhi</Link>
      <div className="right">
        <button onClick={() => setLang(lang === "en" ? "hi" : "en")}>🌐 {lang === "en" ? "हिंदी" : "English"}</button>
        <button className="menuBtn" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
      </div>
      <div className={"links" + (menu ? " open" : "")} onClick={() => setMenu(false)}>
        {items.map(([to, key]) => (
          <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? "on" : "")}>{t(key)}</NavLink>
        ))}
        {user && <button onClick={onLogout}>{t("logout")} ({user.name.split(" ")[0]})</button>}
      </div>
    </nav>
  );
}
