import { SKILLS } from "../i18n/translations";

/* Demo data. NOTE: passwords are stored in plain text in localStorage only for this frontend demo.
   In a real app the backend hashes passwords (bcrypt) and issues a JWT. */
export const SEED_USERS = [
  { id: "a1", role: "admin", name: "Admin", email: "admin@demo.com", phone: "9876500000", password: "admin123" },
  { id: "s1", role: "sakhi", approved: true, name: "Sunita Devi", email: "sunita@demo.com", phone: "9876500001", password: "demo123", place: "Ankleshwar", years: 12, skill: "skill_bath", rate: 300, aboutKey: "about1" },
  { id: "s2", role: "sakhi", approved: true, name: "Lata Patil", email: "lata@demo.com", phone: "9876500002", password: "demo123", place: "Surat", years: 8, skill: "skill_massage", rate: 400, aboutKey: "about2" },
  { id: "s3", role: "sakhi", approved: true, name: "Kamla Ben", email: "kamla@demo.com", phone: "9876500003", password: "demo123", place: "Bharuch", years: 15, skill: "skill_mom", rate: 500, aboutKey: "about3" },
  { id: "m1", role: "mom", name: "Priya Shah", email: "priya@demo.com", phone: "9876500004", password: "demo123", city: "Surat", baby: 2 },
];

export const EMPTY_SAKHI = { role: "sakhi", name: "", email: "", phone: "", password: "", confirm: "", place: "", years: "", skill: SKILLS[0], rate: "", about: "", photo: "" };
export const EMPTY_MOM = { role: "mom", name: "", email: "", phone: "", password: "", confirm: "", city: "", baby: "", photo: "" };
