/* ============================================================
   US Toll Road Cost Calculator 2025 — script.js
   ============================================================ */

'use strict';

// ── Preset toll route data ─────────────────────────────────────────────────

const PRESETS = {
  northeast: [
    { name: 'NYC Congestion Pricing (Manhattan below 60th St)', system: 'MTA / TBTA', cashToll: 9.00, discount: 0,  freq: 'weekdays', roundTrip: false, note: 'Per entry, not per exit' },
    { name: 'George Washington Bridge (lower level)', system: 'Port Authority NY/NJ', cashToll: 17.00, discount: 15, freq: 'weekdays', roundTrip: true },
    { name: 'George Washington Bridge (upper level)', system: 'Port Authority NY/NJ', cashToll: 17.00, discount: 15, freq: 'weekdays', roundTrip: true },
    { name: 'Lincoln Tunnel', system: 'Port Authority NY/NJ', cashToll: 17.00, discount: 15, freq: 'weekdays', roundTrip: true },
    { name: 'Holland Tunnel', system: 'Port Authority NY/NJ', cashToll: 17.00, discount: 15, freq: 'weekdays', roundTrip: true },
    { name: 'Verrazzano-Narrows Bridge', system: 'MTA Bridges & Tunnels', cashToll: 6.94, discount: 15, freq: 'weekdays', roundTrip: false, note: 'Eastbound only (one-way toll)' },
    { name: 'Robert F. Kennedy Bridge (Triborough)', system: 'MTA Bridges & Tunnels', cashToll: 6.55, discount: 15, freq: 'weekdays', roundTrip: true },
    { name: 'Queens–Midtown Tunnel', system: 'MTA Bridges & Tunnels', cashToll: 6.55, discount: 15, freq: 'weekdays', roundTrip: true },
    { name: 'NY Thruway — Albany to NYC (I-87)', system: 'NY Thruway Authority', cashToll: 8.05, discount: 20, freq: 'weekly', roundTrip: true },
    { name: 'NJ Turnpike — Exit 6 to 14 (Newark)', system: 'NJTA', cashToll: 5.75, discount: 20, freq: 'weekdays', roundTrip: true },
    { name: 'NJ Turnpike — Exit 1 to 9 (Philadelphia area)', system: 'NJTA', cashToll: 3.75, discount: 20, freq: 'weekdays', roundTrip: true },
    { name: 'Garden State Pkwy — Northern Section', system: 'NJTA', cashToll: 1.50, discount: 25, freq: 'weekdays', roundTrip: true },
    { name: 'PA Turnpike — Philadelphia to Pittsburgh', system: 'PA Turnpike', cashToll: 40.00, discount: 15, freq: 'monthly', roundTrip: true },
    { name: 'PA Turnpike — Philadelphia to Valley Forge', system: 'PA Turnpike', cashToll: 5.10, discount: 15, freq: 'weekdays', roundTrip: true },
    { name: 'Massachusetts Pike (I-90) — Boston to Worcester', system: 'MassDOT', cashToll: 2.40, discount: 30, freq: 'weekdays', roundTrip: true },
    { name: 'CT Turnpike (I-95) — Greenwich to New Haven', system: 'CT DOT', cashToll: 1.40, discount: 30, freq: 'weekdays', roundTrip: true },
    { name: 'Chesapeake Bay Bridge (MD-50)', system: 'MDTA', cashToll: 6.00, discount: 20, freq: 'weekly', roundTrip: false },
    { name: 'Dulles Toll Road (VA-267)', system: 'MWAA', cashToll: 2.25, discount: 15, freq: 'weekdays', roundTrip: true },
    { name: 'I-495 Express Lanes (DC Beltway)', system: 'Transurban', cashToll: 4.50, discount: 15, freq: 'weekdays', roundTrip: true },
  ],
  florida: [
    { name: 'FL Turnpike — Miami to Fort Lauderdale', system: 'SunPass', cashToll: 4.00, discount: 25, freq: 'weekdays', roundTrip: true },
    { name: 'FL Turnpike — Orlando to Tampa', system: 'SunPass', cashToll: 7.50, discount: 25, freq: 'weekly', roundTrip: true },
    { name: 'I-95 Express (Miami — NB/SB)', system: 'SunPass', cashToll: 3.50, discount: 25, freq: 'weekdays', roundTrip: true },
    { name: 'I-75 Alligator Alley (Naples to Ft Lauderdale)', system: 'SunPass', cashToll: 5.00, discount: 25, freq: 'monthly', roundTrip: true },
    { name: 'Expressway Authority — Orlando area', system: 'SunPass / OOCEA', cashToll: 1.25, discount: 25, freq: 'weekdays', roundTrip: true },
    { name: 'Sawgrass Expressway (SR-869)', system: 'SunPass / OOCEA', cashToll: 2.25, discount: 25, freq: 'weekdays', roundTrip: true },
    { name: 'Homestead Extension FL Turnpike (HEFT)', system: 'SunPass', cashToll: 1.50, discount: 25, freq: 'weekdays', roundTrip: true },
    { name: 'Midpoint Memorial Bridge (Ft Myers)', system: 'SunPass', cashToll: 2.00, discount: 25, freq: 'weekdays', roundTrip: true },
    { name: 'I-4 Ultimate Express Lanes', system: 'SunPass', cashToll: 3.00, discount: 25, freq: 'weekdays', roundTrip: true },
  ],
  texas: [
    { name: 'Dallas North Tollway — Full Length', system: 'NTTA / TxTAG', cashToll: 4.50, discount: 50, freq: 'weekdays', roundTrip: true },
    { name: 'President George Bush Turnpike (SH-190)', system: 'NTTA / TxTAG', cashToll: 3.50, discount: 50, freq: 'weekdays', roundTrip: true },
    { name: 'Sam Rayburn Tollway (SH-121)', system: 'NTTA / TxTAG', cashToll: 3.00, discount: 50, freq: 'weekdays', roundTrip: true },
    { name: 'Loop 1 (MoPac) Express — Austin', system: 'CTRMA / TxTAG', cashToll: 2.00, discount: 50, freq: 'weekdays', roundTrip: true },
    { name: 'TX-130 (Central Texas Tollway)', system: 'TxDOT / TxTAG', cashToll: 5.00, discount: 50, freq: 'weekly', roundTrip: true },
    { name: 'SH-45 N / SH-45 SE — Austin', system: 'CTRMA / TxTAG', cashToll: 1.75, discount: 50, freq: 'weekdays', roundTrip: true },
    { name: 'Hardy Toll Road — Houston', system: 'HCTRA / TxTAG', cashToll: 2.25, discount: 50, freq: 'weekdays', roundTrip: true },
    { name: 'Sam Houston Tollway (Beltway 8)', system: 'HCTRA / TxTAG', cashToll: 3.00, discount: 50, freq: 'weekdays', roundTrip: true },
    { name: 'Westpark Tollway — Houston', system: 'HCTRA / TxTAG', cashToll: 2.00, discount: 50, freq: 'weekdays', roundTrip: true },
    { name: 'TX-99 Grand Pkwy — Houston', system: 'TxDOT / TxTAG', cashToll: 2.50, discount: 50, freq: 'weekdays', roundTrip: true },
  ],
  illinois: [
    { name: 'I-90/94 Jane Addams / Kennedy Expwy', system: 'Illinois Tollway / I-Pass', cashToll: 3.10, discount: 50, freq: 'weekdays', roundTrip: true },
    { name: 'I-88 Ronald Reagan Memorial Tollway', system: 'Illinois Tollway / I-Pass', cashToll: 4.50, discount: 50, freq: 'weekdays', roundTrip: true },
    { name: 'I-355 North–South Tollway', system: 'Illinois Tollway / I-Pass', cashToll: 2.00, discount: 50, freq: 'weekdays', roundTrip: true },
    { name: 'I-294 Tri-State Tollway', system: 'Illinois Tollway / I-Pass', cashToll: 3.85, discount: 50, freq: 'weekdays', roundTrip: true },
    { name: 'I-190 Airport Expressway (O\'Hare)', system: 'Illinois Tollway / I-Pass', cashToll: 1.20, discount: 50, freq: 'weekly', roundTrip: true },
    { name: 'Chicago Skyway (I-90)', system: 'Chicago Skyway / I-Pass', cashToll: 5.40, discount: 15, freq: 'weekdays', roundTrip: true },
    { name: 'IL Route 390 Elgin–O\'Hare Western Access', system: 'Illinois Tollway / I-Pass', cashToll: 1.55, discount: 50, freq: 'weekdays', roundTrip: true },
  ],
  california: [
    { name: 'Bay Bridge (I-80) — Westbound only', system: 'FasTrak', cashToll: 7.00, discount: 0,  freq: 'weekdays', roundTrip: false, note: 'Cash accepted; no FasTrak discount — lane access only' },
    { name: 'Golden Gate Bridge — Southbound only', system: 'FasTrak', cashToll: 9.40, discount: 0,  freq: 'weekdays', roundTrip: false, note: 'Electronic tolling only — FasTrak or invoice' },
    { name: 'San Mateo–Hayward Bridge', system: 'FasTrak', cashToll: 6.00, discount: 0,  freq: 'weekdays', roundTrip: false },
    { name: 'Carquinez Bridge (I-80)', system: 'FasTrak', cashToll: 7.00, discount: 0,  freq: 'weekly', roundTrip: false },
    { name: 'SR-91 Express Lanes — Riverside to Orange County', system: 'FasTrak', cashToll: 5.50, discount: 0,  freq: 'weekdays', roundTrip: true, note: 'Dynamic pricing; this is an average' },
    { name: 'I-15 Express Lanes — San Diego', system: 'FasTrak', cashToll: 4.00, discount: 0,  freq: 'weekdays', roundTrip: true, note: 'Dynamic pricing; this is an average' },
    { name: 'I-10 ExpressLanes — Los Angeles', system: 'FasTrak', cashToll: 3.00, discount: 0,  freq: 'weekdays', roundTrip: true, note: 'Dynamic pricing; this is an average' },
    { name: 'I-110 ExpressLanes — Los Angeles', system: 'FasTrak', cashToll: 2.50, discount: 0,  freq: 'weekdays', roundTrip: true, note: 'Dynamic pricing; this is an average' },
  ],
};

