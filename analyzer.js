/* ═══════════════════════════════════════════════════════════
   TerraceIQ — Complete Plant Database + Smart Placement
   ═══════════════════════════════════════════════════════════ */

const PLANTS = {
    high: {
        title: "🔴 High Sunlight Plants", color: "#dc2626",
        categories: {
            "🥬 Vegetables": [
                { name: "Tomato", icon: "🍅", pot: "12–18 inch", depth: "0.5 inch", water: "Daily light", sun: "Full Sun (6–8 hrs)", growth: "70–90 days", harvest: "Oct–Jan", cat: "Vegetable" },
                { name: "Chilli", icon: "🌶️", pot: "10–12 inch", depth: "0.25 inch", water: "Every 2 days", sun: "Full Sun (6–8 hrs)", growth: "80–100 days", harvest: "Nov–Feb", cat: "Vegetable" },
                { name: "Brinjal", icon: "🍆", pot: "12–15 inch", depth: "0.5 inch", water: "Every 2–3 days", sun: "Full Sun (6+ hrs)", growth: "65–85 days", harvest: "Oct–Mar", cat: "Vegetable" },
                { name: "Cucumber", icon: "🥒", pot: "12–15 inch", depth: "1 inch", water: "Daily", sun: "Full Sun (6+ hrs)", growth: "50–70 days", harvest: "Oct–Jan", cat: "Vegetable" },
                { name: "Spinach", icon: "🥬", pot: "8–10 inch", depth: "0.5 inch", water: "Every 2 days", sun: "Full Sun (5–6 hrs)", growth: "30–45 days", harvest: "Nov–Feb", cat: "Vegetable" },
            ],
            "🍋 Fruits": [
                { name: "Lemon", icon: "🍋", pot: "15–20 inch", depth: "1 inch", water: "Every 3 days", sun: "Full Sun (6–8 hrs)", growth: "6–9 months", harvest: "Year-round", cat: "Fruit" },
                { name: "Strawberry", icon: "🍓", pot: "10–12 inch", depth: "Surface", water: "Daily", sun: "Full Sun (6+ hrs)", growth: "60–90 days", harvest: "Dec–Mar", cat: "Fruit" },
                { name: "Watermelon", icon: "🍉", pot: "20–24 inch", depth: "1 inch", water: "Daily deep", sun: "Full Sun (8+ hrs)", growth: "80–100 days", harvest: "Apr–Jun", cat: "Fruit" },
            ],
            "🌸 Flowers": [
                { name: "Sunflower", icon: "🌻", pot: "12–15 inch", depth: "1 inch", water: "Weekly deep", sun: "Full Sun (6–8 hrs)", growth: "70–100 days", harvest: "Perennial", cat: "Flower" },
                { name: "Rose", icon: "🌹", pot: "12 inch", depth: "0.5 inch", water: "Every 2 days", sun: "Full Sun (6+ hrs)", growth: "Perennial", harvest: "Year-round", cat: "Flower" },
                { name: "Marigold", icon: "🌼", pot: "8–10 inch", depth: "0.25 inch", water: "Every 2 days", sun: "Full Sun (6+ hrs)", growth: "45–60 days", harvest: "Oct–May", cat: "Flower" },
                { name: "Hibiscus", icon: "🌺", pot: "12–15 inch", depth: "0.5 inch", water: "Daily in summer", sun: "Full Sun (6+ hrs)", growth: "Perennial", harvest: "Year-round", cat: "Flower" },
            ]
        }
    },
    medium: {
        title: "🟡 Medium Sunlight Plants", color: "#eab308",
        categories: {
            "🥬 Vegetables": [
                { name: "Carrot", icon: "🥕", pot: "10–12 inch", depth: "0.25 inch", water: "Every 2 days", sun: "Partial (3–5 hrs)", growth: "70–80 days", harvest: "Oct–Feb", cat: "Vegetable" },
                { name: "Lettuce", icon: "🥬", pot: "8–10 inch", depth: "0.25 inch", water: "Daily light", sun: "Partial (3–5 hrs)", growth: "30–45 days", harvest: "Nov–Feb", cat: "Vegetable" },
                { name: "Broccoli", icon: "🥦", pot: "12–15 inch", depth: "0.5 inch", water: "Every 2 days", sun: "Partial (4–5 hrs)", growth: "60–80 days", harvest: "Nov–Feb", cat: "Vegetable" },
                { name: "Onion", icon: "🧅", pot: "8–10 inch", depth: "0.5 inch", water: "Every 2 days", sun: "Partial (3–5 hrs)", growth: "90–120 days", harvest: "Nov–Mar", cat: "Vegetable" },
            ],
            "🍓 Fruits": [
                { name: "Strawberry (shade)", icon: "🍓", pot: "10–12 inch", depth: "Surface", water: "Daily", sun: "Partial (4–5 hrs)", growth: "60–90 days", harvest: "Dec–Mar", cat: "Fruit" },
                { name: "Cherry Tomato", icon: "🍅", pot: "10–12 inch", depth: "0.25 inch", water: "Every 2 days", sun: "Partial (4–5 hrs)", growth: "55–70 days", harvest: "Oct–Feb", cat: "Fruit" },
            ],
            "🌸 Flowers": [
                { name: "Jasmine", icon: "🌸", pot: "12–15 inch", depth: "0.5 inch", water: "Every 2–3 days", sun: "Partial (3–5 hrs)", growth: "Perennial", harvest: "Year-round", cat: "Flower" },
                { name: "Begonia", icon: "🌺", pot: "8–10 inch", depth: "Surface", water: "Every 2 days", sun: "Partial (3–4 hrs)", growth: "60–90 days", harvest: "Oct–Apr", cat: "Flower" },
                { name: "Petunia", icon: "🌼", pot: "8–12 inch", depth: "Surface", water: "Daily", sun: "Partial (3–5 hrs)", growth: "45–60 days", harvest: "Oct–May", cat: "Flower" },
            ]
        }
    },
    low: {
        title: "🟢 Low Sunlight Plants", color: "#16a34a",
        categories: {
            "🌿 Vegetables": [
                { name: "Mint", icon: "🌿", pot: "8–10 inch", depth: "0.25 inch", water: "Daily", sun: "Low (1–3 hrs)", growth: "30–40 days", harvest: "Year-round", cat: "Vegetable" },
                { name: "Coriander", icon: "🌱", pot: "6–8 inch", depth: "0.5 inch", water: "Every 2 days", sun: "Low (2–3 hrs)", growth: "25–30 days", harvest: "Oct–Mar", cat: "Vegetable" },
                { name: "Spinach (shade)", icon: "🥬", pot: "8–10 inch", depth: "0.5 inch", water: "Every 2 days", sun: "Low (2–3 hrs)", growth: "30–40 days", harvest: "Nov–Feb", cat: "Vegetable" },
            ],
            "🍓 Fruits": [
                { name: "Strawberry (indoor)", icon: "🍓", pot: "10–12 inch", depth: "Surface", water: "Daily", sun: "Indirect (2–3 hrs)", growth: "60–90 days", harvest: "Dec–Mar", cat: "Fruit" },
            ],
            "🌸 Flowers": [
                { name: "Peace Lily", icon: "🌸", pot: "10–12 inch", depth: "1 inch", water: "Every 5–7 days", sun: "Indirect (1–2 hrs)", growth: "Perennial", harvest: "Year-round", cat: "Flower" },
                { name: "Anthurium", icon: "🌺", pot: "8–10 inch", depth: "0.5 inch", water: "Weekly", sun: "Indirect (1–3 hrs)", growth: "Perennial", harvest: "Year-round", cat: "Flower" },
                { name: "Impatiens", icon: "🌸", pot: "8–10 inch", depth: "Surface", water: "Daily", sun: "Low (1–3 hrs)", growth: "45–60 days", harvest: "Oct–Apr", cat: "Flower" },
            ]
        }
    }
};

