# SkillCircle — Admission Portal

A production-grade EdTech admission management dashboard built with React, Redux Toolkit, and Tailwind CSS.

## 🎨 Tech Stack

- **Framework**: React 18 + Vite
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **Styling**: Tailwind CSS (custom SkillCircle theme)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Color Scheme**: SkillCircle Blue (#1A3C8F) + Yellow (#F5C518)

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 🔐 Login Credentials

| Role       | Email                    | Password   |
|------------|--------------------------|------------|
| Admin      | admin@skillcircle.in     | admin123   |
| Counsellor | rahul@skillcircle.in     | rahul123   |
| Counsellor | sneha@skillcircle.in     | sneha123   |

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/
│   │   └── LoginPage.jsx          # Role-based login with quick-login pills
│   ├── dashboard/
│   │   ├── Dashboard.jsx          # Overview with stats, charts, recent admissions
│   │   └── Analytics.jsx          # Admin-only analytics (Admin only)
│   ├── admission/
│   │   ├── NewAdmission.jsx       # 5-step wizard for student onboarding
│   │   └── Admissions.jsx         # Full table with search/sort/filter
│   ├── courses/
│   │   └── Courses.jsx            # Course catalog with modal details
│   └── shared/
│       ├── Layout.jsx             # App shell with topbar
│       └── Sidebar.jsx            # Collapsible sidebar nav
├── data/
│   └── index.js                   # Courses, mock users, cities, etc.
├── store/
│   └── index.js                   # Redux store (auth + admissions)
├── App.jsx                        # Routes + protected route guard
├── main.jsx                       # Entry point
└── index.css                      # Global styles + Tailwind layers
```

## ✨ Features

### 🔑 Authentication
- Login screen with animated background
- Role-based access (Admin / Counsellor)
- Quick-login pills for demo
- Protected routes (Analytics = Admin only)

### 📊 Dashboard
- Live stats: admissions, revenue, active/pending counts
- Area chart: monthly admission trends
- Pie chart: course mix
- Bar chart: lead sources
- Recent admissions quick-view

### 🎓 New Admission (5-Step Wizard)
1. **Student Info** — Name, phone, email, city, date
2. **Course & Batch** — Visual course selector, batch mode, counsellor auto-fill
3. **Payment** — Fee, registration, payment mode, status
4. **Documents** — Aadhaar, reference, affiliate, file upload simulation
5. **Review** — Full summary before confirmation

### 📋 Admissions List
- Real-time search across name, phone, course, ID
- Filter by status and city
- Sortable columns
- Inline detail panel on row click
- Delete (Admin only)
- Counsellor view filters to own records

### 📚 Course Catalog
- 8 courses across 6 domains
- Search + category filter + sort
- Rich course cards with tools, stats, highlights
- Modal detail view with full course info

### 📈 Analytics (Admin Only)
- Conversion rate, avg fee, top city KPIs
- City-wise admissions bar chart
- Revenue by lead source
- Payment mode pie chart
- Counsellor performance chart

## 🚢 Deployment

Deploy to Vercel (recommended):
```bash
npm install -g vercel
vercel --prod
```

Or Netlify:
```bash
npm run build
# Upload the dist/ folder to Netlify
```

## 📋 Capstone Requirements Coverage

| Requirement | Status |
|---|---|
| React (Vite) + ES6+ | ✅ |
| Redux Toolkit | ✅ |
| React Router + Protected Routes | ✅ |
| API Integration ready (Axios installed) | ✅ |
| Tailwind CSS | ✅ |
| Lazy loading ready | ✅ |
| Search + Filter + Sort | ✅ |
| CRUD Operations | ✅ |
| Dashboard with Charts | ✅ |
| Multi-step Forms with Validation | ✅ |
| Authentication + Role-based Access | ✅ |
| Error Handling | ✅ |
| Deployment-ready | ✅ |

---

Built for **SkillCircle EdTech** — Empowering Every Student Journey 🎓
