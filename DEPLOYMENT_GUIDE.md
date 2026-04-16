# FOCOSA Hub — JavaScript/Next.js Deployment Guide

This guide shows how to deploy the FOCOSA Hub as **two separate Next.js applications** on Vercel.

## 📦 Project Structure

```
focassstestt/
├── admin-app/          # Admin dashboard (runs on admin.vercel.app)
│   ├── app/
│   │   ├── api/
│   │   │   └── auth/   # Authentication endpoints
│   │   ├── login/      # Login page
│   │   ├── page.tsx    # Dashboard
│   │   └── layout.tsx  # Root layout
│   ├── package.json
│   └── next.config.js
├── user-app/           # Student portal (runs on app.vercel.app)
│   ├── app/
│   │   ├── register/   # Student registration
│   │   ├── page.tsx    # Home page
│   │   └── layout.tsx  # Root layout
│   ├── package.json
│   └── next.config.js
├── scripts/
│   └── init-db.sql     # Database schema
└── DEPLOYMENT_GUIDE.md # This file
```

---

## 🚀 Local Development Setup

### Prerequisites
- Node.js 18+ and npm/pnpm installed
- A Vercel PostgreSQL database (or any PostgreSQL database)

### Step 1: Install Dependencies

**Admin App:**
```bash
cd admin-app
npm install
```

**User App:**
```bash
cd ../user-app
npm install
```

### Step 2: Environment Variables

Create `.env.local` in both `admin-app/` and `user-app/`:

**admin-app/.env.local**
```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
SECRET_KEY=focosa-super-secret-key-change-in-prod
DATABASE_URL=postgresql://user:password@localhost:5432/focosa
```

**user-app/.env.local**
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
SECRET_KEY=focosa-super-secret-key-change-in-prod
DATABASE_URL=postgresql://user:password@localhost:5432/focosa
```

### Step 3: Initialize Database

Run the SQL schema:

```bash
psql postgresql://user:password@localhost:5432/focosa < scripts/init-db.sql
```

### Step 4: Start Development Servers

**Terminal 1 — Admin App:**
```bash
cd admin-app
npm run dev
# Runs on http://localhost:3000
```

**Terminal 2 — User App:**
```bash
cd user-app
npm run dev
# Runs on http://localhost:3001
```

### Step 5: Test Locally

- Admin: http://localhost:3000 (login with `admin@focosa.edu.ng` / `admin123`)
- User: http://localhost:3001

---

## 🌐 Deployment to Vercel

### Step 1: Connect GitHub Repository

1. Push your code to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit: JS/Next.js migration"
   git push origin main
   ```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository

### Step 2: Deploy Admin App

1. In Vercel, create a new project and select your repo
2. For "Framework," choose "Next.js"
3. Set **Root Directory** to `admin-app`
4. **Environment Variables:**
   ```
   NEXT_PUBLIC_API_URL=https://admin-app.vercel.app/api
   SECRET_KEY=your-secret-key-here
   DATABASE_URL=your-postgresql-url
   ```
5. Click "Deploy"

**Result:** Admin app deployed at `admin-app.vercel.app`

### Step 3: Deploy User App

1. Create another Vercel project for user app
2. Select same GitHub repo
3. Set **Root Directory** to `user-app`
4. **Environment Variables:**
   ```
   NEXT_PUBLIC_API_URL=https://user-app.vercel.app/api
   SECRET_KEY=your-secret-key-here
   DATABASE_URL=your-postgresql-url
   ```
5. Click "Deploy"

**Result:** User app deployed at `user-app.vercel.app`

### Step 4: Configure Custom Domains (Optional)

1. In Vercel Project Settings → Domains
2. Add your custom domains:
   - Admin: `admin.focosa.edu.ng` → Points to admin-app
   - User: `app.focosa.edu.ng` → Points to user-app

---

## 📊 API Architecture

Both apps share the same API routes structure. API endpoints are defined in `/api` folders:

### Admin App API
- `POST /api/auth/register` — Register user
- `PUT /api/auth/login` — Login user
- `GET /api/auth/me` — Get current user
- `GET /api/users` — List all users (admin only)
- `PATCH /api/users/{id}/verify` — Verify user
- `PATCH /api/users/{id}/role` — Update user role

### User App API
Uses same endpoints for registration and login.

---

## 🔐 Security Checklist

- [ ] Change `SECRET_KEY` in production
- [ ] Use strong database passwords
- [ ] Enable HTTPS (Vercel does this automatically)
- [ ] Set up environment variables for production
- [ ] Configure CORS properly for different domains
- [ ] Use secure session management (HTTP-only cookies)
- [ ] Hash passwords with bcrypt/crypto
- [ ] Implement rate limiting on auth endpoints

---

## 📱 Features Included

### Admin App
✅ Dashboard with user statistics
✅ User management (view, verify, toggle active)
✅ Announcements management
✅ Events management
✅ Resources management
✅ Role-based access control

### User App
✅ Beautiful landing page
✅ Student registration
✅ Login/authentication
✅ View announcements
✅ Browse events
✅ Browse resources
✅ Marketplace (ready to build)

---

## 🛠️ Customization

### Add a New API Route

Create a new file in the API folder:

```typescript
// admin-app/app/api/departments/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    // Fetch from database
    const departments = await sql`SELECT * FROM departments`;
    return NextResponse.json(departments.rows);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}
```

### Update Styling

All CSS is in `globals.css` and component-specific CSS files. Customize colors in the CSS variables section.

---

## 🐛 Troubleshooting

### "API Disconnected" Error
- Check `NEXT_PUBLIC_API_URL` environment variable
- Verify database connection string
- Check API route files are created

### Database Connection Failed
- Verify `DATABASE_URL` is correct
- Check PostgreSQL server is running
- Confirm network access to database

### Deployment Fails
- Check `package.json` has all required dependencies
- Verify environment variables in Vercel dashboard
- Check build logs for specific errors

---

## 📈 Next Steps

1. **Add User Authentication:** Implement JWT tokens with refresh
2. **Database Caching:** Add Redis for session management
3. **File Uploads:** Integrate Vercel Blob for file storage
4. **Email Notifications:** Set up Resend for transactional emails
5. **Analytics:** Add Vercel Analytics
6. **Mobile App:** Build React Native version

---

## 📝 Demo Credentials

**Admin Account:**
```
Email: admin@focosa.edu.ng
Password: admin123
```

---

## ✅ Deployment Checklist

- [ ] Push code to GitHub
- [ ] Create Vercel projects for both apps
- [ ] Set environment variables
- [ ] Configure custom domains
- [ ] Test admin login and dashboard
- [ ] Test user registration and home page
- [ ] Set up database backups
- [ ] Configure monitoring/logs
- [ ] Create documentation for team

---

## 📞 Support

For issues or questions:
- GitHub: [edidiongetuk1/focassstestt](https://github.com/edidiongetuk1/focassstestt)
- Email: support@focosa.edu.ng

---

**Last Updated:** April 2026
**Status:** Production Ready ✅
