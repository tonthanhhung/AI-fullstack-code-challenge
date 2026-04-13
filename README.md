# Mini Campaign Manager — AI Full-Stack Code Challenge

A full-stack email campaign management tool built with Node.js, PostgreSQL, React, TypeScript, Redux, and React Query.

🚀 **[Live Demo](https://campaign-manager.fly.dev/)**

## Tech Stack

| Layer      | Choice                                            |
|------------|---------------------------------------------------|
| Backend    | Node.js 20, Express 4, TypeScript 5               |
| Database   | PostgreSQL 16, raw SQL via `pg`                   |
| Auth       | JWT (jsonwebtoken + bcryptjs)                     |
| Validation | Zod                                               |
| Frontend   | React 19, TypeScript, Vite                        |
| State      | Redux Toolkit (auth) + React Query (server state) |
| Styling    | Plain CSS with design tokens                      |
| Tests      | Jest + ts-jest + Supertest                        |
| Infra      | Docker Compose                                    |

---

## Quick Start (Docker)

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001
- Demo login: `demo@example.com` / `password123`

---

## Local Development (without Docker)

### Prerequisites

- Node.js 20+
- PostgreSQL 16 running locally

### Backend

```bash
cd backend
cp .env.example .env          # edit DB credentials if needed
npm install
npm run migrate               # run SQL migrations
npm run seed                  # load demo data
npm run dev                   # starts on :3001
```

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev                   # starts on :5173
```

---

## API Reference

### Auth

Authentication uses **httpOnly cookies** (set by backend). The JWT token is never exposed to JavaScript — the frontend only receives the user object.

| Method | Path             | Description                              |
|--------|------------------|------------------------------------------|
| POST   | `/auth/register` | Register new user, sets httpOnly cookie  |
| POST   | `/auth/login`    | Login, sets httpOnly cookie              |
| POST   | `/auth/logout`   | Logout, clears httpOnly cookie           |
| GET    | `/auth/me`       | Get current user from cookie             |

### Campaigns (requires authentication via cookie)

| Method | Path                      | Description                                              |
|--------|---------------------------|----------------------------------------------------------|
| GET    | `/campaigns`              | List campaigns (filter: `?status=draft&page=1&limit=10`) |
| POST   | `/campaigns`              | Create campaign with recipients                          |
| GET    | `/campaigns/:id`          | Campaign detail + stats + recipients                     |
| PATCH  | `/campaigns/:id`          | Update (draft only)                                      |
| DELETE | `/campaigns/:id`          | Delete (draft only)                                      |
| POST   | `/campaigns/:id/schedule` | Schedule (requires `scheduled_at` ISO datetime)          |
| POST   | `/campaigns/:id/send`     | Simulate send                                            |
| GET    | `/campaigns/:id/stats`    | `{ total, sent, failed, opened, open_rate, send_rate }`  |

### Business Rules

- Campaigns can only be edited or deleted when `status = 'draft'`
- `scheduled_at` must be a future timestamp
- Sending transitions status to `sent` and cannot be undone
- Status flow: `draft → scheduled → sent` or `draft → sent`

---

## Database Schema

```sql
users — id, email, name, password, created_at
    campaigns — id, name, subject, body, status, scheduled_at, created_by, created_at, updated_at
recipients — id, email, name, created_at
campaign_recipients — campaign_id, recipient_id, status, sent_at, opened_at
```

**Indexes:**

- `campaigns(status)` — filter by status in list view
- `campaigns(created_by)` — scope campaigns to owner
- `campaigns(created_at DESC)` — sort by newest
- `campaign_recipients(campaign_id)` — aggregate stats per campaign
- `campaign_recipients(campaign_id, status)` — count by status efficiently

---

## Running Tests

```bash
cd backend
npm test
```

17 tests across 3 suites:

- `campaign.service.test.ts` — stats calculation (zero rates, correct percentages)
- `validators.test.ts` — Zod schema validation (past dates, invalid emails, etc.)
- `business-rules.test.ts` — HTTP-level enforcement (edit/delete only draft, no re-send)

---

## How I Used Claude Code

### What I delegated to Claude Code

- Scaffolding the full project structure (directories, package.json, tsconfig, Docker files)
- Writing boilerplate: Express router setup, middleware wiring, Zod schemas
- Generating the CSS design system (tokens, component styles)
- Writing the initial test stubs and supertest mock patterns
- Drafting the PostgreSQL migration SQL and index rationale

### Real prompts I used

1. *"Checkout this problem via this link (Use agent skills to fetch the notion page content)
   https://s5tech.notion.site/Code-Challenge-05cdb9e0d1ce432a843f763b5d5f7497.
   carefully complete all requirement. No code commit before my review. Ask me if you have any question."*

2. *"Deploying Mini Campaign Manager to Fly.io. Then use playwright-cli to verify the deployed version. On the same time, create e2e testing for each validation"*

3. *"Fix following issues: </br> The authentication should use httpOnly cookies instead. </br> The page loaded after authentication but refresh the page show json data which is unexpected. </br> The UI is broken where the delete button overlapped with the draft badge, see image [image]"*

### Where Claude Code was wrong or needed correction

- when trying to deploy to fly.io, I found that Claude Code separated the module to BE and FE, then it tried to deploy them separately, which is not the right way to do it (together with same site restrict). I had to ask it to implement it correctly.
- The UI/FE implementation was mostly correct, but there were some minor issues with the CSS and component structure (Due to limitation of visibility) that I had to fix manually.

### What I would not let Claude Code do — and why

- **Write the SQL migration without review**: Index choices have long-term performance implications. I reviewed and
  confirmed each index is justified before committing.
- **Choose the auth storage strategy**: JWT is stored in an `httpOnly` cookie (set by the backend) to prevent XSS
  attacks. The frontend never handles the token directly — it only receives the user object.
- **Push to a public repo automatically**: The challenge involves credentials and business logic. I review all code
  before any public exposure.
