/**
 * RecompOS Configuration & Meal Data
 * Edit this file to customize your calorie targets, meals, shopping list, or restaurant presets.
 */

const DASHBOARD_DATA = {
    baselineWeight: 74.60,
  
    targets: {
      rest: {
        calories: 1950,
        protein: 145,
        carbs: 205,
        fat: 60,
        note: "Standard deficit day (~450 kcal below maintenance)."
      },
      active: {
        calories: 2125,
        protein: 145,
        carbs: 245,
        fat: 62,
        note: "Climbing / 5K run day (+175 kcal extra carbs for wall power & recovery)."
      }
    },
  
    dailyMeals: [
      {
        id: "meal-breakfast",
        title: "Breakfast: High-Protein Oats",
        detail: "60g rolled oats, 200ml semi-skimmed milk, 1 scoop (30g) protein powder, 80g berries",
        cal: 450,
        pro: 36,
        carb: 54,
        fat: 9
      },
      {
        id: "meal-lunch",
        title: "Lunch: Garlic Herb Chicken & Rice Bowl",
        detail: "160g cooked chicken breast, 160g cooked basmati rice, 120g roasted peppers & courgette, 1 tsp olive oil",
        cal: 540,
        pro: 52,
        carb: 58,
        fat: 10
      },
      {
        id: "meal-snack",
        title: "Pre-Climb / Afternoon Snack: Greek Yogurt & Banana",
        detail: "200g 0% fat Greek yogurt or Skyr, 1 medium banana, 1 tsp honey or 10g dark choc chips",
        cal: 275,
        pro: 22,
        carb: 38,
        fat: 3
      },
      {
        id: "meal-dinner",
        title: "Dinner: Lean Beef Chilli & Baby Potatoes",
        detail: "150g raw 5% beef mince, chopped tomatoes, 60g kidney beans, 220g roasted baby potatoes, 100g broccoli",
        cal: 690,
        pro: 38,
        carb: 66,
        fat: 16
      }
    ],
  
    prepSteps: [
      {
        title: "Oven (200°C fan, 25–30 mins)",
        text: "Toss 1.1kg halved baby potatoes with 1 tbsp olive oil, salt & smoked paprika on Tray 1. Toss 3 chopped peppers and 2 courgettes with 1 tsp olive oil & mixed herbs on Tray 2."
      },
      {
        title: "Hob – Pot 1 (15 mins)",
        text: "Rinse and boil 325g dry basmati rice in 650ml water until tender. Fluff and divide evenly across 5 lunch tubs."
      },
      {
        title: "Hob – Pan 2 (20 mins)",
        text: "Dice 1.05kg raw chicken breast, season with garlic granules, paprika, salt & pepper, and pan-fry in two batches with 1 tsp olive oil. Divide into the 5 rice tubs with roasted veg."
      },
      {
        title: "Hob – Pot 3 (25 mins)",
        text: "Brown 750g 5% fat beef mince with 1 diced onion and 2 garlic cloves. Add 2 tins chopped tomatoes, 1 drained tin kidney beans, 1 beef stock cube, cumin & chilli powder. Simmer 15 mins and portion with potatoes."
      },
      {
        title: "Daily Greens (2 mins/evening)",
        text: "Store 500g broccoli florets raw in the fridge and microwave 100g per evening for 2 minutes with a splash of water."
      }
    ],
  
    shoppingList: [
      {
        category: "Meat, Dairy & Alternatives",
        items: [
          "1.1 kg chicken breast fillets (2 standard packs)",
          "750g 5% fat lean beef mince",
          "1 kg tub 0% fat Greek yogurt or Skyr (Fage Total 0% / Arla Skyr)",
          "1 litre semi-skimmed milk (or unsweetened soy milk)"
        ]
      },
      {
        category: "Fruit & Veg",
        items: [
          "1.1 kg baby / new potatoes",
          "500g broccoli florets",
          "3 bell peppers (mixed colours)",
          "2 courgettes",
          "1 brown onion & 1 bulb garlic",
          "5 bananas",
          "1 bag frozen mixed berries (400g+)"
        ]
      },
      {
        category: "Cupboard & Pantry",
        items: [
          "Rolled porridge oats (min. 300g)",
          "Basmati rice (min. 325g dry)",
          "2 x 400g tins chopped tomatoes",
          "1 x 400g tin red kidney beans",
          "Whey or plant protein powder (5 scoops / ~150g)",
          "Olive oil, beef stock cubes, smoked paprika, cumin, chilli powder, garlic granules, hot sauce"
        ]
      }
    ],
  
    apps: [
      {
        name: "Cronometer",
        badge: "Best Free Overall",
        freeBarcode: true,
        ukDb: false,
        summary: "Generous free tier with barcode scanner, full macro/micronutrient tracking, and lab-verified database entries (shows ads)."
      },
      {
        name: "MyNetDiary",
        badge: "Cleanest Free UI",
        freeBarcode: true,
        ukDb: false,
        summary: "Free barcode scanner, macro tracking, and zero ads on the free tier—great if you want a distraction-free interface."
      },
      {
        name: "Nutracheck",
        badge: "Best UK Database",
        freeBarcode: false,
        ukDb: true,
        summary: "7-day free trial (~£30–£40/yr after). Every Tesco, Sainsbury's, Aldi, and Nando's item has a verified UK photo entry."
      },
      {
        name: "MyFitnessPal",
        badge: "Largest Social Base",
        freeBarcode: false,
        ukDb: true,
        summary: "Huge user database, though the barcode scanner now requires a paid Premium subscription."
      },
      {
        name: "MacroFactor",
        badge: "Auto-Adjusting",
        freeBarcode: false,
        ukDb: false,
        summary: "Paid subscription after trial. Automatically recalculates your weekly calorie target based on your morning weigh-in trend."
      }
    ],
  
    pubSwaps: [
      {
        title: "Mains: Grilled vs. Battered/Creamy",
        detail: "Pick grilled chicken, steak, fajitas, or grilled fish over fish & chips, pies, or creamy curries (saves 450–650 kcal)."
      },
      {
        title: "Sides: New Potatoes vs. Triple-Cooked Chips",
        detail: "Swap chunky chips (~500 kcal) for new potatoes, jacket potato, basmati rice, or extra seasonal veg (~180 kcal)."
      },
      {
        title: "Sauces: Always On The Side",
        detail: "Ask for peppercorn sauce, mayo, or dressing in a pot on the side. Dipping your fork saves 150–250 kcal effortlessly."
      },
      {
        title: "Drinks: Spirits + Diet Mixers vs. Pints",
        detail: "Gin & slimline tonic or vodka & Diet Coke (~60 kcal) vs. full-strength lager/IPA pints (~210–250 kcal each)."
      }
    ]
  };