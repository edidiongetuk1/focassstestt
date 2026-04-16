# 🏗️ FOCOSA Hub — Architecture Documentation

Complete system architecture, data flow, and deployment diagrams.

---

## 📐 System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         FOCOSA HUB SYSTEM                        │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────────────┐    ┌──────────────────────────────┐
│      ADMIN APP               │    │      USER APP                │
│   (admin.vercel.app)         │    │   (app.vercel.app)           │
├──────────────────────────────┤    ├──────────────────────────────┤
│                              │    │                              │
│  ┌────────────────────────┐  │    │  ┌────────────────────────┐  │
│  │   React Components     │  │    │  │   React Components     │  │
│  ├────────────────────────┤  │    │  ├────────────────────────┤  │
│  │ • Dashboard            │  │    │  │ • Landing Page         │  │
│  │ • User Management      │  │    │  │ • Login                │  │
│  │ • Login Page           │  │    │  │ • Register             │  │
│  │ • Statistics           │  │    │  │ • Resources            │  │
│  │ • Navigation           │  │    │  │ • Events               │  │
│  └────────────────────────┘  │    │  └────────────────────────┘  │
│         ▼                    │    │         ▼                    │
│  ┌────────────────────────┐  │    │  ┌────────────────────────┐  │
│  │   Next.js API Routes   │  │    │  │   Next.js API Routes   │  │
│  ├────────────────────────┤  │    │  ├────────────────────────┤  │
│  │ /api/auth/register     │  │    │  │ /api/auth/register     │  │
│  │ /api/auth/login        │  │    │  │ /api/auth/login        │  │
│  │ /api/auth/me           │  │    │  │ /api/auth/me           │  │
│  │ /api/users             │  │    │  │ /api/users             │  │
│  │ /api/users/{id}/verify │  │    │  │ (more routes...)       │  │
│  └────────────────────────┘  │    │  └────────────────────────┘  │
│                              │    │                              │
└──────────────────────────────┘    └──────────────────────────────┘
         ▼ Both share →                     ▼ Both share →
    ┌───────────────────────────────────────────────────────┐
    │           PostgreSQL Database (Vercel)                │
    ├───────────────────────────────────────────────────────┤
    │                                                       │
    │  Tables:                                            │
    │  • users (students, admin)                          │
    │  • departments (CS, SE, CYB, IFT)                  │
    │  • lecturers                                        │
    │  • events                                           │
    │  • announcements                                    │
    │  • resources                                        │
    │  • verification_requests                           │
    │  • listings (marketplace)                          │
    │                                                    │
    └───────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow Diagrams

### Registration Flow

```
User fills form in User App
         ▼
POST /api/auth/register
   {email, password, name, etc}
         ▼
API Route handler validates input
         ▼
Hash password with crypto.createHash()
         ▼
INSERT into users table (PostgreSQL)
         ▼
Return success + user ID
         ▼
User App redirects to /login
```

### Login Flow

```
User enters credentials (User App or Admin App)
         ▼
PUT /api/auth/login
   {email, password}
         ▼
API Route queries: SELECT * FROM users WHERE email = ?
         ▼
Verify password hash matches
         ▼
Check if account is active
         ▼
Generate JWT token (HS256)
         ▼
Return token + user data
         ▼
Store token in localStorage
         ▼
Redirect to dashboard
         ▼
API requests include: Authorization: Bearer <token>
```

### Authentication Check

```
User clicks protected page
         ▼
useEffect retrieves token from localStorage
         ▼
Fetch with Authorization header
         ▼
API verifies JWT token
         ▼
Decode token, extract user ID
         ▼
Query database for user
         ▼
Return user data (if valid)
         ▼
App renders dashboard/page
         ▼
(OR if invalid, redirect to /login)
```

---

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL (hashed),
    matric_number TEXT,
    department TEXT,
    level TEXT (100L, 200L, 300L, 400L),
    role TEXT ('student' or 'admin'),
    is_verified INTEGER (0 or 1),
    is_active INTEGER (0 or 1),
    created_at TIMESTAMP
);
```

### Sample Data
```
ID | full_name      | email                | role   | is_verified
 1 | FOCOSA Admin   | admin@focosa.edu.ng | admin  | 1
 2 | John Doe       | john@example.com    | student| 0
 3 | Jane Smith     | jane@example.com    | student| 1
```

### Related Tables
- **departments** → Many students per department
- **lecturers** → Assigned to departments
- **events** → Campus-wide events
- **announcements** → System notifications
- **resources** → Study materials by department/level
- **verification_requests** → Student verification status
- **listings** → Marketplace items by students

---

## 🔐 Authentication Architecture

### Password Security
```
Plain password "admin123"
         ▼