// ── Frequency → trips per year ──────────────────────────────────────────────

const FREQ_ANNUAL = {
  daily:     365,
  weekdays:  260,
  '3x':      156,
  '2x':      104,
  weekly:    52,
  biweekly:  26,
  monthly:   12,
};

const FREQ_LABELS = {
  daily:     'Daily (7×/wk)',
  weekdays:  'Weekdays (5×/wk)',
  '3x':      '3× per week',
  '2x':      '2× per week',
  weekly:    'Weekly',
  biweekly:  'Every 2 weeks',
  monthly:   'Monthly',
};

// ── State ───────────────────────────────────────────────────────────────────

let trips = [];         // { id, name, cashToll, discount, freq, roundTrip }
let nextId = 1;

// ── DOM refs ────────────────────────────────────────────────────────────────

const regionTabs       = document.getElementById('regionTabs');
const presetGrid       = document.getElementById('presetGrid');
const tripListEl       = document.getElementById('tripList');
const vehicleClassEl   = document.getElementById('vehicleClass');
const transponderEl    = document.getElementById('transponderSelect');
const transponderFeeEl = document.getElementById('transponderFee');
const selfEmployedEl   = document.getElementById('selfEmployed');
const addTripBtn       = document.getElementById('addTripBtn');
const addCongestionBtn = document.getElementById('addCongestionBtn');

