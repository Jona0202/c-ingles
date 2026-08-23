/**
 * Cambridge English Learning Path - App Logic & Engine
 * Enhanced with LocalStorage persistence, PWA support & Audio Controls
 */

// DOM helper functions
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const el = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
};
const norm = (s) =>
  s.toLowerCase()
    .replace(/[\u2019\u2018]/g, "'")
    .replace(/[^a-z0-9\s']/g, "")
    .replace(/'/g, "")
    .replace(/\s+/g, " ")
    .trim();

/* ---------- LocalStorage State & Streak Manager ---------- */
const STORAGE_KEY = 'cambridge_english_progress_v1';

function getStoredData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveStoredData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    showSavedToast();
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
}

let appStore = getStoredData() || {
  scores: {
    f1: { ok: 0, done: 0 },
    f2: { ok: 0, done: 0 },
    f3: { ok: 0, done: 0 },
    tec: { ok: 0, done: 0 },
    disc: { ok: 0, done: 0 },
    lab: { ok: 0, done: 0 }
  },
  checklist: [],
  streak: { count: 1, lastDate: new Date().toDateString() },
  answers: {} // stores resolved exercise keys
};

// Check & update daily streak
function updateStreak() {
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  
  if (appStore.streak.lastDate === today) {
    // already logged today
  } else if (appStore.streak.lastDate === yesterday) {
    appStore.streak.count += 1;
    appStore.streak.lastDate = today;
  } else {
    // missed a day
    appStore.streak.count = 1;
    appStore.streak.lastDate = today;
  }
  saveStoredData(appStore);
  
  const streakEl = $('#streak-badge');
  if (streakEl) streakEl.innerHTML = `🔥 Racha: <b>${appStore.streak.count} día(s)</b>`;
}

function showSavedToast() {
  let toast = $('.saved-indicator');
  if (!toast) {
    toast = el('div', 'saved-indicator', 'Progreso guardado ✓');
    document.body.appendChild(toast);
  }
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 1600);
}

/* ---------- Text to Speech (TTS) ---------- */
let AVAILABLE_VOICES = [];
let SELECTED_VOICE = null;

function initVoices() {
  if (!('speechSynthesis' in window)) return;
  AVAILABLE_VOICES = speechSynthesis.getVoices().filter(v => v.lang.startsWith('en'));
  
  const voiceSelect = $('#voice-select');
  if (voiceSelect && AVAILABLE_VOICES.length > 0) {
    voiceSelect.innerHTML = '';
    AVAILABLE_VOICES.forEach((v, idx) => {
      const opt = document.createElement('option');
      opt.value = idx;
      opt.textContent = `${v.name} (${v.lang})`;
      if (v.lang === 'en-US' && (v.name.includes('Natural') || v.name.includes('Google') || !SELECTED_VOICE)) {
        opt.selected = true;
        SELECTED_VOICE = v;
      }
      voiceSelect.appendChild(opt);
    });
  }
}

if ('speechSynthesis' in window) {
  initVoices();
  speechSynthesis.onvoiceschanged = initVoices;
}

function speak(text, rate = 0.95) {
  if (!('speechSynthesis' in window)) {
    alert('Tu navegador no soporta audio. Prueba abrir la guía en Chrome o Edge.');
    return;
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = rate;
  
  const voiceSelect = $('#voice-select');
  if (voiceSelect && AVAILABLE_VOICES[voiceSelect.value]) {
    u.voice = AVAILABLE_VOICES[voiceSelect.value];
  } else if (SELECTED_VOICE) {
    u.voice = SELECTED_VOICE;
  }
  speechSynthesis.speak(u);
}

/* ---------- Motor de Ejercicios ---------- */
const state = {};

function updScore(key) {
  const s = state[key];
  const scoreEl = $(`#score-${key}`);
  if (scoreEl) {
    scoreEl.textContent = `Aciertos: ${s.ok} / ${s.done} respondidas · ${s.total} en total`;
  }
  appStore.scores[key] = { ok: s.ok, done: s.done };
  saveStoredData(appStore);
  updateGlobalStats();
}

function updateGlobalStats() {
  let totalOk = 0;
  let totalDone = 0;
  Object.keys(appStore.scores).forEach(k => {
    totalOk += (appStore.scores[k].ok || 0);
    totalDone += (appStore.scores[k].done || 0);
  });
  const globalEl = $('#global-stats');
  if (globalEl) {
    globalEl.innerHTML = `🎯 Total completados: <b>${totalDone}</b> | Aciertos: <b>${totalOk}</b>`;
  }
}

function mkMC(item, key, n) {
  const exKey = `${key}_mc_${n}`;
  const ex = el('div', 'exercise');
  ex.appendChild(el('div', 'ex-num', `PREGUNTA ${String(n).padStart(2, '0')} · MARCA A, B O C`));
  ex.appendChild(el('div', 'ex-q', item.q.replace('___', '<span class=\'blank\'></span>')));
  const opts = el('div', 'opts');
  const note = el('div', 'note');
  let answered = false;
  const btns = [];

  item.opts.forEach((o, i) => {
    const b = el('button', 'loz', `<span class='letter'>${'ABC'[i]}</span>${o}`);
    b.type = 'button';
    b.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      state[key].done++;
      appStore.answers[exKey] = i;

      if (i === item.a) {
        b.classList.add('correct');
        state[key].ok++;
        note.className = 'note good show';
        note.innerHTML = `✓ Correcto. ${item.exp}`;
      } else {
        b.classList.add('wrong');
        btns[item.a].classList.add('reveal');
        note.className = 'note bad show';
        note.innerHTML = `✗ Casi. ${item.exp}`;
      }
      btns.forEach(x => x.disabled = true);
      updScore(key);
    });
    btns.push(b);
    opts.appendChild(b);
  });

  // Restore saved answer if any
  if (appStore.answers[exKey] !== undefined) {
    const savedIdx = appStore.answers[exKey];
    answered = true;
    if (savedIdx === item.a) {
      btns[savedIdx].classList.add('correct');
      note.className = 'note good show';
      note.innerHTML = `✓ Correcto. ${item.exp}`;
    } else {
      btns[savedIdx].classList.add('wrong');
      btns[item.a].classList.add('reveal');
      note.className = 'note bad show';
      note.innerHTML = `✗ Casi. ${item.exp}`;
    }
    btns.forEach(x => x.disabled = true);
  }

  ex.appendChild(opts);
  ex.appendChild(note);
  return ex;
}

