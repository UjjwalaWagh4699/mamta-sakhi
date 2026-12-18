# Mamta Sakhi

Mamta Sakhi is a web application that connects new mothers with experienced women, called Sakhis, who provide baby bath, baby massage and newborn care at home.

## About the Project

Many experienced women, especially in rural areas, have years of hands-on skill in caring for newborns, but no platform to turn that skill into regular work. At the same time, new mothers often feel anxious and alone after delivery, and struggle to find trustworthy help nearby. Mamta Sakhi brings both sides together: it gives experienced women work and respect based on their experience, and gives new mothers the care and attention they need.

## User Roles

**Mother**
- Registers with her name, email, phone, city and baby's age
- Searches Sakhis by name, place or type of work
- Sends a booking request for a chosen date
- Changes the date of a request or cancels it
- Sees the Sakhi's phone number once the request is confirmed

**Sakhi (experienced woman)**
- Registers with her village or city, years of experience, type of work and rate per visit
- Adds a profile photo and describes her experience by typing or by voice
- Confirms or declines booking requests
- Edits or deletes her own profile
- Appears to mothers only after the admin verifies her

**Admin**
- Approves or revokes Sakhi profiles, so only verified Sakhis are visible
- Blocks, unblocks or deletes users
- Views and removes any request
- Sees how many Sakhis, mothers and pending approvals there are

## Features

- Separate registration for mothers and Sakhis
- Login with show/hide password
- Form validation for name, email, 10-digit phone, password strength, experience, rate, baby's age and booking date
- Full CRUD: create (registration, booking), read (search and filter), update (profile, requests), delete (account, requests)
- Role-based access, so each role can only open its own pages
- Admin verification with a "Verified" badge on approved Sakhis
- Profile photo upload with automatic resizing
- Voice input for the Sakhi's description
- English and Hindi language switch
- Responsive layout for desktop and mobile, with light and dark mode support

## Tech Stack

- React 18 with hooks (`useState`, `useEffect`, `useRef`)
- React Router for page navigation and protected routes
- Vite as the build tool
- JavaScript (ES6), HTML5 and CSS3 (Flexbox, Grid, media queries, CSS variables)
- Browser localStorage for data storage
- Web Speech API for voice input

## Project Structure

- `pages/`: Home, Sakhis, Login, Register, Requests, Profile, Admin
- `components/`: Navbar, ProtectedRoute, UserForm, Field, Avatar, PwInput, VoiceTextarea
- `i18n/`: English and Hindi translations
- `data/` and `utils/`: demo data and helper functions

## Limitations

This is a frontend-only project. Data is stored in the browser's localStorage, and passwords are stored as plain text for demonstration purposes only.

## Future Scope

- Backend with Node.js, Express and MongoDB
- Secure authentication with password hashing (bcrypt) and JWT
- Ratings and reviews for Sakhis
- Location-based search
- Notifications for booking updates
- Migration to Next.js