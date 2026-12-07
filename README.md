# RecompOS — Climbing & Fat Loss Nutrition Dashboard

A lightweight, zero-dependency web dashboard built for body recomposition—tracking daily macros, morning weigh-in trends, 5-day batch-cook prep, a UK supermarket shopping list, and restaurant portion estimates.

## Customizing Targets, Meals & Shopping List
Open **`js/data.js`** to edit:
- **Baseline Weight:** `baselineWeight` (`74.60`)
- **Calorie & Macro Targets:** `targets.rest` (`1,950 kcal`) and `targets.active` (`2,125 kcal`)
- **Daily Template Meals:** `dailyMeals` array
- **Batch-Cook & Shopping List:** `prepSteps` and `shoppingList`

## Syncing Data Between Laptop & Phone
1. Click **Export JSON** on the **Daily Tracker & Weight** tab to save a backup file (`recomp-backup-YYYY-MM-DD.json`).
2. Send it to your other device (AirDrop, Google Drive, Saved Messages, or email).
3. Click **Import JSON** on the target device and select that file.