# Manish Singh Kushwah - Full Stack Developer Portfolio & CMS

A production-ready, dynamic personal portfolio website and Administrative Content Management System (CMS) engineered for a Full Stack MERN Developer. Built with a clean, modern, Stripe/Linear/Vercel-inspired light theme aesthetic, robust Express.js REST APIs, MongoDB Atlas persistence, secure HTTP-only cookie JWT authentication, and a responsive React (Vite) frontend.

---

## Architecture Overview

```
                                      +------------------------------------+
                                      |         React 18 + Vite UI         |
                                      |  (Bootstrap 5, Framer Motion)      |
                                      +-----------------+------------------+
                                                        |
                                                RESTful JSON / Cookies
                                                        |
                                      +-----------------v------------------+
                                      |         Express.js Server          |
                                      |   Helmet, CORS, Rate Limit, Auth   |
                                      +-----------------+------------------+
                                                        |
                                   +--------------------+--------------------+
                                   |                                         |
                     +-------------v-------------+             +-------------v-------------+
                     |    MongoDB Atlas ODM      |             |   Nodemailer / Multer     |
                     |  (Mongoose Schema Models) |             |  (Uploads & Notifications)|
                     +---------------------------+             +---------------------------+
```

---

## 1. Technology Stack

### Frontend
- **React.js 18** with **Vite**
- **JavaScript ES6+**
- **React Router DOM v7** (Nested layouts, protected routes, URL state)
- **Bootstrap 5** & **React-Bootstrap**
- **Axios** (Configured with credentials, interceptors, and automated redirect handling)
- **React Icons** (Feather, Simple Icons, and VS Code sets)
- **Framer Motion** (Subtle micro-animations and smooth section transitions)
- **Google Fonts** (Plus Jakarta Sans, Inter, Fira Code)

### Backend
- **Node.js** (v18+) & **Express.js** (ES Modules)
- **MongoDB Atlas** via **Mongoose ODM**
- **JWT (JSON Web Token)** authentication stored in **Secure HTTP-Only Cookies**
- **bcryptjs** for 10-round salted password hashing
- **Multer** for image and PDF resume uploads
- **Nodemailer** for email alerts on contact form submissions
- **Helmet** for HTTP security headers
- **CORS** configured for cross-origin credentials
- **express-rate-limit** for brute-force protection on auth and spam protection on contact endpoints

---

## 2. Design & Branding System

- **Primary Color:** `#2563EB` (Electric Blue)
- **Navy Accent:** `#0F172A` (Deep Slate / Navy)
- **Background:** `#F8FAFC` (Clean Off-White / Light Canvas)
- **Cards:** White cards with `#E2E8F0` borders, subtle elevations, and hover transitions
- **Typography:** `Plus Jakarta Sans` for bold headings, `Inter` for prose, `Fira Code` for technology badges
- **Aesthetic:** Minimalist, high-conversion developer presentation suitable for tech recruiters and engineering hiring managers.

---

## 3. Project Structure

