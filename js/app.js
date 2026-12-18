/* Interactive Pokédex portfolio — original art & synthesized sound. */
(() => {
'use strict';

/* ============ DATA ============ */
const RESUME_URL = 'assets/Abdullah_Shaukat_Resume.pdf';
const LINKS = {
  email: 'mailto:as6267@drexel.edu',
  linkedin: 'https://linkedin.com/in/abdullah--shaukat',
  github: 'https://github.com/abdullahshaukat2',
};

const PROJECTS = [
  { name: 'ScentSync', icon: '🌸', st: 'live', status: 'DEPLOYED', period: 'Mar 2026 – Present', cats: ['ml', 'data'],
    types: [['Python', 'lang'], ['Pandas', 'data'], ['Sentence-BERT', 'ml'], ['Scikit-learn', 'ml'], ['Streamlit', 'web'], ['NLP', 'ml']],
    desc: 'A dual-model fragrance recommender that finds real "dupes" for expensive perfumes. Combines TF-IDF keyword search with Sentence-BERT contextual matching over a cleaned 24,000+ fragrance dataset, then runs a 2-stage cosine-similarity detector to surface budget dupes from 6 affordable brands — deployed as a live Streamlit app.',
    stats: [['24k+', 'fragrances processed'], ['<1s', 'startup after caching'], ['2', 'stage dupe detector']],
    links: [['LIVE APP', 'https://scentsync.streamlit.app/'], ['CODE', 'https://github.com/abdullahshaukat2/ScentSync']] },
  { name: 'PaperMatch', icon: '📄', st: 'wip', status: 'IN PROGRESS', period: 'Sep 2026 – Present', cats: ['ml', 'web'],
    types: [['Python', 'lang'], ['FastAPI', 'web'], ['PostgreSQL/pgvector', 'data'], ['Next.js', 'web'], ['Claude API', 'ml'], ['OpenAlex', 'data']],
    desc: 'An AI research tool that finds papers keyword search misses by following citation graphs. Merges and de-duplicates paper data from 4 scholarly APIs (OpenAlex, arXiv, Semantic Scholar, Crossref) and runs a multi-hop citation traversal that reaches target papers only findable 3 hops from the query.',
    stats: [['4', 'scholarly APIs merged'], ['3-hop', 'citation traversal']], links: [] },
  { name: 'CreditLens', icon: '💳', st: 'wip', status: 'IN PROGRESS', period: 'Aug 2026 – Present', cats: ['ml', 'data'],
    types: [['Python', 'lang'], ['Pandas', 'data'], ['Scikit-learn', 'ml'], ['XGBoost', 'ml'], ['SHAP', 'ml'], ['Streamlit', 'web']],
    desc: 'An ML credit-risk app predicting the probability of credit-card default from 30,000+ borrower records. Engineered utilization, payment-ratio, and delinquency features, compared Logistic Regression and XGBoost on ROC-AUC, precision, recall, and F1, and added SHAP + Streamlit to visualize risk factors and simulate credit-profile changes.',
    stats: [['30k+', 'borrower records'], ['2', 'models compared'], ['SHAP', 'explainability']],
    links: [['LIVE APP', 'https://creditlens2.streamlit.app/'], ['CODE', 'https://github.com/abdullahshaukat2/CreditLens']] },
  { name: 'Philadelphia Crime Patterns', icon: '🚔', st: 'done', status: 'COMPLETE', period: 'Aug 2026', cats: ['data'],
    types: [['Tableau', 'data'], ['Data Visualization', 'data'], ['Dashboard Design', 'data']],
    desc: 'An interactive Tableau dashboard analyzing 8 months of Philadelphia crime across 21+ police districts. Six linked views, including a geographic map, crime-type breakdown, hourly volume, and trend line, with filters by crime type, district, PSA, and date range so users can drill from citywide patterns down to a single area.',
    stats: [['21+', 'police districts'], ['6', 'linked views'], ['8 mo', 'of crime data']],
    links: [['DASHBOARD', 'https://public.tableau.com/app/profile/abdullah.shaukat8554/viz/PhiladelphiaCrimePatterns/PhiladelphiaCrimeInsightsPatterns']] },
  { name: 'Traffic Cyberattack Detection', icon: '🚦', st: 'wip', status: 'IN PROGRESS', period: 'Sep 2026 – Present', cats: ['ml', 'research'],
    types: [['Python', 'lang'], ['SUMO/TraCI', 'tool'], ['Pandas', 'data'], ['Reinforcement Learning', 'ml'], ['DQN', 'ml']],
    desc: 'VIP research: simulated a city intersection in SUMO and Python to study how hacked sensors disrupt smart traffic lights. Tested DQN and KNN-TD reinforcement learning (KNN-TD cut delays 10% vs. fixed timing) on 30 hours of generated traffic data, and is building an anomaly detector to flag hacked sensor data across 3 simulated attack types.',
    stats: [['10%', 'delay cut vs. fixed timing'], ['30 hrs', 'traffic data, 6 scenarios'], ['3', 'attack types']], links: [] },
  { name: 'Metro Network Simulator', icon: '🚇', st: 'done', status: 'COMPLETE', period: 'Apr – Sep 2026', cats: ['data', 'research'],
    types: [['Python', 'lang'], ['NetworkX', 'data'], ['Regression', 'ml'], ['Graph Theory', 'tool']],
    desc: 'Spatiotemporal simulator modeling 1.1M+ daily journeys across a 147-station metro system. Collapsed unique shortest-path pairs from 1.1M to under 22K, cutting redundant Dijkstra runs and accelerating simulation runtime by 90%+, then modeled trip time (R² = 0.76) to expose gaps between network centrality and real ridership.',
    stats: [['90%+', 'faster runtime'], ['147', 'stations modeled'], ['R²=0.76', 'trip-time model']], links: [] },
  { name: 'NYS Food Service Compliance DB', icon: '🍽️', st: 'done', status: 'COMPLETE', period: 'Mar – May 2026', cats: ['data'],
    types: [['SQL', 'data'], ['Oracle', 'data'], ['RedGate Data Modeler', 'tool'], ['ETL', 'data']],
    desc: 'A relational database analyzing NY State food-safety compliance. Normalized 21,000+ inspection records into a custom 3NF, 13-table schema built with RedGate Data Modeler, parsing complex violation strings with Oracle SQL and ingesting 19MB of raw data with 100% integrity.',
    stats: [['21k+', 'records ingested'], ['13', 'table schema'], ['100%', 'data integrity']],
    links: [['CODE', 'https://github.com/abdullahshaukat2/NYS-Food-Service-Compliance---Inspection-Database']] },
  { name: 'Stock Performance Dashboard', icon: '📈', st: 'done', status: 'COMPLETE', period: 'Jun – Aug 2025', cats: ['data'],
    types: [['Python', 'lang'], ['Pandas', 'data'], ['NumPy', 'data'], ['Matplotlib', 'data']],
    desc: 'Automated pipeline pulling live data from the Yahoo Finance API to track 8 S&P 500 companies across 6 key financial metrics — pivoting long-format data into 27 custom Matplotlib time-series plots and eliminating manual Excel prep entirely.',
    stats: [['27', 'time-series plots'], ['8', 'companies tracked'], ['1k+', 'rows automated']],
    links: [['CODE', 'https://github.com/abdullahshaukat2/Stock-Performance-DashBoard']] },
];

const JOURNEY = [
  { org: 'VIP: Detecting Cyberattacks in Traffic Systems', place: 'Drexel University', role: 'Researcher', dates: 'Sep 2026 – Present', icon: '🚦',
    bullets: ['Simulated a city intersection in SUMO and Python to study how hacked sensors disrupt smart traffic lights',
      'Tested DQN and KNN-TD reinforcement learning on traffic lights; KNN-TD cut delays 10% vs. fixed timing',
      'Generated 30 hours of clean traffic data across 6 scenarios, from light traffic to rush hour',
      'Analyzed 100K+ seconds of sensor data in Pandas, defining limits that expose faked sensor readings',
      'Building an anomaly detector to flag hacked traffic-sensor data across 3 simulated attack types'] },
  { org: 'CAM Lab', place: 'Drexel University (Prof. Zhiwei Chen)', role: 'Data Engineering Researcher', dates: 'Apr 2026 – Sep 2026', icon: '🚇',
    bullets: ['Built a spatiotemporal simulator modeling flows for 1.1M+ daily journeys across a 147-station metro system',
      'Optimized shortest-path calculations, reducing unique path pairs from 1.1M to <22K',
      'Accelerated simulation runtimes by over 90% by eliminating redundant Dijkstra algorithm path executions',
      'Engineered trip time throughout the day via linear regression, decomposing it into wait, speed, and dwell'] },
  { org: 'Ronald McDonald House Charities', place: 'Philadelphia, PA', role: 'Operations Assistant', dates: 'Sep 2025 – Mar 2026', icon: '🏠',
    bullets: ['Built Excel inventory systems across 4+ areas, lifting tracking accuracy by 30% and cutting over-ordering by 20%',
      'Analyzed 1,000+ family stays over 5 years, building a demand-peak dashboard that reshaped capacity planning',
      'Designed a donation analytics dashboard on $1M+ in gifts, surfacing patterns that retargeted fundraising'] },
  { org: 'FIFA World Cup 2026', place: 'Philadelphia, PA', role: 'Host City Ambassador & Fan Fest Volunteer', dates: 'Mar 2026 – Jul 2026', icon: '⚽',
    bullets: ['Welcomed visitors as a Host City Ambassador, answering questions and sharing local information',
      'Assisted guests at the FIFA Fan Festival at Lemon Hill, supporting smooth event operations',
      'Provided directions and event information to fans from diverse backgrounds visiting Philadelphia',
      'Helped visitors explore local attractions and enjoy a welcoming, inclusive fan experience'] },
  { org: 'Drexel Pakistani Student Association', place: 'Drexel University', role: 'Treasurer · Social Media & Outreach', dates: 'Dec 2024 – Present', icon: '🤝',
    bullets: ['Track budgets, monitor expenses, and maintain accurate financial records for accountability',
      'Coordinate event budgets and resource allocation with leadership to support student activities',
      'Review expenditures and support financial planning for student programs and events',
      "Maintain the association's social media and publish content promoting activities",
      'Build partnerships with local restaurants and student groups to coordinate collaborative events'] },
];

/* Skill tree: [short, full name, projects that used it] */
const TREE = [
  { name: 'PYTHON LINE', nodes: [
    ['Py', 'Python', ['ScentSync', 'PaperMatch', 'CreditLens', 'Traffic Cyberattack Detection', 'Metro Network Simulator', 'Stock Performance Dashboard']],
    ['Pd', 'Pandas', ['ScentSync', 'CreditLens', 'Traffic Cyberattack Detection', 'Stock Performance Dashboard']],
    ['Np', 'NumPy', ['Metro Network Simulator', 'Stock Performance Dashboard']],
    ['Sk', 'Scikit-learn', ['ScentSync', 'CreditLens']],
    ['XG', 'XGBoost', ['CreditLens']],
    ['SH', 'SHAP', ['CreditLens']] ] },
  { name: 'ML & NLP', nodes: [
    ['Pt', 'PyTorch', []],
    ['TF', 'TensorFlow', []],
    ['RL', 'Reinforcement Learning (DQN)', ['Traffic Cyberattack Detection']],
    ['NL', 'NLP · TF-IDF · SPECTER2', ['ScentSync']],
    ['SB', 'Sentence-BERT', ['ScentSync']],
    ['AI', 'LLM APIs (Claude)', ['PaperMatch']] ] },
  { name: 'WEB & APIS', nodes: [
    ['Fa', 'FastAPI', ['PaperMatch']],
    ['Nx', 'Next.js (React)', ['PaperMatch']],
    ['TS', 'TypeScript', []],
    ['JS', 'JavaScript', []],
    ['Rs', 'REST APIs', ['PaperMatch']],
    ['St', 'Streamlit', ['ScentSync', 'CreditLens']] ] },
  { name: 'DATA & DEVOPS', nodes: [
    ['SQ', 'SQL', ['NYS Food Service Compliance DB']],
    ['Pg', 'PostgreSQL / pgvector', ['PaperMatch']],
    ['Or', 'Oracle SQL', ['NYS Food Service Compliance DB']],
    ['Rd', 'Redis', []],
    ['Dk', 'Docker', []],
    ['Gt', 'Git', []] ] },
  { name: 'ANALYTICS', nodes: [
    ['Mp', 'Matplotlib · Seaborn', ['Stock Performance Dashboard']],
    ['Nw', 'NetworkX', ['Metro Network Simulator']],
    ['Su', 'SUMO / TraCI', ['Traffic Cyberattack Detection']],
    ['Tb', 'Tableau', ['Philadelphia Crime Patterns']],
    ['Pb', 'Power BI · Excel', []],
    ['St', 'STATA · RStudio', []] ] },
  { name: 'LANGUAGES', nodes: [
    ['Jv', 'Java', []], ['C', 'C', []], ['R', 'R', []], ['Ht', 'HTML', []], ['VB', 'Visual Basic', []] ] },
];

const OUTFITS = [
  { name: 'Drexel Dragon', cap: '#1d2a5b', brim: '#121b40', shirt: '#1d2a5b', trim: '#f2c200', pants: '#4b5563' },
  { name: 'Lab Coat', coat: '#f4f4f0', shirt: '#2f7de1', pants: '#374151', glasses: true },
  { name: 'Gamer Hoodie', shirt: '#7a5cff', phones: '#111', pants: '#1f2937', hood: true },
  { name: 'Host City Ambassador', cap: '#d7263d', brim: '#9c1a2c', shirt: '#d7263d', trim: '#ffffff', pants: '#1f2937' },
  { name: 'Matchday Kit', shirt: '#16a34a', trim: '#ffffff', pants: '#16a34a', shorts: true },
];

const FILTERS = [['all', 'ALL'], ['ml', 'ML/AI'], ['data', 'DATA'], ['research', 'RESEARCH'], ['web', 'WEB']];
const MENU = [
  { id: 'about', label: 'Trainer Card', icon: '🪪' },
  { id: 'journey', label: 'Journey', icon: '🎖️' },
  { id: 'projects', label: 'Project Dex', icon: '📟' },
  { id: 'skills', label: 'Skill Tree', icon: '🌳' },
  { id: 'contact', label: 'Contact', icon: '📡' },
  { id: 'resume', label: 'Resume ↗', icon: '📄', href: RESUME_URL },
];

/* ============ HELPERS / STATE ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const screenEl = $('#screen');

const store = {
  get() { try { return JSON.parse(localStorage.getItem('abdex') || '{}'); } catch (e) { return {}; } },
  set(o) { try { localStorage.setItem('abdex', JSON.stringify(Object.assign(store.get(), o))); } catch (e) { /* ignore */ } },
};
const saved = store.get();

