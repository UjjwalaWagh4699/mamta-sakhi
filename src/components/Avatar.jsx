export default function Avatar({ u, size = 48 }) {
  return u.photo
    ? <img className="avatar" style={{ width: size, height: size }} src={u.photo} alt="" />
    : <div className="avatar ph" style={{ width: size, height: size, fontSize: size / 2 }}>{(u.name || "?").charAt(0).toUpperCase()}</div>;
}
