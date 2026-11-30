# Student Opportunity Hub

Clickable prototype of a platform where university students find scholarships,
exchange programs, internships and study abroad programs, with requirements,
documents and deadlines in one place.

All programs shown in the prototype are fictional examples.

## User flow

```
Home → Onboarding / Profile → Consent / Privacy → Dashboard → Recommendations → Opportunity details
```

| # | Screen | File | Part |
|---|--------|------|------|
| 1 | Home page | `index.html` | Part 1 |
| 2 | Onboarding / Profile | `onboarding.html` | Part 1 |
| 3 | Consent / Privacy | `consent.html` | Part 1 |
| 4 | Opportunities dashboard | `dashboard.html` (placeholder for now) | Part 2 |
| 5 | Personalized recommendations | — | Part 2 |
| 6 | Opportunity details | — | Part 2 |

## Ethical design decisions (screens 1–3)

- **Optional profile.** Every field on the profile screen can be left empty,
  and the whole step can be skipped. Each field says why it is asked.
- **Nothing saved before consent.** The profile is only a draft until the user
  makes a choice on the consent screen.
- **The user sees their own data.** The consent screen lists exactly what they
  entered, what it is used for, and what is never done with it.
- **Off by default.** Both options (recommendations and remembering the profile)
  start switched off. Nothing is pre-checked.
- **Separate consents.** Personalization and storing data on the device are two
  separate choices.
- **Equal way out.** "Continue without personalization" is a full button next to
  "Save my choices", not a small link.
- **Reversible.** Privacy is in the top menu on every page; the user can change
  choices or delete everything at any time.
- **No hidden content.** All programs are visible with or without a profile.
- **Accessibility.** Keyboard focus is visible, form fields have labels and hints,
  text uses Atkinson Hyperlegible (a typeface designed for low-vision readers),
  colors meet WCAG AA contrast.

## How to run

No build step. Open `index.html` in a browser, or use GitHub Pages
(Settings → Pages → Deploy from branch → `main`, folder `/root`).

## Structure

```
index.html          Screen 1: Home page
onboarding.html     Screen 2: Onboarding / Profile
consent.html        Screen 3: Consent / Privacy
dashboard.html      Screen 4: placeholder, to be replaced
css/style.css       Shared styles (colors, fonts, buttons, forms)
js/store.js         Profile and consent storage, shared by all screens
js/onboarding.js    Logic for screen 2
js/consent.js       Logic for screen 3
```

## For screens 4–6

Include the shared files on every new page:

```html
<link rel="stylesheet" href="css/style.css">
<script src="js/store.js"></script>
```

Then read the user's choice and profile:

```js
const consent = SOH.getConsent();   // { personalization: true/false, remember: true/false, updatedAt }
const profile = SOH.getProfile();   // null if personalization is off
// profile = { university, major, gpa, english, interests: [] }

if (profile) {
  // show "Recommended for you" and which requirements the student meets
} else {
  // show all programs without personalization
}
```

Category links on the home page open `dashboard.html?type=scholarships`
(also `exchange`, `internships`, `study-abroad`), so the dashboard can
pre-select a filter.

Colors and components are in `css/style.css` (`--stamp` is the main green,
`.btn--primary`, `.btn--secondary`, `.panel`, `.note`).