/* ── State ──────────────────────────────────────── */
let uploadedFile = null;
let analysisImageSrc = null;
let currentZone = null;
let currentCat = 'all';
const selectedPlants = new Set();
const selectedPlantData = new Map();

/* ── Elements ──────────────────────────────────── */
const uploadZone = document.getElementById('uploadZone'), fileInput = document.getElementById('fileInput'),
    fileChip = document.getElementById('fileChip'), fileNameEl = document.getElementById('fileName'),
    previewContainer = document.getElementById('previewContainer'), previewImg = document.getElementById('previewImg'),
    analyzeBtn = document.getElementById('analyzeBtn'), btnIcon = document.getElementById('btnIcon'),
    btnText = document.getElementById('btnText'), resultSection = document.getElementById('resultSection'),
    resultImg = document.getElementById('resultImg'), zoneCards = document.getElementById('zoneCards'),
    plantSection = document.getElementById('plantSection'), planSection = document.getElementById('planSection'),
    placementSection = document.getElementById('placementSection'), aiTip = document.getElementById('aiTip');

/* ── Drag & Drop ───────────────────────────────── */
uploadZone.addEventListener('dragover', e => { e.preventDefault(); uploadZone.classList.add('drag'); });
uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('drag'));
uploadZone.addEventListener('drop', e => { e.preventDefault(); uploadZone.classList.remove('drag'); const f = e.dataTransfer.files[0]; if (f && f.type.startsWith('image/')) handleFile(f); });
fileInput.addEventListener('change', e => { if (e.target.files[0]) handleFile(e.target.files[0]); });