crypto.createHash('sha256').update(password + SECRET_KEY)
         ▼
Hashed password stored in DB
         ▼
On login: hash input, compare to stored hash
         ▼
Match = ✅ Login success
No match = ❌ Invalid credentials
```

### JWT Token Structure
```
Header: {
  "alg": "HS256",
  "typ": "JWT"
}

Payload: {
  "sub": "1",           (user id)
  "role": "admin",
  "iat": 1234567890,    (issued at)
  "exp": 1234654290     (expires)
}

Signature: HMAC-SHA256(
  header + "." + payload,
  SECRET_KEY
)

Format: header.payload.signature
```

---

## 🌐 Deployment Architecture

### Local Development
```
Developer Machine
├── Admin App (localhost:3000)
│   ├── React Components
│   ├── API Routes
│   └── TypeScript
├── User App (localhost:3001)
│   ├── React Components
│   ├── API Routes
│   └── TypeScript
└── PostgreSQL (localhost:5432)
    └── Database
```

### Production (Vercel)
```
Vercel Infrastructure
├── admin-app.vercel.app
│   ├── Edge Functions (middleware)
│   ├── Serverless Functions (/api)
│   └── Static Assets (CSS, JS)
├── app.vercel.app
│   ├── Edge Functions (middleware)
│   ├── Serverless Functions (/api)
│   └── Static Assets (CSS, JS)
└── PostgreSQL Database
    └── Vercel Postgres (or external)

GitHub Integration
├── Push code
└── Auto-deploy on main branch
```

### Custom Domains (Optional)
```
admin.focosa.edu.ng  ──→  admin-app.vercel.app
app.focosa.edu.ng    ──→  app.vercel.app
```

---

## 📊 API Request Flow

### From React Component to Database

```
React Component
    │
    ├─→ Click handler / useEffect
    │
    ├─→ fetch('/api/endpoint', {
    │       method: 'POST',
    │       body: JSON.stringify(data),
    │       headers: {
    │         'Authorization': 'Bearer ' + token,
    │         'Content-Type': 'application/json'
    │       }
    │     })
    │
    ├─→ Next.js API Route Handler
    │     ├─ Validate request
    │     ├─ Verify JWT token
    │     ├─ Check permissions
    │     └─ Process request
    │
    ├─→ Database Query
    │     ├─ sql`INSERT INTO ...`
    │     ├─ sql`SELECT * FROM ...`
    │     ├─ sql`UPDATE ... WHERE ...`
    │     └─ sql`DELETE FROM ...`
    │
    ├─→ Return NextResponse.json()
    │
    └─→ React Component
        ├─ setState with response
        └─ Re-render UI
```

---

## 🔄 Component Hierarchy

### Admin App
```
<html>
  └─ <RootLayout>
      ├─ <Header>
      │   ├─ Logo
      │   ├─ Title
      │   └─ Avatar
      ├─ <Sidebar>
      │   ├─ Navigation Items
      │   └─ Logout Button
      ├─ <MainContent>
      │   ├─ <Dashboard /> (default)
      │   ├─ <Users />
      │   ├─ <Announcements />
      │   └─ <Events />
      └─ <LoginPage /> (if not authenticated)
```

### User App
```
<html>
  └─ <RootLayout>
      ├─ <Header>
      │   ├─ Logo
      │   ├─ Navigation
      │   └─ Auth Buttons
      ├─ <main>
      │   ├─ <HeroSection />
      │   ├─ <AnnouncementsSection />
      │   ├─ <EventsSection />
      │   └─ <FeaturesSection />
      ├─ <Footer />
      ├─ <LoginPage /> (route)
      └─ <RegisterPage /> (route)
