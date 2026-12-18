import { useState } from "react";

export default function PwInput({ t, ...props }) {
  const [show, setShow] = useState(false);
  return (
    <div className="pw">
      <input {...props} type={show ? "text" : "password"} />
      <button type="button" onClick={() => setShow(!show)}>{show ? t("hidePw") : t("showPw")}</button>
    </div>
  );
}