```
manish-portfolio/
├── package.json                   # Root orchestrator scripts
├── README.md                      # Comprehensive documentation
├── client/                        # React + Vite Frontend Application
│   ├── index.html                 # Main HTML template with Google Fonts
│   ├── vite.config.js             # Vite configuration with API reverse proxy
│   ├── package.json               # Frontend dependencies & scripts
│   ├── .env.example               # Frontend environment variables template
│   ├── public/
│   │   ├── favicon.svg            # Custom SVG monogram favicon
│   │   └── Manish_Singh_Kushwah_Resume.pdf # Downloadable resume file
│   └── src/
│       ├── main.jsx               # React entry point with providers
│       ├── App.jsx                # Router definition (Public & Protected routes)
│       ├── index.css              # Custom styling, design tokens, responsive rules
│       ├── admin/                 # Admin Dashboard Pages
│       │   ├── Login.jsx          # Admin authentication with error states
│       │   ├── Dashboard.jsx      # Aggregated metrics & recent activities
│       │   ├── ManageProfile.jsx  # Profile bio, photo, resume, social coordinates
│       │   ├── ManageProjects.jsx # Project CRUD with thumbnail upload
│       │   ├── ManageSkills.jsx   # Skills categorization & proficiency CRUD
│       │   ├── ManageExperience.jsx # Work history & education timeline CRUD
│       │   ├── ManageMessages.jsx # Contact inquiries viewer & status toggles
│       │   └── ManageSettings.jsx # Website SEO metadata & site configuration
│       ├── components/            # Reusable UI Components
│       │   ├── Navbar.jsx         # Public navigation with backdrop blur
│       │   ├── Footer.jsx         # Responsive footer with social links & status
│       │   ├── HeroSection.jsx    # Hero banner with profile photo & call-to-actions
│       │   ├── AboutSection.jsx   # Background statement & statistics cards
│       │   ├── SkillsSection.jsx  # Categorized technology progress bars
│       │   ├── ProjectsSection.jsx # Selected work with category filter
│       │   ├── ExperienceSection.jsx # Dual-track career & education timeline
│       │   ├── ContactSection.jsx # Validated contact form with MongoDB persistence
│       │   ├── ProjectCard.jsx    # Responsive project showcase card
│       │   ├── SkillCard.jsx      # Individual skill proficiency card
│       │   ├── LoadingSkeleton.jsx # Skeleton placeholders during async fetches
│       │   ├── ConfirmModal.jsx   # Deletion confirmation modal
│       │   ├── ToastNotification.jsx # Feedback toast popups
│       │   ├── AdminNavbar.jsx    # Topbar with profile dropdown & unread badge
│       │   └── AdminSidebar.jsx   # Collapsible sidebar with active indicators
│       ├── context/
│       │   └── AuthContext.jsx    # Admin session provider & login/logout state
│       ├── layouts/
│       │   ├── PublicLayout.jsx   # Wrapper for public visitor routes
│       │   └── AdminLayout.jsx    # Protected administrative studio layout
│       ├── pages/
│       │   ├── Home.jsx           # Single-page assembled portfolio
│       │   ├── About.jsx          # Dedicated in-depth About Me page
│       │   ├── Projects.jsx       # Searchable & filterable project catalog
│       │   ├── ProjectDetail.jsx  # Comprehensive project case study page
│       │   ├── Contact.jsx        # Dedicated contact page
│       │   └── NotFound.jsx       # Clean 404 handler
│       ├── routes/
│       │   └── ProtectedRoute.jsx # Route guard verifying admin authentication
│       ├── services/
│       │   └── api.js             # Centralized Axios API client with interceptors
│       └── utils/
│           └── iconHelper.jsx     # Dynamic React Icons resolver
│
└── server/                        # Express.js REST API Backend
    ├── server.js                  # Server entry point & DB initialization
    ├── app.js                     # Express app configuration, security & routes
    ├── package.json               # Backend dependencies & scripts
    ├── .env.example               # Backend environment variables template
    ├── config/
    │   └── db.js                  # MongoDB Atlas Mongoose connection setup
    ├── controllers/
    │   ├── authController.js      # JWT generation, cookie handling, login, logout
    │   ├── profileController.js   # Profile retrieval & multi-field updates
    │   ├── projectController.js   # Project CRUD & image processing
    │   ├── skillController.js     # Skill CRUD & categorization
    │   ├── experienceController.js # Experience & education CRUD
    │   ├── messageController.js   # Inquiry creation & admin inbox management
    │   ├── dashboardController.js # Aggregated MongoDB statistical counts
    │   └── settingsController.js  # Global site settings & SEO configuration
    ├── middleware/
    │   ├── authMiddleware.js      # JWT cookie verification & admin hydration
    │   ├── errorMiddleware.js     # Global error & 404 handler
    │   └── uploadMiddleware.js    # Multer configuration for image & PDF uploads
    ├── models/
    │   ├── Admin.js               # Admin schema with bcrypt password hashing
    │   ├── Profile.js             # Developer profile, bio & statistics schema
    │   ├── Project.js             # Project schema with auto-slug generation
    │   ├── Skill.js               # Technical skill schema
    │   ├── Experience.js          # Experience & education schema
    │   ├── Message.js             # Contact message schema with read/unread flags
    │   └── SiteSettings.js        # Global site metadata schema
    ├── routes/
    │   ├── authRoutes.js          # /api/auth
    │   ├── profileRoutes.js       # /api/profile
    │   ├── projectRoutes.js       # /api/projects
    │   ├── skillRoutes.js         # /api/skills
    │   ├── experienceRoutes.js    # /api/experience
    │   ├── messageRoutes.js       # /api/messages
    │   ├── dashboardRoutes.js     # /api/dashboard
    │   └── settingsRoutes.js      # /api/settings
    ├── uploads/                   # Uploaded static files served via /uploads
    └── utils/
        ├── seeder.js              # Database seed script with full initial data
        └── sendEmail.js           # Nodemailer notification dispatcher
```