// Result elements
const resultsEmpty   = document.getElementById('resultsEmpty');
const resultsContent = document.getElementById('resultsContent');
const sumDailyCash   = document.getElementById('sumDailyCash');
const sumWeeklyCash  = document.getElementById('sumWeeklyCash');
const sumMonthlyCash = document.getElementById('sumMonthlyCash');
const sumAnnualCash  = document.getElementById('sumAnnualCash');
const sumDailyTrans  = document.getElementById('sumDailyTrans');
const sumWeeklyTrans = document.getElementById('sumWeeklyTrans');
const sumMonthlyTrans= document.getElementById('sumMonthlyTrans');
const sumAnnualTrans = document.getElementById('sumAnnualTrans');
const savingsAmount  = document.getElementById('savingsAmount');
const savingsSub     = document.getElementById('savingsSub');
const breakevenLine  = document.getElementById('breakevenLine');
const deductionBox   = document.getElementById('deductionBox');
const deductionText  = document.getElementById('deductionText');
const resultsTableBody = document.getElementById('resultsTableBody');

// ── Helpers ─────────────────────────────────────────────────────────────────

const fmt = (n) => '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

function vehicleMultiplier() {
  return parseFloat(vehicleClassEl.value) || 1.0;
}

function annualCashForTrip(trip) {
  const mult      = vehicleMultiplier();
  const tollPerWay = trip.cashToll * mult;
  const tollPerTrip = trip.roundTrip ? tollPerWay * 2 : tollPerWay;
  return tollPerTrip * FREQ_ANNUAL[trip.freq];
}