function mkFill(item, key, n, isFix) {
  const exKey = `${key}_fill_${n}`;
  const ex = el('div', 'exercise');
  ex.appendChild(el('div', 'ex-num', `PREGUNTA ${String(n).padStart(2, '0')}${isFix ? ' · CORRIGE EL ERROR' : ' · COMPLETA'}`));
  const inp = el('input', 'fill-input');
  inp.type = 'text';
  inp.setAttribute('autocapitalize', 'none');
  inp.setAttribute('autocomplete', 'off');

  if (isFix) {
    ex.appendChild(el('div', 'ex-q', item.q));
    const row = el('div', 'fill-row');
    row.appendChild(el('span', 'hint', 'Escribe la palabra corregida:'));
    row.appendChild(inp);
    ex.appendChild(row);
  } else {
    const parts = item.q.split('___');
    const row2 = el('div', 'ex-q fill-row');
    row2.appendChild(el('span', null, parts[0]));
    inp.placeholder = `(${item.hint})`;
    row2.appendChild(inp);
    if (parts[1]) row2.appendChild(el('span', null, parts[1]));
    ex.appendChild(row2);
  }

  const btn = el('button', 'check-btn', 'Comprobar');
  btn.type = 'button';
  const note = el('div', 'note');
  let attempted = false, solved = false;

  function check() {
    if (solved) return;
    const good = item.ans.indexOf(norm(inp.value)) !== -1;
    if (!attempted) {
      attempted = true;
      state[key].done++;
      if (good) state[key].ok++;
      updScore(key);
    }
    appStore.answers[exKey] = { val: inp.value, good };
    saveStoredData(appStore);

    if (good) {
      solved = true;
      inp.className = 'fill-input good';
      inp.disabled = true;
      btn.disabled = true;
      btn.style.opacity = '.5';
      note.className = 'note good show';
      note.innerHTML = `✓ Correcto. ${item.exp}`;
    } else {
      inp.className = 'fill-input bad';
      note.className = 'note bad show';
      note.innerHTML = `✗ Todavía no. ${item.exp} ${isFix ? 'Corrección' : 'Respuesta'}: <span class='fix'>${item.show}</span>`;
    }
  }

  btn.addEventListener('click', check);
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
  inp.addEventListener('input', () => { if (!solved) inp.className = 'fill-input'; });

  // Restore saved state
  if (appStore.answers[exKey]) {
    const saved = appStore.answers[exKey];
    inp.value = saved.val || '';
    attempted = true;
    if (saved.good) {
      solved = true;
      inp.className = 'fill-input good';
      inp.disabled = true;
      btn.disabled = true;
      btn.style.opacity = '.5';
      note.className = 'note good show';
      note.innerHTML = `✓ Correcto. ${item.exp}`;
    } else {
      inp.className = 'fill-input bad';
      note.className = 'note bad show';
      note.innerHTML = `✗ Todavía no. ${item.exp} ${isFix ? 'Corrección' : 'Respuesta'}: <span class='fix'>${item.show}</span>`;
    }
  }

  const btnRow = el('div', 'fill-row');
  btnRow.style.marginTop = '12px';
  btnRow.appendChild(btn);
  ex.appendChild(btnRow);
  ex.appendChild(note);
  return ex;
}