---

## 4. API Endpoints Reference

### Authentication
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/login` | Public (Rate-limited) | Authenticates admin, sets HTTP-only JWT cookie |
| `POST` | `/api/auth/logout` | Public | Clears authentication cookie |
| `GET` | `/api/auth/me` | Protected (Admin) | Returns current authenticated admin record |
| `PUT` | `/api/auth/password` | Protected (Admin) | Updates admin password |

### Profile
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/profile` | Public | Retrieves portfolio profile details |
| `PUT` | `/api/profile` | Protected (Admin) | Updates profile details, avatar, and resume file |

### Projects
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/projects` | Public | Fetches published projects (supports `?category`, `?search`, `?featured`, `?all=true`) |
| `GET` | `/api/projects/:id` | Public | Retrieves single project by MongoDB ID or slug |
| `POST` | `/api/projects` | Protected (Admin) | Creates new project with uploaded thumbnail |
| `PUT` | `/api/projects/:id` | Protected (Admin) | Updates existing project |
| `DELETE` | `/api/projects/:id` | Protected (Admin) | Deletes project permanently |

### Skills
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/skills` | Public | Retrieves all skills (includes category-grouped payload) |
| `POST` | `/api/skills` | Protected (Admin) | Adds a new skill |
| `PUT` | `/api/skills/:id` | Protected (Admin) | Updates a skill |
| `DELETE` | `/api/skills/:id` | Protected (Admin) | Removes a skill |

### Experience & Education
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/experience` | Public | Returns timeline entries (supports `?type`, `?all=true`) |
| `POST` | `/api/experience` | Protected (Admin) | Adds a new experience or education entry |
| `PUT` | `/api/experience/:id` | Protected (Admin) | Updates an entry |
| `DELETE` | `/api/experience/:id` | Protected (Admin) | Deletes an entry |

### Contact Messages
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/messages` | Public (Rate-limited) | Submits contact inquiry, writes to DB, sends email notification |
| `GET` | `/api/messages` | Protected (Admin) | Retrieves paginated messages with search & status filters |
| `GET` | `/api/messages/:id` | Protected (Admin) | Retrieves full message details, marks as read |
| `PATCH` | `/api/messages/:id` | Protected (Admin) | Toggles read/unread status |
| `DELETE` | `/api/messages/:id` | Protected (Admin) | Deletes message |

### Dashboard & Settings
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/dashboard/stats` | Protected (Admin) | Returns real MongoDB aggregated statistical counts |
| `GET` | `/api/settings` | Public | Returns site metadata, title, and social links |
| `PUT` | `/api/settings` | Protected (Admin) | Updates site configuration and SEO metadata |

---

## 5. Local Setup and Installation

### Prerequisites
- **Node.js** (v18.0.0 or higher recommended)
- **npm** (v9+ or 10+)
- **MongoDB Atlas** account (or local MongoDB community server running on `mongodb://127.0.0.1:27017`)

