// ── Bangun diagram node DFA ──
function buildNodeDiagram(finalState, visitedStates) {
  const container = document.getElementById('dfaNodes');
  container.innerHTML = '';

  STATES.forEach((s, i) => {
    // Node
    const nodeWrap = document.createElement('div');
    nodeWrap.className = 'dfa-node';

    const circle = document.createElement('div');
    circle.className = 'node-circle';
    circle.id = 'node-' + s.id;
    circle.textContent = s.id;

    if (visitedStates.includes(s.id)) {
      if (s.id === 'q4') {
        circle.classList.add('active-' + finalState);
      } else if (s.id === 'q3') {
        circle.classList.add('active-hoax');
      } else if (s.id === 'q2') {
        circle.classList.add('active-suspicious');
      } else {
        circle.classList.add('visited');
      }
    }

    const lbl = document.createElement('div');
    lbl.className = 'node-label';
    lbl.textContent = s.label;

    nodeWrap.appendChild(circle);
    nodeWrap.appendChild(lbl);
    container.appendChild(nodeWrap);

    // Panah antar node
    if (i < STATES.length - 1) {
      const edge = document.createElement('div');
      edge.className = 'dfa-edge';

      const edgeLbl = document.createElement('div');
      edgeLbl.className = 'edge-label';

      const transitions = ['input', 'susp≥2?', 'susp≥3?', 'accept'];
      edgeLbl.textContent = transitions[i] || '';

      const arrow = document.createElement('div');
      arrow.className = 'edge-arrow';
      const isActive = visitedStates.includes(s.id) && visitedStates.includes(STATES[i + 1].id);
      if (isActive) arrow.classList.add('active');
      arrow.textContent = '→';

      edge.appendChild(edgeLbl);
      edge.appendChild(arrow);
      container.appendChild(edge);
    }
  });
}

// Langkah trace dfa
function addStep(text, stateId, type, delay) {
  setTimeout(() => {
    const container = document.getElementById('traceSteps');
    const step = document.createElement('div');
    step.className = `trace-step step-${type}`;
    step.style.animationDelay = '0s';

    const icons = { info: 'ℹ️', warn: '⚠️', danger: '🚨', ok: '✅' };
    step.innerHTML = `
      <span class="step-icon">${icons[type] || 'ℹ️'}</span>
      <span class="step-state">${stateId}</span>
      <span class="step-text">${text}</span>
    `;
    container.appendChild(step);
  }, delay);
}

