# M_A_A_School - School Management System (Skeleton)

This repository is a starter full-stack School Management System using **Node.js + Express + MySQL** and a simple **HTML/CSS/JS** frontend.

## Quick start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and edit DB credentials.

3. Import database:
   ```bash
   mysql -u root -p < sql/M_A_A_School.sql
   ```

4. Create default admin user (this hashes the password properly):
   ```bash
   node scripts/createAdmin.js
   ```
   Default created admin: `admin@maa.com` with password `Admin@123`

5. Start app:
   ```bash
   npm run dev
   ```
   Then open http://localhost:3000

## What is included
- Express server with routes for auth, students, teachers, attendance, exams, fees.
- MySQL connection pool (models/db.js).
- SQL schema at `sql/M_A_A_School.sql`.
- Simple frontend pages in `public/` (login, admin, teacher).
- `scripts/createAdmin.js` — runs with Node to insert a hashed admin password.

## Next steps / Improvements
- Add role-based middleware (JWT verification).
- Build full CRUD UIs for admin pages.
- Add file upload for student photos.
- Add pagination and search.
- Secure production config and HTTPS.

If you want, I can:
- extend the frontend admin UI (CRUD pages),
- add React frontend,
- add Docker setup,
- or export this as a single downloadable ZIP.
