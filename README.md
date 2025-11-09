CLA 360 Dashboard

A modern, responsive user dashboard for CLA 360 built with Next.js 13, Tailwind CSS, Zod for validation, and Tremor for clean tables and stats. It allows users to log in, view profile and university info, and securely log out.

Features

Secure login with validation using Zod

Dashboard layout displaying:

User profile information

University details

Quick stats (User ID, University ID, Status, Country)

Recent activity placeholder

Logout using API route with Axios

Responsive design for mobile, tablet, and desktop

Clean UI using Tailwind CSS and Tremor components

Session management using sessionStorage

Tech Stack

Frontend: Next.js 13 (app directory, server/client components)

Styling: Tailwind CSS

Validation: Zod

API calls: Axios

UI Components: Tremor React

TypeScript for type safety

Installation

Clone the repository:

git clone <your-repo-url>
cd cla-take-home


Install dependencies:

npm install


Run the development server:

npm run dev


The app will be available at http://localhost:3000
.

Environment Variables

Create a .env.local file at the project root (if required for API credentials):

NEXT_PUBLIC_API_URL=https://api.clacredentials.com

Folder Structure
cla-take-home/
├─ app/
│  ├─ login/page.tsx        # Login page with Zod validation
│  ├─ dashboard/page.tsx    # Dashboard page
├─ api/
│  ├─ login/route.ts        # Login API route
│  ├─ logout/route.ts       # Logout API route
├─ styles/                  # Tailwind config & global styles

Usage

Navigate to /login to sign in.

Enter your email and password (validated via Zod).

After login, you’ll be redirected to the dashboard.

The dashboard displays user info, university info, stats, and a recent activity section.

Click Logout to end the session.

Validation Rules

Email: Must be a valid email and not empty

Password: Minimum 6 characters and not empty



Notes

All API calls are proxied via /api routes to avoid exposing credentials.

Session is stored in sessionStorage and cleared on logout.