// Fungsi utama: analisis teks dengan DFA 
function analyze() {
  const raw = document.getElementById('inputText').value;
  if (!raw.trim()) { alert('Masukkan teks terlebih dahulu!'); return; }
  const text = raw.toLowerCase();

  const hoaxMatches = HOAX_KW.filter(kw => text.includes(kw));
  const suspMatches = SUSP_KW.filter(kw => text.includes(kw));

  // Logika transisi DFA
  let finalState, visitedStates;

  if (hoaxMatches.length >= 1) {
    finalState    = 'hoax';
    visitedStates = ['q0', 'q1', 'q3', 'q4'];
  } else if (suspMatches.length >= 3) {
    finalState    = 'hoax';
    visitedStates = ['q0', 'q1', 'q2', 'q3', 'q4'];
  } else if (suspMatches.length >= 2) {
    finalState    = 'suspicious';
    visitedStates = ['q0', 'q1', 'q2', 'q4'];
  } else {
    finalState    = 'safe';
    visitedStates = ['q0', 'q1', 'q4'];
  }

  // Render verdict banner 
  const banner = document.getElementById('verdictBanner');
  banner.className = 'verdict-banner ' + finalState;

  const icons  = { hoax: '🚨', suspicious: '⚠️', safe: '✅' };
  const titles = { hoax: 'HOAX CONFIRMED', suspicious: 'HIGH RISK', safe: 'TEKS AMAN' };

  document.getElementById('verdictIcon').textContent  = icons[finalState];
  document.getElementById('verdictTitle').textContent = titles[finalState];

  if (finalState === 'hoax') {
    document.getElementById('verdictDesc').innerHTML =
      `<strong>${hoaxMatches.length} pola hoaks kuat</strong> dan <strong>${suspMatches.length} indikator curiga</strong> terdeteksi. <strong>JANGAN DISEBARKAN!</strong> Verifikasi ke Kominfo atau TurnBackHoax.id.`;
  } else if (finalState === 'suspicious') {
    document.getElementById('verdictDesc').innerHTML =
      `<strong>${suspMatches.length} indikator mencurigakan</strong> ditemukan. Risiko sedang — periksa kembali ke sumber berita resmi sebelum menyebarkan.`;
  } else {
    document.getElementById('verdictDesc').textContent =
      'Tidak ada pola hoaks yang terdeteksi. Tetap lakukan verifikasi tambahan dari sumber terpercaya.';
  }

  // Statistik
  document.getElementById('statHoax').textContent  = hoaxMatches.length;
  document.getElementById('statSusp').textContent  = suspMatches.length;
  document.getElementById('statState').textContent = visitedStates[visitedStates.length - 1];

  // Kata kunci terdeteksi
  const allMatches = [...hoaxMatches, ...suspMatches.slice(0, 8)];
  const kwSection  = document.getElementById('kwSection');
  const kwGrid     = document.getElementById('kwGrid');
  kwGrid.innerHTML = '';

  if (allMatches.length > 0) {
    kwSection.style.display = 'block';
    allMatches.forEach((kw, i) => {
      setTimeout(() => {
        const tag = document.createElement('span');
        tag.className = `kw-tag kw-${hoaxMatches.includes(kw) ? 'hoax' : 'suspicious'}`;
        tag.textContent = kw;
        kwGrid.appendChild(tag);
      }, i * 120);
    });
  } else {
    kwSection.style.display = 'none';
  }

  //Diagram node DFA 
  buildNodeDiagram(finalState, visitedStates);

  //Trace langkah-langkah DFA
  document.getElementById('traceSteps').innerHTML = '';
  let delay = 100;

  addStep(`DFA dimulai dari <strong>state awal q0</strong>. Input diterima, mulai proses transisi.`, 'q0', 'info', delay);
  delay += 200;
  addStep(`Masuk <strong>q1 (Membaca Input)</strong> — teks dipindai kata per kata terhadap database 120+ kata kunci.`, 'q1', 'info', delay);
  delay += 200;

  if (hoaxMatches.length >= 1) {
    addStep(`Ditemukan <strong>${hoaxMatches.length} kata hoaks kuat</strong>: "${hoaxMatches.slice(0,3).join('", "')}" — transisi langsung ke <strong>q3</strong>.`, 'q1→q3', 'danger', delay); delay += 200;
    addStep(`<strong>q3 (Hoaks Kuat)</strong> — Pola berbahaya terkonfirmasi. DFA mengklasifikasi sebagai HOAKS.`, 'q3', 'danger', delay); delay += 200;
    addStep(`Transisi ke <strong>q4 (Selesai)</strong>. Hasil final: <strong style="color:#f87171">HOAX CONFIRMED</strong>. Teks ini mengandung indikator penyebaran disinformasi.`, 'q4', 'danger', delay);
  } else if (suspMatches.length >= 3) {
    addStep(`Ditemukan <strong>${suspMatches.length} indikator curiga</strong>: "${suspMatches.slice(0,3).join('", "')}"… — melewati ambang batas (≥2).`, 'q1→q2', 'warn', delay); delay += 200;
    addStep(`Masuk <strong>q2 (Mencurigakan)</strong> — jumlah indikator ${suspMatches.length} ≥ 3. Transisi ke q3 dipicu.`, 'q2', 'warn', delay); delay += 200;
    addStep(`<strong>q3 (Hoaks)</strong> — Akumulasi indikator mencapai level kritis. DFA mengklasifikasi sebagai HOAKS.`, 'q3', 'danger', delay); delay += 200;
    addStep(`Transisi ke <strong>q4 (Selesai)</strong>. Hasil final: <strong style="color:#f87171">HOAX CONFIRMED</strong> via akumulasi indikator curiga.`, 'q4', 'danger', delay);
  } else if (suspMatches.length >= 2) {
    addStep(`Ditemukan <strong>${suspMatches.length} indikator curiga</strong>: "${suspMatches.slice(0,2).join('", "')}" — melewati ambang batas (≥2).`, 'q1→q2', 'warn', delay); delay += 200;
    addStep(`Masuk <strong>q2 (Mencurigakan)</strong> — jumlah ${suspMatches.length} < 3, tidak memenuhi syarat q3. DFA tetap di level curiga.`, 'q2', 'warn', delay); delay += 200;
    addStep(`Transisi ke <strong>q4 (Selesai)</strong>. Hasil final: <strong style="color:#fbbf24">HIGH RISK</strong> — perlu verifikasi lanjutan.`, 'q4', 'warn', delay);
  } else {
    addStep(`Pemindaian selesai. Tidak ada kata hoaks kuat ditemukan (0 dari ${HOAX_KW.length} pola).`, 'q1', 'ok', delay); delay += 200;
    addStep(`Indikator curiga hanya ${suspMatches.length} — di bawah ambang batas (< 2). Tidak memicu q2.`, 'q1', 'ok', delay); delay += 200;
    addStep(`Transisi langsung ke <strong>q4 (Selesai)</strong>. Hasil final: <strong style="color:#34d399">TEKS AMAN</strong>. Tidak ada pola disinformasi terdeteksi.`, 'q4', 'ok', delay);
  }

  const resultEl = document.getElementById('result');
  resultEl.className = 'result show';
  resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Reset
function resetAll() {
  document.getElementById('inputText').value = '';
  document.getElementById('result').className = 'result';
}
