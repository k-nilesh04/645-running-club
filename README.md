# 645 Run Club

<p align="center">
  <strong>A digital home for a community built around running.</strong><br />
  Discover runs, connect with the community, manage memberships, and keep club operations organised.
</p>

<p align="center">
  <a href="https://645-running-club.vercel.app" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/Website-Visit%20645%20Run%20Club-111827?style=for-the-badge&amp;logo=vercel&amp;logoColor=white" alt="Visit the 645 Run Club website" />
  </a>
  &nbsp;
  <a href="https://instagram.com/645_runclub" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/Instagram-Follow%20Us-E4405F?style=for-the-badge&amp;logo=instagram&amp;logoColor=white" alt="Follow 645 Run Club on Instagram" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=20232A" alt="React 18" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=flat&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-5-000000?style=flat&logo=express&logoColor=white" alt="Express 5" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=flat&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-Styling-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

---

## About

**645 Run Club** is a full-stack web platform created for a Sunday running community that meets at **Dwarka Sector 19B Park, Delhi, at 6:15 AM**.

The platform brings the club's public website, run discovery and registration, membership workflows, and administration tools into one place. It is designed to make it easier for people to discover the community and for organisers to manage its day-to-day activities.

- **Live application:** [645-running-club.vercel.app](https://645-running-club.vercel.app)
- **Community:** [@645_runclub on Instagram](https://instagram.com/645_runclub)
- **Repository:** [k-nilesh04/645-running-club](https://github.com/k-nilesh04/645-running-club)

## Features

### Community website
- Responsive public website with club information, run details, FAQs, location, and contact links.
- Dedicated membership page describing the club's membership experience and benefits.
- Our Story page and photo galleries.
- Light theme by default, with an option to switch themes.
- Responsive layouts for desktop and mobile screens.
- Gallery motion that pauses on hover or keyboard focus and respects reduced-motion preferences.

### Member experience
- Account registration, email verification, sign-in, and profile management.
- Weekly run discovery and registration.
- Personal registration history.
- Membership and payment workflows.

### Club administration
- Protected administrator dashboard.
- Tools for managing runs, attendance, members, and club knowledge.
- Chatbot supported by administrator-managed knowledge entries.

### Security
- Password hashing with bcrypt.
- Signed JWT authentication using HTTP-only cookies.
- Sign-in and verification rate limits.
- Temporary account lockouts after repeated incorrect password attempts.
- Verification-code expiry, resend cooldowns, and attempt limits.
- Protected-route validation of token signature, issuer, audience, and current user record.
- Configured-origin CORS and request protections for production API writes.

## Technology

| Area | Tools |
| --- | --- |
| Frontend | React 18, Vite, React Router, Tailwind CSS, Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JWT, HTTP-only cookies, bcryptjs, email verification |
| Email | Brevo, Resend, or Gmail SMTP |
| Payments | Razorpay |
| AI chatbot | Gemini API |
| Frontend hosting | Vercel |
| Backend hosting | Render |

## Architecture

The application is organised as two main services:

- **Frontend** — React application built with Vite. It handles the public website, member experience, and admin interface.
- **Backend** — Express API responsible for authentication, database operations, run and membership workflows, payments, and chatbot services.

In production, the Vercel frontend proxies `/api/*` requests to the Render backend. This keeps browser API requests on the frontend's origin and supports first-party session cookies.

## Repository structure

```text
645-running-club/
├── frontend/
│   ├── src/
│   │   ├── api/              # Axios client and API functions
│   │   ├── components/       # Shared UI, auth, chatbot, navigation
│   │   └── pages/            # Public, member, and admin pages
│   └── vercel.json           # Production /api proxy
│
├── backend/
│   ├── controller/           # Request handlers
│   ├── middlewares/          # Authentication and request protections
│   ├── models/               # MongoDB models
│   ├── route/                # API routes
│   ├── services/             # Chatbot services
│   └── utils/                # Database, email, and auth helpers
│
└── README.md
```

## Getting started

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB locally or a MongoDB Atlas connection string
- Credentials for an email provider if you want to test email verification
- Optional service credentials for Gemini and Razorpay features

### 1. Clone the repository

```bash
git clone https://github.com/k-nilesh04/645-running-club.git
cd 645-running-club
```

### 2. Install dependencies

```bash
npm install
cd backend && npm install
cd ../frontend && npm install
```

### 3. Configure environment variables

Create local environment files from the supplied examples:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

For local development, set the frontend API base URL:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Then configure the backend values described below. Keep real credentials in local environment files or your hosting provider's secret settings. **Never commit `.env` files, API keys, database credentials, or private keys.**

### 4. Run the application

Start both services from the repository root:

```bash
npm start
```

Alternatively, run them in separate terminals.

Backend:

```bash
cd backend
npm run dev
```

Frontend:

```bash
cd frontend
npm run dev
```

The Vite development server runs at [http://localhost:5173](http://localhost:5173) by default, and the API runs at [http://localhost:5000](http://localhost:5000).

## Environment configuration

The following are the main backend settings. Check `backend/.env.example` for the complete current list.

### Core backend

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/645-run-club

JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d

FRONTEND_ORIGIN=http://localhost:5173
TRUST_PROXY_HOPS=0
```

Use a unique, high-entropy `JWT_SECRET` in every environment. Do not use the example value in production.

### Email verification

Brevo is supported for verification emails. Configure a verified sender address:

```env
EMAIL_FROM=645 Run Club <verified-sender@yourdomain.com>
BREVO_API_KEY=your_brevo_api_key
```

Resend is preferred when `RESEND_API_KEY` is configured. Gmail SMTP can be used as a fallback with `EMAIL_USER` and an app password.

### Optional chatbot settings

```env
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
CHAT_MAX_MESSAGE_LENGTH=1000
CHAT_RATE_LIMIT_MAX=20
CHAT_RATE_LIMIT_WINDOW_MS=60000
```

### Frontend

```env
# Local development
VITE_API_BASE_URL=http://localhost:5000/api

# Optional public Razorpay key
VITE_RAZORPAY_KEY=
```

Configure the Razorpay credentials required by your payment-provider setup in the backend environment. Never expose secret payment credentials in frontend variables.

## Deployment

### Backend — Render

1. Create a Render Web Service connected to this repository.
2. Set the service root directory to `backend`.
3. Set the build command to `npm install`.
4. Set the start command to `npm start`.
5. Add the required backend environment variables in the Render dashboard.
6. Set `NODE_ENV=production`.
7. Set `FRONTEND_ORIGIN` to the exact deployed Vercel site origin, without a trailing slash.
8. Set `TRUST_PROXY_HOPS=1` when running behind Render's proxy.

### Frontend — Vercel

1. Import the repository into Vercel.
2. Set the project root directory to `frontend`.
3. Set the production environment variable:

   ```env
   VITE_API_BASE_URL=/api
   ```

4. Deploy the project.

The included `frontend/vercel.json` forwards `/api/*` requests to the Render API. Keep the production frontend API base URL as `/api` rather than pointing the browser directly at the Render backend.

## API overview

| Route | Responsibility |
| --- | --- |
| `/api/user` | Sign-up, sign-in, sign-out, and profile |
| `/api/verification` | Email verification codes |
| `/api/runs` | Run discovery and registration |
| `/api/payment` | Membership and payment workflows |
| `/api/admin` | Protected administration operations |
| `/api/chat` | Club chatbot and knowledge management |
| `/api/health` | Service health check |

## Quality checks

Run backend tests:

```bash
cd backend
npm test
```

Build the frontend for production:

```bash
cd frontend
npm run build
```

## Contributing

Contributions, bug reports, and thoughtful suggestions are welcome.

1. Check existing issues or open an issue to discuss a significant change.
2. Create a focused branch from `main`.
3. Keep changes small and include clear commit messages.
4. Run the relevant tests and frontend build.
5. Open a pull request describing the problem, the solution, and how it was tested.

Please do not include secrets, personal data, or real member information in issues, commits, screenshots, or test fixtures.

## License and reuse

No license file is currently included in this repository. The source code is publicly viewable, but public visibility alone does not grant permission to copy, modify, redistribute, or use it. Please contact the repository owner for permission before reusing the code.

---

<p align="center">
  Built for the 645 Run Club community.
</p>