function annualTransForTrip(trip) {
  const mult       = vehicleMultiplier();
  const tollPerWay = trip.cashToll * mult;
  const discounted = tollPerWay * (1 - trip.discount / 100);
  const tollPerTrip = trip.roundTrip ? discounted * 2 : discounted;
  return tollPerTrip * FREQ_ANNUAL[trip.freq];
}

// ── LocalStorage ────────────────────────────────────────────────────────────

function saveToStorage() {
  try {
    localStorage.setItem('us_toll_trips', JSON.stringify(trips));
    localStorage.setItem('us_toll_nextid', String(nextId));
    localStorage.setItem('us_toll_vehicle', vehicleClassEl.value);
    localStorage.setItem('us_toll_transponder', transponderEl.value);
    localStorage.setItem('us_toll_fee', transponderFeeEl.value);
    localStorage.setItem('us_toll_selfemployed', selfEmployedEl.checked ? '1' : '0');
  } catch (_) {}
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem('us_toll_trips');
    if (raw) trips = JSON.parse(raw);
    const nid = localStorage.getItem('us_toll_nextid');
    if (nid) nextId = parseInt(nid, 10);
    const veh = localStorage.getItem('us_toll_vehicle');
    if (veh) vehicleClassEl.value = veh;
    const tr = localStorage.getItem('us_toll_transponder');
    if (tr) transponderEl.value = tr;
    const fee = localStorage.getItem('us_toll_fee');
    if (fee) transponderFeeEl.value = fee;
    const se = localStorage.getItem('us_toll_selfemployed');
    if (se) selfEmployedEl.checked = se === '1';
  } catch (_) {}
}

// ── Render Trip List ─────────────────────────────────────────────────────────

function renderTrips() {
  tripListEl.innerHTML = '';
  if (trips.length === 0) {
    tripListEl.innerHTML = '<p style="color:var(--text-dim);font-size:0.85rem;text-align:center;padding:16px 0;">No routes added yet. Use Quick Add or fill in the form below.</p>';
    return;
  }

  trips.forEach((trip) => {
    const annCash  = annualCashForTrip(trip);
    const annTrans = annualTransForTrip(trip);
    const saving   = annCash - annTrans;

    const div = document.createElement('div');
    div.className = 'trip-item';
    div.dataset.id = trip.id;

    div.innerHTML = `
      <div class="trip-info">
        <div class="trip-name">${escHtml(trip.name)}</div>
        <div class="trip-meta">
          <span>${FREQ_LABELS[trip.freq]}</span>
          <span>${trip.roundTrip ? 'Round Trip' : 'One Way'}</span>
          ${trip.discount > 0 ? `<span>${trip.discount}% transponder discount</span>` : ''}
        </div>
        <div class="trip-meta" style="margin-top:6px;">
          <span class="trip-tag cash">Cash: ${fmt(trip.cashToll)}/way → ${fmt(annCash)}/yr</span>
          ${trip.discount > 0 ? `<span class="trip-tag trans">Transponder: ${fmt(annTrans)}/yr — Save ${fmt(saving)}/yr</span>` : ''}
        </div>
      </div>
      <div class="trip-actions">
        <button class="btn-remove" data-remove="${trip.id}">✕ Remove</button>
      </div>
    `;
    tripListEl.appendChild(div);
  });

  // Remove buttons
  tripListEl.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.remove, 10);
      trips = trips.filter((t) => t.id !== id);
      saveToStorage();
      renderAll();
    });
  });
}

// ── Render Results ───────────────────────────────────────────────────────────

