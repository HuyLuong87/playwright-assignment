# Playwright Project Review Report

**Project:** `playwright-assignment`
**Review Date:** 2026-05-28
**Reviewer:** GitHub Copilot (automated review via `playwright-project-review` skill)

---

## Criterion 1: Chrome Parallel Execution — 35 / 35

**Status:** PASS

**Evidence:**
- `chromium` project defined in `playwright.config.ts` under `projects` using `devices['Desktop Chrome']`
- `fullyParallel: true` set globally — all tests run in parallel by default
- `retries: process.env.CI ? 2 : 0` — retries only enabled on CI, zero locally
- No `test.only` found in any spec file
- ⚠️ Minor note: `workers: process.env.CI ? 1 : undefined` disables parallelism on CI pipelines; on local runs, Playwright defaults to CPU-based workers (typically > 1). For full CI parallelism, set `workers` to an explicit value (e.g., `4`) instead of `1` on CI.

**Recommendations:**
- Consider using `workers: process.env.CI ? 4 : undefined` in `playwright.config.ts` to also enable parallel execution in CI environments.

---

## Criterion 2: Cross-Browser Parallel Execution — 20 / 20

**Status:** PASS

**Evidence:**
- `chromium` project: ✅ `{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }`
- `firefox` project: ✅ `{ name: 'firefox', use: { ...devices['Desktop Firefox'] } }`
- `webkit` project: ✅ `{ name: 'webkit', use: { ...devices['Desktop Safari'] } }`
- `Microsoft Edge` project: ✅ `{ name: 'Microsoft Edge', use: { ...devices['Desktop Edge'], channel: 'msedge' } }`
- `fullyParallel: true` applies across all projects

**Recommendations:** None.

---

## Criterion 3: Coding Convention Compliance — 10 / 20

**Status:** PARTIAL

**Violations Found (6 total — Group F):**

| # | File | Line | Rule | Offending Code | Fix |
|---|------|------|------|----------------|-----|
| 1 | `playwright.config.ts` | 15 | F1 — No noise comments | `/* Run tests in files in parallel */` | Remove; `fullyParallel: true` is self-explanatory |
| 2 | `playwright.config.ts` | 19 | F1 — No noise comments | `/* Retry on CI only */` | Remove; `retries: process.env.CI ? 2 : 0` is self-explanatory |
| 3 | `playwright.config.ts` | 21 | F1 — No noise comments | `/* Opt out of parallel tests on CI. */` | Remove; `workers: process.env.CI ? 1 : undefined` is clear |
| 4 | `playwright.config.ts` | 35 | F1 — No noise comments | `/* Configure projects for major browsers */` | Remove; the `projects` array heading is obvious |
| 5 | `playwright.config.ts` | 50 | F1 — No noise comments | `/* Test against branded browsers. */` | Remove; the Edge project entry is self-explanatory |
| 6 | `tests/session6/TC001.spec.ts` | 5 | F9 — No embedded comments | `// Change geolocation to Eiffel Tower coordinates` at the very top of the test function body | Move comment to above the `test(` call, or remove it |

**Tally:** 6 violations — 1 group affected (F)
→ Score band: *6–9 violations* = **10 / 20**

> **Note:** Violations 1–5 are from the auto-generated Playwright CLI scaffold (`npx create-playwright`). The developer retained these template comments without cleaning them up. Rules A–E, G, and H are all clean across all hand-written files (`LoginPage.ts`, `BasePage.ts`, `InventoryPage.ts`, `CartPage.ts`, `CheckoutPage.ts`, all `*.spec.ts`).

**What was done well:**
- All class names use `PascalCase` ✅ (Rule B3)
- All variables, methods, and members use `camelCase` ✅ (Rules B1, B2)
- All locators declared with `readonly` ✅ (Rule H3)
- All class members have explicit access modifiers (`public`, `protected`) ✅ (Rule H1)
- No unused imports detected ✅ (Rule G1)
- No single-letter or cryptic variable names ✅ (Rule A3)
- No negative boolean names or missing `is`/`are`/`has` prefixes ✅ (Rules C1, C2)
- OTBS brace style followed throughout ✅ (Rule D1)

**Recommendations:**
- Clean up template noise comments in `playwright.config.ts` (remove lines 15, 19, 21, 35, 50).
- Move or remove the `// Change geolocation to Eiffel Tower coordinates` comment from inside the test body in `tests/session6/TC001.spec.ts`.

---

## Criterion 4: No Hard-Coded Waits — 10 / 10

**Status:** PASS

