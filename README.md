# CyberTrack – Security Incident Management System

CyberTrack is a full-stack, production-grade **Security Incident Management System** built on the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). It enables organizations to report cybersecurity threats, attach forensic evidence, track investigation lifecycles, and monitor real-time Security Operations Center (SOC) analytics.

---

## Project Overview

CyberTrack streamlines security incident response by replacing scattered emails and spreadsheets with a centralized, role-based command platform:

- **Structured Threat Intake**: Users report incidents with category, severity, affected system, date, and evidence attachments.
- **Unique Tracking IDs**: Every report automatically receives a sequential identifier (`CYB-YYYY-XXXX`) for end-to-end tracking.
- **Immutable Audit Trail**: Every status transition, severity escalation, investigator assignment, and note is logged in `InvestigationLog`.
- **Live SOC Analytics**: Interactive Recharts dashboards powered by real-time MongoDB aggregation pipelines.

---

## User Roles

1. **User / Security Reporter**
   - Register and authenticate securely via JWT.
   - Submit cybersecurity incident reports with evidence files.
   - Track personal incidents, view investigation updates, and manage profile settings.
   - Strictly isolated access: reporters can only view their own incidents.

2. **Administrator / Security Investigator (SOC)**
   - Access the SOC Administrator Dashboard with enterprise KPIs.
   - Search, filter (category, severity, status), and sort all reported incidents.
   - Assign incidents to investigators, update severity/status, add investigation notes, and record resolution remarks.
   - View interactive Recharts analytics and manage user accounts/roles.

---

## Features

- **Modern Dark Cybersecurity UI**: Navy/black theme (`#050A15`) with cyan/blue accents, responsive sidebar navigation, and toast notifications.
- **Complete Authentication & RBAC**: JWT authentication, `bcryptjs` password hashing, protected frontend routes, and backend role authorization.
- **9 Incident Categories**: Phishing Attack, Malware Attack, Ransomware, Data Breach, Unauthorized Access, Password Compromise, DDoS Attack, Social Engineering, Other.
- **4 Severity Levels**: Low, Medium, High, Critical.
- **6 Workflow Statuses**: Submitted, Under Review, Investigating, Escalated, Resolved, Closed.
- **Evidence Upload**: Multer-powered multi-file upload with extension allowlisting and 5MB per-file size limits.
- **Real-Time Analytics**: Incidents by severity, category, monthly trend, status distribution, and resolved vs. unresolved ratio.

---

## Technology Stack

### Frontend
- **React 18** + **Vite**
- **Tailwind CSS v4**
- **React Router DOM v7**
- **Axios** (with JWT interceptors)
- **Recharts** (interactive analytics)
- **Lucide React** (icons)
- **React Hot Toast** (notifications)

### Backend
- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose**
- **JSON Web Tokens (JWT)** + **bcryptjs**
- **Multer** (evidence file uploads)
- **Helmet**, **CORS**, **Express Rate Limit**, **dotenv**

---

## Application Screenshots

### 1. Homepage (Landing Page)
![CyberTrack Homepage](docs/screenshots/homepage.png)

### 2. About Page
![CyberTrack About Page](docs/screenshots/about.png)

### 3. Login Portal
![CyberTrack Login](docs/screenshots/login.png)

### 4. User Registration
![CyberTrack Register](docs/screenshots/register.png)

### 5. User Security Reporter Dashboard
![User Dashboard](docs/screenshots/user-dashboard.png)

### 6. Report Cybersecurity Incident
![Report Incident](docs/screenshots/report-incident.png)

### 7. My Incidents Tracking
![My Incidents](docs/screenshots/my-incidents.png)

### 8. Incident Details & Investigation Timeline
![Incident Details](docs/screenshots/incident-details.png)

### 9. Admin SOC Dashboard
![Admin Dashboard](docs/screenshots/admin-dashboard.png)

### 10. Manage Incidents (Admin)
![Manage Incidents](docs/screenshots/manage-incidents.png)

### 11. Incident Analytics (Recharts)
![Incident Analytics](docs/screenshots/incident-analytics.png)

