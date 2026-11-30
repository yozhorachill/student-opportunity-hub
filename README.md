# Student Opportunity Hub

Clickable prototype of a platform where university students find scholarships,
exchange programs, internships and study abroad programs, with requirements,
documents and deadlines in one place.

The catalog uses a static snapshot of ten real programs checked on 30 November 2026. Each program page links to the organizer for current deadlines and application instructions. The deadline filter includes programs with a specific date.

## User flow

```
Home → Onboarding / Profile → Consent / Privacy → Dashboard → Recommendations → Opportunity details
```

| # | Screen | File | Part |
|---|--------|------|------|
| 1 | Home page | `index.html` | Part 1 |
| 2 | Onboarding / Profile | `onboarding.html` | Part 1 |
| 3 | Consent / Privacy | `consent.html` | Part 1 |
| 4 | Opportunities dashboard | `dashboard.html` | Part 2 |
| 5 | Personalized recommendations | `recommendations.html` | Part 2 |
| 6 | Opportunity details | `opportunity.html` | Part 2 |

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

No build step. Run `python -m http.server 8000 --bind 127.0.0.1` in this folder
and open <http://127.0.0.1:8000/>. You can also use GitHub Pages
(Settings → Pages → Deploy from branch → `main`, folder `/root`).

## Structure

```
index.html          Screen 1: Home page
onboarding.html     Screen 2: Onboarding / Profile
consent.html        Screen 3: Consent / Privacy
dashboard.html      Screen 4: Opportunities dashboard
recommendations.html Screen 5: Personalized recommendations
opportunity.html    Screen 6: Opportunity details
css/style.css       Shared styles (colors, fonts, buttons, forms)
js/store.js         Profile and consent storage, shared by all screens
js/onboarding.js    Logic for screen 2
js/consent.js       Logic for screen 3
js/opportunities.js Program data and official links for screens 4–6
js/dashboard.js     Catalog filters
js/recommendations.js Profile matching and explanations
js/opportunity.js   Program details and organizer link
```

## Catalog sources

Discovery sources include [Youth.kz](https://youth.kz/internships),
[European Youth Portal](https://youth.europa.eu/go-abroad/traineeships_en),
[Open Opportunities](https://openopportunities.org/opportunity-type/exchange-programs/),
[the U.S. Department of State exchange directory](https://exchanges.state.gov/non-us/program/global-undergraduate-exchange-program-global-ugrad/index.html),
and the public Telegram channel [Izumkiin](https://t.me/izumkiin).
The catalog uses official organizer pages for application details and deadlines.

## Demo walkthrough

From the home page, choose Find opportunities and try Kazakh-British Technical
University, Computer Science, GPA 2.8, English B1, and IT and data. Enable
personalization and open Personalized recommendations. The catalog compares
the profile with the published GPA and English benchmarks where available.
Open a program to check the full requirements and follow the official link.

You can also browse the full catalog without sharing a profile.

Category links on the home page open `dashboard.html?type=scholarships`
(also `exchange`, `internships`, `study-abroad`), so the dashboard can
pre-select a filter.

Colors and components are in `css/style.css` (`--stamp` is the main green,
`.btn--primary`, `.btn--secondary`, `.panel`, `.note`).
