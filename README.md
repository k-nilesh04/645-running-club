# 645 Run Club

A full-stack platform built for 645 Run Club, a Sunday running community that meets at Dwarka Sector 19B Park at 6:15 AM. The project brings the club's public website, run registration, membership workflows, and administration tools together in one place.

[Live website](https://645-running-club.vercel.app) · [Instagram](https://instagram.com/645_runclub)

## Overview

645 Run Club is designed to make community running easier to discover, join, and manage. The platform combines a public-facing club experience with authenticated member features and protected administration tools.

### Platform features

- Responsive public website with club information, run details, FAQs, location information, and contact links
- Account registration, email verification, sign-in, and profile management
- Weekly run discovery, registration, and personal registration history
- Membership and payment workflows
- Administrator dashboard for managing runs, attendance, members, and club knowledge
- Club chatbot backed by administrator-managed knowledge entries
- Secure first-party session cookies, sign-in throttling, account lockouts, OTP limits, and CSRF protections

### Website experience

- Light mode is the default on every fresh visit; visitors can switch themes during their session
- Readable page headings with a less condensed type treatment and more comfortable line spacing
- Clearer run-distance labels with distinct number and unit styling
- Compact, continuously moving photo galleries on the Home and Our Story pages
- Gallery lanes move in alternating directions, pause on hover or keyboard focus, and respect reduced-motion preferences
- Responsive layouts and image sizing across desktop and mobile screens
- A dedicated membership page describing the club's membership experience and available benefits
- The former public Members directory route redirects to the Home page

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18, Vite, React Router, Tailwind CSS, Axios |
| Backend | Node.js, Express 5, MongoDB, Mongoose |
| Authentication | JWT, HTTP-only cookies, bcryptjs, email verification |
| Email | Brevo, Resend, or Gmail SMTP |
| Payments | Razorpay |
| Deployment | Vercel (frontend) and Render (backend) |

## Project Structure

    645-running-club/
    ├── frontend/                 # React + Vite client
    │   ├── src/
    │   │   ├── api/              # Axios client and API functions
    │   │   ├── components/       # Shared UI, auth, chatbot, navigation
    │   │   └── pages/            # Public, member, and admin pages
    │   └── vercel.json           # First-party /api proxy for production
    │
    ├── backend/                  # Express API
    │   ├── controller/           # Route handlers
    │   ├── middlewares/          # Auth, rate limiting, CSRF guards
    │   ├── models/               # MongoDB schemas
    │   ├── route/                # API routes
    │   ├── services/             # Chatbot services
    │   └── utils/                # Database, email, and auth helpers
    │
    └── README.md

## Local Development

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB database or MongoDB Atlas connection string
- An email provider for account verification

### 1. Clone and install

    git clone https://github.com/k-nilesh04/645-running-club.git
    cd 645-running-club

    npm install
    cd backend && npm install
    cd ../frontend && npm install

### 2. Configure environment variables

Create the backend environment file:

    cp backend/.env.example backend/.env

Create the frontend environment file:

    cp frontend/.env.example frontend/.env

For local development, set the frontend API URL:

    VITE_API_BASE_URL=http://localhost:5000/api

### 3. Start the application

From the repository root:

    npm start

Or run the services separately.

Backend:

    cd backend
    npm run dev

Frontend:

    cd frontend
    npm run dev

The Vite application runs on http://localhost:5173 by default and the API runs on http://localhost:5000.

## Environment Variables

### Backend

Never commit real credentials. Configure these values in backend/.env locally and in Render for production.

    PORT=5000
    NODE_ENV=development
    MONGO_URI=mongodb://127.0.0.1:27017/645-run-club

    # Use a long random value in every environment.
    JWT_SECRET=replace-with-a-long-random-secret
    JWT_EXPIRES_IN=7d

    # Exact allowed frontend origin(s), comma-separated when needed.
    FRONTEND_ORIGIN=http://localhost:5173
    TRUST_PROXY_HOPS=0

### Email verification

Brevo is supported for verification emails. Set a verified sender address in your Brevo account.

    EMAIL_FROM=645 Run Club <verified-sender@yourdomain.com>
    BREVO_API_KEY=your_brevo_api_key

Resend is preferred when RESEND_API_KEY is configured. Gmail SMTP can be used as a fallback with EMAIL_USER and an app password.

### Optional services

Chatbot:

    GEMINI_API_KEY=
    GEMINI_MODEL=gemini-2.5-flash
    CHAT_MAX_MESSAGE_LENGTH=1000
    CHAT_RATE_LIMIT_MAX=20
    CHAT_RATE_LIMIT_WINDOW_MS=60000

Payments:

Configure the Razorpay values required by your payment provider setup.

### Frontend

    # Local development
    VITE_API_BASE_URL=http://localhost:5000/api

    # Optional public Razorpay key
    VITE_RAZORPAY_KEY=

## Deployment

### Backend on Render

1. Create a Render Web Service from this repository.
2. Set the service root directory to backend.
3. Use npm install as the build command and npm start as the start command.
4. Add the backend environment variables.
5. Set NODE_ENV=production.
6. Set FRONTEND_ORIGIN to the exact Vercel site URL, without a trailing slash.
7. Set TRUST_PROXY_HOPS=1 when the service is behind Render's proxy.

### Frontend on Vercel

1. Import the repository and use frontend as the root directory.
2. Set the production environment variable:

       VITE_API_BASE_URL=/api

3. Deploy the frontend.

The included frontend/vercel.json forwards /api/* requests to the Render API. The browser therefore communicates with the Vercel domain, allowing secure session cookies to remain first-party. Do not set the production frontend URL directly to the Render API.

## Security Model

- Passwords are hashed with bcrypt before storage.
- Authentication uses signed JWTs held in HTTP-only, secure cookies.
- The frontend does not store JWTs in browser storage.
- Sign-in and verification routes are rate limited.
- Repeated incorrect password attempts temporarily lock the account.
- Verification codes expire, have resend cooldowns, and have limited attempts.
- Protected routes validate the token signature, issuer, audience, and current user record.
- Production API writes require an application request header to reduce CSRF risk.
- CORS permits only configured frontend origins.

## API Areas

| Area | Purpose |
| --- | --- |
| /api/user | Sign-up, sign-in, sign-out, and profile |
| /api/verification | Email verification codes |
| /api/runs | Run discovery and registration |
| /api/payment | Membership and payment workflows |
| /api/admin | Protected administration operations |
| /api/chat | Run Club chatbot and knowledge management |
| /api/health | Service health check |

## Testing

Run backend tests with:

    cd backend
    npm test

Run the frontend production build with:

    cd frontend
    npm run build

## Contributing

1. Create a branch from main.
2. Make a focused change with clear commit messages.
3. Run the relevant tests and build checks.
4. Open a pull request with a concise description of the change.

## License

This project is private to 645 Run Club unless the repository owner specifies otherwise.
