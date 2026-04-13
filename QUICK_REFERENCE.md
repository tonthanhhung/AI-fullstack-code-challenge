# 99Tech Interview Challenge - Quick Reference

## 📋 Challenge Documentation (Notion)

### Code Challenge 2 - Mini Campaign Manager

**Notion URL:** `https://99tech-ventures.notion.site/Mini-Campaign-Manager-17b9d0d8472f80b69f89d28c4c9c9f83`

To fetch full content, use the local agent skill:

```
@99tech-challenge
```

Or use the `notion-api` skill with the URL above.

---

## 🎯 Acceptance Criteria Quick Reference

### Authentication

| ID        | Description                          | Status |
|-----------|--------------------------------------|--------|
| AC-AUTH-1 | Unauthenticated → redirect to /login | ✅      |
| AC-AUTH-2 | Login with valid credentials         | ✅      |
| AC-AUTH-3 | Wrong password shows error           | ✅      |
| AC-AUTH-4 | Register new user                    | ✅      |
| AC-AUTH-5 | Sign out clears session              | ✅      |
| AC-AUTH-6 | Page refresh preserves session       | ✅      |

### Campaign List

| ID        | Description                               | Status |
|-----------|-------------------------------------------|--------|
| AC-LIST-1 | Show campaigns with name, subject, status | ✅      |
| AC-LIST-2 | Status filter tabs                        | ✅      |
| AC-LIST-3 | Status badge colors                       | ✅      |

### Create Campaign

| ID          | Description                     | Status |
|-------------|---------------------------------|--------|
| AC-CREATE-1 | Create with name, subject, body | ✅      |
| AC-CREATE-2 | Add multiple recipients         | ✅      |
| AC-CREATE-3 | Validate required fields        | ✅      |

### Campaign Detail

| ID          | Description           | Status |
|-------------|-----------------------|--------|
| AC-DETAIL-1 | View campaign details | ✅      |
| AC-DETAIL-2 | Schedule for future   | ✅      |
| AC-DETAIL-3 | Send immediately      | ✅      |
| AC-DETAIL-4 | View stats            | ✅      |

### Business Rules

| ID            | Description                   | Status |
|---------------|-------------------------------|--------|
| AC-BUSINESS-1 | Cannot schedule past datetime | ✅      |
| AC-BUSINESS-2 | Cannot send draft campaigns   | ✅      |
| AC-BUSINESS-3 | Valid status transitions      | ✅      |

### UX States

| ID      | Description       | Status |
|---------|-------------------|--------|
| AC-UX-1 | Loading skeletons | ✅      |
| AC-UX-2 | Empty states      | ✅      |
| AC-UX-3 | Error states      | ✅      |

---

## 🚀 Deployment

**Live URL:** https://campaign-manager.fly.dev

**Demo Credentials:**

- Email: `demo@example.com`
- Password: `password123`

---

## 🧪 Testing

```bash
# E2E tests (staging)
cd src/code-challenge-2/e2e
npx playwright test --config playwright.staging.config.ts

# Backend unit tests
cd src/code-challenge-2/backend
npm test

# Verify with browser
agent-browser open https://campaign-manager.fly.dev
```

---

## 📁 Project Structure

```
src/code-challenge-2/
├── backend/           # Express + TypeScript + PostgreSQL
├── frontend/          # React + TypeScript + Redux
├── e2e/              # Playwright tests
└── fly.toml          # Fly.io deployment config
```

---

## 🛠️ Common Commands

```bash
# Deploy to Fly.io
fly deploy -a campaign-manager --ha=false

# Check logs
fly logs -a campaign-manager

# View app status
fly status -a campaign-manager
```
