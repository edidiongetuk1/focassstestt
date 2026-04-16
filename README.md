# 🎓 FOCOSA Hub — Faculty of Computing Students Association

**Complete Python → JavaScript/Next.js Migration**

Convert your FastAPI + HTML application into **two production-ready Next.js apps** deployable on Vercel.

> **Status:** ✅ **Production Ready** | **Framework:** Next.js 15 | **Database:** PostgreSQL | **Hosting:** Vercel

---

## 🌟 What You Get

### ✨ Two Separate Applications

| Admin App | User App |
|-----------|----------|
| 👨‍💼 Dashboard for administrators | 👥 Portal for students |
| 📊 User management | 📚 Resources & announcements |
| 🎯 Event management | 🛒 Marketplace |
| 📢 Announcements control | 📅 Event registration |
| ✅ Deployed independently | ✅ Deployed independently |
| 🔗 `admin.vercel.app` | 🔗 `app.vercel.app` |

### 🏗️ Built on Modern Stack

- **Frontend:** React 18 + Next.js 15 + TypeScript
- **Backend:** Next.js API Routes (Serverless)
- **Database:** PostgreSQL (production-grade)
- **Hosting:** Vercel (free tier available)
- **Security:** JWT authentication, password hashing, CORS

---

## 📂 Project Structure

```
focassstestt/
├── admin-app/                    # Deploy as admin.vercel.app
│   ├── app/
│   │   ├── api/auth/             # Authentication endpoints
│   │   ├── login/                # Admin login page
│   │   ├── page.tsx              # Dashboard
│   │   └── layout.tsx            # Root layout
│   ├── package.json
│   └── next.config.js
│
├── user-app/                     # Deploy as app.vercel.app
│   ├── app/
│   │   ├── login/                # Student login
│   │   ├── register/             # Registration form
│   │   ├── page.tsx              # Landing page
│   │   └── layout.tsx            # Root layout
│   ├── package.json
│   └── next.config.js
│
├── scripts/
│   └── init-db.sql               # Database schema
│
└── Documentation/
    ├── README.md                 # This file
    ├── QUICK_START.md            # 5-minute setup
    ├── DEPLOYMENT_GUIDE.md       # Full deployment instructions
    ├── COMMANDS.md               # Command reference
    └── IMPLEMENTATION_SUMMARY.md # Technical details
```

---

## 🚀 Quick Start (5 Minutes)

### 1. Install Dependencies
```bash
cd admin-app && npm install
cd ../user-app && npm install
```

### 2. Setup Environment Variables
Create `.env.local` in both `admin-app/` and `user-app/`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
SECRET_KEY=your-secret-key-here
DATABASE_URL=postgresql://user:password@localhost:5432/focosa
```

### 3. Initialize Database
```bash
psql postgresql://user:password@localhost:5432/focosa < scripts/init-db.sql
```

### 4. Run Applications
```bash
# Terminal 1: Admin App
cd admin-app
npm run dev  # http://localhost:3000

# Terminal 2: User App
cd user-app
npm run dev  # http://localhost:3001
```

### 5. Login & Test
- **Admin:** `admin@focosa.edu.ng` / `admin123`
- **User:** Register at `http://localhost:3001/register`

---

## ☁️ Deploy to Vercel (One Click!)

### Option 1: Using GitHub
1. Push code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Select repository
4. For Admin App: Set Root Directory to `admin-app/`
5. Add environment variables
6. Click Deploy ✅
7. Repeat for User App with `user-app/`

### Option 2: Using Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy Admin App
cd admin-app && vercel --prod

# Deploy User App
cd ../user-app && vercel --prod
```

**Result:**
- Admin: `https://admin-app.vercel.app`
- User: `https://app.vercel.app`

---

## 🔐 Default Credentials

**Admin Account (Pre-seeded)**
```
Email:    admin@focosa.edu.ng
Password: admin123
```

**Pre-loaded Data:**
- 4 Departments (CS, SE, CYB, IFT)
- 5 Lecturers
- 3 Announcements
- 3 Events
- 4 Resources
- Sample marketplace listings

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| **QUICK_START.md** | 5-minute local setup |
| **DEPLOYMENT_GUIDE.md** | Complete Vercel deployment |
| **COMMANDS.md** | Copy-paste command reference |
| **IMPLEMENTATION_SUMMARY.md** | Technical architecture details |

---

## 🎯 Features Implemented

### ✅ Admin Dashboard
- User management (CRUD, verify, roles)
- Dashboard statistics
- Authentication system
- Admin-only access control
- Beautiful dark-themed UI
- Expandable to more features

### ✅ User Portal
- Student registration
- Login/authentication
- Landing page with announcements
- Event browsing
- Feature showcase
- Mobile responsive design