function mkOrder(item, key, n) {
  const exKey = `${key}_order_${n}`;
  const ex = el('div', 'exercise');
  ex.appendChild(el('div', 'ex-num', `PREGUNTA ${String(n).padStart(2, '0')} · ORDENA LA FRASE`));
  const line = el('div', 'answer-line empty');
  const pool = el('div', 'pool');
  pool.style.margin = '6px 0 14px';
  const note = el('div', 'note');
  let attempted = false, solved = false;
  let chosen = [];
  const shuffled = item.words.map((w, i) => ({ w, i })).sort(() => Math.random() - 0.5);

  function renderChips() {
    pool.innerHTML = '';
    line.innerHTML = '';
    chosen.forEach((c, idx) => {
      const ch = el('button', 'chip', c.w);
      ch.type = 'button';
      ch.addEventListener('click', () => {
        if (solved) return;
        chosen.splice(idx, 1);
        renderChips();
      });
      line.appendChild(ch);
    });
    if (chosen.length === 0) {
      line.classList.add('empty');
    } else {
      line.classList.remove('empty');
    }
    shuffled.forEach((c) => {
      if (chosen.indexOf(c) !== -1) return;
      const ch = el('button', 'chip', c.w);
      ch.type = 'button';
      ch.addEventListener('click', () => {
        if (solved) return;
        chosen.push(c);
        renderChips();
      });
      pool.appendChild(ch);
    });
  }
  renderChips();

  const btn = el('button', 'check-btn', 'Comprobar');
  btn.type = 'button';
  btn.addEventListener('click', () => {
    if (solved) return;
    const guess = norm(chosen.map((c) => c.w).join(' '));
    const good = guess === norm(item.ans);
    if (!attempted) {
      attempted = true;
      state[key].done++;
      if (good) state[key].ok++;
      updScore(key);
    }
    appStore.answers[exKey] = { guess, good };
    saveStoredData(appStore);

    if (good) {
      solved = true;
      btn.disabled = true;
      btn.style.opacity = '.5';
      note.className = 'note good show';
      note.innerHTML = `✓ Correcto: <span class='fix'>${item.show}</span> ${item.exp}`;
    } else {
      note.className = 'note bad show';
      note.innerHTML = `✗ Ese orden no. ${item.exp} Frase: <span class='fix'>${item.show}</span>`;
    }
  });

  const btnRow = el('div', 'fill-row');
  btnRow.appendChild(btn);
  ex.appendChild(line);
  ex.appendChild(pool);
  ex.appendChild(btnRow);
  ex.appendChild(note);
  return ex;
}

function countLevel(lv) {
  return lv.mc.length + lv.fill.length + lv.order.length + lv.fix.length;
}

function renderPhase(key) {
  const mount = document.getElementById(`ex-${key}`);
  if (!mount) return;
  mount.innerHTML = '';
  let total = 0;
  DATA[key].levels.forEach((lv) => { total += countLevel(lv); });

  const stored = appStore.scores[key] || { ok: 0, done: 0 };
  state[key] = { ok: stored.ok, done: stored.done, total };
  updScore(key);

  let n = 1;
  DATA[key].levels.forEach((lv) => {
    const head = el('div', 'level-head');
    head.innerHTML = `<span>${lv.tag}</span><em>${lv.desc}</em>`;
    mount.appendChild(head);
    lv.mc.forEach((it) => { mount.appendChild(mkMC(it, key, n)); n++; });
    lv.fill.forEach((it) => { mount.appendChild(mkFill(it, key, n, false)); n++; });
    lv.order.forEach((it) => { mount.appendChild(mkOrder(it, key, n)); n++; });
    lv.fix.forEach((it) => { mount.appendChild(mkFill(it, key, n, true)); n++; });
  });
}

