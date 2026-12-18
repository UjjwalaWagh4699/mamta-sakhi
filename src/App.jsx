import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { T } from "./i18n/translations";
import { SEED_USERS } from "./data/seed";
import { load, save } from "./utils/storage";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Sakhis from "./pages/Sakhis";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Requests from "./pages/Requests";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";

export default function App() {
  const navigate = useNavigate();

  // Global state (kept here and passed down as props)
  const [lang, setLang] = useState(() => load("ms4_lang", "en"));
  const [users, setUsers] = useState(() => load("ms4_users", SEED_USERS));
  const [requests, setRequests] = useState(() => load("ms4_requests", []));
  const [sid, setSid] = useState(() => load("ms4_session", null));

  const t = (k) => T[lang][k] || k;
  const user = users.find((u) => u.id === sid) || null;

  // Save to localStorage whenever data changes
  useEffect(() => { save("ms4_lang", lang); document.documentElement.lang = lang; }, [lang]);
  useEffect(() => save("ms4_users", users), [users]);
  useEffect(() => save("ms4_requests", requests), [requests]);
  useEffect(() => save("ms4_session", sid), [sid]);

  const logout = () => { setSid(null); navigate("/"); };
  const onLogin = (u) => { setSid(u.id); navigate(u.role === "mom" ? "/sakhis" : u.role === "admin" ? "/admin" : "/requests"); };

  // New Sakhi starts as "not approved" until the admin verifies her
  const addMom = (u) => { setUsers([...users, u]); setSid(u.id); navigate("/sakhis"); };
  const addSakhi = (u) => { setUsers([...users, { ...u, approved: false }]); setSid(u.id); navigate("/profile"); };

  const guestOnly = (page) => (user ? <Navigate to="/" replace /> : page);

  return (
    <div className="wrap">
      <Navbar t={t} lang={lang} setLang={setLang} user={user} onLogout={logout} />

      <Routes>
        <Route path="/" element={<Home t={t} user={user} users={users} requests={requests} />} />
        <Route path="/sakhis" element={<Sakhis t={t} user={user} users={users} requests={requests} setRequests={setRequests} />} />
        <Route path="/login" element={guestOnly(<Login t={t} users={users} onLogin={onLogin} notice={false} />)} />
        <Route path="/join-mom" element={guestOnly(<Register t={t} role="mom" users={users} onDone={addMom} />)} />
        <Route path="/join-sakhi" element={guestOnly(<Register t={t} role="sakhi" users={users} onDone={addSakhi} />)} />
        <Route path="/requests" element={
          <ProtectedRoute user={user} roles={["mom", "sakhi"]}>
            <Requests t={t} user={user} users={users} requests={requests} setRequests={setRequests} />
          </ProtectedRoute>} />
        <Route path="/profile" element={
          <ProtectedRoute user={user} roles={["mom", "sakhi"]}>
            <Profile t={t} user={user} users={users} setUsers={setUsers} requests={requests} setRequests={setRequests} onDeleted={logout} />
          </ProtectedRoute>} />
        <Route path="/admin" element={
          <ProtectedRoute user={user} roles={["admin"]}>
            <Admin t={t} users={users} setUsers={setUsers} requests={requests} setRequests={setRequests} />
          </ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer>{t("footer")}</footer>
    </div>
  );
}