const S = {
  view: 'off', stack: [], outfit: clamp(saved.outfit | 0, 0, OUTFITS.length - 1),
  sfx: saved.sfx !== false, music: !!saved.music,
  mem: { title: 0, about: 0, journey: 0, jd: 0, projects: 0, pd: 0, filter: 0, skills: { r: 0, c: 0 }, contact: 0 },
};

/* ============ SOUND (synthesized, original) ============ */
let actx = null;
function ensureAudio() {
  if (!actx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; actx = new AC(); }
  if (actx.state === 'suspended') actx.resume();
  return actx;
}
function tone(freq, start, dur, type = 'square', vol = 0.05) {
  const c = ensureAudio(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, c.currentTime + start);
  g.gain.setValueAtTime(vol, c.currentTime + start);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
  o.connect(g); g.connect(c.destination); o.start(c.currentTime + start); o.stop(c.currentTime + start + dur + 0.02);
}
const SFX = {
  move: () => tone(880, 0, 0.04),
  ok: () => { tone(1320, 0, 0.06); tone(1760, 0.06, 0.09); },
  back: () => { tone(660, 0, 0.06); tone(440, 0.06, 0.09); },
  wardrobe: () => { tone(523, 0, 0.06); tone(659, 0.06, 0.06); tone(784, 0.12, 0.1); },
  boot: () => { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.12, 0.16)); },
  err: () => tone(180, 0, 0.14, 'sawtooth'),
};
function sfx(n) { if (S.sfx && SFX[n]) SFX[n](); }

