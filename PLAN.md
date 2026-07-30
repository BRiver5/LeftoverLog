# LeftoverLog — Implementation Plan

> "Know what's in there before it's too late."
> A local fridge tracker: log leftovers with a shelf life, get warned before
> they go bad, and see how much you actually eat vs. throw away.

---

## 0. Architectural decisions

### 0.1 Fully local app

No backend. `expo-sqlite` is the single source of truth. No registration, no
required internet. The only system capabilities beyond the screen are
**local notifications** and **haptics**, and only because this app benefits
from a daily "check the fridge" nudge.

### 0.2 Permissions

| Permission | Why |
|---|---|
| `POST_NOTIFICATIONS` | one daily reminder to check the fridge |
| `VIBRATE` | haptic feedback on "eaten"/"tossed" actions |

Everything else stays blocked in `app.json`.

### 0.3 Lifecycle model, not calendar weeks

Each leftover has a `use_by_at` computed once at creation
(`added_at + shelfLifeDays`) and a `status` (`active` → `eaten` | `tossed`).
No background scheduler needed — freshness is derived on read via a pure
function (`daysLeft`/`freshnessLabel`), not recalculated and stored.

---

## 1. Stack

- Expo SDK 54 (TypeScript), expo-router
- `expo-sqlite` — the only storage
- `expo-notifications` — one daily reminder
- `expo-haptics` — feedback on resolve actions
- `lucide-react-native` — all icons (food categories + nav + actions)
- No `react-native-svg` charts — history stats are a simple two-color bar

---

## 2. Design system

Light, professional, "fresh/fridge" palette — cool teal accent on a light
mint-tinted background, distinct from the warm terracotta/olive palettes used
elsewhere in this portfolio:

```
background   #F4FAF9
surface      #FFFFFF
accent       #1D8F74
ink          #16241F
```

Animations: `withTiming` only, one system for the whole app.

---

## 3. Data model

| Table | Fields |
|---|---|
| `leftovers` | `id` TEXT PK, `title` TEXT, `category` TEXT, `added_at` TEXT, `use_by_at` TEXT, `status` TEXT (`active`\|`eaten`\|`tossed`), `resolved_at` TEXT NULL |
| `settings` | `key` TEXT PK, `value` TEXT |

Rule: no generated/demo rows. Empty fridge/history show `EmptyState`, never a
placeholder.

---

## 4. Screens

1. **Fridge** (home) — "Add leftover" button opens a modal (quick-pick preset
   chips + custom entry: category icon picker, title, shelf-life stepper) +
   list of active leftovers sorted by soonest-to-expire, each with Eaten/Toss
   actions.
2. **Stats** — summary tiles (in fridge / eaten / tossed), eaten-vs-tossed
   donut chart, added-per-day bar chart (last 7 days).
3. **History** — log of resolved items.
4. **Settings** — daily reminder toggle, reset all data.

> Revision note: the first version had the add-form inline on the Fridge
> screen and no Stats screen. Feedback: an inline form that just submits
> silently reads as broken ("I tap Add and nothing happens") — users expect
> a button to *open* a form. Reworked as a modal with an explicit trigger,
> added 14 quick-pick food presets, and added the Stats screen (now a
> required screen for every app in this portfolio, not just this one).

---

## 5. Order of work

1. Copy `app-template`, run `tools/rename-project.js`.
2. Design reference: FridgeChef's `release/creo` screenshots (light,
   professional, food-app calibration) — not copied 1:1, own teal palette.
3. Palette (section 2), `npm run icons`.
4. Schema (section 3), `leftovers.ts`/`settings.ts` data layer.
5. Screens + bottom nav (lucide icons, English UI), modal add-flow with presets.
6. Stats screen (`DonutChart`/`BarChart`).
7. Daily reminder + haptics on resolve actions.
8. `npm run verify`.
9. Notify the user, wait for manual review via Expo Go.

---

## 6. Readiness checklist

- [x] `npm run verify` — all steps green (tsc, unit tests, check-rules, expo export)
- [x] No leftover `__PLACEHOLDER__`
- [x] `items.example.ts` removed, replaced with `leftovers.ts`/`settings.ts`
- [x] Both enabled permissions justified above (section 0.2)
- [x] Empty states: empty fridge, empty history
- [x] `daysLeft`/`freshnessLabel` covered by unit tests (pure function, no DB)
- [x] Add flow is an explicit modal, not a silent inline form
- [x] Stats screen with donut + bar chart
- [ ] Manual review via Expo Go (next step — waiting on the user)