---

### Step 1: Clone or Navigate to the Workspace
```bash
cd manish-portfolio
```

### Step 2: Configure Environment Variables

#### Backend Configuration:
Create or edit `server/.env`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/manish_portfolio?retryWrites=true&w=majority
JWT_SECRET=super_secret_jwt_key_portfolio_manish_2026_secure
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173

# Optional: Nodemailer Email Notifications (Logs fallback if omitted)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-google-app-password
SMTP_FROM_EMAIL=your-email@gmail.com
CONTACT_RECEIVER_EMAIL=manishsinghkushwah@example.com

# Initial Admin Seed Credentials
ADMIN_NAME="Manish Singh Kushwah"
ADMIN_EMAIL="admin@manishportfolio.dev"
ADMIN_PASSWORD="AdminPassword@2026"
```

#### Frontend Configuration:
Create or verify `client/.env`:
```env
# In development, Vite's reverse proxy routes /api to http://localhost:5000
VITE_API_URL=/api
```

---

### Step 3: Seed the Database

Run the database seeder to populate realistic portfolio records, project case studies, categorized skills, verified experience/education, and create the initial admin account:

```bash
cd server
npm run seed
```

Output:
```
MongoDB Connected: cluster0.mongodb.net
Clearing existing portfolio records...
Admin account created: admin@manishportfolio.dev (Password: AdminPassword@2026)
Profile created
Seeded 18 skills
Seeded 4 projects
Seeded 3 experience/education entries
SiteSettings created
Sample contact message created
Database seeded successfully!
```

---

### Step 4: Run the Application

In two separate terminal windows:

#### Terminal 1 — Start Backend Server:
```bash
cd server
npm run dev
```
Server runs at `http://localhost:5000` (API base: `http://localhost:5000/api`).

#### Terminal 2 — Start Frontend Application:
```bash
cd client
npm run dev
```
Client runs at `http://localhost:5173`.

---

## 6. Accessing Portals

| Portal | URL | Credentials |
|---|---|---|
| **Public Portfolio** | `http://localhost:5173` | Publicly accessible to recruiters and visitors |
| **Admin Login** | `http://localhost:5173/admin/login` | Email: `admin@manishportfolio.dev`<br>Password: `AdminPassword@2026` |
| **Admin Dashboard** | `http://localhost:5173/admin/dashboard` | Accessible only when authenticated |

---

## 7. Security Features Implemented

1. **HTTP-Only Cookies:** JWT tokens are stored in secure HTTP-only cookies (`req.cookies.jwt`), preventing cross-site scripting (XSS) token extraction.
2. **Password Hashing:** Passwords are never stored in plain text; salted with 10 rounds using `bcryptjs`.
3. **Protected Admin Gateways:** All administrative write and query operations require valid token authentication via `protect` middleware.
4. **Brute Force Rate Limiting:**
   - Auth endpoint (`/api/auth/login`) is constrained to 10 attempts per 15 minutes.
   - Contact form (`/api/messages`) is constrained to 10 submissions per 15 minutes per IP.
5. **Helmet Security Headers:** Restricts cross-origin resource access and mitigates clickjacking.
6. **CORS Safe Whitelisting:** Configured explicitly with origin credentials support.
7. **Strict File Upload Validation:** Multer verifies MIME types and file extensions (JPG, PNG, WEBP, SVG, PDF) and enforces a 10MB limit.

---

## 8. Production Deployment

### Frontend (e.g., Vercel / Netlify):
```bash
cd client
npm run build
```
Deploy the generated `dist/` directory. Set `VITE_API_URL` to your live backend domain (e.g., `https://api.manishportfolio.dev/api`).

### Backend (e.g., Render / Railway / AWS):
Deploy the `server/` directory.
Set `NODE_ENV=production`, `CLIENT_URL=https://manishportfolio.dev`, and `MONGO_URI` to your production MongoDB Atlas cluster.
Run `npm start`.