```

---

## 📱 File Organization

### Admin App
```
admin-app/
├── app/
│   ├── api/
│   │   └── auth/
│   │       └── route.ts          (Register, Login)
│   ├── login/
│   │   ├── page.tsx              (UI)
│   │   └── login.css             (Styles)
│   ├── page.tsx                  (Dashboard)
│   ├── dashboard.css             (Styles)
│   ├── globals.css               (Global styles + variables)
│   ├── layout.tsx                (Root layout)
│   └── ...other pages
├── public/                        (Static assets)
├── package.json                  (Dependencies)
├── next.config.js                (Next.js config)
└── tsconfig.json                 (TypeScript config)
```

### User App (Similar structure)
```
user-app/
├── app/
│   ├── login/
│   ├── register/
│   ├── page.tsx                  (Home)
│   ├── home.css
│   ├── globals.css
│   ├── layout.tsx
│   └── ...other pages
├── public/
├── package.json
├── next.config.js
└── tsconfig.json
```

---

## 🔌 API Endpoint Structure

### Authentication Endpoints

```
POST /api/auth/register
├─ Request body:
│  └─ {full_name, email, password, matric_number, department, level}
├─ Validation:
│  ├─ Email must be unique
│  ├─ Password strength check (optional)
│  └─ Required fields validation
└─ Response:
   ├─ 201: {id, message}
   └─ 400: {detail: error message}

PUT /api/auth/login
├─ Request body:
│  └─ {email, password}
├─ Validation:
│  ├─ Email exists in database
│  ├─ Password hash matches
│  └─ Account is active
└─ Response:
   ├─ 200: {access_token, token_type, user}
   ├─ 401: {detail: "Invalid credentials"}
   └─ 403: {detail: "Account deactivated"}

GET /api/auth/me
├─ Headers:
│  └─ Authorization: Bearer <token>
├─ Token validation:
│  ├─ Verify signature
│  └─ Check expiration
└─ Response:
   ├─ 200: {id, full_name, email, role, ...}
   └─ 401: {detail: "Could not validate credentials"}
```

### Admin-only Endpoints

```
GET /api/users
├─ Authentication: Required
├─ Authorization: Admin role only
└─ Response: [{id, full_name, email, role, ...}, ...]

PATCH /api/users/{id}/verify
├─ Updates is_verified = 1
└─ Response: {message: "User verified"}

PATCH /api/users/{id}/role
├─ Updates user role
└─ Response: {message: "Role updated to ..."}

DELETE /api/users/{id}
├─ Removes user from database
└─ Response: {message: "Deleted"}
```

---

## 🚀 Deployment Pipeline

### GitHub Push
```
Developer
    ↓
git push origin main
    ↓
GitHub Webhook
    ↓
Vercel Receives Notification
    ↓
Vercel Clones Repository
    ↓
Install Dependencies
    ↓
Run Build: npm run build
    ↓
Run Tests (if configured)
    ↓
Deploy to CDN
    ↓
Update Live URL
    ↓
Email notification to team
```

---

## 🛡️ Security Layers

```
1. Input Validation
   └─ Validate email, password, form inputs

2. Authentication
   └─ JWT tokens + password hashing

3. Authorization
   └─ Role-based access (admin vs student)

4. HTTPS
   └─ Vercel automatically provides SSL

5. Database Security
   └─ Parameterized queries (prevent SQL injection)
   └─ Connection pooling
   └─ Backups

6. Environment Variables
   └─ Never commit secrets
   └─ Store in Vercel dashboard
```

---

## 📈 Scalability

### Current Setup (Free Tier)
- Both apps on Vercel free tier
- Shared PostgreSQL database
- Auto-scaling on demand
- No maintenance required

### Enterprise Setup (when needed)
- Separate databases for each app
- Redis caching layer
- CDN for static assets
- Load balancing
- Database replication

---

## 🔄 CI/CD Pipeline

```
Local Development
    ↓
git commit + git push
    ↓
GitHub Checks
    └─ Linting
    └─ Type checking (TypeScript)
    └─ Tests (if configured)
    ↓
Vercel Build
    ├─ Install dependencies
    ├─ Build Next.js apps
    ├─ Generate serverless functions
    └─ Optimize assets
    ↓
Preview Deployment
    └─ Unique URL for each PR
    ↓
Production Deployment (main branch)
    └─ admin-app.vercel.app
    └─ app.vercel.app
```

---

## 📊 Performance Optimization

### Frontend
- Image optimization (Next.js Image component)
- Code splitting (automatic with Next.js)
- CSS minification
- JavaScript minification
- Lazy loading of components

### Backend
- Database query optimization
- Connection pooling
- Caching (can add Redis)
- Response compression
- Serverless cold start optimization

### Deployment
- Edge functions for low latency
- CDN for static assets
- Automatic scaling
- Regional deployment options

---

**This architecture is:**
✅ Scalable — Easy to add more features  
✅ Secure — Multiple security layers  
✅ Maintainable — Separate apps, clean separation of concerns  
✅ Cost-effective — Free tier available  
✅ Modern — Latest Next.js & React patterns  
✅ Production-ready — Enterprise-grade infrastructure  

---

*Last Updated: April 2026*