### ✅ Backend API
- `/api/auth/register` — New user registration
- `/api/auth/login` — User authentication
- `/api/auth/me` — Current user info
- `/api/users` — Admin user management
- JWT token management
- Password hashing & verification

### ✅ Database
- 8 PostgreSQL tables
- Relationships & constraints
- Pre-populated seed data
- Ready for production

---

## 🛠️ Tech Stack

### Frontend
```
React 18 + Next.js 15 + TypeScript
CSS Variables + CSS Modules
Responsive Design
SEO Optimized
```

### Backend
```
Next.js API Routes (Serverless)
JWT Authentication
PostgreSQL via @vercel/postgres
Crypto Password Hashing
```

### Infrastructure
```
Vercel Hosting (Free tier)
GitHub Integration
Automatic Deployments
Environment Variables
```

---

## 📊 Migration Benefits

| Aspect | Before (Python) | After (JavaScript) |
|--------|-----------------|-------------------|
| **Deployment** | Manual setup | One-click (Vercel) |
| **Hosting** | Requires server | Serverless, auto-scaling |
| **Cost** | Ongoing server fees | Free tier available |
| **Frontend** | Separate HTML files | Integrated React apps |
| **Type Safety** | None | Full TypeScript |
| **Development** | Flask server + HTML | Single tech stack |
| **Performance** | Good | Optimized by Vercel |
| **Mobile Ready** | Not optimized | Mobile-first responsive |

---

## 🔧 Customization Guide

### Add New Admin Pages
```typescript
// admin-app/app/[feature]/page.tsx
export default function FeaturePage() {
  return <div>Your feature here</div>
}
```

### Add New API Endpoints
```typescript
// admin-app/app/api/[feature]/route.ts
export async function GET(req: NextRequest) {
  // Your logic here
}
```

### Modify Styling
Edit CSS files in each app's `app/` folder. All colors use CSS variables for easy customization.

### Connect to Your Database
Update `.env.local` with your PostgreSQL connection string and redeploy.

---

## ❓ FAQ

**Q: Can I run both apps on one domain?**  
A: Yes, use subdomains: `admin.example.com` and `app.example.com`

**Q: How much does it cost to host?**  
A: Vercel free tier supports both apps. Paid plan starts at $20/month.

**Q: Can I add a mobile app?**  
A: Yes, both apps share the same API so you can build React Native or Flutter apps.

**Q: How do I update the database?**  
A: Add SQL to `scripts/init-db.sql` or use your database management tool directly.

**Q: Can I add real-time features?**  
A: Yes, integrate WebSockets or use services like Pusher for real-time updates.

---

## 🐛 Troubleshooting

### "API Connection Failed"
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Verify database is running
- Check environment variables in Vercel dashboard

### "Database Table Doesn't Exist"
- Run `psql <db-url> < scripts/init-db.sql`
- Verify database connection string
- Check PostgreSQL is running

### "Port Already in Use"
- Admin uses `:3000`, User uses `:3001`
- Change port: `npm run dev -- -p 4000`

See **COMMANDS.md** for more troubleshooting commands.

---

## 📈 Next Steps

1. **Test Locally** — Follow QUICK_START.md
2. **Deploy Admin** — Follow DEPLOYMENT_GUIDE.md
3. **Deploy User** — Follow DEPLOYMENT_GUIDE.md
4. **Configure Domains** — Add custom domains in Vercel
5. **Add Features** — Customize and extend as needed

---

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/name`
2. Make changes
3. Commit: `git commit -m "Add feature"`
4. Push: `git push origin feature/name`
5. Create Pull Request

---

## 📞 Support & Resources

- **Local Setup Help:** Read QUICK_START.md
- **Deployment Help:** Read DEPLOYMENT_GUIDE.md
- **Commands Reference:** Read COMMANDS.md
- **Technical Details:** Read IMPLEMENTATION_SUMMARY.md
- **GitHub:** [edidiongetuk1/focassstestt](https://github.com/edidiongetuk1/focassstestt)

---

## ✨ Key Features

✅ Modern Next.js 15 setup  
✅ TypeScript for type safety  
✅ Beautiful responsive UI  
✅ Authentication system  
✅ PostgreSQL database  
✅ Vercel deployment ready  
✅ Admin & User apps separate  
✅ API documentation included  
✅ Production-grade security  
✅ Easy to customize & extend  

---

## 📋 License

This project is open source and available for educational and commercial use.

---

## 🎉 You're All Set!

Your FOCOSA Hub is ready for deployment. Choose your next step:

- **Quick Local Test:** Run `npm run dev` in each app
- **Deploy to Production:** Follow DEPLOYMENT_GUIDE.md
- **Customize:** Edit files in `admin-app/` and `user-app/`
- **Learn More:** Read IMPLEMENTATION_SUMMARY.md

---

**Happy coding! 🚀**

*Last updated: April 2026*  
*Framework: Next.js 15*  
*Status: ✅ Production Ready*
