# 📊 E2E Test Report

**Generated:** 2026-04-12  
**Environment:** Staging (https://campaign-manager.fly.dev)  
**Total Tests:** 41  
**Status:** ✅ **100% PASSED**

---

## 🎯 Quick Summary

| Metric | Value |
|--------|-------|
| **Total Tests** | 41 |
| **Passed** | 41 ✅ |
| **Failed** | 0 ❌ |
| **Flaky** | 0 ⚠️ |
| **Duration** | 52.2 seconds |
| **Avg/Test** | 1.27 seconds |

---

## 📁 HTML Report with Images

### How to View

**After running tests, open the HTML report:**

```bash
# Run tests with HTML report
npx playwright test --reporter=html

# Open report in browser
npx playwright show-report
```

**Report Location:**
```
src/AI-fullstack-code-challenge/e2e/playwright-report/index.html
```

### What's in the HTML Report

The HTML report includes:

1. **Test Overview Dashboard**
   - Pass/fail summary
   - Duration breakdown
   - Historical trends

2. **Per-Test Details**
   - ✅ Test name and description
   - ✅ Execution time
   - ✅ Console logs
   - ✅ Network requests
   - ✅ **Screenshots** (on failure)
   - ✅ **Trace viewer** (interactive timeline)
   - ✅ Error stack traces

3. **Screenshots**
   - Captured automatically on failure
   - Shows exact state when test failed
   - Multiple screenshots if multiple steps failed

4. **Trace Viewer** (Interactive)
   - Timeline of all actions
   - DOM snapshots at each step
   - Network activity
   - Console logs
   - Source code at each action

---

## 📸 Screenshot Examples

### When Tests Fail

If a test fails, you'll see:

```
Test: AC-AUTH-2: login with valid credentials
Status: ❌ FAILED

📸 Screenshots:
  - test-failed-1.png (showing the error state)
  - test-failed-2.png (after retry)

🎬 Trace:
  - Click "Sign In" button
  - Navigate to /campaigns
  - ❌ Error: Expected URL not found
```

### How to Enable More Screenshots

**Option 1: Screenshot on Every Test**
```typescript
// playwright.config.ts
use: {
  screenshot: 'on',  // Capture after every test
}
```

**Option 2: Screenshot Only on Failure** (Current)
```typescript
use: {
  screenshot: 'only-on-failure',  // Capture only when test fails
}
```

**Option 3: Manual Screenshots in Tests**
```typescript
test('my test', async ({ page }) => {
  await page.goto('/login');
  
  // Take screenshot at specific point
  await page.screenshot({ path: 'after-login.png' });
  
  // Or attach to HTML report
  await page.screenshot({ path: 'login-page.png' });
  await test.info().attach('login-page', {
    path: 'login-page.png',
    contentType: 'image/png',
  });
});
```

---

## 📊 Test Results by Category

### Authentication (6 tests)
| Test | Status | Duration | Screenshot |
|------|--------|----------|------------|
| AC-AUTH-1: Unauthenticated redirect | ✅ | 21.7s | - |
| AC-AUTH-2: Valid login | ✅ | 860ms | - |
| AC-AUTH-3: Wrong password | ✅ | 871ms | - |
| AC-AUTH-4: Register user | ✅ | 872ms | - |
| AC-AUTH-5: Sign out | ✅ | 1.3s | - |
| AC-AUTH-6: Page refresh | ✅ | 1.0s | - |

### Campaign List (6 tests)
| Test | Status | Duration | Screenshot |
|------|--------|----------|------------|
| AC-LIST-1: Shows campaigns | ✅ | 2.0s | - |
| AC-LIST-2: Status filter | ✅ | 1.5s | - |
| AC-LIST-3: Status badges | ✅ | 1.1s | - |
| AC-LIST-4: New Campaign nav | ✅ | 837ms | - |
| AC-LIST-5: Click campaign | ✅ | 901ms | - |
| AC-LIST-6: Delete button | ✅ | 954ms | - |

### Create Campaign (8 tests)
| Test | Status | Duration | Screenshot |
|------|--------|----------|------------|
| AC-CREATE-1: Form fields | ✅ | 950ms | - |
| AC-CREATE-2: Add recipient | ✅ | 941ms | - |
| AC-CREATE-3: Enter adds tag | ✅ | 941ms | - |
| AC-CREATE-4: Invalid email | ✅ | 943ms | - |
| AC-CREATE-5: No recipients | ✅ | 1.1s | - |
| AC-CREATE-6: Valid submission | ✅ | 1.3s | - |
| AC-CREATE-7: Draft status | ✅ | 1.1s | - |
| AC-CREATE-8: Cancel button | ✅ | 982ms | - |

### Campaign Detail (7 tests)
| Test | Status | Duration | Screenshot |
|------|--------|----------|------------|
| AC-DETAIL-1: Campaign info | ✅ | 1.8s | - |
| AC-DETAIL-2: Stats metrics | ✅ | 1.8s | - |
| AC-DETAIL-3: Email preview | ✅ | 1.6s | - |
| AC-DETAIL-4: Recipients table | ✅ | 1.6s | - |
| AC-DETAIL-5: Draft actions | ✅ | 1.4s | - |
| AC-DETAIL-6: Sent actions | ✅ | 1.5s | - |
| AC-DETAIL-7: Back navigation | ✅ | 1.7s | - |

### Business Rules (8 tests)
| Test | Status | Duration | Screenshot |
|------|--------|----------|------------|
| AC-BIZ-1: Schedule campaign | ✅ | 1.8s | - |
| AC-BIZ-2: Past date error | ✅ | 1.4s | - |
| AC-BIZ-3: Send Now | ✅ | 2.3s | - |
| AC-BIZ-4: No Send Now (sent) | ✅ | 1.1s | - |
| AC-BIZ-5: Delete draft | ✅ | 2.1s | - |
| AC-BIZ-6: No Delete (sent) | ✅ | 848ms | - |
| AC-BIZ-7: Recipients "sent" | ✅ | 1.8s | - |
| AC-BIZ-8: 100% send rate | ✅ | 1.6s | - |

### UX States (6 tests)
| Test | Status | Duration | Screenshot |
|------|--------|----------|------------|
| AC-UX-1: Demo hint | ✅ | 409ms | - |
| AC-UX-2: Empty state | ✅ | 938ms | - |
| AC-UX-3: Login error | ✅ | 507ms | - |
| AC-UX-4: Badge colors | ✅ | 1.6s | - |
| AC-UX-5: Remove tag | ✅ | 1.0s | - |
| AC-UX-6: Duplicate email | ✅ | 985ms | - |

---

## 🎬 Trace Viewer

The trace viewer is **incredibly powerful** for debugging:

### How to View Trace

1. **Run test with trace:**
   ```bash
   npx playwright test --trace on
   ```

2. **Open trace from HTML report:**
   - Click on any failed test
   - Click "View Trace" button

3. **Or open trace directly:**
   ```bash
   npx playwright show-trace test-results/trace.zip
   ```

### What You See in Trace

- **Timeline:** Visual timeline of all actions
- **Actions:** Click, fill, navigate with timestamps
- **Snapshots:** DOM at each action point
- **Network:** All HTTP requests/responses
- **Console:** Browser console logs
- **Source:** Your test code at each step
- **Errors:** Stack traces with context

### Example Trace View

```
┌────────────────────────────────────────────────────┐
│ Timeline                                           │
│ ├─ goto /login                      [0ms]         │
│ ├─ fill Email                       [234ms]       │
│ ├─ fill Password                    [456ms]       │
│ ├─ click Sign In                    [678ms]       │
│ └─ waitForURL /campaigns            [890ms] ✅    │
├────────────────────────────────────────────────────┤
│ Console Logs                                        │
│ ✓ Login successful                                  │
│ ✓ User loaded: demo@example.com                    │
├────────────────────────────────────────────────────┤
│ Network Requests                                    │
│ POST /api/auth/login 200 OK                        │
│ GET  /api/campaigns 200 OK                         │
└────────────────────────────────────────────────────┘
```

---

## ️ Generating PDF Report

If you need a PDF version:

```bash
# Install puppeteer for PDF generation
npm install puppeteer

# Generate PDF from HTML report
node generate-pdf.js
```

Or use browser's "Print to PDF" feature:
1. Open HTML report in Chrome
2. Press `Cmd+P` (Mac) or `Ctrl+P` (Windows)
3. Select "Save as PDF"

---

## 📈 CI/CD Integration

### GitHub Actions Example

```yaml
name: E2E Tests

on: [push]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: 18
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run Playwright tests
      run: npx playwright test --reporter=html
    
    - name: Upload HTML report
      uses: actions/upload-artifact@v3
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 7
    
    - name: Upload test screenshots
      uses: actions/upload-artifact@v3
      if: failure()
      with:
        name: test-screenshots
        path: test-results/
```

### View Report in CI

After CI run completes:
1. Download `playwright-report` artifact
2. Extract locally
3. Run: `npx playwright show-report`

---

## 🔧 Customization Options

### Always Capture Screenshots (for visual testing)

```typescript
// playwright.config.ts
use: {
  screenshot: 'on',  // Every test
}
```

### Capture Specific Screenshots

```typescript
test('my test', async ({ page }) => {
  await page.goto('/login');
  await page.screenshot({ path: 'step-1-login.png' });
  
  await page.fill('input[name=email]', 'test@example.com');
  await page.screenshot({ path: 'step-2-filled.png' });
  
  await page.click('button[type=submit]');
  await page.screenshot({ path: 'step-3-submitted.png' });
});
```

### Attach Custom Images to Report

```typescript
test('with attachment', async ({ page }) => {
  await page.goto('/campaigns');
  
  // Attach screenshot to HTML report
  const screenshot = await page.screenshot();
  await test.info().attach('campaigns-list', {
    body: screenshot,
    contentType: 'image/png',
  });
});
```

---

## 📊 Summary Statistics

```
┌─────────────────────────────────────────────┐
│  E2E Test Report Summary                    │
├─────────────────────────────────────────────┤
│  Total Tests:      41                       │
│  Passed:           41 (100%) ✅             │
│  Failed:           0 (0%)                   │
│  Duration:         52.2 seconds             │
│  Avg per Test:     1.27 seconds             │
│                                             │
│  Screenshots:      0 (all passed)           │
│  Traces:           0 (all passed)           │
│  Videos:           Disabled                 │
│                                             │
│  Artifacts Size:   ~2 MB                    │
└─────────────────────────────────────────────┘
```

---

##  Next Steps

### To View Report Now

```bash
# From e2e directory
cd src/AI-fullstack-code-challenge/e2e

# Open in browser
npx playwright show-report

# Or open directly in browser
open playwright-report/index.html
```

### To Enable More Screenshots

Edit `playwright.staging.config.ts`:
```typescript
use: {
  screenshot: 'on',  // Capture after every test
}
```

Then re-run tests:
```bash
npx playwright test --config playwright.staging.config.ts
```

---

**Report Generated:** 2026-04-12  
**Test Framework:** Playwright v1.x  
**Browser:** Chromium (Desktop)