function renderResults() {
  if (trips.length === 0) {
    resultsEmpty.style.display = '';
    resultsContent.style.display = 'none';
    return;
  }

  resultsEmpty.style.display = 'none';
  resultsContent.style.display = '';

  // Totals
  let totalAnnualCash  = 0;
  let totalAnnualTrans = 0;

  trips.forEach((trip) => {
    totalAnnualCash  += annualCashForTrip(trip);
    totalAnnualTrans += annualTransForTrip(trip);
  });

  // Add transponder annual fee
  const monthlyFee = parseFloat(transponderFeeEl.value) || 0;
  const annualFee  = monthlyFee * 12;
  totalAnnualTrans += annualFee;

  const annSavings = totalAnnualCash - totalAnnualTrans;

  // Fill summary boxes
  sumDailyCash.textContent   = fmt(totalAnnualCash / 365);
  sumWeeklyCash.textContent  = fmt(totalAnnualCash / 52);
  sumMonthlyCash.textContent = fmt(totalAnnualCash / 12);
  sumAnnualCash.textContent  = fmt(totalAnnualCash);

  sumDailyTrans.textContent   = fmt(totalAnnualTrans / 365);
  sumWeeklyTrans.textContent  = fmt(totalAnnualTrans / 52);
  sumMonthlyTrans.textContent = fmt(totalAnnualTrans / 12);
  sumAnnualTrans.textContent  = fmt(totalAnnualTrans);

  savingsAmount.textContent = fmt(Math.max(annSavings, 0));

  // Savings sub line
  if (transponderEl.value !== 'none') {
    const transponderName = transponderEl.options[transponderEl.selectedIndex].text.split(' ')[0];
    savingsSub.textContent = `With ${transponderName}${annualFee > 0 ? ` (after ${fmt(annualFee)}/yr fee)` : ''}`;
    // Break-even
    if (annSavings > 0) {
      breakevenLine.textContent = `You break even after ${calcBreakeven()} of use.`;
    } else {
      breakevenLine.textContent = transponderEl.value !== 'none'
        ? 'At your current toll volume, a transponder has minimal financial benefit — but still saves time.'
        : '';
    }
  } else {
    savingsSub.textContent  = 'Select a transponder program above to see savings.';
    breakevenLine.textContent = '';
  }

  // Deduction box
  if (selfEmployedEl.checked && totalAnnualCash > 0) {
    deductionBox.style.display = '';
    const taxSaving22 = totalAnnualCash * 0.22;
    const taxSaving24 = totalAnnualCash * 0.24;
    deductionText.textContent =
      `Your annual toll expense of ${fmt(totalAnnualCash)} is fully deductible as a business travel expense (Schedule C / Form 1040). ` +
      `Estimated tax savings: ${fmt(taxSaving22)} – ${fmt(taxSaving24)} depending on your effective tax bracket. Keep all toll receipts or use your transponder account statement.`;
  } else {
    deductionBox.style.display = 'none';
  }

  // Per-trip table
  resultsTableBody.innerHTML = '';
  trips.forEach((trip) => {
    const ac = annualCashForTrip(trip);
    const at = annualTransForTrip(trip);
    const save = ac - at;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${escHtml(trip.name)}</td>
      <td>${FREQ_LABELS[trip.freq]}${trip.roundTrip ? ' (RT)' : ' (OW)'}</td>
      <td>${fmt(ac)}</td>
      <td class="td-green">${trip.discount > 0 ? fmt(at) : '—'}</td>
      <td class="td-save">${trip.discount > 0 ? fmt(save) : '—'}</td>
    `;
    resultsTableBody.appendChild(tr);
  });

  // Totals row
  const ttr = document.createElement('tr');
  ttr.style.fontWeight = '700';
  ttr.innerHTML = `
    <td colspan="2" style="color:var(--text-muted);">TOTAL</td>
    <td>${fmt(totalAnnualCash)}</td>
    <td class="td-green">${fmt(totalAnnualTrans)}</td>
    <td class="td-save">${fmt(Math.max(annSavings, 0))}</td>
  `;
  resultsTableBody.appendChild(ttr);
}

function calcBreakeven() {
  // Most transponders are free or <$36/yr, so the payback period is very short.
  const monthlyFee = parseFloat(transponderFeeEl.value) || 0;
  if (monthlyFee === 0) return 'the first trip';

  let totalAnnualCash  = 0;
  let totalAnnualTrans = 0;
  trips.forEach((trip) => {
    totalAnnualCash  += annualCashForTrip(trip);
    totalAnnualTrans += annualTransForTrip(trip);
  });

  const monthlySaving = (totalAnnualCash - totalAnnualTrans) / 12;
  if (monthlySaving <= 0) return 'never at current toll volume';
  const months = monthlyFee / monthlySaving;
  if (months < 1)  return 'less than a month';
  if (months < 2)  return 'about 1 month';
  if (months < 12) return `about ${Math.ceil(months)} months`;
  return 'over a year';
}

// ── Render Presets ───────────────────────────────────────────────────────────

let activeRegion = 'northeast';

function renderPresets(region) {
  presetGrid.innerHTML = '';
  const list = PRESETS[region] || [];
  list.forEach((p) => {
    const alreadyAdded = trips.some(
      (t) => t.name === p.name && t.cashToll === p.cashToll
    );
    const card = document.createElement('div');
    card.className = 'preset-card' + (alreadyAdded ? ' added' : '');
    card.innerHTML = `
      <div class="preset-name">${escHtml(p.name)}</div>
      <div class="preset-detail">${escHtml(p.system)}</div>
      ${p.note ? `<div class="preset-detail" style="font-style:italic;">${escHtml(p.note)}</div>` : ''}
      <div class="preset-toll">Cash: ${fmt(p.cashToll)}/way &nbsp;·&nbsp; ${p.discount > 0 ? p.discount + '% transponder discount' : 'No transponder discount'}</div>
      <div class="preset-add-label">${alreadyAdded ? '✓ Added to your trips' : '+ Click to add'}</div>
    `;
    if (!alreadyAdded) {
      card.addEventListener('click', () => {
        addTrip({
          name:      p.name,
          cashToll:  p.cashToll,
          discount:  p.discount,
          freq:      p.freq,
          roundTrip: p.roundTrip !== undefined ? p.roundTrip : true,
        });
      });
    }
    presetGrid.appendChild(card);
  });
}

// ── Add Trip ─────────────────────────────────────────────────────────────────

function addTrip({ name, cashToll, discount, freq, roundTrip }) {
  trips.push({
    id: nextId++,
    name,
    cashToll,
    discount,
    freq,
    roundTrip,
  });
  saveToStorage();
  renderAll();
}

// ── Render All ───────────────────────────────────────────────────────────────

function renderAll() {
  renderTrips();
  renderResults();
  renderPresets(activeRegion);
}

// ── Event Listeners ──────────────────────────────────────────────────────────

// Region tabs
regionTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  regionTabs.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  activeRegion = btn.dataset.region;
  renderPresets(activeRegion);
});

// Add trip form
addTripBtn.addEventListener('click', () => {
  const name      = document.getElementById('newTripName').value.trim();
  const cashToll  = parseFloat(document.getElementById('newTripToll').value);
  const discount  = parseFloat(document.getElementById('newTripDiscount').value) || 0;
  const freq      = document.getElementById('newTripFreq').value;
  const roundTrip = document.getElementById('newTripRoundTrip').checked;

  if (!name) {
    alert('Please enter a route name.');
    return;
  }
  if (isNaN(cashToll) || cashToll < 0) {
    alert('Please enter a valid toll amount.');
    return;
  }

  addTrip({ name, cashToll, discount, freq, roundTrip });

  // Clear form
  document.getElementById('newTripName').value    = '';
  document.getElementById('newTripToll').value    = '';
  document.getElementById('newTripDiscount').value= '25';
  document.getElementById('newTripFreq').value    = 'weekdays';
  document.getElementById('newTripRoundTrip').checked = true;
});

// Add congestion pricing button
addCongestionBtn.addEventListener('click', () => {
  const alreadyAdded = trips.some((t) => t.name.includes('NYC Congestion Pricing'));
  if (alreadyAdded) {
    alert('NYC Congestion Pricing is already in your trip list.');
    return;
  }
  addTrip({
    name:      'NYC Congestion Pricing (Manhattan below 60th St)',
    cashToll:  9.00,
    discount:  0,
    freq:      'weekdays',
    roundTrip: false,
  });
});

// Global settings
[vehicleClassEl, transponderEl, transponderFeeEl, selfEmployedEl].forEach((el) => {
  el.addEventListener('change', () => {
    saveToStorage();
    renderAll();
  });
});

// Also update on transponder selection to auto-fill fee
transponderEl.addEventListener('change', () => {
  const fees = {
    none: 0, ezpass: 1.00, sunpass: 0, txtag: 0, ipass: 0, fastrak: 0
  };
  const program = transponderEl.value;
  if (program in fees) transponderFeeEl.value = fees[program];
  saveToStorage();
  renderAll();
});

// Copy donation address buttons
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const addr = document.getElementById(targetId).textContent.trim();
    navigator.clipboard.writeText(addr).then(() => {
      btn.textContent = 'Copied!';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('copied');
      }, 2000);
    }).catch(() => {
      // Fallback for older browsers
      const ta = document.createElement('textarea');
      ta.value = addr;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      btn.textContent = 'Copied!';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('copied');
      }, 2000);
    });
  });
});

// ── Utility ──────────────────────────────────────────────────────────────────

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── Init ─────────────────────────────────────────────────────────────────────

loadFromStorage();
renderAll();