const MELODY = [523, 659, 784, 659, 440, 523, 659, 523, 349, 440, 523, 440, 392, 494, 587, 494];
let musicTimer = null, step = 0;
function startMusic() {
  stopMusic(); if (!ensureAudio()) return;
  musicTimer = setInterval(() => {
    const f = MELODY[step % MELODY.length];
    tone(f, 0, 0.18, 'triangle', 0.035);
    if (step % 4 === 0) tone(f / 4, 0, 0.5, 'square', 0.02);
    step++;
  }, 230);
}
function stopMusic() { if (musicTimer) clearInterval(musicTimer); musicTimer = null; }

/* ============ SPRITE (pixel trainer drawn on canvas) ============ */
function drawSprite(cv, o, f) {
  const c = cv.getContext('2d'); c.clearRect(0, 0, 32, 48);
  const y = f ? 1 : 0;
  const R = (x, yy, w, h, col) => { c.fillStyle = col; c.fillRect(x, yy + y, w, h); };
  const skin = '#e0a878', hair = '#1b1410', dark = '#111';
  if (o.shorts) { R(11, 36, 5, 5, o.pants); R(17, 36, 5, 5, o.pants); R(11, 41, 5, 4, skin); R(17, 41, 5, 4, skin); }
  else { R(11, 36, 5, 9, o.pants); R(17, 36, 5, 9, o.pants); }
  R(10, 45, 6, 3, dark); R(17, 45, 6, 3, dark);
  R(9, 24, 14, 12, o.shirt);
  if (o.coat) { R(7, 24, 18, 13, o.coat); R(14, 24, 4, 13, o.shirt); }
  if (o.trim) R(9, 29, 14, 2, o.trim);
  if (o.hood) R(8, 23, 16, 3, o.shirt);
  const sleeve = o.coat || o.shirt;
  R(5, 25, 3, 10, sleeve); R(24, 25, 3, 10, sleeve); R(5, 35, 3, 3, skin); R(24, 35, 3, 3, skin);
  R(14, 22, 5, 3, skin); R(10, 9, 12, 13, skin);
  R(10, 8, 12, 4, hair); R(9, 10, 2, 6, hair); R(21, 10, 2, 6, hair);
  R(13, 15, 2, 3, dark); R(18, 15, 2, 3, dark); R(15, 19, 3, 1, '#9a5a3c');
  if (o.cap) { R(9, 6, 14, 5, o.cap); R(9, 10, 16, 2, o.brim || o.cap); }
  if (o.glasses) { [[12, 14], [17, 14]].forEach(([gx, gy]) => { R(gx, gy, 5, 1, dark); R(gx, gy + 4, 5, 1, dark); R(gx, gy, 1, 5, dark); R(gx + 4, gy, 1, 5, dark); }); }
  if (o.phones) { R(8, 12, 2, 6, o.phones); R(22, 12, 2, 6, o.phones); R(9, 7, 14, 2, o.phones); }
}
let raf = 0, lastF = -1;
function spriteLoop(t) {
  const f = Math.floor(t / 520) % 2;
  if (f !== lastF) { lastF = f; $$('.sprite-canvas').forEach(cv => drawSprite(cv, OUTFITS[S.outfit], f)); }
  raf = requestAnimationFrame(spriteLoop);
}