### 12. User Management (Admin)
![User Management](docs/screenshots/user-management.png)

---

## Folder Structure

```text
CyberTrack/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── analyticsController.js
│   │   ├── authController.js
│   │   ├── incidentController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── uploadMiddleware.js
│   ├── models/
│   │   ├── Incident.js
│   │   ├── InvestigationLog.js
│   │   └── User.js
│   ├── routes/
│   │   ├── analyticsRoutes.js
│   │   ├── authRoutes.js
│   │   ├── incidentRoutes.js
│   │   └── userRoutes.js
│   ├── uploads/
│   ├── utils/
│   │   ├── generateIncidentId.js
│   │   ├── generateToken.js
│   │   └── seed.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── docs/
│   └── screenshots/
├── .env.example
├── .gitignore
└── README.md
```

---

## Installation & Setup

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (running locally on `127.0.0.1:27017` or MongoDB Atlas URI)

### 1. Clone the Repository
```bash
git clone https://github.com/kumarshahial-pixel/CyberTrack.git
cd CyberTrack
```

### 2. Environment Variable Setup
Copy `.env.example` values into `backend/.env`:
```env
PORT=5050
MONGO_URI=mongodb://127.0.0.1:27017/cybertrack
JWT_SECRET=your_super_secure_jwt_secret_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Backend Setup
```bash
cd backend
npm install
node utils/seed.js   # Optional: seeds sample users & incidents
node server.js
```

### 4. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## API Overview

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | API health check |
| `POST` | `/api/auth/register` | Public | Register new security reporter |
| `POST` | `/api/auth/login` | Public | Login user or admin & issue JWT |
| `GET` | `/api/auth/me` | Private | Get current authenticated profile |
| `PUT` | `/api/auth/profile` | Private | Update profile & password |
| `POST` | `/api/incidents` | Private | Report incident (with Multer evidence) |
| `GET` | `/api/incidents/my` | Private | Get logged-in user's incidents & stats |
| `GET` | `/api/incidents` | Admin | Get all incidents with search/filter/sort |
| `GET` | `/api/incidents/:id` | Owner/Admin | Get incident details & audit logs |
| `PUT` | `/api/incidents/:id` | Admin | Update status, severity, assignment, notes |
| `POST` | `/api/incidents/:id/notes` | Admin | Append investigation note |
| `GET` | `/api/analytics` | Admin | Get MongoDB aggregated chart metrics |
| `GET` | `/api/users` | Admin | List all users & incident counts |
| `PUT` | `/api/users/:id` | Admin | Update user role or active status |

---

## Database Models

- **User**: `name`, `email`, `password` (hashed), `role` (`user` | `admin`), `department`, `phone`, `isActive`, `createdAt`
- **Incident**: `incidentId`, `title`, `category`, `description`, `incidentDate`, `affectedSystem`, `severity`, `status`, `evidence`, `reportedBy`, `assignedTo`, `investigationNotes`, `resolutionRemarks`, `createdAt`, `updatedAt`
- **InvestigationLog**: `incidentId`, `action`, `previousValue`, `newValue`, `remarks`, `performedBy`, `timestamp`

---

## Security Features

- **Helmet** HTTP security headers
- **Express Rate Limit** on `/api` and `/api/auth`
- **CORS** origin allowlisting
- **bcryptjs** password hashing (salt rounds: 10)
- **JWT** stateless authentication with role verification
- **Multer** file extension allowlist and 5MB file size cap
- **Strict Ownership Enforcement** on incident retrieval

---

## Future Improvements

- Real-time WebSocket alerts for Critical incidents
- Automated SIEM/Webhook integrations (Slack, Microsoft Teams)
- Two-Factor Authentication (2FA/TOTP)
- PDF incident report export for compliance audits

---

## Developer

**Shahil Kumar**  
Full-Stack MERN Stack Developer  

- GitHub: [https://github.com/kumarshahial-pixel](https://github.com/kumarshahial-pixel)  
- Email: [kumarshahial@gmail.com](mailto:kumarshahial@gmail.com)  
- Mobile: [7482933897](tel:7482933897)  

> *"I am the original developer of this CyberTrack project."*
