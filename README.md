# 🏥 MediCarePro - Modern Healthcare Dashboard

A beautiful, production-ready Next.js patient management system with SQL backend.

## 🚀 Quick Start
```bash
cd healthcare-pro
npm install
npx prisma generate
npx prisma db push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## ✨ Features
- 🎨 Beautiful glassmorphism UI with Tailwind CSS
- 📱 Fully responsive (Mobile → Desktop)
- 🔄 Full CRUD with Modal Forms & Live Search
- 🛡️ Type-safe Prisma ORM + SQLite
- 🌐 Multi-page routing (Home, Dashboard, About, Contact)
- ⚡ Next.js 14 App Router

## 🗄️ Database
Uses SQLite by default for instant local setup. Switch to PostgreSQL by changing `DATABASE_URL` in `.env` and running `npx prisma db push`.

## 📦 Structure
```
/src
  /app          # Pages & API Routes
  /components   # Reusable UI
  /lib          # Prisma client
```

Built with ❤️ for modern healthcare workflows.