/* ============ VIEWS ============ */
const fm = () => PROJECTS.map((p, i) => ({ p, i })).filter(({ p }) => FILTERS[S.mem.filter][0] === 'all' || p.cats.includes(FILTERS[S.mem.filter][0]));
const acts = arr => `<div class="acts">${arr.map(([k, l]) => `<button type="button" class="act" data-act="${k}">${l}</button>`).join('')}</div>`;
const foot = (hint, actions) => `<footer class="vf"><span>${hint}</span>${acts(actions)}</footer>`;
const head = (t, r = '') => `<header class="vh"><span>${t}</span><span>${r}</span></header>`;
const sprite = (lg) => `<canvas class="sprite-canvas ${lg ? 'sprite-lg' : ''}" width="32" height="48" aria-hidden="true"></canvas>`;

const views = {
  off: {
    render: () => `<div class="view v-off"><div class="power">▶ PRESS START<span class="blink"> ▌</span></div><small>Press Enter, tap the screen, or hit A</small></div>`,
    key: k => { if (['a', 'start', 'b', 'up', 'down', 'left', 'right'].includes(k)) boot(); },
  },
  boot: {
    render: () => `<div class="view v-boot"><div>ABDEX OS v1.0</div><div>LOADING TRAINER DATA... OK</div><div>LOADING PROJECT DEX... OK</div><div>CALIBRATING LENS... OK</div><div class="bootbar"><i></i></div></div>`,
    key: () => { clearTimeout(S.bootTimer); S.stack = []; S.view = 'title'; render(true); if (S.music) startMusic(); },
  },
  title: {
    render: () => `<div class="view v-title">
      <div class="title-art"><div class="logo-a">ABDULLAH SHAUKAT</div><div class="logo-b">PORTFOLIO DEX</div><div class="splash">Open to co-ops!</div></div>
      <div class="title-main">
        <nav class="menu" aria-label="Main menu">${MENU.map((m, i) => {
          const sel = i === S.mem.title ? ' sel' : '';
          const inner = `<span class="cur">▶</span><span class="ic">${m.icon}</span><span>${m.label}</span>`;
          return m.href ? `<a class="mi${sel}" data-idx="${i}" data-open href="${m.href}" target="_blank" rel="noopener">${inner}</a>`
                        : `<button type="button" class="mi${sel}" data-idx="${i}" data-open>${inner}</button>`;
        }).join('')}</nav>
        <aside class="trainer-box"><div class="nametag">Abdullah</div>${sprite(true)}<div class="shadow"></div>
          <button type="button" class="act" data-act="wardrobe">👕 Wardrobe</button><span class="fine">Explore my fits!</span></aside>
      </div>
      <footer class="vf"><span>Abdullah Shaukat 1.0</span><span>Fan-style · original art</span></footer></div>`,
    key: k => {
      const n = MENU.length;
      if (k === 'up') { S.mem.title = (S.mem.title + n - 1) % n; sfx('move'); render(); }
      else if (k === 'down') { S.mem.title = (S.mem.title + 1) % n; sfx('move'); render(); }
      else if (k === 'a') openMenu(S.mem.title);
    },
  },
  about: {
    render: () => {
      const pg = S.mem.about, o = OUTFITS[S.outfit];
      const pages = [
        `<div class="dialog" data-type><p>I'm Abdullah Shaukat, a Computer Science student at Drexel University with minors in Data Science and Economics. My work spans machine learning, data engineering, and research, from reinforcement learning for traffic systems to NLP-based recommendation and citation-graph search.</p>
          <p>Outside of class and research, I play soccer, run, and work out, and I'm into video games, anime, and movies. I also build PCs (five for friends so far) and keep up with tech news. I'm looking for data science, ML, and data engineering co-op opportunities.</p></div>`,
        `<div class="dialog"><div class="h-sm">🎮 GAMES</div><ul class="dlist"><li>Red Dead Redemption 2</li><li>Elden Ring</li><li>Cyberpunk 2077 + Phantom Liberty <span class="tag">JUST FINISHED</span></li></ul>
          <div class="h-sm">📺 ANIME</div><ul class="dlist"><li>Bleach</li><li>Naruto</li><li>Jujutsu Kaisen</li></ul>
          <div class="h-sm">🎬 MOVIES <span class="dim">(2026 favs)</span></div><ul class="dlist"><li>Minions &amp; Monsters</li><li>Project Hail Mary</li><li>Obsession</li><li>Dune 3 <span class="tag">MOST HYPED</span></li></ul></div>`,
        `<div class="dialog"><div class="h-sm">⚔️ MOVE SET</div><div class="moves">${[['⚽', 'Soccer'], ['🏃', 'Running'], ['🏋️', 'Working Out'], ['🤸', 'Calisthenics'], ['🖥️', 'PC Building'], ['📰', 'Tech News'], ['🎥', 'Movie Nights'], ['✍️', 'Letterboxd Reviews']].map(([i, t]) => `<span class="move"><span>${i}</span>${t}</span>`).join('')}</div>
          <p style="margin-top:10px">★ Built 5 PCs for friends, always up to date on the latest tech news, and a big movie watcher who loves writing Letterboxd reviews.</p></div>`,
      ];
      return `<div class="view v-about">${head('TRAINER CARD', `<span class="pages">PAGE ${pg + 1}/3</span>`)}
        <div class="vb"><div class="cols">
          <div class="panel" style="display:grid;justify-items:center;align-content:start;gap:8px">
            <div class="nametag">Abdullah</div>${sprite(true)}<div class="shadow"></div>
            <div class="fitname">FIT ${S.outfit + 1}/${OUTFITS.length}: ${esc(o.name.toUpperCase())}</div>
            <button type="button" class="act" data-act="wardrobe">👕 Wardrobe (↑↓)</button>
            <div class="card-id"><span><b>ID</b>No.062029</span><span><b>CLASS</b>CS '29</span><span><b>MINORS</b>DATA SCI, ECON</span><span><b>STATUS</b><span class="hi">OPEN TO CO-OP</span></span></div>
          </div>
          <div class="panel">${pages[pg]}</div></div></div>
        ${foot('◀ ▶ PAGES · ↑ ↓ WARDROBE · B BACK', [['left', '◀ PREV'], ['right', 'NEXT ▶'], ['b', 'BACK']])}</div>`;
    },
    key: k => {
      if (k === 'left' || k === 'right' || k === 'a') { const d = k === 'left' ? -1 : 1; S.mem.about = (S.mem.about + d + 3) % 3; sfx('move'); render(); }
      else if (k === 'up' || k === 'down') wardrobe(k === 'up' ? -1 : 1);
      else if (k === 'b') back();
    },
  },
  journey: {
    render: () => {
      const i = S.mem.journey, j = JOURNEY[i];
      return `<div class="view v-journey">${head('SELECT JOURNEY', `<span class="pages">${i + 1}/${JOURNEY.length}</span>`)}
        <div class="vb"><div class="cols">
          <div class="list" role="listbox" aria-label="Experiences">${JOURNEY.map((e, n) => `<button type="button" class="row${n === i ? ' sel' : ''}" role="option" aria-selected="${n === i}" data-idx="${n}" data-open>
            <span class="tile">${e.icon}</span><span><span class="t1">${esc(e.org)}</span><br><span class="t2">${esc(e.role)} · ${esc(e.dates)}</span></span></button>`).join('')}</div>
          <div class="panel dialog"><div class="h-sm">${esc(j.role.toUpperCase())}</div><div class="dim">${esc(j.org)} — ${esc(j.place)}</div>
            <ul class="bul">${j.bullets.slice(0, 2).map(b => `<li>${esc(b)}</li>`).join('')}</ul><p class="dim" style="margin-top:8px">+${j.bullets.length - 2} more · press A to open</p></div>
        </div></div>
        ${foot('↑ ↓ SELECT · A JOIN · B BACK', [['a', 'JOIN'], ['b', 'BACK']])}</div>`;
    },
    key: k => {
      const n = JOURNEY.length;
      if (k === 'up') { S.mem.journey = (S.mem.journey + n - 1) % n; sfx('move'); render(); }
      else if (k === 'down') { S.mem.journey = (S.mem.journey + 1) % n; sfx('move'); render(); }
      else if (k === 'a') { S.mem.jd = S.mem.journey; go('jdetail'); }
      else if (k === 'b') back();
    },
  },
  jdetail: {
    render: () => {
      const i = S.mem.jd, j = JOURNEY[i];
      return `<div class="view v-jd">${head(`${j.icon} EXPERIENCE BOOK`, `<span class="pages">PAGE ${i + 1} OF ${JOURNEY.length}</span>`)}
        <div class="vb"><div class="book"><h2>${esc(j.org)}</h2><div class="role">${esc(j.role)} · ${esc(j.place)} · ${esc(j.dates)}</div>
          <ul class="bul dialog">${j.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div></div>
        ${foot('◀ ▶ TURN PAGE · B DONE', [['left', '◀ PREV'], ['right', 'NEXT ▶'], ['b', 'DONE']])}</div>`;
    },
    key: k => {
      const n = JOURNEY.length;
      if (k === 'left') { S.mem.jd = (S.mem.jd + n - 1) % n; sfx('move'); render(); }
      else if (k === 'right' || k === 'a') { S.mem.jd = (S.mem.jd + 1) % n; sfx('move'); render(); }
      else if (k === 'b') back();
    },
  },
  projects: {
    render: () => {
      const list = fm(); const idx = clamp(S.mem.projects, 0, Math.max(0, list.length - 1)); S.mem.projects = idx;
      const cur = list[idx];
      const prev = cur ? (() => { const p = cur.p; return `<div class="dhead"><div class="big-tile">${p.icon}</div><div><div class="dname">${esc(p.name)}</div><div class="status ${p.st}">● ${p.status}</div></div></div>
        <div class="types">${p.types.slice(0, 5).map(([t, c]) => `<span class="tp t-${c}">${esc(t)}</span>`).join('')}</div>
        <div class="stats">${p.stats.slice(0, 3).map(([a, b]) => `<div class="stat"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>`; })() : '<p class="dim">No entries of that type yet.</p>';
      return `<div class="view v-projects">${head('PROJECT DEX', `<span class="pages">${list.length ? idx + 1 : 0}/${list.length}</span>`)}
        <div class="chips" role="group" aria-label="Filter">${FILTERS.map(([k, l], n) => `<button type="button" class="chip${n === S.mem.filter ? ' on' : ''}" data-filter="${n}">${l}</button>`).join('')}</div>
        <div class="vb"><div class="cols">
          <div class="list" role="listbox" aria-label="Projects">${list.map(({ p, i }, n) => `<button type="button" class="row${n === idx ? ' sel' : ''}" role="option" aria-selected="${n === idx}" data-idx="${n}" data-open>
            <span class="tile">${p.icon}</span><span><span class="no">No.${String(i + 1).padStart(3, '0')}</span><br><span class="t1">${esc(p.name)}</span></span></button>`).join('')}</div>
          <div class="panel">${prev}</div></div></div>
        ${foot('↑ ↓ SELECT · ◀ ▶ FILTER · A OPEN · B BACK', [['a', 'OPEN'], ['b', 'BACK']])}</div>`;
    },
    key: k => {
      const list = fm(), n = list.length;
      if (k === 'up' && n) { S.mem.projects = (S.mem.projects + n - 1) % n; sfx('move'); render(); }
      else if (k === 'down' && n) { S.mem.projects = (S.mem.projects + 1) % n; sfx('move'); render(); }
      else if (k === 'left' || k === 'right') { const d = k === 'left' ? -1 : 1; S.mem.filter = (S.mem.filter + d + FILTERS.length) % FILTERS.length; S.mem.projects = 0; sfx('move'); render(); }
      else if (k === 'a' && n) { S.mem.pd = S.mem.projects; go('pdetail'); }
      else if (k === 'a') sfx('err');
      else if (k === 'b') back();
    },
  },
  pdetail: {
    render: () => {
      const list = fm(); const idx = clamp(S.mem.pd, 0, list.length - 1); S.mem.pd = idx;
      const { p, i } = list[idx];
      return `<div class="view v-pd">${head(`No.${String(i + 1).padStart(3, '0')}`, `<span class="pages">${idx + 1}/${list.length}</span>`)}
        <div class="vb"><div class="panel">
          <div class="dhead"><div class="big-tile">${p.icon}</div><div><div class="dname">${esc(p.name)}</div><div class="status ${p.st}">● ${p.status}</div><div class="fine">${esc(p.period)}</div></div></div>
          <div class="types">${p.types.map(([t, c]) => `<span class="tp t-${c}">${esc(t)}</span>`).join('')}</div>
          <p class="dialog">${esc(p.desc)}</p>
          <div class="stats">${p.stats.map(([a, b]) => `<div class="stat"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>
          <div class="links">${p.links.map(([l, u], n) => `<a class="lnk${n === 0 ? ' sel' : ''}" data-link href="${esc(u)}" target="_blank" rel="noopener">${esc(l)} ↗</a>`).join('') || '<span class="dim">No public link yet — ask me about it!</span>'}</div>
        </div></div>
        ${foot('◀ ▶ PREV/NEXT · A OPEN LINK · B BACK', [['left', '◀ PREV'], ['right', 'NEXT ▶'], ['a', p.links.length ? 'OPEN ↗' : '—'], ['b', 'BACK']])}</div>`;
    },
    key: k => {
      const n = fm().length;
      if (k === 'left') { S.mem.pd = (S.mem.pd + n - 1) % n; sfx('move'); render(); }
      else if (k === 'right') { S.mem.pd = (S.mem.pd + 1) % n; sfx('move'); render(); }
      else if (k === 'a') { const l = $('.lnk[data-link]'); if (l) { sfx('ok'); l.click(); } else sfx('err'); }
      else if (k === 'b') back();
    },
  },
  skills: {
    render: () => {
      const { r, c } = S.mem.skills; const node = TREE[r].nodes[c];
      const used = new Set(node[2]);
      return `<div class="view v-skills">${head('SKILL TREE', '<span class="pages">EVOLUTION LINES</span>')}
        <div class="vb"><div class="tree">${TREE.map((ch, ri) => `<div class="chain"><span class="chain-name">${ch.name}</span>${ch.nodes.map((n, ci) =>
          `<button type="button" class="node${ri === r && ci === c ? ' sel' : ''}" data-r="${ri}" data-c="${ci}" aria-label="${esc(n[1])}"><span class="tile">${esc(n[0])}</span><span class="nm">${esc(n[1].split(' ·')[0].split(' (')[0].split(' /')[0])}</span></button>`).join('')}</div>`).join('')}</div></div>
        <div class="panel info"><div><span class="pix" style="font-size:var(--px)">${esc(node[1])}</span></div>
          <div>${used.size ? `Used in: ${[...used].map(n => `<button type="button" class="pchip" data-proj="${esc(n)}">${esc(n)}</button>`).join(' ')}` : '<span class="dim">Part of my toolkit — ask me about it!</span>'}</div></div>
        ${foot('↑ ↓ ◀ ▶ MOVE · A OPEN PROJECT · B BACK', [['a', 'OPEN PROJECT'], ['b', 'BACK']])}</div>`;
    },
    key: k => {
      const m = S.mem.skills;
      if (k === 'up') m.r = (m.r + TREE.length - 1) % TREE.length;
      else if (k === 'down') m.r = (m.r + 1) % TREE.length;
      else if (k === 'left') m.c = Math.max(0, m.c - 1);
      else if (k === 'right') m.c = Math.min(TREE[m.r].nodes.length - 1, m.c + 1);
      else if (k === 'a') { const u = TREE[m.r].nodes[m.c][2]; if (u.length) openProject(u[0]); else sfx('err'); return; }
      else if (k === 'b') { back(); return; }
      m.c = Math.min(m.c, TREE[m.r].nodes.length - 1); sfx('move'); render();
    },
  },
  contact: {
    render: () => {
      const rows = [['✉️', 'Email', 'as6267@drexel.edu', LINKS.email], ['💼', 'LinkedIn', 'in/abdullah--shaukat', LINKS.linkedin], ['🐙', 'GitHub', 'abdullahshaukat2', LINKS.github], ['📄', 'Resume', 'Download PDF', RESUME_URL]];
      const i = S.mem.contact;
      return `<div class="view v-contact">${head('LINK CABLE')}
        <div class="vb"><div class="cols"><div class="list" role="listbox">${rows.map(([ic, t, s, u], n) => `<a class="row${n === i ? ' sel' : ''}" data-idx="${n}" data-open href="${esc(u)}" ${u.startsWith('mailto') ? '' : 'target="_blank" rel="noopener"'}>
          <span class="tile">${ic}</span><span><span class="t1">${t}</span><br><span class="t2">${s}</span></span></a>`).join('')}</div>
          <div class="panel dialog"><p>A wild opportunity appeared!</p><p>Open to data science, ML, and data engineering internships/co-ops. Reach out — I reply fast.</p><p class="dim">Philadelphia, PA</p></div></div></div>
        ${foot('↑ ↓ SELECT · A OPEN · B BACK', [['a', 'OPEN ↗'], ['b', 'BACK']])}</div>`;
    },
    key: k => {
      const n = 4;
      if (k === 'up') { S.mem.contact = (S.mem.contact + n - 1) % n; sfx('move'); render(); }
      else if (k === 'down') { S.mem.contact = (S.mem.contact + 1) % n; sfx('move'); render(); }
      else if (k === 'a') { const a = $('.row.sel[href]'); if (a) { sfx('ok'); a.click(); } }
      else if (k === 'b') back();
    },
  },
};

/* ============ ENGINE ============ */
let typeTimer = null;
function render(wipe) {
  clearInterval(typeTimer); S.typing = null;
  const vb = $('.vb', screenEl), top = vb ? vb.scrollTop : 0;
  screenEl.innerHTML = views[S.view].render();
  const sel = $('.sel', screenEl), nv = $('.vb', screenEl);
  if (nv) { if (wipe !== true) nv.scrollTop = top; if (sel && nv.contains(sel)) sel.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
  if (wipe !== true) { const v = $('.view', screenEl); if (v) v.style.animation = 'none'; }
  typewrite();
  $$('.sprite-canvas', screenEl).forEach(cv => drawSprite(cv, OUTFITS[S.outfit], 0));
}
function typewrite() {
  const el = $('[data-type]', screenEl); if (!el || S.noType) return;
  const full = el.innerHTML; const text = el.textContent; let n = 0;
  el.style.minHeight = el.offsetHeight + 'px';
  el.innerHTML = '';
  const spans = full; S.typing = { el, full: spans };
  typeTimer = setInterval(() => {
    n += 3; const t = text.slice(0, n);
    el.textContent = t;
    if (n >= text.length) { clearInterval(typeTimer); el.innerHTML = full; S.typing = null; el.style.minHeight = ''; }
  }, 16);
}
function finishTyping() { if (S.typing) { clearInterval(typeTimer); S.typing.el.innerHTML = S.typing.full; S.typing.el.style.minHeight = ''; S.typing = null; return true; } return false; }

function go(v) { S.stack.push(S.view); S.view = v; sfx('ok'); render(true); }
function back() { S.view = S.stack.pop() || 'title'; sfx('back'); render(true); }
function openMenu(i) {
  const m = MENU[i]; S.mem.title = i;
  if (m.href) { sfx('ok'); window.open(m.href, '_blank', 'noopener'); return; }
  if (m.id === 'projects') { S.mem.filter = 0; S.mem.projects = 0; }
  go(m.id);
}
function openProject(name) {
  S.mem.filter = 0; const idx = PROJECTS.findIndex(p => p.name === name); if (idx < 0) return;
  S.mem.pd = idx; S.mem.projects = idx; S.stack.push(S.view); S.view = 'pdetail'; sfx('ok'); render(true);
}
function wardrobe(d) { S.outfit = (S.outfit + d + OUTFITS.length) % OUTFITS.length; store.set({ outfit: S.outfit }); sfx('wardrobe'); render(false); }
function boot() {
  ensureAudio(); sfx('boot'); S.view = 'boot'; render(true);
  S.bootTimer = setTimeout(() => { S.view = 'title'; S.stack = []; render(true); if (S.music) startMusic(); }, 1500);
}

function dispatch(k) {
  ensureAudio();
  if (k === 'start') { if (S.view === 'off') return boot(); if (S.view !== 'boot') { S.stack = []; S.view = 'title'; sfx('back'); render(true); } return; }
  if (k === 'select') { toggleTheme(); return; }
  if (S.view === 'boot') return views.boot.key();
  if (k === 'a' && finishTyping()) return;
  views[S.view].key(k);
}

/* ============ INPUT ============ */
const KEYMAP = { ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'down', s: 'down', S: 'down', ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right', Enter: 'a', ' ': 'a', z: 'a', Z: 'a', Escape: 'b', Backspace: 'b', x: 'b', X: 'b', Tab: null };
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = KEYMAP[e.key]; if (!k) return;
  const t = e.target;
  if (t.closest && t.closest('button, a') && (e.key === 'Enter' || e.key === ' ')) return;
  e.preventDefault(); dispatch(k);
});
$$('.deck [data-key]').forEach(b => {
  b.addEventListener('pointerdown', e => e.preventDefault());
  b.addEventListener('click', () => dispatch(b.dataset.key));
});
screenEl.addEventListener('click', e => {
  const t = e.target;
  if (S.view === 'off') return boot();
  const proj = t.closest('[data-proj]'); if (proj) return openProject(proj.dataset.proj);
  const flt = t.closest('[data-filter]'); if (flt) { S.mem.filter = +flt.dataset.filter; S.mem.projects = 0; sfx('move'); return render(false); }
  const node = t.closest('.node'); if (node) { S.mem.skills = { r: +node.dataset.r, c: +node.dataset.c }; sfx('move'); return render(false); }
  const act = t.closest('[data-act]');
  if (act) { const a = act.dataset.act; if (a === 'wardrobe') return wardrobe(1); return dispatch(a); }
  const it = t.closest('[data-idx]');
  if (it) {
    const i = +it.dataset.idx; const key = { title: 'title', journey: 'journey', projects: 'projects', contact: 'contact' }[S.view];
    if (key) {
      const was = S.mem[key]; S.mem[key] = i;
      if (S.view === 'title') { e.preventDefault(); return openMenu(i); }
      if (S.view === 'contact') { sfx('ok'); S.mem.contact = i; return; }
      if (was === i) { e.preventDefault(); return dispatch('a'); }
      e.preventDefault(); sfx('move'); render(false);
    }
  }
});

/* ============ TOOLBAR ============ */
function paintTools() {
  const m = $('#btnMusic'), s = $('#btnSfx');
  m.setAttribute('aria-pressed', S.music); s.setAttribute('aria-pressed', S.sfx);
  s.innerHTML = S.sfx ? '&#128266;' : '&#128263;';
}
function toggleTheme() {
  const r = document.documentElement; const next = r.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  r.setAttribute('data-theme', next); store.set({ theme: next }); sfx('move');
}
$('#btnMusic').addEventListener('click', () => { S.music = !S.music; store.set({ music: S.music }); paintTools(); S.music ? (ensureAudio(), startMusic()) : stopMusic(); });
$('#btnSfx').addEventListener('click', () => { S.sfx = !S.sfx; store.set({ sfx: S.sfx }); paintTools(); if (S.sfx) SFX.ok(); });
$('#btnTheme').addEventListener('click', toggleTheme);

/* ============ INIT ============ */
(function init() {
  const th = saved.theme || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', th);
  paintTools();
  render(true);
  raf = requestAnimationFrame(spriteLoop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); stopMusic(); } else { raf = requestAnimationFrame(spriteLoop); if (S.music && S.view !== 'off') startMusic(); } });
})();
})();
