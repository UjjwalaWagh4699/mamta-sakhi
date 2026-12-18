import React, { useState } from "react";

export default function VoiceTextarea({ t, value, onChange }) {
  const [on, setOn] = useState(false);
  const [msg, setMsg] = useState("");
  const rec = React.useRef(null);
  const toggle = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return setMsg(t("micNo"));
    if (on) { if (rec.current) rec.current.stop(); return; }
    const r = new SR();
    r.lang = document.documentElement.lang === "hi" ? "hi-IN" : "en-IN";
    r.interimResults = false; r.continuous = false;
    r.onresult = (e) => onChange((value ? value + " " : "") + e.results[0][0].transcript);
    r.onerror = (e) => { setMsg(e.error === "not-allowed" || e.error === "service-not-allowed" ? t("micDenied") : t("micNo")); setOn(false); };
    r.onend = () => setOn(false);
    rec.current = r; setMsg(""); setOn(true);
    try { r.start(); } catch (err) { setOn(false); setMsg(t("micNo")); }
  };
  return (
    <div>
      <textarea rows="3" value={value} maxLength="300" onChange={(e) => onChange(e.target.value)} />
      <div className="actions"><button type="button" className={"mic" + (on ? " on" : "")} onClick={toggle}>🎤 {on ? t("micListening") : t("mic")}</button></div>
      {msg && <p className="err">{msg}</p>}
    </div>
  );
}
