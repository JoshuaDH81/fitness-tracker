/**
 * RecompOS Interactive Dashboard Logic
 * Handles state persistence (localStorage), JSON backup export/import, macro math, timers, and SVG weight chart.
 */

(function () {
    const STORAGE_KEY = "recomp_os_state_v1";
  
    const defaultState = {
      mode: "rest",
      checkedMeals: {},
      customLogs: [],
      shopChecked: {},
      weights: [
        { date: new Date().toISOString().slice(0, 10), kg: DASHBOARD_DATA.baselineWeight }
      ]
    };
  
    let state = loadState();
    let timerInterval = null;
    let timerSecondsLeft = 0;
  
    const portions = {
      leanPro: 1,
      fattyPro: 0,
      carbs: 1,
      fats: 0
    };
  
    function loadState() {
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return saved ? { ...defaultState, ...saved } : { ...defaultState };
      } catch {
        return { ...defaultState };
      }
    }
  
    function saveState() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  
    function showToast(msg) {
      const toast = document.getElementById("toast");
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(toast._t);
      toast._t = setTimeout(() => toast.classList.remove("show"), 2400);
    }
  
    /* ---------------- JSON BACKUP EXPORT & IMPORT ---------------- */
    document.getElementById("exportDataBtn").addEventListener("click", () => {
      const payload = {
        app: "RecompOS",
        exportedAt: new Date().toISOString(),
        data: state
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const today = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `recomp-backup-${today}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Backup JSON downloaded");
    });
  
    const importFileInput = document.getElementById("importFileInput");
    document.getElementById("importDataBtn").addEventListener("click", () => {
      importFileInput.click();
    });
  
    importFileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
  
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          const importedData = parsed && parsed.data ? parsed.data : parsed;
  
          if (!importedData || typeof importedData !== "object" || !Array.isArray(importedData.weights)) {
            throw new Error("Invalid backup structure");
          }
  
          state = {
            mode: importedData.mode === "active" ? "active" : "rest",
            checkedMeals: importedData.checkedMeals || {},
            customLogs: Array.isArray(importedData.customLogs) ? importedData.customLogs : [],
            shopChecked: importedData.shopChecked || {},
            weights: importedData.weights.length ? importedData.weights : defaultState.weights
          };
  
          saveState();
          renderAll();
          showToast("Backup restored successfully!");
        } catch {
          showToast("Invalid JSON backup file");
        } finally {
          importFileInput.value = "";
        }
      };
      reader.readAsText(file);
    });
  
    /* ---------------- TABS ---------------- */
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
      });
    });
  
    /* ---------------- DAY MODE ---------------- */
    function renderDayMode() {
      document.querySelectorAll(".mode-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.mode === state.mode);
      });
      const t = DASHBOARD_DATA.targets[state.mode];
      document.getElementById("modeNote").textContent = t.note;
      document.getElementById("calTarget").textContent = t.calories;
      document.getElementById("proTarget").textContent = t.protein;
      document.getElementById("carbTarget").textContent = t.carbs;
      document.getElementById("fatTarget").textContent = t.fat;
      updateMacroTotals();
    }
  
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        saveState();
        renderDayMode();
      });
    });
  
    /* ---------------- DAILY MEALS & MACROS ---------------- */
    function renderDailyMeals() {
      const container = document.getElementById("dailyMealsList");
      container.innerHTML = "";
  
      DASHBOARD_DATA.dailyMeals.forEach((meal) => {
        const checked = Boolean(state.checkedMeals[meal.id]);
        const label = document.createElement("label");
        label.className = `check-item ${checked ? "done" : ""}`;
        label.innerHTML = `
          <input type="checkbox" ${checked ? "checked" : ""} />
          <div>
            <div class="item-title"><strong>${meal.title}</strong></div>
            <div class="item-meta">${meal.detail}</div>
            <div class="item-meta"><strong>${meal.cal} kcal</strong> &bull; ${meal.pro}g P &bull; ${meal.carb}g C &bull; ${meal.fat}g F</div>
          </div>
        `;
        label.querySelector("input").addEventListener("change", (e) => {
          state.checkedMeals[meal.id] = e.target.checked;
          saveState();
          renderDailyMeals();
          updateMacroTotals();
        });
        container.appendChild(label);
      });
    }
  
    function renderCustomLogs() {
      const container = document.getElementById("customLogsList");
      container.innerHTML = "";
  
      state.customLogs.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "custom-log-row";
        row.innerHTML = `
          <span><strong>${item.name}</strong> — ${item.cal} kcal (${item.pro}g P, ${item.carb}g C, ${item.fat}g F)</span>
          <button class="btn btn-xs btn-ghost" aria-label="Remove item">Remove</button>
        `;
        row.querySelector("button").addEventListener("click", () => {
          state.customLogs.splice(idx, 1);
          saveState();
          renderCustomLogs();
          updateMacroTotals();
        });
        container.appendChild(row);
      });
    }
  
    function updateMacroTotals() {
      let cal = 0, pro = 0, carb = 0, fat = 0;
  
      DASHBOARD_DATA.dailyMeals.forEach((meal) => {
        if (state.checkedMeals[meal.id]) {
          cal += meal.cal;
          pro += meal.pro;
          carb += meal.carb;
          fat += meal.fat;
        }
      });
  
      state.customLogs.forEach((item) => {
        cal += Number(item.cal) || 0;
        pro += Number(item.pro) || 0;
        carb += Number(item.carb) || 0;
        fat += Number(item.fat) || 0;
      });
  
      const t = DASHBOARD_DATA.targets[state.mode];
      document.getElementById("calConsumed").textContent = cal;
      document.getElementById("proConsumed").textContent = pro;
      document.getElementById("carbConsumed").textContent = carb;
      document.getElementById("fatConsumed").textContent = fat;
  
      document.getElementById("calBar").style.width = `${Math.min(100, (cal / t.calories) * 100)}%`;
      document.getElementById("proBar").style.width = `${Math.min(100, (pro / t.protein) * 100)}%`;
      document.getElementById("carbBar").style.width = `${Math.min(100, (carb / t.carbs) * 100)}%`;
      document.getElementById("fatBar").style.width = `${Math.min(100, (fat / t.fat) * 100)}%`;
    }
  
    document.getElementById("customFoodForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.customLogs.push({
        name: document.getElementById("customName").value.trim(),
        cal: Number(document.getElementById("customCal").value),
        pro: Number(document.getElementById("customPro").value),
        carb: Number(document.getElementById("customCarb").value) || 0,
        fat: Number(document.getElementById("customFat").value) || 0
      });
      e.target.reset();
      document.getElementById("customCarb").value = 0;
      document.getElementById("customFat").value = 0;
      saveState();
      renderCustomLogs();
      updateMacroTotals();
      showToast("Added to today's log");
    });
  
    document.getElementById("resetDayBtn").addEventListener("click", () => {
      state.checkedMeals = {};
      state.customLogs = [];
      saveState();
      renderDailyMeals();
      renderCustomLogs();
      updateMacroTotals();
      showToast("Today's meals cleared");
    });
  
    /* ---------------- WEIGHT TRACKER & SVG CHART ---------------- */
    function renderWeights() {
      const sorted = [...state.weights].sort((a, b) => a.date.localeCompare(b.date));
      const latest = sorted[sorted.length - 1]?.kg ?? DASHBOARD_DATA.baselineWeight;
      const recent7 = sorted.slice(-7);
      const avg7 = recent7.reduce((sum, w) => sum + w.kg, 0) / recent7.length;
      const delta = latest - DASHBOARD_DATA.baselineWeight;
  
      document.getElementById("latestWeight").textContent = `${latest.toFixed(2)} kg`;
      document.getElementById("avgWeight").textContent = `${avg7.toFixed(2)} kg`;
      const deltaEl = document.getElementById("deltaWeight");
      deltaEl.textContent = `${delta > 0 ? "+" : ""}${delta.toFixed(2)} kg`;
      deltaEl.style.color = delta <= 0 ? "var(--pro)" : "var(--carb)";
  
      const svg = document.getElementById("weightChart");
      const W = 420, H = 150, pad = 22;
      const vals = sorted.map((w) => w.kg);
      const minVal = Math.min(...vals) - 0.4;
      const maxVal = Math.max(...vals) + 0.4;
      const span = Math.max(0.5, maxVal - minVal);
  
      const points = sorted.map((entry, i) => {
        const x = sorted.length === 1 ? W / 2 : pad + (i / (sorted.length - 1)) * (W - pad * 2);
        const y = H - pad - ((entry.kg - minVal) / span) * (H - pad * 2);
        return { x, y, ...entry };
      });
  
      const polyline = points.map((p) => `${p.x},${p.y}`).join(" ");
      const circles = points
        .map(
          (p) =>
            `<circle cx="${p.x}" cy="${p.y}" r="4" fill="#38bdf8" />
             <text x="${p.x}" y="${p.y - 8}" fill="#94a3b8" font-size="10" text-anchor="middle">${p.kg.toFixed(1)}</text>`
        )
        .join("");
  
      svg.innerHTML = `
        <line x1="${pad}" y1="${H - pad}" x2="${W - pad}" y2="${H - pad}" stroke="#2a303c" />
        ${points.length > 1 ? `<polyline fill="none" stroke="#38bdf8" stroke-width="2.5" points="${polyline}" />` : ""}
        ${circles}
      `;
  
      const list = document.getElementById("weightHistoryList");
      list.innerHTML = "";
      [...sorted].reverse().forEach((entry) => {
        const li = document.createElement("li");
        li.innerHTML = `<span>${entry.date}</span><strong>${entry.kg.toFixed(2)} kg</strong>`;
        list.appendChild(li);
      });
    }
  
    document.getElementById("weightDate").value = new Date().toISOString().slice(0, 10);
    document.getElementById("weightForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const date = document.getElementById("weightDate").value;
      const kg = parseFloat(document.getElementById("weightInput").value);
      if (!date || isNaN(kg)) return;
  
      const existingIdx = state.weights.findIndex((w) => w.date === date);
      if (existingIdx >= 0) {
        state.weights[existingIdx].kg = kg;
      } else {
        state.weights.push({ date, kg });
      }
      saveState();
      renderWeights();
      document.getElementById("weightInput").value = "";
      showToast(`Logged ${kg.toFixed(2)} kg`);
    });
  
    /* ---------------- MEAL PREP & TIMERS ---------------- */
    function renderPrepAndShop() {
      const stepsEl = document.getElementById("prepStepsList");
      stepsEl.innerHTML = DASHBOARD_DATA.prepSteps
        .map((s) => `<li><strong>${s.title}:</strong> ${s.text}</li>`)
        .join("");
  
      const shopContainer = document.getElementById("shoppingListContainer");
      shopContainer.innerHTML = "";
  
      DASHBOARD_DATA.shoppingList.forEach((group, gIdx) => {
        const section = document.createElement("div");
        section.className = "shop-category";
        section.innerHTML = `<h4>${group.category}</h4>`;
  
        const listDiv = document.createElement("div");
        listDiv.className = "checklist";
  
        group.items.forEach((itemText, iIdx) => {
          const key = `${gIdx}-${iIdx}`;
          const checked = Boolean(state.shopChecked[key]);
          const label = document.createElement("label");
          label.className = `check-item ${checked ? "done" : ""}`;
          label.innerHTML = `
            <input type="checkbox" ${checked ? "checked" : ""} />
            <span class="item-title">${itemText}</span>
          `;
          label.querySelector("input").addEventListener("change", (e) => {
            state.shopChecked[key] = e.target.checked;
            saveState();
            renderPrepAndShop();
          });
          listDiv.appendChild(label);
        });
  
        section.appendChild(listDiv);
        shopContainer.appendChild(section);
      });
    }
  
    function formatTime(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      return `${m}:${s}`;
    }
  
    document.querySelectorAll(".timer-preset").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearInterval(timerInterval);
        timerSecondsLeft = Number(btn.dataset.mins) * 60;
        document.getElementById("timerText").textContent = formatTime(timerSecondsLeft);
        timerInterval = setInterval(() => {
          timerSecondsLeft--;
          document.getElementById("timerText").textContent = formatTime(Math.max(0, timerSecondsLeft));
          if (timerSecondsLeft <= 0) {
            clearInterval(timerInterval);
            showToast("Kitchen timer finished!");
          }
        }, 1000);
      });
    });
  
    document.getElementById("timerStopBtn").addEventListener("click", () => {
      clearInterval(timerInterval);
      timerSecondsLeft = 0;
      document.getElementById("timerText").textContent = "00:00";
    });
  
    document.getElementById("copyShopBtn").addEventListener("click", () => {
      const lines = DASHBOARD_DATA.shoppingList.flatMap((g) => [
        `\n${g.category.toUpperCase()}:`,
        ...g.items.map((item) => `- [ ] ${item}`)
      ]);
      navigator.clipboard.writeText(lines.join("\n").trim());
      showToast("Shopping list copied to clipboard");
    });
  
    document.getElementById("clearShopBtn").addEventListener("click", () => {
      state.shopChecked = {};
      saveState();
      renderPrepAndShop();
      showToast("Shopping list reset");
    });
  
    /* ---------------- APPS GUIDE ---------------- */
    function renderApps(filter = "all") {
      const grid = document.getElementById("appsGrid");
      const filtered = DASHBOARD_DATA.apps.filter((app) => {
        if (filter === "free-barcode") return app.freeBarcode;
        if (filter === "uk-db") return app.ukDb;
        return true;
      });
  
      grid.innerHTML = filtered
        .map(
          (app) => `
          <div class="app-card">
            <div class="card-header" style="margin-bottom:0.4rem;">
              <strong>${app.name}</strong>
              <span class="pill">${app.badge}</span>
            </div>
            <p class="muted">${app.summary}</p>
          </div>
        `
        )
        .join("");
    }
  
    document.getElementById("appFilter").addEventListener("change", (e) => renderApps(e.target.value));
    document.getElementById("copyMacrosBtn").addEventListener("click", () => {
      navigator.clipboard.writeText("Calories: 1950 kcal | Protein: 145g | Carbs: 205g | Fat: 60g");
      showToast("Macro targets copied");
    });
  
    /* ---------------- RESTAURANT ESTIMATOR ---------------- */
    function updateRestaurantEstimate() {
      const includeOil = document.getElementById("oilBufferToggle").checked;
      const cal =
        portions.leanPro * 210 +
        portions.fattyPro * 350 +
        portions.carbs * 215 +
        portions.fats * 125 +
        (includeOil ? 240 : 0);
  
      const pro = Math.round(portions.leanPro * 32 + portions.fattyPro * 27 + portions.carbs * 4 + portions.fats * 5);
      const carb = Math.round(portions.carbs * 42);
      const fat = Math.round(
        portions.leanPro * 4 + portions.fattyPro * 24 + portions.fats * 10 + (includeOil ? 26 : 0)
      );
  
      document.getElementById("estCal").textContent = Math.round(cal);
      document.getElementById("estPro").textContent = pro;
      document.getElementById("estMacroSplit").textContent = `Carbs: ${carb}g | Fat: ${fat}g`;
      return { cal: Math.round(cal), pro, carb, fat };
    }
  
    document.querySelectorAll(".stepper button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.portion;
        const delta = parseFloat(btn.dataset.delta);
        portions[key] = Math.max(0, portions[key] + delta);
        document.getElementById(`val-${key}`).textContent = portions[key];
        updateRestaurantEstimate();
      });
    });
  
    document.getElementById("oilBufferToggle").addEventListener("change", updateRestaurantEstimate);
  
    document.getElementById("logEstimateBtn").addEventListener("click", () => {
      const est = updateRestaurantEstimate();
      state.customLogs.push({
        name: "Restaurant / Pub Meal Estimate",
        ...est
      });
      saveState();
      renderCustomLogs();
      updateMacroTotals();
      showToast(`Logged ${est.cal} kcal meal to tracker`);
    });
  
    function renderPubSwaps() {
      document.getElementById("pubSwapsList").innerHTML = DASHBOARD_DATA.pubSwaps
        .map((s) => `<div class="swap-item"><strong>${s.title}:</strong> <span class="muted">${s.detail}</span></div>`)
        .join("");
    }
  
    function renderAll() {
      renderDayMode();
      renderDailyMeals();
      renderCustomLogs();
      renderWeights();
      renderPrepAndShop();
      renderApps(document.getElementById("appFilter").value);
      updateRestaurantEstimate();
      renderPubSwaps();
    }
  
    /* ---------------- INITIALIZE ---------------- */
    renderAll();
  })();