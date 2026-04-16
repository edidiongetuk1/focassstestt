# 🖥️ FOCOSA Hub — Command Reference

Copy-paste commands to get everything working.

---

## 🏃 Quick Setup (Local Development)

### Step 1: Install Admin App
```bash
cd admin-app
npm install
```

### Step 2: Install User App
```bash
cd ../user-app
npm install
```

### Step 3: Create Environment Files

**admin-app/.env.local**
```bash
cat > admin-app/.env.local << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:3000/api
SECRET_KEY=focosa-super-secret-key-change-in-prod
DATABASE_URL=postgresql://user:password@localhost:5432/focosa
EOF
```

**user-app/.env.local**
```bash
cat > user-app/.env.local << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:3001/api
SECRET_KEY=focosa-super-secret-key-change-in-prod
DATABASE_URL=postgresql://user:password@localhost:5432/focosa
EOF
```

### Step 4: Initialize Database
```bash
psql postgresql://user:password@localhost:5432/focosa < scripts/init-db.sql
```

---

## 🚀 Run Locally

### Terminal 1: Admin App
```bash
cd admin-app
npm run dev
# Runs on http://localhost:3000
# Login: admin@focosa.edu.ng / admin123
```

### Terminal 2: User App
```bash
cd user-app
npm run dev
# Runs on http://localhost:3001
```

---

## 📦 Build for Production

### Admin App Build
```bash
cd admin-app
npm run build
npm start
```

### User App Build
```bash
cd user-app
npm run build
npm start
```

---

## ☁️ Deploy to Vercel

### Using Vercel CLI

**Install Vercel CLI (if not already installed):**
```bash
npm i -g vercel
```

**Deploy Admin App:**
```bash
cd admin-app
vercel --prod
# Follow prompts, set environment variables
```

**Deploy User App:**
```bash
cd user-app
vercel --prod
# Follow prompts, set environment variables
```

### Using Vercel Dashboard

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Connect GitHub repository: `edidiongetuk1/focassstestt`
4. **For Admin App:**
   - Framework: Next.js
   - Root Directory: `admin-app`
   - Environment Variables:
     ```
     NEXT_PUBLIC_API_URL=https://admin-app.vercel.app/api
     SECRET_KEY=your-secret-key
     DATABASE_URL=your-postgres-url
     ```
5. Click Deploy
6. Repeat for User App with `user-app` directory

---

## 🐘 PostgreSQL Commands

### Create Database
```bash
createdb focosa
```

### Connect to Database
```bash
psql postgresql://user:password@localhost:5432/focosa
```

### Initialize Schema
```bash
psql postgresql://user:password@localhost:5432/focosa < scripts/init-db.sql
```

### Backup Database
```bash
pg_dump postgresql://user:password@localhost:5432/focosa > backup.sql
```

### Restore Database
```bash
psql postgresql://user:password@localhost:5432/focosa < backup.sql
```

### List Tables
```bash
psql postgresql://user:password@localhost:5432/focosa -c "\dt"
```

### View Users Table
```bash
psql postgresql://user:password@localhost:5432/focosa -c "SELECT id, full_name, email, role FROM users;"
```

---

## 🔧 Development Commands

### Format Code
```bash
# Admin App
cd admin-app
npm run lint

# User App
cd user-app
npm run lint
```

### Build & Analyze
```bash
# Admin App
cd admin-app
npm run build
npm start

# User App
cd user-app
npm run build
npm start
```

### Clean Cache
```bash
# Admin App
cd admin-app
rm -rf .next node_modules package-lock.json
npm install

# User App
cd user-app
rm -rf .next node_modules package-lock.json
npm install
```

---

## 🌐 Environment Variables Reference

### Admin App Environment
```
# Local Development
NEXT_PUBLIC_API_URL=http://localhost:3000/api
SECRET_KEY=dev-secret-key
DATABASE_URL=postgresql://user:pass@localhost:5432/focosa

# Production (Vercel)
NEXT_PUBLIC_API_URL=https://admin-app.vercel.app/api
SECRET_KEY=production-secret-key-32-chars
DATABASE_URL=postgresql://user:pass@vercel-postgres-host:5432/focosa
```

