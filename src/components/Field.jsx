export default function Field({ label, error, children }) {
  return <div><label>{label}</label>{children}{error && <p className="err">{error}</p>}</div>;
}