function handleFile(file) {
    if (file.size > 10 * 1024 * 1024) { showToast('⚠ File too large. Max 10 MB.'); return; }
    uploadedFile = file; fileNameEl.textContent = file.name; fileChip.classList.add('visible');
    const r = new FileReader(); r.onload = e => { previewImg.src = e.target.result; previewContainer.classList.add('visible'); }; r.readAsDataURL(file);
    analyzeBtn.disabled = false; setWorkflowStep(1);
    resultSection.classList.remove('visible'); zoneCards.classList.remove('visible');
    plantSection.classList.remove('visible'); aiTip.classList.remove('visible'); placementSection.classList.remove('visible');
    showToast('✅ Image uploaded!');
}
function clearUpload() {
    uploadedFile = null; fileInput.value = ''; fileChip.classList.remove('visible'); previewContainer.classList.remove('visible');
    analyzeBtn.disabled = true; resultSection.classList.remove('visible'); zoneCards.classList.remove('visible');
    plantSection.classList.remove('visible'); aiTip.classList.remove('visible'); placementSection.classList.remove('visible'); setWorkflowStep(1);
}

/* ── Analysis ──────────────────────────────────── */
async function startAnalysis() {
    if (!uploadedFile) { showToast('⚠ Upload an image first!'); return; }
    analyzeBtn.disabled = true; btnIcon.innerHTML = '<span class="spinner"></span>'; btnText.textContent = 'Analyzing...';
    resultSection.classList.remove('visible'); zoneCards.classList.remove('visible');
    plantSection.classList.remove('visible'); aiTip.classList.remove('visible'); placementSection.classList.remove('visible');
    await animateWorkflow();
    const fd = new FormData(); fd.append('image', uploadedFile);
    try {
        const resp = await fetch('/analyze', { method: 'POST', body: fd }); const data = await resp.json();
        if (data.success) {
            analysisImageSrc = 'data:image/jpeg;base64,' + data.image;
            resultImg.src = analysisImageSrc; resultSection.classList.add('visible');
            document.getElementById('statHigh').textContent = data.stats.high + '%';
            document.getElementById('statMedium').textContent = data.stats.medium + '%';
            document.getElementById('statLow').textContent = data.stats.low + '%';
            zoneCards.classList.add('visible');
            document.getElementById('resultBadge').textContent = `🔴 ${data.stats.high}%  🟡 ${data.stats.medium}%  🟢 ${data.stats.low}%`;
            if (data.tip) { document.getElementById('tipText').textContent = data.tip; aiTip.classList.add('visible'); }
            // Show download section & AI recommendation section
            document.getElementById('aiRecommendSection').classList.add('visible');
            setWorkflowStep(8); showToast('Analysis complete!');
            setTimeout(() => resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 200);
        } else { showToast('❌ ' + (data.error || 'Failed')); setWorkflowStep(1); }
    } catch (e) { console.error(e); showToast('❌ Server not running!'); setWorkflowStep(1); }
    btnIcon.innerHTML = '🔍'; btnText.textContent = 'Analyze Sunlight Zones'; analyzeBtn.disabled = false;
}
function animateWorkflow() { return new Promise(r => { const s = [2, 3, 4, 5, 6, 7]; let i = 0; const iv = setInterval(() => { if (i < s.length) { setWorkflowStep(s[i]); i++; } else { clearInterval(iv); r(); } }, 350); }); }
function setWorkflowStep(n) { document.querySelectorAll('.wf-step').forEach(el => { const s = parseInt(el.dataset.step); el.classList.remove('active', 'done'); if (s < n) el.classList.add('done'); else if (s === n) el.classList.add('active'); }); }