function resetPhase(key) {
  if (!confirm(`¿Deseas reiniciar los ejercicios de ${key.toUpperCase()}?`)) return;
  Object.keys(appStore.answers).forEach(k => {
    if (k.startsWith(`${key}_`)) delete appStore.answers[k];
  });
  appStore.scores[key] = { ok: 0, done: 0 };
  saveStoredData(appStore);
  renderPhase(key);
}

/* ---------- Laboratorio de Dictado ---------- */
let labState = { ok: 0, done: 0 };

function updLab() {
  let t = `Frases claras: ${labState.ok} / ${DICT.length}`;
  if (labState.done > 0) t += ` · intentadas: ${labState.done}`;
  const elLab = $('#score-lab');
  if (elLab) elLab.textContent = t;
  appStore.scores.lab = { ok: labState.ok, done: labState.done };
  saveStoredData(appStore);
  updateGlobalStats();
}

function renderLab() {
  const stored = appStore.scores.lab || { ok: 0, done: 0 };
  labState = { ok: stored.ok, done: stored.done };
  updLab();
  const mount = document.getElementById('lab-mount');
  if (!mount) return;
  mount.innerHTML = '';

  DICT.forEach((item, idx) => {
    const card = el('div', 'lab-item');
    const top = el('div', 'lab-top');
    top.appendChild(el('span', `level-badge n${item.lv}`, `NIVEL ${item.lv}`));
    top.appendChild(el('span', 'mono muted', `FRASE ${String(idx + 1).padStart(2, '0')}`));
    
    const p1 = el('button', 'play-btn', '► Escuchar');
    p1.type = 'button';
    const p2 = el('button', 'play-btn', '► Lenta');
    p2.type = 'button';
    p1.addEventListener('click', () => speak(item.text, 0.95));
    p2.addEventListener('click', () => speak(item.text, 0.62));
    top.appendChild(p1);
    top.appendChild(p2);
    card.appendChild(top);

    const inp = el('input', 'dict-input');
    inp.type = 'text';
    inp.setAttribute('autocapitalize', 'none');
    inp.setAttribute('autocomplete', 'off');
    inp.placeholder = 'Escribe lo que oyes…';
    card.appendChild(inp);

    const btn = el('button', 'check-btn', 'Comprobar');
    btn.type = 'button';
    const rev = el('button', 'ghost-btn', 'Mostrar frase');
    rev.type = 'button';
    const row = el('div', 'fill-row');
    row.appendChild(btn);
    row.appendChild(rev);
    card.appendChild(row);

    const diff = el('div', 'diff');
    const box = el('div', 'reveal-box');
    box.innerHTML = `<div class='en'>${item.text}</div><div class='es'>${item.es}</div><div class='trap'>Trampa: ${item.trap}</div>`;
    card.appendChild(diff);
    card.appendChild(box);

    let attempted = false, solved = false;

    function check() {
      if (solved) return;
      const tw = norm(item.text).split(' ');
      const uw = norm(inp.value).split(' ').filter((x) => x.length > 0);
      const perfect = tw.join(' ') === uw.join(' ');
      if (!attempted) {
        attempted = true;
        labState.done++;
        if (perfect) labState.ok++;
        updLab();
      }
      let h = '';
      if (perfect) {
        h += '<span class=\'w-ok\'>✓ Frase clara. Tu oído la decodificó entera.</span><br>';
        solved = true;
        inp.disabled = true;
        btn.disabled = true;
        btn.style.opacity = '.5';
      }
      h += 'Frase: ' + tw.map((w, i) => `<span class='${uw[i] === w ? 'w-ok' : 'w-bad'}'>${w}</span>`).join(' ');
      if (!perfect) {
        h += '<br>Tú: ';
        if (uw.length === 0) {
          h += '<span class=\'w-bad\'>(vacío)</span>';
        } else {
          h += uw.map((w, i) => `<span class='${tw[i] === w ? 'w-ok' : 'w-bad'}'>${w}</span>`).join(' ');
        }
      }
      diff.innerHTML = h;
      diff.classList.add('show');
      box.classList.add('show');
    }

    btn.addEventListener('click', check);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
    rev.addEventListener('click', () => {
      if (!attempted) {
        attempted = true;
        labState.done++;
        updLab();
      }
      box.classList.add('show');
    });
    mount.appendChild(card);
  });
}

function resetLab() {
  if (!confirm('¿Deseas reiniciar el laboratorio de dictado?')) return;
  appStore.scores.lab = { ok: 0, done: 0 };
  saveStoredData(appStore);
  renderLab();
}

