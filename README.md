# Mamta Sakhi

Nayi maaon ko anubhavi mahilaon (Sakhi) se jodne wala web app: baby bath, malish aur newborn care ke liye.
**Frontend only** (React + React Router). Data browser ke `localStorage` me save hota hai.

## Laptop me chalane ke steps

1. Node.js install hona chahiye (`node -v` se check karo)
2. Zip ko extract karo, phir terminal me folder kholo:
   ```
   cd mamta-sakhi
   npm install
   npm run dev
   ```
3. Browser me `http://localhost:5173` kholo (Chrome best hai, mic ke liye)

## Demo logins

| Role | Email | Password |
|---|---|---|
| Admin | admin@demo.com | admin123 |
| Sakhi | sunita@demo.com | demo123 |
| Mom | priya@demo.com | demo123 |

## Features

- **Do alag registration:** Mom ke liye aur Sakhi ke liye
- **Login** (password show/hide), form **validation** (email, 10 digit phone, password strength, anubhav, rate, past date nahi)
- **Mom:** Sakhi search/filter karke sirf **book** kar sakti hai, request ki date change ya cancel kar sakti hai
- **Sakhi:** apni profile **edit/delete** karti hai, requests **Confirm/Decline** karti hai
- **Admin:** Sakhi ko **verify (approve)**, user **block/unblock/delete**, sabki requests dekhna
- **Profile photo** upload, description ke liye **mic (voice input)**
- **English + Hindi** language switch
- **Responsive** (mobile me ☰ menu)

## CRUD kahan hai

| Operation | Kahan |
|---|---|
| Create | Registration, booking request |
| Read | Sakhis list (search + filter), Requests, Admin |
| Update | Profile edit, request date change, Confirm/Decline, Approve |
| Delete | Account delete, request cancel, admin delete |

## Folder structure

```
src/
  main.jsx            -> app start, BrowserRouter
  App.jsx             -> global state + saare routes
  index.css           -> styling (responsive + dark mode)
  i18n/translations.js-> English + Hindi texts
  data/seed.js        -> demo users
  utils/              -> localStorage helpers, image resize
  components/         -> Navbar, ProtectedRoute, UserForm, Field, Avatar, PwInput, VoiceTextarea
  pages/              -> Home, Sakhis, Login, Register, Requests, Profile, Admin
```

## Interview me kya bolna hai

- **React Router:** `Routes` + `Route` se pages; `ProtectedRoute` role ke hisaab se page rokta hai
- **State:** `useState` (users, requests, lang, session), `useEffect` se localStorage me save
- **Props:** `App` se state aur functions pages ko props me jaate hain
- **Language:** `translations.js` me dono bhasha, `t("key")` function sahi text deta hai
- **Validation:** `UserForm` me regex aur range checks, error har field ke neeche
- **Mic:** browser ki Web Speech API (Chrome me chalti hai)

## Limitations aur future scope (honestly batana)

- Abhi **backend nahi hai**: data sirf us browser me hai, aur password plain text me (sirf demo ke liye)
- Role checks abhi frontend me hain; real app me backend me honge
- **Aage:** Node.js + Express + MongoDB, password **bcrypt** se hash, **JWT** login, ratings/reviews, Next.js me move karna