/* ── Show Plants with Category Tabs ────────────── */
function showPlants(zone) {
    currentZone = zone; currentCat = 'all'; const data = PLANTS[zone]; if (!data) return;
    document.getElementById('psTitle').textContent = data.title;
    document.getElementById('psSub').textContent = 'Click a plant to add to your terrace plan. Double-click for details.';
    // Build tabs
    const tabs = document.getElementById('catTabs'); tabs.innerHTML = '';
    const allTab = document.createElement('div'); allTab.className = 'cat-tab active'; allTab.textContent = 'All'; allTab.onclick = () => filterCat('all', zone); tabs.appendChild(allTab);
    Object.keys(data.categories).forEach(cat => { const t = document.createElement('div'); t.className = 'cat-tab'; t.textContent = cat; t.onclick = () => filterCat(cat, zone); tabs.appendChild(t); });
    renderPlants(zone, 'all');
    plantSection.classList.add('visible');
    setTimeout(() => plantSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
}

function filterCat(cat, zone) {
    currentCat = cat;
    document.querySelectorAll('.cat-tab').forEach(t => { t.classList.toggle('active', t.textContent === cat || (cat === 'all' && t.textContent === 'All')); });
    renderPlants(zone, cat);
}

function renderPlants(zone, cat) {
    const data = PLANTS[zone]; const grid = document.getElementById('plantGrid'); grid.innerHTML = '';
    let items = [];
    if (cat === 'all') { Object.values(data.categories).forEach(arr => items.push(...arr)); }
    else { items = data.categories[cat] || []; }
    items.forEach(p => {
        const card = document.createElement('div');
        card.className = 'plant-card' + (selectedPlants.has(p.name) ? ' selected' : '');
        card.id = 'pc-' + p.name.replace(/[\s()]+/g, '-');
        const catClass = p.cat === 'Vegetable' ? 'veg' : p.cat === 'Fruit' ? 'fruit' : 'flower';
        card.innerHTML = `
      <div class="pc-header">
        <span class="pc-name">${p.icon} ${p.name}</span>
        <div class="pc-check">${selectedPlants.has(p.name) ? '✓' : ''}</div>
      </div>
      <span class="pc-cat ${catClass}">${p.cat}</span>
      <div class="pc-info">
        <div class="pc-item">🪴 <strong>${p.pot}</strong></div>
        <div class="pc-item">🌱 <strong>${p.depth}</strong></div>
        <div class="pc-item">💧 <strong>${p.water}</strong></div>
        <div class="pc-item">☀ <strong>${p.sun}</strong></div>
        <div class="pc-item">📈 <strong>${p.growth}</strong></div>
        <div class="pc-item">🌾 <strong>${p.harvest}</strong></div>
      </div>`;
        card.onclick = () => togglePlant(p, card, zone);
        card.addEventListener('dblclick', e => { e.preventDefault(); openModal(p, zone); });
        grid.appendChild(card);
    });
}

/* ── Toggle Plant ──────────────────────────────── */
function togglePlant(plant, card, zone) {
    if (selectedPlants.has(plant.name)) {
        selectedPlants.delete(plant.name); selectedPlantData.delete(plant.name);
        card.classList.remove('selected'); card.querySelector('.pc-check').textContent = '';
    } else {
        selectedPlants.add(plant.name); selectedPlantData.set(plant.name, { ...plant, zone });
        card.classList.add('selected'); card.querySelector('.pc-check').textContent = '✓';
        showToast('✅ ' + plant.name + ' added!');
    }
    updatePlan();
}
function removePlant(name) {
    selectedPlants.delete(name); selectedPlantData.delete(name);
    const card = document.getElementById('pc-' + name.replace(/[\s()]+/g, '-'));
    if (card) { card.classList.remove('selected'); card.querySelector('.pc-check').textContent = ''; }
    updatePlan(); placementSection.classList.remove('visible');
}
function updatePlan() {
    const tags = document.getElementById('planTags'); tags.innerHTML = '';
    if (selectedPlants.size === 0) { planSection.classList.remove('visible'); return; }
    selectedPlants.forEach(name => {
        const d = selectedPlantData.get(name);
        const tag = document.createElement('span'); tag.className = 'plan-tag';
        tag.innerHTML = `${d ? d.icon : '🌿'} ${name} <button onclick="removePlant('${name}')" title="Remove">✕</button>`;
        tags.appendChild(tag);
    });
    planSection.classList.add('visible');
}

/* ── Smart Placement ───────────────────────────── */
function showPlacement() {
    if (selectedPlants.size === 0) { showToast('⚠ Select plants first!'); return; }
    if (!analysisImageSrc) { showToast('⚠ Analyze your terrace first!'); return; }
    const container = document.getElementById('placementContainer');
    document.getElementById('placementImg').src = analysisImageSrc;
    // Remove old markers
    container.querySelectorAll('.plant-marker').forEach(m => m.remove());
    // Place markers
    const plants = [...selectedPlantData.values()];
    const zones = { high: { yMin: 10, yMax: 35 }, medium: { yMin: 35, yMax: 65 }, low: { yMin: 65, yMax: 90 } };
    let xOffset = { high: 10, medium: 10, low: 10 };
    plants.forEach((p, i) => {
        const z = zones[p.zone] || zones.medium;
        const marker = document.createElement('div'); marker.className = 'plant-marker';
        const x = xOffset[p.zone] || 10; const y = z.yMin + Math.random() * (z.yMax - z.yMin);
        marker.style.left = x + '%'; marker.style.top = y + '%';
        marker.style.animationDelay = (i * 0.15) + 's';
        marker.innerHTML = `${p.icon} ${p.name}
      <div class="marker-tooltip">
        <strong>${p.icon} ${p.name}</strong>
        Best Location: ${p.zone === 'high' ? 'Top (sunny)' : p.zone === 'medium' ? 'Middle area' : 'Shaded area'}<br>
        Sunlight: ${p.sun}<br>Pot: ${p.pot}
      </div>`;
        container.appendChild(marker);
        xOffset[p.zone] = (xOffset[p.zone] || 10) + 22;
        if (xOffset[p.zone] > 75) xOffset[p.zone] = 10;
    });
    // Tips
    const tips = [];
    if (plants.some(p => p.zone === 'high')) tips.push('🔴 Sun-loving plants placed in bright terrace areas.');
    if (plants.some(p => p.zone === 'medium')) tips.push('🟡 Medium-sun plants in partially shaded spots.');
    if (plants.some(p => p.zone === 'low')) tips.push('🟢 Shade plants near walls and covered areas.');
    document.getElementById('placementTip').textContent = tips.join(' ') || 'Place plants according to sunlight zones for best growth!';
    placementSection.classList.add('visible');
    setTimeout(() => placementSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 200);
    showToast('🪴 Plant placement ready!');
}

/* ── Modal ─────────────────────────────────────── */
function openModal(plant, zone) {
    const zc = zone === 'high' ? '#dc2626' : zone === 'medium' ? '#eab308' : '#16a34a';
    const isSel = selectedPlants.has(plant.name);
    document.getElementById('modalCard').innerHTML = `
    <div class="mc-header">
      <div class="mc-icon">${plant.icon}</div>
      <div class="mc-title"><h3>${plant.name}</h3>
        <span class="sun-tag" style="background:${zc}18;color:${zc};border:1px solid ${zc}44">${plant.sun}</span>
      </div><button class="mc-close" onclick="closeModal()">✕</button>
    </div>
    <div class="mc-body">
      <div class="mc-grid">
        <div class="mc-item"><div class="mi-label">🪴 Pot Size</div><div class="mi-value">${plant.pot}</div></div>
        <div class="mc-item"><div class="mi-label">🌱 Planting Depth</div><div class="mi-value">${plant.depth}</div></div>
        <div class="mc-item"><div class="mi-label">💧 Watering</div><div class="mi-value">${plant.water}</div></div>
        <div class="mc-item"><div class="mi-label">☀ Sunlight</div><div class="mi-value">${plant.sun}</div></div>
        <div class="mc-item"><div class="mi-label">📈 Growth Time</div><div class="mi-value">${plant.growth}</div></div>
        <div class="mc-item"><div class="mi-label">🌾 Harvest</div><div class="mi-value">${plant.harvest}</div></div>
      </div>
      <div class="mc-actions">
        <button class="mc-btn primary ${isSel ? 'remove' : ''}" onclick="toggleFromModal('${plant.name}','${zone}')">${isSel ? '✗ Remove' : '✅ Add to Plan'}</button>
        <a class="mc-btn secondary" href="terracemarket.html?plant=${encodeURIComponent(plant.name)}">🛒 Buy Seeds</a>
      </div>
    </div>`;
    document.getElementById('plantModal').classList.add('visible');
}
function toggleFromModal(name, zone) {
    const card = document.getElementById('pc-' + name.replace(/[\s()]+/g, '-'));
    const plant = [...Object.values(PLANTS)].flatMap(z => Object.values(z.categories).flat()).find(p => p.name === name);
    if (plant && card) togglePlant(plant, card, zone);
    else if (selectedPlants.has(name)) { selectedPlants.delete(name); selectedPlantData.delete(name); updatePlan(); }
    else { selectedPlants.add(name); if (plant) selectedPlantData.set(name, { ...plant, zone }); updatePlan(); showToast('✅ ' + name + ' added!'); }
    closeModal();
}
function closeModal() { document.getElementById('plantModal').classList.remove('visible'); }
document.getElementById('plantModal').addEventListener('click', e => { if (e.target === document.getElementById('plantModal')) closeModal(); });

/* ── Navigation ────────────────────────────────── */
function goCalendar() {
    if (selectedPlants.size === 0) { showToast('Select plants first!'); return; }
    // Store both plant names and full data for the calendar
    localStorage.setItem('terraSunPlants', JSON.stringify([...selectedPlants]));
    const plantDataArr = [];
    selectedPlantData.forEach((data, name) => {
        plantDataArr.push(data);
    });
    localStorage.setItem('terraSunPlantData', JSON.stringify(plantDataArr));
    localStorage.setItem('terraSunTerrace', 'My Terrace');
    window.location.href = 'plant-care-calendar.html';
}
function goMarket() {
    if (selectedPlants.size === 0) { showToast('Select plants first!'); return; }
    localStorage.setItem('terraSunPlants', JSON.stringify([...selectedPlants]));
    window.location.href = 'terracemarket.html';
}

/* ── Download Analysis Image ──────────────────── */
function downloadAnalysisImage() {
    if (!analysisImageSrc) { showToast('Analyze your terrace first!'); return; }
    const link = document.createElement('a');
    link.href = analysisImageSrc;
    link.download = 'terrace_sunlight_analysis.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Image downloaded successfully!');
}

/* ── Copy Prompt to Clipboard ─────────────────── */
function copyPrompt(btn, text) {
    navigator.clipboard.writeText(text).then(() => {
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => { btn.textContent = orig; btn.classList.remove('copied'); }, 2000);
        showToast('Prompt copied to clipboard!');
    }).catch(() => {
        // Fallback for older browsers
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy');
        document.body.removeChild(ta);
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => { btn.textContent = orig; btn.classList.remove('copied'); }, 2000);
        showToast('Prompt copied to clipboard!');
    });
}

/* ── Toast ──────────────────────────────────────── */
function showToast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2800); }

