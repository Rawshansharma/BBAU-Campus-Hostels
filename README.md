# 🏠 Hostel Management

**MERN-ish chaos, now with Vite** — Express + MongoDB in the back, React + Redux up front. No Next.js; we’re not that fancy. Yet.

---

## 🚀 Run this thing (3 steps, you’ve got this)

1. **Feed the machine**  
   ```bash
   npm install && npm install --prefix frontend
   ```

2. **Summon Mongo** 🍃  
   Have MongoDB running somewhere. If it’s not up, the API will ghost you harder than a bad roommate.

3. **Whisper secrets** (repo root, `.env`)  
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/your_db_name
   JWT_SECRET=make_it_long_and_random_no_password123_pls
   ```

4. **Hit go** 🎬  
   ```bash
   npm run dev
   ```
   - UI: [http://localhost:3000](http://localhost:3000)  
   - API: [http://localhost:5000](http://localhost:5000) (dev says “API is running” — it’s shy, not broken)

**Production build** (when you’re showing off):  
`npm run build --prefix frontend` then `NODE_ENV=production npm start`

---

## ✨ What it does (feature buffet)

| | |
|---|---|
| 🏛️ | Public BBAU hostel information pages: fees, updates, and office directory |
| 📝 | Public hostel registration form saves applications to MongoDB |

The public website is available without a login page. Students can apply at
`/hostel-registration` (the older `/student-form` path redirects there).
Applications include student, academic, guardian, contact, address, and
supporting-document details. Fee amounts shown in the UI are illustrative and
must be confirmed with the university before payment.

The registration form follows the attached BBAU Hostel Admission Application.
It collects Aadhaar, health and disciplinary declarations, and supporting
documents; submitted documents are stored as private MongoDB fields and are
excluded from default Mongoose query results. File uploads accept PDF or
common image formats up to 1 MB each. The public submission endpoint allows
up to 100 successful applications per IP every 15 minutes; failed validation
or upload attempts do not count toward this limit.

The app does not include user accounts, login, or attendance. Submitted
applications are stored in the `students` MongoDB collection; application
fields and uploaded files are excluded from default Mongoose query results.

---

## 🤝 Contributing

PRs welcome. Big ideas? Open an issue first so we can panic together constructively.

Tests: `npm test --prefix frontend` (Vitest; add tests if you’re feeling brave).
