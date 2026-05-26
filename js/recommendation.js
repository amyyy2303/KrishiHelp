/**
 * Rule-Based Agronomic Computational Logic Decision System Interface Matrix Engine
 */
class RecommendationEngine {
    constructor() {
        this.form = document.getElementById("recommendationForm");
        this.historyBody = document.getElementById("historyTableBody");
        this.clearBtn = document.getElementById("clearHistoryBtn");
        this.init();
    }
    init() {
        if (!this.form) return;
        this.form.addEventListener("submit", (e) => {
            e.preventDefault();
            this.computeMatrix();
        });
        if (this.clearBtn) {
            this.clearBtn.addEventListener("click", () => {
                StorageEngine.set("krshi_logs", []);
                this.renderHistoryTable();
            });
        }
        this.renderHistoryTable();
    }
    computeMatrix() {
        const N = parseInt(document.getElementById("soilN").value);
        const P = parseInt(document.getElementById("soilP").value);
        const K = parseInt(document.getElementById("soilK").value);
        const T = parseFloat(document.getElementById("soilTemp").value);
        const H = parseInt(document.getElementById("soilHumidity").value);
        const R = parseInt(document.getElementById("soilRain").value);
        const pH = parseFloat(document.getElementById("soilPH").value);

        // Core Requirement: Structural Rules Matching Engine Evaluation Chain Pipeline
        let crop = "Wheat"; // Standard baseline structural operational configuration fall-through yield
        if (R > 200 && pH > 6.0) {
            crop = "Rice";
        } else if (R < 100) {
            crop = "Millet";
        } else if (T > 30 && H > 70) {
            crop = "Cotton";
        } else if (pH >= 5.5 && pH <= 6.5 && N > 80) {
            crop = "Maize";
        }

        // Core Requirement: Crop Health Mapping Evaluation Matrix Array Config Modules
        let health = "Good";
        if (T > 35 && R < 80) {
            health = "Poor";
        } else if ((T > 32 && R < 120) || pH < 5.5 || pH > 7.5) {
            health = "Moderate";
        }

        // Core Requirement: Suggestions Array Stream Generator Logic Engine Pipeline Processing Block
        let suggestions = [];
        if (T > 32) suggestions.push("If temperature is high, increase irrigation frequency parameters to avoid heat scaling stress.");
        if (H > 75) suggestions.push("If humidity is high, fungal diseases may occur. Implement monitoring processing checks.");
        if (R < 90) suggestions.push("If rainfall is low, water crop tomorrow manually to support systematic root distribution vectors.");
        if (pH < 6.0) suggestions.push("If soil pH is low, improve soil quality by integrating calculated agricultural lime distribution layers.");
        if (pH > 7.5) suggestions.push("If soil pH is high, integrate compound sulphur metrics to lower total alkalinity profiles.");
        if (N < 50) suggestions.push("Nitrogen trace reading metrics are low. Introduce optimized urea or nitrogen organic matrices components.");

        if (suggestions.length === 0) suggestions.push("All verified target soil metric matrices track within standard operational parameters. Maintain normal rotation sequences.");

        // Update UI Outputs
        this.updateUI(crop, health, suggestions);

        // Append generated dataset array records matrix entry payload immediately to persistence storage engines
        const logEntry = {
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
            npk: `N:${N} P:${P} K:${K}`,
            env: `T:${T}°C H:${H}% R:${R}mm pH:${pH}`,
            crop: crop,
            health: health
        };
        
        let logs = StorageEngine.get("krshi_logs") || [];
        logs.unshift(logEntry); // Prepend to verify fresh data updates rendering instantly inside target viewports
        StorageEngine.set("krshi_logs", logs);
        this.renderHistoryTable();
    }
    updateUI(crop, health, suggestions) {
        const cropPill = document.querySelector(".crop-result-pill");
        const healthBadge = document.getElementById("healthBadge");
        const suggestionsList = document.getElementById("suggestionsList");

        if (cropPill) cropPill.innerText = crop;
        
        if (healthBadge) {
            healthBadge.innerText = health;
            healthBadge.className = "health-badge"; // Clear legacy tags classes mapping traces configuration values
            if (health === "Good") healthBadge.classList.add("status-good");
            if (health === "Moderate") healthBadge.classList.add("status-moderate");
            if (health === "Poor") healthBadge.classList.add("status-poor");
            document.getElementById("healthDescription").innerText = `Calculated environmental telemetry parameters reflect a ${health} operational yield expectation.`;
        }

        if (suggestionsList) {
            suggestionsList.innerHTML = "";
            suggestions.forEach(str => {
                const li = document.createElement("li");
                li.innerText = str;
                suggestionsList.appendChild(li);
            });
        }
    }
    renderHistoryTable() {
        if (!this.historyBody) return;
        const logs = StorageEngine.get("krshi_logs") || [];
        if (logs.length === 0) {
            this.historyBody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No computations verified within browser sandboxed memory storage instances.</td></tr>`;
            return;
        }
        this.historyBody.innerHTML = "";
        logs.forEach(log => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${log.timestamp}</td>
                <td><strong>${log.npk}</strong></td>
                <td>${log.env}</td>
                <td><span class="text-primary font-weight-bold">${log.crop}</span></td>
                <td><span class="text-info">${log.health}</span></td>
            `;
            this.historyBody.appendChild(tr);
        });
    }
}