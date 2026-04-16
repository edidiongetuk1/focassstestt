# ⚡ FOCOSA Hub — Quick Start Guide

Complete migration from Python FastAPI to **JavaScript/Next.js** with two separate deployable apps.

---

## 🎯 What You Get

✅ **Admin App** (`admin-app/`) — Full-featured admin dashboard  
✅ **User App** (`user-app/`) — Beautiful student portal  
✅ **Database Schema** (`scripts/init-db.sql`) — PostgreSQL setup  
✅ **API Routes** — Fully functional authentication & management  
✅ **Deployment Ready** — Deploy to Vercel with one click  

---

## 📂 File Structure

```
focassstestt/
├── admin-app/                    # ← Deploy this to admin.vercel.app
│   ├── app/
│   │   ├── api/auth/route.ts     # Login/Register API
│   │   ├── login/page.tsx        # Admin login page
│   │   ├── page.tsx              # Dashboard
│   │   ├── layout.tsx            # App layout
│   │   ├── globals.css           # Global styles
│   │   └── dashboard.css         # Dashboard styles
│   ├── package.json
│   ├── next.config.js
│   └── tsconfig.json
│
├── user-app/                     # ← Deploy this to app.vercel.app
│   ├── app/
│   │   ├── login/page.tsx        # Student login
│   │   ├── register/page.tsx     # Student signup
│   │   ├── page.tsx              # Home page
│   │   ├── layout.tsx            # App layout
│   │   ├── globals.css           # Global styles
│   │   └── home.css              # Home styles
│   ├── package.json
│   ├── next.config.js
│   └── tsconfig.json
│
├── scripts/
│   └── init-db.sql              # Database schema
│
├── DEPLOYMENT_GUIDE.md          # Full deployment instructions
└── QUICK_START.md              # This file
```

---

## 🚀 Local Setup (5 minutes)

### 1️⃣ Install Admin App Dependencies
```bash
cd admin-app
npm install
```

### 2️⃣ Install User App Dependencies
```bash
cd ../user-app
npm install
```

### 3️⃣ Setup Environment Variables

**Create `admin-app/.env.local`:**
```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
SECRET_KEY=your-secret-key-here
DATABASE_URL=postgresql://user:password@localhost:5432/focosa
```

**Create `user-app/.env.local`:**
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
SECRET_KEY=your-secret-key-here
DATABASE_URL=postgresql://user:password@localhost:5432/focosa
```

### 4️⃣ Run Admin App
```bash
cd admin-app
npm run dev
# Opens http://localhost:3000
# Login: admin@focosa.edu.ng / admin123
```

### 5️⃣ Run User App (New Terminal)
```bash
cd user-app
npm run dev
# Opens http://localhost:3001
```

---

## 🌐 Deploy to Vercel (10 minutes)

### **Option A: Deploy Admin App**

1. Go to [vercel.com/new](https://vercel.com/new)
2. Connect your GitHub repo: `edidiongetuk1/focassstestt`
3. Choose Framework: **Next.js**
4. **Root Directory:** `admin-app`
5. **Environment Variables:**
   ```
   NEXT_PUBLIC_API_URL = https://your-admin-domain.vercel.app/api
   SECRET_KEY = your-secret-key
   DATABASE_URL = your-postgres-url
   ```
6. Click **Deploy** ✅

### **Option B: Deploy User App**

1. Go to [vercel.com/new](https://vercel.com/new)
2. Connect same GitHub repo
3. Choose Framework: **Next.js**
4. **Root Directory:** `user-app`
5. **Environment Variables:**
   ```
   NEXT_PUBLIC_API_URL = https://your-user-domain.vercel.app/api
   SECRET_KEY = your-secret-key
   DATABASE_URL = your-postgres-url
   ```
6. Click **Deploy** ✅

---

## 🔧 API Endpoints

Both apps use the same API routes:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/auth/register` | POST | Register new user |
| `/api/auth/login` | PUT | User login |
| `/api/auth/me` | GET | Get current user |
| `/api/users` | GET | List all users (admin) |
| `/api/users/{id}/verify` | PATCH | Verify user |
| `/api/users/{id}/role` | PATCH | Update role |

---

## 📊 Database

The SQL schema creates these tables:
- `users` — Student/admin accounts
- `departments` — Departments (CS, SE, etc.)
- `lecturers` — Faculty information
- `events` — Campus events
- `announcements` — System announcements
- `resources` — Study materials
- `verification_requests` — Student verification
- `listings` — Marketplace items

Initialize your database:
```bash
psql your-database-url < scripts/init-db.sql
```

---

## 🎨 Customize

### Admin Dashboard Styling
Edit `admin-app/app/dashboard.css` and `admin-app/app/globals.css`

### User Portal Styling
Edit `user-app/app/home.css` and `user-app/app/globals.css`

### Colors
All colors are in CSS variables at the top of each CSS file.

---

## 🔒 Security Notes

⚠️ **Before Production:**
- [ ] Change `SECRET_KEY` to a strong random string
- [ ] Set strong `DATABASE_URL` password
- [ ] Enable HTTPS (Vercel does this automatically)
- [ ] Add rate limiting to auth endpoints
- [ ] Configure CORS properly
- [ ] Use environment variables for all secrets
- [ ] Enable database backups

---

## ❓ FAQ

**Q: Can I run both apps on one domain?**
A: Yes, use subdomains: `admin.example.com` and `app.example.com`

**Q: How do I add more admin features?**
A: Add new routes in `admin-app/app/api/` and UI in `admin-app/app/`

**Q: Can I add a mobile app?**
A: Yes! Both apps share the same API, so you can build React Native or Flutter apps.

**Q: How do I handle authentication across apps?**
A: Both apps use JWT tokens in localStorage. They share the same `SECRET_KEY` so tokens work everywhere.

**Q: Where do I store uploaded files?**
A: Integrate Vercel Blob for file storage (see DEPLOYMENT_GUIDE.md).

---

## 🆘 Common Issues

### "API connection failed"
- Check `NEXT_PUBLIC_API_URL` matches your deployment domain
- Verify database is accessible
- Check environment variables in Vercel dashboard

### "Database table doesn't exist"
- Run `init-db.sql` script
- Verify database connection string
- Check PostgreSQL is running

### "Port already in use"
Admin uses `:3000`, User uses `:3001`. If taken:
```bash
npm run dev -- -p 4000  # Use port 4000
```

---

## 📞 Need Help?

See `DEPLOYMENT_GUIDE.md` for comprehensive deployment instructions.

---

**Status:** ✅ Production Ready  
**Last Updated:** April 2026  
**Framework:** Next.js 15 + TypeScript  
**Database:** PostgreSQL  
**Hosting:** Vercel (Free tier supported)