/* ---------- Discriminación Auditiva ---------- */
let discState = { ok: 0, done: 0 };

function updDisc() {
  let t = `Oído fino: ${discState.ok} / ${DISC.length}`;
  if (discState.done > 0) t += ` · intentadas: ${discState.done}`;
  const elDisc = $('#score-disc');
  if (elDisc) elDisc.textContent = t;
  appStore.scores.disc = { ok: discState.ok, done: discState.done };
  saveStoredData(appStore);
  updateGlobalStats();
}

function renderDisc() {
  const stored = appStore.scores.disc || { ok: 0, done: 0 };
  discState = { ok: stored.ok, done: stored.done };
  updDisc();
  const mount = document.getElementById('disc-mount');
  if (!mount) return;
  mount.innerHTML = '';

  DISC.forEach((item, idx) => {
    const card = el('div', 'lab-item');
    const top = el('div', 'lab-top');
    top.appendChild(el('span', 'mono muted', `PAR ${String(idx + 1).padStart(2, '0')}`));
    const p1 = el('button', 'play-btn', '► Escuchar');
    p1.type = 'button';
    const p2 = el('button', 'play-btn', '► Lenta');
    p2.type = 'button';
    p1.addEventListener('click', () => speak(item.say, 0.95));
    p2.addEventListener('click', () => speak(item.say, 0.62));
    top.appendChild(p1);
    top.appendChild(p2);
    card.appendChild(top);

    const opts = el('div', 'opts stack');
    const note = el('div', 'note');
    let answered = false;
    const btns = [];

    item.opts.forEach((o, i) => {
      const b = el('button', 'loz wide', `<span class='letter'>${'ABC'[i]}</span>${o}`);
      b.type = 'button';
      b.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        discState.done++;
        if (i === item.a) {
          b.classList.add('correct');
          discState.ok++;
          note.className = 'note good show';
          note.innerHTML = `✓ Correcto. ${item.exp}`;
        } else {
          b.classList.add('wrong');
          btns[item.a].classList.add('reveal');
          note.className = 'note bad show';
          note.innerHTML = `✗ Esa no. ${item.exp}`;
        }
        btns.forEach((x) => { x.disabled = true; });
        updDisc();
      });
      btns.push(b);
      opts.appendChild(b);
    });
    card.appendChild(opts);
    card.appendChild(note);
    mount.appendChild(card);
  });
}

function resetDisc() {
  if (!confirm('¿Deseas reiniciar la discriminación auditiva?')) return;
  appStore.scores.disc = { ok: 0, done: 0 };
  saveStoredData(appStore);
  renderDisc();
}

/* ---------- Navegación por pestañas ---------- */
function initTabs() {
  const tabs = $$('.tab');
  const panels = $$('.panel');

  tabs.forEach((t) => {
    t.addEventListener('click', () => {
      tabs.forEach((x) => x.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));
      t.classList.add('active');
      const target = t.dataset.target;
      const targetPanel = document.getElementById(target);
      if (targetPanel) targetPanel.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // update hash
      window.location.hash = target;
    });
  });

  // Restore tab from URL hash if present
  if (window.location.hash) {
    const hash = window.location.hash.substring(1);
    const matchedTab = document.querySelector(`.tab[data-target="${hash}"]`);
    if (matchedTab) matchedTab.click();
  }
}

/* ---------- Checklist con persistencia ---------- */
function initChecklist() {
  const boxes = $$('.check-item input');
  
  // Load saved checked states
  if (Array.isArray(appStore.checklist)) {
    boxes.forEach((b, idx) => {
      b.checked = !!appStore.checklist[idx];
    });
  }

  function updCl() {
    let c = 0;
    const states = [];
    boxes.forEach((b) => {
      if (b.checked) c++;
      states.push(b.checked);
    });
    $('#cl-note').textContent = `${c} / ${boxes.length} completado`;
    appStore.checklist = states;
    saveStoredData(appStore);
  }

  boxes.forEach((b) => b.addEventListener('change', updCl));
  updCl();
}

/* ---------- Service Worker Registration ---------- */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(err => {
      console.log('ServiceWorker registration note:', err);
    });
  });
}

/* ---------- Inicialización global ---------- */
window.addEventListener('DOMContentLoaded', () => {
  initTabs();
  updateStreak();
  updateGlobalStats();
  
  renderPhase('f1');
  renderPhase('f2');
  renderPhase('f3');
  renderPhase('tec');
  renderLab();
  renderDisc();
  initChecklist();
});
