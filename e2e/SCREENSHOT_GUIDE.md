# 📸 How to View Test Screenshots in HTML Report

## ✅ Screenshots Are Now Enabled!

**Configuration:** `screenshot: 'on'`  
**Total Captured:** 41 screenshots (1 per test)  
**Location:** `test-results/*/test-finished-1.png`

---

## 🖼️ How to View Screenshots

### Option 1: HTML Report (Recommended)

```bash
# From e2e directory
cd src/AI-fullstack-code-challenge/e2e

# Open HTML report
npx playwright show-report
```

**What You'll See:**

1. **Test List** - All 41 tests with status icons
2. **Click Any Test** - Opens test details
3. **Attachments Tab** - Shows screenshot for that test

**Example:**
```
Test: AC-AUTH-2: login with valid credentials ✅

Tabs:
  ├─ Overview
  ├─ Attachments ← 📸 SCREENSHOT HERE!
  ├─ Console
  └─ Network
```

---

### Option 2: Browse Screenshot Files Directly

```bash
# All screenshots
ls test-results/*/test-finished*.png

# Specific test screenshot
open test-results/01-auth-Authentication-AC--ba5cd-ials-redirects-to-campaigns-chromium/test-finished-1.png
```

**Directory Structure:**
```
test-results/
├── 01-auth-Authentication-AC--2d12b-sion-and-redirects-to-login-chromium/
│   └── test-finished-1.png  ← Login page screenshot
├── 01-auth-Authentication-AC--ba5cd-ials-redirects-to-campaigns-chromium/
│   └── test-finished-1.png  ← Campaigns page screenshot
├── 02-campaigns-list-Campaign-333b0-filter-tabs-filter-the-list-chromium/
│   └── test-finished-1.png  ← Filter tabs screenshot
...
```

---

### Option 3: Open All Screenshots in Finder

```bash
# macOS
open test-results

# Or find all PNGs
find test-results -name "*.png" -exec open {} \;
```

---

## 📊 Sample Screenshots

### 1. Login Page (AC-AUTH-1)
```
Test: Unauthenticated access redirects to /login
Screenshot: test-finished-1.png
Shows: Login form with email/password fields
```

### 2. Campaigns List (AC-LIST-1)
```
Test: Shows campaigns with name, subject and status badge
Screenshot: test-finished-1.png
Shows: Campaign cards with "Sent" and "Draft" badges
```

### 3. Create Campaign (AC-CREATE-6)
```
Test: Valid submission creates campaign
Screenshot: test-finished-1.png
Shows: Campaign detail page with Schedule/Send buttons
```

### 4. Campaign Detail (AC-DETAIL-2)
```
Test: Stats section shows all 6 metrics
Screenshot: test-finished-1.png
Shows: Stats bar with Total, Sent, Opened metrics
```

---

## 🔍 Finding Specific Screenshots

### By Test Name

```bash
# Find auth test screenshots
find test-results -path "*auth*" -name "*.png"

# Find campaign list screenshots
find test-results -path "*campaigns-list*" -name "*.png"

# Find business rules screenshots
find test-results -path "*business-rules*" -name "*.png"
```

### By Acceptance Criteria

```bash
# AC-AUTH tests
ls test-results/01-auth*/test-finished*.png

# AC-LIST tests
ls test-results/02-campaigns-list*/test-finished*.png

# AC-CREATE tests
ls test-results/03-create-campaign*/test-finished*.png
```

---

## 📋 Screenshot List (All 41 Tests)

| # | Test | Screenshot File |
|---|------|-----------------|
| 1 | AC-AUTH-1: Unauthenticated redirect | `01-auth-Authentication-AC--2d12b.../test-finished-1.png` |
| 2 | AC-AUTH-2: Valid login | `01-auth-Authentication-AC--ba5cd.../test-finished-1.png` |
| 3 | AC-AUTH-3: Wrong password | `01-auth-Authentication-AC--3cd7d.../test-finished-1.png` |
| 4 | AC-AUTH-4: Register user | `01-auth-Authentication-AC--314ec.../test-finished-1.png` |
| 5 | AC-AUTH-5: Sign out | `01-auth-Authentication-AC--2d12b.../test-finished-1.png` |
| 6 | AC-AUTH-6: Page refresh | `01-auth-Authentication-AC--78825.../test-finished-1.png` |
| 7 | AC-LIST-1: Shows campaigns | `02-campaigns-list-Campaign-46705.../test-finished-1.png` |
| 8 | AC-LIST-2: Status filter | `02-campaigns-list-Campaign-333b0.../test-finished-1.png` |
| 9 | AC-LIST-3: Status badges | `02-campaigns-list-Campaign-505a3.../test-finished-1.png` |
| 10 | AC-LIST-4: New Campaign nav | `02-campaigns-list-Campaign-b5112.../test-finished-1.png` |
| ... | ... | ... |
| 41 | AC-UX-6: Duplicate email | `06-ux-states-UX-States-AC-UX-6-duplicate-email-is-rejected-chromium/test-finished-1.png` |

---

## 🎯 HTML Report Features

When you open the HTML report (`npx playwright show-report`), each test shows:

### Test Detail View

```
┌─────────────────────────────────────────────┐
│ AC-AUTH-2: login with valid credentials  ✅ │
├─────────────────────────────────────────────┤
│ Duration: 914ms                             │
│ Status: Passed                              │
├─────────────────────────────────────────────┤
│ Tabs:                                       │
│   • Overview                                │
│   • Attachments  ← 📸 SCREENSHOT HERE!     │
│   • Console                                 │
│   • Network                                 │
└─────────────────────────────────────────────┘
```

### Attachments Tab Shows:

- **Screenshot thumbnail** (click to enlarge)
- **File name:** `test-finished-1.png`
- **File size:** ~200-400 KB
- **Capture time:** End of test execution

---

## ⚙️ Configuration Options

### Current Setup (Screenshots on Every Test)

```typescript
// playwright.staging.config.ts
use: {
  screenshot: 'on',  // ✅ Captures after EVERY test
}
```

### Alternative: Only on Failure

```typescript
use: {
  screenshot: 'only-on-failure',  // Only when test fails
}
```

**Pros:** Saves disk space  
**Cons:** No screenshots for passing tests

### Alternative: Manual Screenshots

```typescript
test('my test', async ({ page }) => {
  await page.goto('/login');
  
  // Take screenshot at specific point
  await page.screenshot({ path: 'step-1.png' });
  
  // Attach to report
  await test.info().attach('login-step', {
    path: 'step-1.png',
    contentType: 'image/png',
  });
});
```

---

## 📊 Disk Space Usage

| Resource | Size |
|----------|------|
| 41 screenshots | ~8-12 MB |
| HTML report | ~2 MB |
| **Total** | **~10-14 MB** |

---

## 🚀 Quick Commands

```bash
# View HTML report with screenshots
npx playwright show-report

# View specific screenshot
open test-results/01-auth-*/test-finished-1.png

# Count total screenshots
find test-results -name "*.png" | wc -l

# Delete all screenshots
rm -rf test-results/*.png
```

---

## ✅ Summary

- ✅ **41 screenshots captured** (1 per test)
- ✅ **HTML report ready** with Attachments tab
- ✅ **All tests passed** with visual proof
- ✅ **Screenshots stored** in `test-results/` folders

**To view now:**
```bash
cd src/AI-fullstack-code-challenge/e2e
npx playwright show-report
```

Then click any test → Attachments tab → See screenshot! 📸

---

*Report generated: 2026-04-13*  
*Screenshots enabled: YES*  
*Total screenshots: 41*