### User App Environment
```
# Local Development
NEXT_PUBLIC_API_URL=http://localhost:3001/api
SECRET_KEY=dev-secret-key
DATABASE_URL=postgresql://user:pass@localhost:5432/focosa

# Production (Vercel)
NEXT_PUBLIC_API_URL=https://app.vercel.app/api
SECRET_KEY=production-secret-key-32-chars
DATABASE_URL=postgresql://user:pass@vercel-postgres-host:5432/focosa
```

---

## 🔍 Testing Commands

### Test Admin Login
```bash
curl -X PUT http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@focosa.edu.ng","password":"admin123"}'
```

### Test User Registration
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "full_name":"Test Student",
    "email":"test@example.com",
    "password":"password123",
    "matric_number":"CSC/2022/001",
    "department":"Computer Science",
    "level":"300L"
  }'
```

### Test API Health
```bash
curl http://localhost:3000/api/health
curl http://localhost:3001/api/health
```

---

## 📊 Git Commands

### Stage Changes
```bash
git add .
git commit -m "Convert Python to JavaScript/Next.js"
```

### Push to GitHub
```bash
git push origin main
```

### Create Feature Branch
```bash
git checkout -b feature/new-feature
git add .
git commit -m "Add new feature"
git push origin feature/new-feature
```

### View Git Status
```bash
git status
git log --oneline -10
```

---

## 🚨 Troubleshooting Commands

### Check Node Version
```bash
node --version  # Should be 18+
npm --version   # Should be 8+
```

### Check Port Usage
```bash
# Find process using port 3000
lsof -i :3000

# Find process using port 3001
lsof -i :3001

# Kill process on port 3000
kill -9 $(lsof -t -i :3000)
```

### Check Database Connection
```bash
psql postgresql://user:password@localhost:5432/focosa -c "SELECT 1"
```

### View Application Logs
```bash
# Admin App
cd admin-app
npm run dev 2>&1 | tee admin.log

# User App
cd user-app
npm run dev 2>&1 | tee user.log
```

### Clear Next.js Cache
```bash
# Admin
cd admin-app
rm -rf .next

# User
cd user-app
rm -rf .next
```

---

## 📦 Package Management

### Update All Dependencies
```bash
# Admin
cd admin-app
npm update
npm audit fix

# User
cd user-app
npm update
npm audit fix
```

### Add New Package
```bash
# Admin
cd admin-app
npm install package-name

# User
cd user-app
npm install package-name
```

### Remove Package
```bash
# Admin
cd admin-app
npm uninstall package-name

# User
cd user-app
npm uninstall package-name
```

---

## 🔄 GitHub Actions (Optional)

### Add GitHub Actions Workflow
```bash
mkdir -p .github/workflows
cat > .github/workflows/deploy.yml << 'EOF'
name: Deploy to Vercel

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy Admin
        run: cd admin-app && npm install && vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
      - name: Deploy User
        run: cd user-app && npm install && vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
EOF
```

---

## 🎯 Quick Checklist

```bash
# 1. Install dependencies
cd admin-app && npm install && cd ..
cd user-app && npm install && cd ..

# 2. Setup environment
echo "NEXT_PUBLIC_API_URL=http://localhost:3000/api" > admin-app/.env.local
echo "SECRET_KEY=dev-key" >> admin-app/.env.local
echo "DATABASE_URL=postgresql://..." >> admin-app/.env.local

echo "NEXT_PUBLIC_API_URL=http://localhost:3001/api" > user-app/.env.local
echo "SECRET_KEY=dev-key" >> user-app/.env.local
echo "DATABASE_URL=postgresql://..." >> user-app/.env.local

# 3. Initialize database
psql postgresql://... < scripts/init-db.sql

# 4. Run apps
cd admin-app && npm run dev &
cd ../user-app && npm run dev &

# 5. Test
curl -X PUT http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@focosa.edu.ng","password":"admin123"}'

# 6. Deploy
cd admin-app && vercel --prod
cd ../user-app && vercel --prod
```

---

**Pro Tip:** Save these commands in a script file for easy reference:
```bash
# Save to setup.sh
# chmod +x setup.sh
# ./setup.sh
```

**Last Updated:** April 2026
