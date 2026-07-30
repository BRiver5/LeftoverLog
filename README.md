# LeftoverLog

**Know what's in there before it's too late.**

A local fridge tracker for leftovers. Log what you put in the fridge and how
long it's good for, get a clear warning as it approaches its use-by date, and
mark it eaten or tossed. History shows how much you actually save vs. waste.

## Features

- Quick-add leftovers with a food category and a shelf-life in days
- Fridge list sorted by soonest-to-expire, color-coded freshness label
- One-tap "Eaten" / "Toss" actions
- History log with an eaten-vs-tossed ratio
- Optional daily reminder to check the fridge

## Stack

- Expo SDK 54 + expo-router, TypeScript
- `expo-sqlite` — all persistence local on-device, no internet needed
- `expo-notifications` / `expo-haptics`
- `lucide-react-native` — all icons

## Run

```bash
npm install
npx expo start
```

`a` — Android, `i` — iOS, or scan the QR code with Expo Go.

## Project structure

```
app/            expo-router screens (Fridge, History, Settings)
src/
  theme/        palette, typography, spacing, motion
  db/           expo-sqlite schema + migrations
  data/         leftovers.ts, settings.ts
  lib/          freshness.ts (pure, tested), categories.ts (lucide icon map)
  services/     notifications, haptics
  components/   reusable UI primitives + BottomNav
tools/          icon generator, checks, rename script
```

## Data

Everything is stored locally on the device. No accounts, no internet required
to use the app.