**Evidence:**
- Zero occurrences of `page.waitForTimeout(`, `setTimeout(`, `sleep(`, or `await new Promise(resolve => setTimeout` across all `*.spec.ts` and `*.ts` files.
- Dynamic waits used correctly throughout:
  - `await page.waitForLoadState('networkidle')` in `session6/TC001.spec.ts` ✅
  - `await page.locator('.leaflet-container').waitFor({ state: 'visible' })` in `session6/TC001.spec.ts` ✅
  - `await expect(page.locator('#finish h4')).toHaveText('Hello World!', { timeout: 10000 })` in `session3/TC006.spec.ts` ✅ (assertion timeout, not a hard-coded sleep)

**Recommendations:** None.

---

## Criterion 5: Framework Structure & Reusability — 5 / 10

**Status:** PARTIAL

**Evidence — What passes:**
- Dedicated `tests/pages/` folder with shared page objects ✅
- `BasePage.ts` base class with `protected readonly page: Page` and `goto()` utility ✅
- `LoginPage` extends `BasePage` ✅
- `InventoryPage`, `CartPage`, `CheckoutPage` (in `tests/session4/pages/`) extend `BasePage` ✅
- Locators defined as `readonly` class fields, not hardcoded in test steps ✅
- Page class methods encapsulate multi-step actions: `login()`, `fillForm()`, `addFirstItemToCart()`, etc. ✅
- `session4/TC001.spec.ts` and `TC002.spec.ts` use POM correctly ✅
- `session5/TC001.spec.ts` uses `LoginPage` POM correctly ✅

**Evidence — What fails:**
- `tests/session3/` (8 spec files: TC001–TC008) bypass POM entirely — all locators and interactions are written directly in the spec files with raw `page.locator()`, `page.getByText()`, `page.getByRole()` calls. No page objects created for the-internet.herokuapp.com or testautomationpractice.blogspot.com pages.
- `tests/session6/TC001.spec.ts` — complex emulation test uses direct `page.*` calls without a page object (1 test).

**Direct-locator violations in spec files (examples):**
- `session3/TC002.spec.ts` — `const columnA = page.locator('#column-a')` defined in test body
- `session3/TC003.spec.ts` — `const dropdown = page.locator('#dropdown')` defined in test body
- `session3/TC004.spec.ts` — `const frame = page.frameLocator('iframe[name="globalSqa"]')` defined in test body
- `session3/TC007.spec.ts` — `const nameInput = page.locator('#name')` and `const addressTextarea = page.locator('#textarea')` defined in test body

**Score:** 5 / 10 — POM exists and is used correctly in session4 and session5, but 8 of the session3 tests bypass it with direct locator calls in spec files.

**Recommendations:**
- Create page objects for session3 test sites. For example:
  - `tests/pages/HerokuAppPage.ts` — wrapping checkboxes, drag-and-drop, dropdown, frames, upload, dynamic loading pages
  - `tests/pages/AutomationPracticePage.ts` — wrapping name input and dialog tests
- Extract locators from `session3` spec bodies into the corresponding page object classes.
- For `session6`, consider a lightweight `OpenStreetMapPage.ts` that wraps the map locators and screenshot logic.

---

## Criterion 6: On-Time Submission — 5 / 5

**Status:** PASS

---

## Total Score: 85 / 100 *(auto-checkable criteria)*

| # | Criterion | Score | Status |
|---|-----------|-------|--------|
| 1 | Chrome Parallel Execution | **35 / 35** | ✅ PASS |
| 2 | Cross-Browser Parallel Execution | **20 / 20** | ✅ PASS |
| 3 | Coding Convention Compliance | **10 / 20** | ⚠️ PARTIAL |
| 4 | No Hard-Coded Waits | **10 / 10** | ✅ PASS |
| 5 | Framework Structure & Reusability | **5 / 10** | ⚠️ PARTIAL |
| 6 | On-Time Submission | **5 / 5** | — |
| **Total** | | **85 / 100** | |

---

## Top Priority Fixes

1. **[Criterion 3]** Remove 5 noise block comments from `playwright.config.ts` (lines 15, 19, 21, 35, 50) and move/remove the embedded comment in `session6/TC001.spec.ts` line 5.
2. **[Criterion 5]** Create page object classes for the 8 session3 spec files — extract all `page.locator()` / `page.getByText()` / `page.getByRole()` calls from test bodies into dedicated `*Page.ts` classes.
3. **[Criterion 1]** Change `workers: process.env.CI ? 1 : undefined` to `workers: process.env.CI ? 4 : undefined` (or omit the CI branch) to keep parallelism enabled in CI pipelines.
