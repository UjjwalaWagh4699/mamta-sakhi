import { useState } from "react";
import Avatar from "./Avatar";
import Field from "./Field";
import PwInput from "./PwInput";
import VoiceTextarea from "./VoiceTextarea";
import { resizeImage } from "../utils/image";
import { SKILLS } from "../i18n/translations";

export default function UserForm({ t, role, initial, editing, users, onSubmit, submitLabel }) {
  const [f, setF] = useState(initial);
  const [errs, setErrs] = useState({});
  const ch = (e) => setF({ ...f, [e.target.name]: e.target.value });
  const pickPhoto = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) return setErrs((p) => ({ ...p, photo: t("ePhoto") }));
    resizeImage(file, (data) => { setF((p) => ({ ...p, photo: data })); setErrs((p) => ({ ...p, photo: "" })); });
  };

  const submit = () => {
    const e = {};
    if (!/^[A-Za-z\u0900-\u097F][A-Za-z\u0900-\u097F .]{2,}$/.test(f.name.trim())) e.name = t("eName");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = t("eEmail");
    else if (users.some((u) => u.email.toLowerCase() === f.email.trim().toLowerCase() && u.id !== f.id)) e.email = t("eDup");
    if (!/^[6-9]\d{9}$/.test(f.phone)) e.phone = t("ePhone");
    if (!editing) {
      if (f.password.length < 6 || !/[A-Za-z]/.test(f.password) || !/\d/.test(f.password)) e.password = t("ePass");
      if (f.password !== f.confirm) e.confirm = t("eConfirm");
    }
    if (role === "sakhi") {
      if (!f.place.trim()) e.place = t("ePlace");
      const y = Number(f.years);
      if (f.years === "" || !Number.isInteger(y) || y < 0 || y > 60) e.years = t("eYears");
      const r = Number(f.rate);
      if (!r || r < 100 || r > 5000) e.rate = t("eRate");
    } else {
      if (!f.city.trim()) e.city = t("eCity");
      const b = Number(f.baby);
      if (f.baby === "" || !Number.isInteger(b) || b < 0 || b > 36) e.baby = t("eBaby");
    }
    setErrs(e);
    if (Object.keys(e).length === 0) {
      const { confirm, ...rest } = f;
      const clean = { ...rest, name: rest.name.trim(), email: rest.email.trim() };
      if (role === "sakhi") { clean.years = Number(clean.years); clean.rate = Number(clean.rate); }
      else clean.baby = Number(clean.baby);
      onSubmit(clean);
    }
  };

  return (
    <div className="card">
      <div className="row" style={{ justifyContent: "flex-start", alignItems: "center", marginBottom: 12 }}>
        <Avatar u={{ photo: f.photo, name: f.name }} size={64} />
        <div>
          <label>{t("fPhoto")}</label>
          <input type="file" accept="image/*" onChange={pickPhoto} />
          {f.photo && <button type="button" onClick={() => setF({ ...f, photo: "" })}>{t("removePhoto")}</button>}
          {errs.photo && <p className="err">{errs.photo}</p>}
        </div>
      </div>
      <div className="grid">
        <Field label={t("fName")} error={errs.name}><input name="name" value={f.name} onChange={ch} /></Field>
        <Field label={t("fEmail")} error={errs.email}><input name="email" type="email" value={f.email} onChange={ch} /></Field>
        <Field label={t("fPhone")} error={errs.phone}><input name="phone" inputMode="numeric" maxLength="10" value={f.phone} onChange={ch} /></Field>
        {role === "sakhi" ? (
          <>
            <Field label={t("fPlace")} error={errs.place}><input name="place" value={f.place} onChange={ch} /></Field>
            <Field label={t("fYears")} error={errs.years}><input name="years" type="number" min="0" value={f.years} onChange={ch} /></Field>
            <Field label={t("fSkill")}><select name="skill" value={f.skill} onChange={ch}>{SKILLS.map((k) => <option key={k} value={k}>{t(k)}</option>)}</select></Field>
            <Field label={t("fRate")} error={errs.rate}><input name="rate" type="number" min="0" value={f.rate} onChange={ch} /></Field>
          </>
        ) : (
          <>
            <Field label={t("fCity")} error={errs.city}><input name="city" value={f.city} onChange={ch} /></Field>
            <Field label={t("fBaby")} error={errs.baby}><input name="baby" type="number" min="0" value={f.baby} onChange={ch} /></Field>
          </>
        )}
        {!editing && (
          <>
            <Field label={t("fPass")} error={errs.password}><PwInput t={t} name="password" value={f.password} onChange={ch} /></Field>
            <Field label={t("fConfirm")} error={errs.confirm}><PwInput t={t} name="confirm" value={f.confirm} onChange={ch} /></Field>
          </>
        )}
      </div>
      {role === "sakhi" && <div style={{ marginTop: 10 }}><Field label={t("fAbout")}><VoiceTextarea t={t} value={f.about} onChange={(v) => setF({ ...f, about: v })} /></Field></div>}
      <div className="actions"><button className="primary" onClick={submit}>{submitLabel}</button></div>
    </div>
  );
}
