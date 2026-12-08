const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ---------- CASE FILES ---------- */
const D = {
  bulk: {
    tag: 'BACKEND · SEP 2026 – PRESENT',
    t: 'Bulk Operations Microservice',
    o: 'Backend Developer Intern · Renaissance Technologies (US-based physical security startup)',
    sum: 'A fault-tolerant microservice enabling admins to assign, revoke, or suspend access and edit badges for thousands of identities in a single crash-safe run.',
    m: [['10,000', 'identities / run'], ['100,000', 'access pairs / run'], ['4', 'microservices queried']],
    flow: ['Admin request', 'Express API', 'RabbitMQ', 'Knative worker', 'PostgreSQL'],
    pts: [
      'Designed and built a new Node.js/Express Bulk Operations microservice for mass access assignment, revocation, suspension and badge edits.',
      'Engineered fault-tolerant async processing with RabbitMQ and Knative functions, using row-level locks, renewable leases and idempotent IDs for safe at-least-once delivery and crash recovery.',
      'Built a configurable Query Builder for security policies across 4 microservices, translating saved rules into SQL via gRPC to select access areas and identities.',
      'Integrated services over gRPC with a schema-per-service PostgreSQL design, including migrations and seeders.',
      'Implemented permission-based authorization with facility-level data scoping and wrote OpenAPI/Swagger specs.',
      'Managed CI/CD deployments with Docker and Kubernetes, including Cron Job deployment and pod monitoring through Lens.'
    ],
    st: ['Node.js', 'Express', 'RabbitMQ', 'Knative', 'PostgreSQL', 'gRPC', 'Docker', 'Kubernetes', 'OpenAPI']
  },
  ai: {
    tag: 'AI · MAY – AUG 2026',
    t: 'Drug Stability Prediction',
    o: 'AI Intern · Ultraceuticals Fortem Biosciences Pvt. Ltd.',
    sum: 'Scientific ML for chemistry: parsing molecular graphs to flag reactive functional groups and predicting drug shelf-life curves from sparse wet-lab data.',
    m: [['2', 'functional groups flagged'], ['PINN', 'physics-informed loss']],
    flow: ['Molecular graph', 'RDKit / SMARTS parser', 'Structural descriptors', 'Kinetic PINN', 'Shelf-life curve'],
    pts: [
      'Developing a molecular graph parsing pipeline (RDKit/SMARTS) to extract structural descriptors and flag reactive functional groups (esters, phenols) for degradation pathway prediction.',
      'Building Arrhenius-enforced Kinetic PINN loss functions and shelf-life projection models to predict drug stability curves from limited wet-lab data.'
    ],
    st: ['Python', 'RDKit', 'SMARTS', 'PINNs', 'Scientific ML']
  },
  yan: {
    tag: 'SYSTEMS LEADERSHIP · FEB 2024 – PRESENT',
    t: 'Telemetry & Subteam Leadership',
    o: 'Technical Contributor · Team YAN, SGSITS',
    sum: 'Led a 10-member engineering subteam building real-time telemetry and embedded control pipelines validated across 20+ field test runs.',
    m: [['10', 'member subteam led'], ['20+', 'field tests'], ['AIR 3', 'IIT Indore'], ['Top 30', 'of 300+ teams']],
    flow: ['Sensors', 'PX4', 'ROS', 'Telemetry stream', 'Validation'],
    pts: [
      'Led a 10-member engineering subteam.',
      'Built real-time control and telemetry systems with ROS.',
      'Conducted 20+ field tests with iterative system reliability improvements.',
      'Ranked AIR 3 at IIT Indore, and top 30 of 300+ teams in the National Aeromodelling Competition at IIT Bombay.'
    ],
    st: ['ROS', 'Telemetry', 'Embedded Systems', 'Leadership']
  },
  rag: {
    tag: 'AI · AGENTIC RAG · MAY – JUN 2026',
    t: 'Agentic RAG for Review Intelligence',
    o: 'Personal project',
    sum: 'Dual-database agentic RAG over 31K Flipkart reviews. An LLM intent router picks between SQL filtering and Qdrant vector search, synthesizing grounded answers via Llama 3.1.',
    m: [['31K', 'Flipkart reviews'], ['0.73+', 'similarity score'], ['3', 'retrieval configs']],
    flow: ['User query', 'LangGraph router', 'PostgreSQL + Qdrant', 'Llama 3.1 (Groq)', 'RAGAS eval'],
    pts: [
      'Built an agentic RAG system over 31K Flipkart electronics reviews using a dual-database architecture (PostgreSQL + Qdrant) with hybrid retrieval and aspect-based filtering, achieving 0.73+ similarity scores.',
      'Implemented LangGraph orchestration with an LLM-powered intent router.',
      'Evaluated with RAGAS across 3 retrieval configurations.'
    ],
    st: ['Python', 'FastAPI', 'PostgreSQL', 'Qdrant', 'LangGraph', 'Groq (Llama 3.1)', 'sentence-transformers']
  },
  phish: {
    tag: 'ML · SECURITY · JAN – MAR 2026',
    t: 'Network Security ML Pipeline',
    o: 'Personal project',
    sum: 'End-to-end phishing detection ETL + ML pipeline extracting 30+ URL/domain features, benchmarking 4 classifiers, and serving real-time verdicts with MLflow tracking.',
    m: [['94%', 'Random Forest acc'], ['30+', 'URL features'], ['4', 'models benchmarked']],
    flow: ['URL input', '30+ features ETL', 'Random Forest', 'FastAPI + MLflow', 'Risk verdict'],
    pts: [
      'Built an end-to-end ETL + ML pipeline for phishing detection using 30+ URL/domain-based features, reaching 94% accuracy with Random Forest after benchmarking Decision Tree, KNN and SVM.',
      'Built a FastAPI REST API for real-time phishing prediction with MLflow for experiment tracking.'
    ],
    st: ['Python', 'FastAPI', 'MongoDB', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit', 'MLflow']
  },
  meet: {
    tag: 'AI · REAL-TIME · DEC 2025 – FEB 2026',
    t: 'Real-Time Virtual Meeting Assistant',
    o: 'Personal project',
    sum: 'Local-first AI assistant combining faster-whisper transcription, pyannote speaker diarization, OCR slide capture, and a low-latency FAISS RAG chatbot.',
    m: [['Local', 'first & private'], ['Live', 'summarization']],
    flow: ['Audio stream', 'faster-whisper', 'pyannote diarization', 'OCR + FAISS', 'Live RAG chat'],
    pts: [
      'Built a local-first meeting assistant with faster-whisper speech-to-text, pyannote diarization, OCR slide capture and live summarization.',
      'Developed a RAG-based in-meeting chatbot with SQLite/SQLAlchemy persistence.',
      'Engineered an async FastAPI pipeline for low-latency, real-time transcription.'
    ],
    st: ['Python', 'FastAPI', 'SQLite', 'SQLAlchemy', 'pyannote', 'Hugging Face', 'spaCy', 'FAISS']
  }
};

/* ---------- WORK BENTO (PLAYABLE SIMULATORS + INTERACTIVE NODES) ---------- */
const WORK_VIZ = {
  bulk: `
    <div class="sim-bar">
      <div class="sim-btns">
        <button class="sim-btn" type="button" id="runBatch">▶ Run 10K Batch</button>
        <button class="sim-btn" type="button" id="simCrash">⚡ Simulate Crash</button>
      </div>
      <span class="sim-stat" id="simStat">IDLE · READY</span>
    </div>
    <svg viewBox="0 0 420 112" fill="none">
      <path class="dash-anim" d="M62 56 H134 M192 56 H264 M322 56 H376" stroke="var(--hi)" stroke-width="1.8"/>
      <g class="topo-node" id="n-exp" data-info="<b>Express API:</b> Validates bulk jobs, enforces facility-scoped auth &amp; OpenAPI contracts">
        <rect x="10" y="34" width="66" height="44" rx="8" fill="var(--surf2)" stroke="var(--ln)"/>
        <text x="43" y="54" text-anchor="middle" fill="var(--fg)" font-size="8.5" font-family="monospace">EXPRESS</text>
        <text x="43" y="67" text-anchor="middle" fill="var(--hi)" font-size="7.5" font-family="monospace">API</text>
      </g>
      <g class="topo-node" id="n-rmq" data-info="<b>RabbitMQ:</b> At-least-once delivery with idempotent IDs &amp; crash recovery">
        <rect x="116" y="34" width="78" height="44" rx="8" fill="var(--surf2)" stroke="var(--hi)"/>
        <text x="155" y="54" text-anchor="middle" fill="var(--hi)" font-size="8.5" font-family="monospace">RABBITMQ</text>
        <text x="155" y="67" text-anchor="middle" fill="var(--mut)" font-size="7.5" font-family="monospace">QUEUE</text>
      </g>
      <g class="topo-node" id="n-kna" data-info="<b>Knative + gRPC:</b> Translates policy rules into SQL across 4 microservices">
        <rect x="234" y="34" width="78" height="44" rx="8" fill="var(--surf2)" stroke="var(--fg)"/>
        <text x="273" y="54" text-anchor="middle" fill="var(--fg)" font-size="8.5" font-family="monospace">KNATIVE</text>
        <text x="273" y="67" text-anchor="middle" fill="var(--mut)" font-size="7.5" font-family="monospace">4× gRPC</text>
      </g>
      <g class="topo-node" id="n-pg" data-info="<b>PostgreSQL:</b> Schema-per-service tables, row-level locks &amp; renewable leases">
        <circle cx="382" cy="56" r="24" fill="var(--surf2)" stroke="var(--hi)"/>
        <text x="382" y="54" text-anchor="middle" fill="var(--fg)" font-size="8" font-family="monospace">PGSQL</text>
        <text x="382" y="65" text-anchor="middle" fill="var(--hi)" font-size="7" font-family="monospace">LOCKS</text>
      </g>
    </svg>
    <div class="node-hint" id="topoInfo">Hover any node or run the simulator above</div>
    <div class="w-kpis">
      <div><b id="k-id">10,000</b><small>IDENTITIES/RUN</small></div>
      <div><b id="k-pr">100K</b><small>ACCESS PAIRS</small></div>
      <div><b>4</b><small>gRPC SERVICES</small></div>
    </div>`,
  ai: `
    <div class="sim-bar">
      <div class="sim-btns">
        <button class="sim-btn on" type="button" data-mol="ester">Ester Group</button>
        <button class="sim-btn" type="button" data-mol="phenol">Phenol Group</button>
      </div>
      <span class="sim-stat" id="molStat">HYDROLYSIS RISK</span>
    </div>
    <svg viewBox="0 0 360 92" fill="none">
      <polygon points="48,24 72,38 72,64 48,78 24,64 24,38" stroke="var(--hi)" stroke-width="1.5" fill="none"/>
      <line x1="72" y1="38" x2="104" y2="26" stroke="var(--fg)" stroke-width="1.4"/>
      <circle id="molNode" cx="108" cy="24" r="6" fill="var(--hi)"/>
      <path class="dash-anim" d="M126 50 H164" stroke="var(--hi)" stroke-width="1.6"/>
      <path id="molCurve" d="M174 24 C218 26, 245 48, 336 74" stroke="var(--fg)" stroke-width="2"/>
      <text x="252" y="26" fill="var(--fg)" font-size="8.5" font-family="monospace">ARRHENIUS PINN</text>
      <text x="252" y="39" fill="var(--mut)" font-size="7.5" font-family="monospace" id="molSub">ESTER PATHWAY</text>
    </svg>`,
  yan: `
    <div class="sim-bar">
      <div class="sim-btns"><button class="sim-btn" type="button" id="repYan">↻ Cycle Test Milestone</button></div>
      <span class="sim-stat" id="yanStat">20+ FIELD TESTS</span>
    </div>
    <svg viewBox="0 0 360 92" fill="none">
      <path d="M14 58 L54 58 L70 24 L88 76 L108 42 L126 58 L176 58" stroke="var(--hi)" stroke-width="1.8"/>
      <path class="dash-anim" d="M176 58 H222" stroke="var(--fg)" stroke-width="1.5"/>
      <rect x="228" y="20" width="118" height="52" rx="8" fill="var(--surf2)" stroke="var(--ln)"/>
      <text id="yanBig" x="287" y="42" text-anchor="middle" fill="var(--fg)" font-size="9.5" font-family="monospace">AIR 3 · IIT-I</text>
      <text id="yanSub" x="287" y="58" text-anchor="middle" fill="var(--mut)" font-size="8" font-family="monospace">TOP 30 / 300+ IIT-B</text>
    </svg>`
};

const WORK = [
  { k: 'bulk', featured: true, frame: 'frame::renaissance_backend', live: 'CURRENT · SEP 2026 – NOW', r: 'Backend Developer Intern', c: 'Renaissance Technologies · US physical security startup', s: 'Designed & shipped a new Bulk Operations microservice handling 10,000 identities and 100K access pairs per run, using RabbitMQ + Knative renewable leases, gRPC Query Builder across 4 services, and schema-per-service PostgreSQL.', t: ['Node.js', 'Express', 'RabbitMQ', 'Knative', 'gRPC', 'PostgreSQL', 'Docker', 'Kubernetes'] },
  { k: 'ai', featured: false, frame: 'frame::ultraceuticals_ai', live: 'MAY – AUG 2026', r: 'AI Intern', c: 'Ultraceuticals Fortem Biosciences Pvt. Ltd.', s: 'Built RDKit/SMARTS molecular graph parsers to flag reactive functional groups and trained Arrhenius-enforced Kinetic PINNs to project drug shelf-life curves from sparse wet-lab data.', t: ['Python', 'RDKit', 'SMARTS', 'Kinetic PINNs', 'Scientific ML'] },
  { k: 'yan', featured: false, frame: 'frame::team_yan_systems', live: 'FEB 2024 – PRESENT', r: 'Technical Contributor & Subteam Lead', c: 'Team YAN · Official Engineering Team, SGSITS', s: 'Led a 10-member technical subteam building real-time telemetry and ROS control pipelines validated across 20+ field test runs.', t: ['ROS', 'Telemetry', 'Embedded Control', '10-Member Lead'] }
];

$('#workBento').innerHTML = WORK.map(w => `
  <article class="wcard${w.featured ? ' featured' : ''}" data-k="${w.k}" tabindex="0" role="button">
    <span class="fig-tag">${w.frame}</span>
    <i class="fig-h tl"></i><i class="fig-h tr"></i><i class="fig-h bl"></i><i class="fig-h br"></i>
    <div>
      <div class="w-meta"><span class="${w.featured ? 'w-live' : ''}">${w.featured ? '<i></i>' : ''}${w.live}</span></div>
      <h3>${w.r}</h3>
      <div class="w-co">${w.c}</div>
      <p class="w-sum">${w.s}</p>
      <div class="w-tags">${w.t.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      ${!w.featured ? `<div class="w-foot" style="margin-top:16px"><b>Click to inspect architecture</b><span>Open Case File →</span></div>` : ''}
    </div>
    <div class="w-viz">
      ${WORK_VIZ[w.k]}
      ${w.featured ? `<div class="w-foot"><b>Full production architecture &amp; benchmarks</b><span>Open Case File →</span></div>` : ''}
    </div>
  </article>
`).join('');

$$('.topo-node').forEach(n => n.addEventListener('pointerenter', () => { $('#topoInfo').innerHTML = n.dataset.info; }));
$$('.sim-btn').forEach(b => b.addEventListener('click', e => e.stopPropagation()));

let simTm = [];
function clearSim() {
  simTm.forEach(clearTimeout); simTm = [];
  ['n-exp', 'n-rmq', 'n-kna', 'n-pg'].forEach(id => $('#' + id)?.classList.remove('lit', 'crash'));
}
$('#runBatch')?.addEventListener('click', () => {
  clearSim();
  const st = $('#simStat'), ki = $('#k-id'), kp = $('#k-pr');
  st.textContent = '1/4 · VALIDATING AUTH...'; $('#n-exp').classList.add('lit');
  ki.textContent = '2,500'; kp.textContent = '25K';
  simTm.push(setTimeout(() => { st.textContent = '2/4 · QUEUED IN RABBITMQ'; $('#n-rmq').classList.add('lit'); ki.textContent = '5,000'; kp.textContent = '50K'; }, 420));
  simTm.push(setTimeout(() => { st.textContent = '3/4 · 4× gRPC QUERY BUILDER'; $('#n-kna').classList.add('lit'); ki.textContent = '8,500'; kp.textContent = '85K'; }, 900));
  simTm.push(setTimeout(() => { st.textContent = '4/4 · COMMITTED WITH ROW LOCKS ✓'; $('#n-pg').classList.add('lit'); ki.textContent = '10,000'; kp.textContent = '100K'; }, 1400));
});
$('#simCrash')?.addEventListener('click', () => {
  clearSim();
  const st = $('#simStat');
  $('#n-rmq').classList.add('lit'); $('#n-kna').classList.add('crash');
  st.textContent = '⚡ WORKER CRASHED · LEASE EXPIRED';
  $('#topoInfo').innerHTML = '<b>Crash Recovery:</b> Knative worker dropped mid-run; renewable lease expires safely without corrupting access pairs.';
  simTm.push(setTimeout(() => {
    $('#n-kna').classList.remove('crash'); $('#n-kna').classList.add('lit');
    st.textContent = '↻ IDEMPOTENT RETRY ACQUIRED';
  }, 950));
  simTm.push(setTimeout(() => {
    $('#n-pg').classList.add('lit');
    st.textContent = '✓ RECOVERED · 0 DUPLICATE WRITES';
  }, 1650));
});

$$('[data-mol]').forEach(btn => btn.addEventListener('click', () => {
  $$('[data-mol]').forEach(b => b.classList.toggle('on', b === btn));
  const isEster = btn.dataset.mol === 'ester';
  $('#molStat').textContent = isEster ? 'HYDROLYSIS RISK' : 'OXIDATION RISK';
  $('#molSub').textContent = isEster ? 'ESTER PATHWAY' : 'PHENOL PATHWAY';
  $('#molNode').setAttribute('cx', isEster ? '108' : '24');
  $('#molNode').setAttribute('cy', isEster ? '24' : '64');
  $('#molCurve').setAttribute('d', isEster ? 'M174 24 C218 26, 245 48, 336 74' : 'M174 22 C230 22, 275 34, 336 58');
}));

const YAN_M = [
  ['20+ FIELD TESTS', 'AIR 3 · IIT-I', 'TOP 30 / 300+ IIT-B'],
  ['10-MEMBER LEAD', 'ROS + PX4', 'REAL-TIME TELEMETRY'],
  ['AIR 16 · SAEISS', 'NATIONAL', 'DRONE CHALLENGE 2025']
];
let yi = 0;
$('#repYan')?.addEventListener('click', () => {
  yi = (yi + 1) % YAN_M.length;
  $('#yanStat').textContent = YAN_M[yi][0];
  $('#yanBig').textContent = YAN_M[yi][1];
  $('#yanSub').textContent = YAN_M[yi][2];
});

/* ---------- HOVER-TO-ENLARGE PROJECTS ---------- */
const VIZ = {
  rag: `<svg viewBox="0 0 380 120" fill="none">
    <line class="dash-anim" x1="56" y1="60" x2="145" y2="60" stroke="var(--hi)" stroke-width="1.4"/>
    <line class="dash-anim" x1="175" y1="60" x2="255" y2="30" stroke="var(--fg)" stroke-width="1.4"/>
    <line class="dash-anim" x1="175" y1="60" x2="255" y2="90" stroke="var(--hi)" stroke-width="1.4"/>
    <circle cx="42" cy="60" r="14" stroke="var(--fg)"/>
    <text x="42" y="63" text-anchor="middle" fill="var(--fg)" font-size="8" font-family="monospace">QUERY</text>
    <rect x="130" y="42" width="58" height="36" rx="6" fill="var(--surf2)" stroke="var(--hi)"/>
    <text x="159" y="63" text-anchor="middle" fill="var(--fg)" font-size="8" font-family="monospace">ROUTER</text>
    <rect x="242" y="16" width="60" height="28" rx="6" fill="var(--surf2)" stroke="var(--ln)"/>
    <text x="272" y="33" text-anchor="middle" fill="var(--fg)" font-size="8" font-family="monospace">QDRANT</text>
    <rect x="242" y="76" width="60" height="28" rx="6" fill="var(--surf2)" stroke="var(--ln)"/>
    <text x="272" y="93" text-anchor="middle" fill="var(--fg)" font-size="8" font-family="monospace">PGSQL</text>
    <circle cx="344" cy="60" r="14" fill="var(--surf2)" stroke="var(--hi)"/>
    <text x="344" y="63" text-anchor="middle" fill="var(--fg)" font-size="8" font-family="monospace">LLM</text>
  </svg>`,
  phish: `<svg viewBox="0 0 380 120" fill="none">
    <path d="M24 92 C80 88, 110 34, 165 38 C220 42, 245 78, 305 22" stroke="var(--hi)" stroke-width="2"/>
    <line x1="24" y1="98" x2="356" y2="98" stroke="var(--ln)"/>
    <circle cx="305" cy="22" r="5" fill="var(--hi)"/>
    <rect x="285" y="46" width="76" height="32" rx="6" fill="var(--surf2)" stroke="var(--ln)"/>
    <text x="323" y="65" text-anchor="middle" fill="var(--fg)" font-size="10" font-family="monospace">RF · 94%</text>
    <text x="44" y="28" fill="var(--mut)" font-size="8.5" font-family="monospace">30+ URL FEATURES → FASTAPI</text>
  </svg>`,
  meet: `<svg viewBox="0 0 380 120" fill="none">
    <g stroke="var(--hi)" stroke-width="2.4" stroke-linecap="round">
      <line x1="34" y1="45" x2="34" y2="75"/><line x1="48" y1="30" x2="48" y2="90"/><line x1="62" y1="22" x2="62" y2="98"/>
      <line x1="76" y1="40" x2="76" y2="80"/><line x1="90" y1="26" x2="90" y2="94"/><line x1="104" y1="48" x2="104" y2="72"/>
      <line x1="118" y1="34" x2="118" y2="86"/><line x1="132" y1="50" x2="132" y2="70"/>
    </g>
    <path class="dash-anim" d="M148 60 H182" stroke="var(--mut)"/>
    <rect x="186" y="22" width="166" height="22" rx="5" fill="var(--surf2)" stroke="var(--ln)"/>
    <text x="196" y="36" fill="var(--fg)" font-size="8" font-family="monospace">SPK_01 · WHISPER ASR</text>
    <rect x="186" y="50" width="166" height="22" rx="5" fill="var(--surf2)" stroke="var(--ln)"/>
    <text x="196" y="64" fill="var(--fg)" font-size="8" font-family="monospace">SLIDE OCR · KEYFRAME</text>
    <rect x="186" y="78" width="166" height="22" rx="5" fill="var(--surf2)" stroke="var(--ln)"/>
    <text x="196" y="92" fill="var(--mut)" font-size="8" font-family="monospace">FAISS · LIVE RAG CHAT</text>
  </svg>`
};

const P = ['rag', 'phish', 'meet'];
$('#deck').innerHTML = P.map((k, i) => {
  const d = D[k], cat = d.tag.split('·')[0].trim();
  return `
    <article class="pcard" data-k="${k}" tabindex="0" role="button" aria-label="${d.t}">
      <div class="p-top"><span class="p-idx">0${i + 1}</span><span class="p-cat">${cat}</span></div>
      <div class="p-viz">${VIZ[k]}</div>
      <h3 class="p-title">${d.t}</h3>
      <p class="p-teaser">${d.sum}</p>
      <span class="p-spine">${d.t}</span>
      <div class="p-exp">
        <p class="p-sum">${d.sum}</p>
        <div class="mets">${d.m.map(m => `<div><b>${m[0]}</b><small>${m[1]}</small></div>`).join('')}</div>
        <div class="fl">${d.flow.map((f, fi) => (fi ? `<em>→</em>` : '') + `<span>${f}</span>`).join('')}</div>
        <div class="p-foot">
          <div class="p-tags">${d.st.slice(0, 4).map(s => `<span>${s}</span>`).join('')}</div>
          <button class="go" type="button" data-open="${k}">Open Case File →</button>
        </div>
      </div>
      <div class="p-mini"><div><b>${d.m[0][0]}</b><small>${d.m[0][1]}</small></div><span class="p-arr">↗</span></div>
    </article>`;
}).join('');

const deck = $('#deck'), pcards = $$('.pcard');
function setHovered(card) {
  pcards.forEach(c => c.classList.toggle('is-hovered', c === card));
  deck.classList.toggle('is-hovering', Boolean(card));
}
pcards.forEach(c => {
  c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') setHovered(c); });
  c.addEventListener('focusin', () => setHovered(c));
});
deck.addEventListener('pointerleave', () => setHovered(null));
deck.addEventListener('focusout', e => { if (!deck.contains(e.relatedTarget)) setHovered(null); });

/* ---------- 5-LAYER SYSTEM STACK ---------- */
const LAYERS = [
  { id: 'L1', title: 'AI, Agents & RAG Systems', desc: 'Orchestrating LLM intent routers, hybrid dense+keyword retrieval, and scientific ML pipelines.', proofTitle: 'Deployed in Agentic RAG & Drug Stability ML', proof: 'Routed queries across 31K Flipkart reviews using LangGraph + Qdrant + Groq (Llama 3.1) at 0.73+ similarity, and built Arrhenius-enforced PINNs with RDKit/SMARTS.', caseKey: 'rag', bars: [['RAG & Vector Search', 94], ['LangGraph / LLM Routing', 90], ['Scientific / Classical ML', 86]], tools: ['LangGraph', 'LangChain', 'Qdrant', 'FAISS', 'Groq / Llama 3.1', 'RAGAS', 'PINNs', 'RDKit / SMARTS'] },
  { id: 'L2', title: 'Backend Services & APIs', desc: 'Designing fault-tolerant microservices, cross-service RPC contracts, and scoped auth boundaries.', proofTitle: 'Production Backend @ Renaissance Technologies', proof: 'Architected the Bulk Operations microservice in Node.js/Express and a dynamic SQL Query Builder across 4 microservices over gRPC with OpenAPI/Swagger specs.', caseKey: 'bulk', bars: [['Node.js / Express', 95], ['FastAPI (Python)', 92], ['gRPC & Auth (JWT/OIDC)', 88]], tools: ['Node.js', 'Express.js', 'FastAPI', 'gRPC', 'REST APIs', 'JWT', 'OAuth2 / Zitadel', 'OpenAPI'] },
  { id: 'L3', title: 'Async Queues & Cloud Infra', desc: 'Guaranteeing at-least-once delivery, crash recovery, and containerized CI/CD deployments.', proofTitle: 'Crash-Safe Processing @ 100K Access Pairs/Run', proof: 'Combined RabbitMQ + Knative serverless workers with row-level locks, renewable leases, and idempotent IDs; deployed CronJobs & pods with Docker, Kubernetes, and Lens.', caseKey: 'bulk', bars: [['RabbitMQ & Knative', 91], ['Docker & Kubernetes', 87], ['GitLab CI/CD & MLflow', 84]], tools: ['RabbitMQ', 'Knative', 'Docker', 'Kubernetes', 'GitLab CI/CD', 'MLflow', 'Git / GitHub'] },
  { id: 'L4', title: 'Databases & Persistence', desc: 'Schema-per-service relational design, migrations, caching, and dual-DB vector architectures.', proofTitle: 'Multi-Database Systems in Production & AI', proof: 'Built schema-per-service PostgreSQL migrations/seeders at Renaissance Tech, dual PostgreSQL+Qdrant stores for RAG, and MongoDB/SQLAlchemy pipelines for ML.', caseKey: 'bulk', bars: [['PostgreSQL & SQL', 93], ['MongoDB & Redis', 85], ['Sequelize / SQLAlchemy', 88]], tools: ['PostgreSQL', 'Sequelize ORM', 'MongoDB', 'Redis', 'MySQL', 'SQLAlchemy', 'SQLite'] },
  { id: 'L5', title: 'Languages, ML & Interfaces', desc: 'Core systems programming languages, feature engineering, audio/OCR pipelines, and clean web UIs.', proofTitle: 'End-to-End Delivery from ETL to UI', proof: 'Achieved 94% phishing detection accuracy across 30+ URL features with Scikit-learn/Pandas, and built real-time ASR + OCR pipelines with faster-whisper and pyannote.', caseKey: 'phish', bars: [['Python & JavaScript', 96], ['Scikit-learn / Pandas / NumPy', 90], ['C / C++ / HTML / CSS', 84]], tools: ['Python', 'JavaScript', 'SQL', 'C++', 'C', 'Java', 'Scikit-learn', 'Keras', 'OpenCV', 'faster-whisper', 'Streamlit'] }
];
let activeLayer = 0;
function renderStack() {
  $('#stackLayers').innerHTML = LAYERS.map((l, i) => `
    <div class="layer-row${i === activeLayer ? ' on' : ''}" data-li="${i}" tabindex="0">
      <div class="layer-top"><span class="layer-id">${l.id}</span><span class="layer-cnt">${l.tools.length} TOOLS</span></div>
      <h3>${l.title}</h3>
      <div class="layer-tokens">${l.tools.map(t => `<span class="tok">${t}</span>`).join('')}</div>
    </div>`).join('');
  const cur = LAYERS[activeLayer];
  $('#stackInspector').innerHTML = `
    <div><span class="ins-eyebrow">${cur.id} · ARCHITECTURE INSPECTOR</span><h3 class="ins-title">${cur.title}</h3><p class="ins-desc">${cur.desc}</p></div>
    <div class="ins-proof"><small>${cur.proofTitle}</small><p>${cur.proof}</p></div>
    <div class="ins-bars">${cur.bars.map(([lbl, pct]) => `<div><div class="ibar-lbl"><span>${lbl}</span><span>${pct}%</span></div><div class="ibar-track"><div class="ibar-fill" style="width:${pct}%"></div></div></div>`).join('')}</div>
    <div class="ins-foot"><span>Hover or select any layer</span><button class="go" type="button" data-open="${cur.caseKey}">Open Proof Case File →</button></div>`;
}
renderStack();
$('#stackLayers').addEventListener('pointerover', e => { const r = e.target.closest('[data-li]'); if (r && +r.dataset.li !== activeLayer) { activeLayer = +r.dataset.li; renderStack(); } });
$('#stackLayers').addEventListener('click', e => { const r = e.target.closest('[data-li]'); if (r) { activeLayer = +r.dataset.li; renderStack(); } });
$('#stackInspector').addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openK(b.dataset.open); });

/* ---------- CREDENTIAL VAULT ---------- */
const AW = [
  { cat: 'ai', date: 'Jul 2026', title: 'Selected for Amazon ML Summer School', org: 'Amazon', badge: 'Selected Fellow', detail: 'Competitive national selection covering Deep Learning, Reinforcement Learning, and Generative AI led by Amazon Scientists.', ico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6Z"/></svg>' },
  { cat: 'nat', date: 'May 2025', title: 'Top 20, ISRO Robotics Challenge 2025', org: 'ISRO', badge: 'Top 20 Nationally', detail: 'Ranked among the top 20 teams nationwide in autonomous robotics navigation & systems engineering.', ico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="5"/><path d="M2 12h4M18 12h4M12 2v4M12 18v4"/></svg>' },
  { cat: 'ai', date: 'Nov 2025', title: 'AI: Search Methods for Problem Solving', org: 'IIT Madras · NPTEL', badge: 'Certified', detail: 'Completed IIT Madras graduate-level coursework in heuristic search, state-space planning, and constraint satisfaction.', ico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="5" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M10.5 7L7 16M13.5 7l3.5 9"/></svg>' },
  { cat: 'nat', date: 'Mar 2025', title: 'SAEISS Drone Development Challenge 2025', org: 'SAEISS', badge: 'AIR 16', detail: 'All India Rank 16 across national university aero-systems teams.', ico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l8 16-8-4-8 4 8-16Z"/></svg>' },
  { cat: 'nat', date: 'Team YAN', title: 'All India Rank 3 at IIT Indore', org: 'Aero-design', badge: 'AIR 3 Podium', detail: 'Podium finish with Team YAN after iterative telemetry and control validation.', ico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 4h12v5a6 6 0 0 1-12 0V4Z"/><path d="M12 15v5M8 20h8"/></svg>' },
  { cat: 'nat', date: 'Team YAN', title: 'National Aeromodelling Competition', org: 'IIT Bombay', badge: 'Top 30 / 300+', detail: 'Placed in the top 10% out of 300+ competing engineering teams at Techfest IIT Bombay.', ico: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15 9 22 9 16.5 14 18.5 21 12 17 5.5 21 7.5 14 2 9 9 9"/></svg>' }
];

$('#al').innerHTML = AW.map(a => `
  <article class="trophy" data-cat="${a.cat}" tabindex="0">
    <div class="tr-top">
      <div class="tr-seal">${a.ico}</div>
      <span class="tr-rank">${a.badge}</span>
    </div>
    <h3>${a.title}</h3>
    <div class="tr-meta"><span>${a.org}</span><span>${a.date}</span></div>
    <p class="tr-detail">${a.detail}</p>
  </article>
`).join('');

$$('.aw-tab').forEach(tab => tab.addEventListener('click', () => {
  $$('.aw-tab').forEach(t => t.classList.toggle('on', t === tab));
  const f = tab.dataset.awf;
  $$('.trophy').forEach(c => c.classList.toggle('hide', f !== 'all' && c.dataset.cat !== f));
}));
$$('.trophy').forEach(c => c.addEventListener('click', () => c.classList.toggle('open')));

$$('.inq-pill').forEach(p => p.addEventListener('click', () => {
  $$('.inq-pill').forEach(x => x.classList.toggle('on', x === p));
  $('#mailLink').href = 'mailto:tashvi.gangrade2006@gmail.com?subject=' + encodeURIComponent(p.dataset.subj);
}));

/* ---------- 4 EDITORIAL THEMES (AMBER DEFAULT, NO ETALE) ---------- */
const THEMES = {
  amber:        { acc: '#c25928', sec: '#eba86c', rock: '252, 248, 242', scan: 'rgba(235, 168, 108, 0.96)', water: 'TASHVI',  hueMin: 18,  hueSpan: 24 },
  sageburgundy: { acc: '#7a2132', sec: '#c4d1c0', rock: '247, 241, 230', scan: 'rgba(196, 209, 192, 0.96)', water: 'TASHVI',  hueMin: 342, hueSpan: 18 },
  swayline:     { acc: '#b5651d', sec: '#e8c47a', rock: '250, 244, 232', scan: 'rgba(242, 200, 121, 0.96)', water: 'TASHVI',  hueMin: 32,  hueSpan: 24 },
  apricity:     { acc: '#3d2e8c', sec: '#efe696', rock: '255, 251, 230', scan: 'rgba(168, 146, 255, 0.96)', water: 'SYSTEMS', hueMin: 245, hueSpan: 40 }
};
let curTheme = localStorage.getItem('tg_theme_v6') || 'amber';
if (!THEMES[curTheme]) curTheme = 'amber';
function applyTheme(name) {
  curTheme = THEMES[name] ? name : 'amber';
  document.documentElement.setAttribute('data-theme', curTheme);
  localStorage.setItem('tg_theme_v6', curTheme);
  $$('.th-btn').forEach(b => b.classList.toggle('active', b.dataset.th === curTheme));
  const t = THEMES[curTheme];
  const rot = $('#dr-rot');
  if (rot) { rot.setAttribute('stroke', t.acc); rot.setAttribute('fill', t.acc + '33'); }
  $('#dr-eye')?.setAttribute('fill', t.sec);
  $('#dr-l1')?.setAttribute('fill', t.sec);
  $('#dr-l2')?.setAttribute('fill', t.sec);
  $('#gateWater').textContent = t.water;
}
applyTheme(curTheme);
$$('.th-btn').forEach(b => b.addEventListener('click', () => applyTheme(b.dataset.th)));

/* ---------- MODAL & COMMAND PALETTE ---------- */
let lastF = null;
function openK(k) {
  const d = D[k]; if (!d) return;
  lastF = document.activeElement;
  $('#mc').innerHTML = `
    <span class="lv">${d.tag}</span><h3 id="mt">${d.t}</h3><div class="org">${d.o}</div><p class="sum">${d.sum}</p>
    <h5>// KEY NUMBERS</h5><div class="mets">${d.m.map(m => `<div><b>${m[0]}</b><small>${m[1]}</small></div>`).join('')}</div>
    <h5>// ARCHITECTURE FLOW</h5><div class="fl">${d.flow.map((f, i) => (i ? `<em>→</em>` : '') + `<span>${f}</span>`).join('')}</div>
    <h5>// ENGINEERING IMPACT</h5><ul>${d.pts.map(p => `<li>${p}</li>`).join('')}</ul>
    <h5>// STACK</h5><div style="display:flex;flex-wrap:wrap;gap:6px">${d.st.map(s => `<span class="tag">${s}</span>`).join('')}</div>`;
  $('#modal').classList.add('open'); $('#modal').setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; $('#x').focus();
}
function closeK() { $('#modal').classList.remove('open'); $('#modal').setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; if (lastF) lastF.focus(); }
$$('[data-k]').forEach(c => {
  c.addEventListener('click', e => {
    if (c.classList.contains('pcard') && !matchMedia('(hover:hover)').matches && !c.classList.contains('is-hovered') && !e.target.closest('[data-open]')) { setHovered(c); return; }
    openK(c.dataset.k);
  });
  c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openK(c.dataset.k); } });
});
$('#x').onclick = closeK;
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeK(); });

const CMDS = [
  { label: 'Go to Front Gate', meta: '00m', act: () => location.hash = '#gate' },
  { label: 'Enter Room 01: The Atrium', meta: '25m', act: () => location.hash = '#atrium' },
  { label: 'Enter Room 02: Engine Room (Work)', meta: '50m', act: () => location.hash = '#engine' },
  { label: 'Enter Room 03: AI Lab (Projects)', meta: '75m', act: () => location.hash = '#lab' },
  { label: 'Enter Room 04: Core Stack', meta: '100m', act: () => location.hash = '#core' },
  { label: 'Enter Room 05: The Vault (Honors & Contact)', meta: '125m', act: () => location.hash = '#vault' },
  { label: 'Case File: Bulk Operations Microservice', meta: 'Backend', act: () => openK('bulk') },
  { label: 'Case File: Agentic RAG Review Intelligence', meta: '31K Reviews', act: () => openK('rag') },
  { label: 'Theme: Amber (Warm Cream & Espresso)', meta: 'Default', act: () => applyTheme('amber') },
  { label: 'Theme: Sage & Burgundy', meta: 'Editorial', act: () => applyTheme('sageburgundy') },
  { label: 'Theme: Swayline (Ochre & Midnight)', meta: 'Split', act: () => applyTheme('swayline') },
  { label: 'Theme: Apricity (Buttercream & Violet)', meta: 'Poster', act: () => applyTheme('apricity') },
  { label: 'Ask Tashvi\'s AI Assistant', meta: 'Interactive Agent', act: () => $('#aiDrawer').classList.add('open') },
  { label: 'Open GitHub Profile', meta: '@tashvitgp', act: () => window.open('https://github.com/tashvitgp', '_blank', 'noopener') },
  { label: 'Open LinkedIn Profile', meta: 'Tashvi Gangrade', act: () => window.open('https://www.linkedin.com/in/tashvi-gangrade-b5b7612b7/', '_blank', 'noopener') },
  { label: 'Copy Email', meta: 'tashvi.gangrade2006@gmail.com', act: () => $('#copy').click() }
];
function renderCmd(q = '') {
  const ql = q.trim().toLowerCase();
  $('#cmdList').innerHTML = CMDS.filter(c => !ql || c.label.toLowerCase().includes(ql) || c.meta.toLowerCase().includes(ql))
    .map(c => `<button class="cmd-item" data-ci="${CMDS.indexOf(c)}"><span>${c.label}</span><small>${c.meta}</small></button>`).join('');
}
function openCmd() { renderCmd(''); $('#cmdIn').value = ''; $('#cmdk').classList.add('open'); $('#cmdIn').focus(); }
function closeCmd() { $('#cmdk').classList.remove('open'); }
$('#openCmd').addEventListener('click', openCmd);
$('#cmdk').addEventListener('click', e => { if (e.target.id === 'cmdk') closeCmd(); });
$('#cmdIn').addEventListener('input', e => renderCmd(e.target.value));
$('#cmdList').addEventListener('click', e => { const b = e.target.closest('[data-ci]'); if (!b) return; closeCmd(); CMDS[+b.dataset.ci].act(); });
$('#cmdIn').addEventListener('keydown', e => { if (e.key === 'Enter') { const f = $('#cmdList .cmd-item'); if (f) { closeCmd(); CMDS[+f.dataset.ci].act(); } } });
addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#cmdk').classList.contains('open') ? closeCmd() : openCmd(); }
  else if (e.key === 'Escape') { closeK(); closeCmd(); $('#aiDrawer').classList.remove('open'); }
});

/* ---------- METEOR HOVER NAV ---------- */
const rw = $('#rw'), hit = $('#hit');
const NAV = [['01', 'Atrium', '#atrium'], ['02', 'Work', '#engine'], ['03', 'Projects', '#lab'], ['04', 'Stack', '#core'], ['05', 'Vault', '#vault']];
NAV.forEach((n, i) => {
  const a = -Math.PI / 2 + i * 2 * Math.PI / NAV.length;
  const x = 50 + 40 * Math.cos(a), y = 50 + 40 * Math.sin(a);
  const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  l.setAttribute('x1', 50); l.setAttribute('y1', 50); l.setAttribute('x2', x); l.setAttribute('y2', y);
  $('#lines').append(l);
  const el = document.createElement('a');
  el.className = 'node'; el.href = n[2]; el.style.cssText = `--x:${x}%;--y:${y}%;--i:${i}`;
  el.innerHTML = `<b>${n[0]}</b>${n[1]}`;
  rw.append(el);
});
let ot, isOpen = false;
function setOpen(v) {
  clearTimeout(ot);
  if (v) { isOpen = true; rw.classList.add('open'); }
  else ot = setTimeout(() => { isOpen = false; rw.classList.remove('open'); }, 350);
}
[hit, ...$$('.node')].forEach(el => {
  el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') setOpen(true); });
  el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') setOpen(false); });
});
hit.addEventListener('click', () => { if (!matchMedia('(hover:hover)').matches) setOpen(!isOpen); });
$$('.node').forEach(n => n.addEventListener('click', () => { rw.classList.remove('open'); isOpen = false; }));

/* ---------- CANVAS: METEOR, DRONE CURSOR, MOTES & PARTICLES ---------- */
let mx = 0, my = 0, ang = 0, boost = 0;
const fx = $('#fx'), fc = fx.getContext('2d'), ps = [], motes = [];
function rf() { fx.width = innerWidth; fx.height = innerHeight; }
rf(); addEventListener('resize', rf);
for (let i = 0; i < 24; i++) {
  motes.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - 0.5) * 0.25, vy: -Math.random() * 0.35 - 0.08, s: Math.random() * 2 + 1 });
}
function burst(x, y, n = 40, sp = 8) {
  const th = THEMES[curTheme];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, v = Math.random() * sp + 1;
    ps.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 55, c: `hsl(${th.hueMin + Math.random() * th.hueSpan},78%,56%)`, s: Math.random() * 4 + 2 });
  }
}
(function loop() {
  fc.clearRect(0, 0, fx.width, fx.height);
  fc.fillStyle = THEMES[curTheme].acc;
  for (const m of motes) {
    m.x += m.vx + mx * 0.35; m.y += m.vy;
    if (m.y < -10) m.y = fx.height + 10;
    if (m.x < -10) m.x = fx.width + 10;
    if (m.x > fx.width + 10) m.x = -10;
    fc.globalAlpha = 0.16;
    fc.beginPath(); fc.arc(m.x, m.y, m.s, 0, 6.28); fc.fill();
  }
  for (let i = ps.length - 1; i >= 0; i--) {
    const p = ps[i]; p.x += p.vx; p.y += p.vy; p.vx *= 0.97; p.vy *= 0.97; p.l--;
    fc.globalAlpha = Math.max(p.l / 50, 0); fc.fillStyle = p.c; fc.fillRect(p.x, p.y, p.s, p.s);
    if (p.l <= 0) ps.splice(i, 1);
  }
  requestAnimationFrame(loop);
})();

const dr = $('#drone');
let dx = innerWidth / 2, dy = innerHeight / 2, tx = dx, ty = dy, vx = 0, fr = 0;
addEventListener('pointermove', e => {
  mx = e.clientX / innerWidth - 0.5;
  my = e.clientY / innerHeight - 0.5;
  if (e.pointerType === 'mouse') { tx = e.clientX; ty = e.clientY; }
});
(function fly() {
  const px = dx;
  dx += (tx - dx) * 0.085; dy += (ty - dy) * 0.085; vx += ((dx - px) - vx) * 0.2;
  dr.style.transform = `translate(${dx}px,${dy}px) rotate(${Math.max(-28, Math.min(28, vx * 2.2))}deg)`;
  dr.classList.add('on');
  if (++fr % 5 === 0) ps.push({ x: dx, y: dy + 8, vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5, l: 20, c: THEMES[curTheme].acc, s: 2 });
  requestAnimationFrame(fly);
})();

const rk = $('#rock'), rc = rk.getContext('2d');
function drawRock(t) {
  const th = THEMES[curTheme];
  boost += ((isOpen ? 1 : 0) - boost) * 0.05;
  ang += 0.003 + boost * 0.01;
  const S = 900, R = S * 0.34 * (1 + boost * 0.03), N = 70, M = 110;
  const ry = ang + mx * 1.1, rx = 0.5 + my * 0.7;
  const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
  const tt = t * 0.0005, sw = Math.sin(t * 0.0009) * 0.95;
  rc.clearRect(0, 0, S, S);
  for (let i = 0; i < N; i++) {
    const y = -1 + 2 * (i + 0.5) / N, rr = Math.sqrt(1 - y * y);
    rc.beginPath();
    for (let j = 0; j <= M; j++) {
      const a = j / M * 6.2832, x = rr * Math.cos(a), z = rr * Math.sin(a);
      const d = 1 + 0.2 * Math.sin(x * 3.1 + tt + y * 2.2) + 0.17 * Math.cos(z * 2.7 - tt * 0.8 + y * 3.3) + 0.09 * Math.sin(y * 6 + x * 3 + tt * 1.4) + 0.06 * Math.cos(x * 9 - z * 7);
      const px = x * d, py = y * d, pz = z * d;
      const x1 = px * cy + pz * sy, z1 = -px * sy + pz * cy, y1 = py * cx - z1 * sx;
      j ? rc.lineTo(S / 2 + x1 * R, S / 2 + y1 * R) : rc.moveTo(S / 2 + x1 * R, S / 2 + y1 * R);
    }
    const near = Math.abs(y - sw) < 0.09;
    rc.lineWidth = near ? 2.3 : 1.05;
    rc.strokeStyle = near ? th.scan : `rgba(${th.rock},${0.45 + boost * 0.28})`;
    rc.stroke();
  }
}
(function f(t) { drawRock(t); requestAnimationFrame(f); })(0);

/* ---------- DEPTH / GATE OPENING & COUNTERS ---------- */
const pf1 = $('#pf1'), pf2 = $('#pf2'), pf3 = $('#pf3'), gateDiag = $('#gateDiag'), depthPill = $('#depthPill'), links = $$('nav .l'), fps = $$('.fp-dot');
function setFP(id) { fps.forEach(d => d.classList.toggle('on', d.dataset.fp === id)); }
function onScroll() {
  const s = scrollY;
  const gateOpen = Math.min(s / 550, 1);
  gateDiag.style.transform = `translateX(${gateOpen * 26}%) scale(${1 + gateOpen * 0.12})`;
  rw.style.transform = `translateY(${Math.min(s, 700) * 0.1}px) scale(${1 + gateOpen * 0.08})`;
  const z = (s % 900) / 900;
  pf1.style.transform = `scale(${1 + z * 0.45})`;
  pf2.style.transform = `scale(${1 + z * 0.35})`;
  pf3.style.transform = `scale(${1 + z * 0.25})`;
  if (s < 280) { depthPill.textContent = 'GATE · 00M'; setFP('gate'); }
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    if (e.target.dataset.depth) depthPill.textContent = e.target.dataset.depth;
    setFP(e.target.id);
    links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id));
  }
}), { rootMargin: '-35% 0px -45% 0px' });
$$('.chamber').forEach(c => spy.observe(c));

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.querySelectorAll('[data-c]').forEach(el => {
      if (el.dataset.done) return;
      el.dataset.done = '1';
      const to = +el.dataset.c, t0 = performance.now();
      (function s(n) {
        const k = Math.min((n - t0) / 1400, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString() + (k === 1 ? el.dataset.s : '');
        if (k < 1) requestAnimationFrame(s);
      })(t0);
    });
  }
}), { threshold: 0.01 });
$$('.chamber').forEach(el => io.observe(el));

$('#mb').onclick = () => $('#nav').classList.toggle('open');
links.forEach(l => l.addEventListener('click', () => $('#nav').classList.remove('open')));

$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget, m = 'tashvi.gangrade2006@gmail.com';
  try { await navigator.clipboard.writeText(m); }
  catch (_) { const t = document.createElement('textarea'); t.value = m; document.body.append(t); t.select(); try { document.execCommand('copy'); } catch (__) {} t.remove(); }
  b.textContent = 'Copied ✓'; burst(e.clientX, e.clientY, 60, 9);
  setTimeout(() => b.textContent = 'Copy email', 1800);
});

/* ---------- AI PORTFOLIO AGENT LOGIC (INTENT ROUTER) ---------- */
const AI_KB = [
  { rx: /bulk|renaissance|grpc|rabbit|knative|queue|lock|lease|10k|10,000|backend/i, route: 'backend_systems', k: 'bulk', label: 'Open Bulk Ops Case File →',
    ans: 'At Renaissance Technologies, Tashvi designed the Bulk Operations microservice (Node.js/Express) processing up to 10,000 identities & 100K access pairs/run via RabbitMQ + Knative with row-level locks, renewable leases, idempotent IDs, and a 4-service gRPC SQL Query Builder.' },
  { rx: /rag|langgraph|qdrant|flipkart|groq|llama|ragas/i, route: 'agentic_rag', k: 'rag', label: 'Open Agentic RAG Case File →',
    ans: 'Her Agentic RAG system indexes 31K Flipkart reviews across a dual PostgreSQL + Qdrant architecture, using a LangGraph LLM intent router, hybrid retrieval (0.73+ similarity), Groq Llama 3.1 synthesis, and RAGAS evaluation.' },
  { rx: /phish|security|mlflow|random forest|url|94/i, route: 'security_ml', k: 'phish', label: 'Open Security ML Case File →',
    ans: 'She built an end-to-end phishing detection ETL + ML pipeline over 30+ URL/domain features—reaching 94% accuracy with Random Forest—served via FastAPI and tracked with MLflow.' },
  { rx: /meet|whisper|diariz|pyannote|ocr|faiss/i, route: 'realtime_ai', k: 'meet', label: 'Open Meeting Assistant Case File →',
    ans: 'Her Real-Time Virtual Meeting Assistant combines faster-whisper ASR, pyannote speaker diarization, OCR slide capture, SQLite/SQLAlchemy persistence, and a low-latency FAISS RAG chatbot over async FastAPI.' },
  { rx: /drug|chem|pinn|rdkit|smarts|ultra/i, route: 'scientific_ml', k: 'ai', label: 'Open Drug Stability Case File →',
    ans: 'As an AI Intern at Ultraceuticals, she built RDKit/SMARTS molecular graph parsers to flag reactive functional groups (esters, phenols) and Arrhenius-enforced Kinetic PINNs for shelf-life prediction.' },
  { rx: /honor|award|amazon|isro|iit|nptel|saeiss|achievement/i, route: 'vault_honors', k: null, label: 'Jump to The Vault →',
    ans: 'Selected for Amazon ML Summer School (Jul 2026), Top 20 in ISRO Robotics Challenge 2025, IIT Madras NPTEL AI Search Methods, AIR 16 in SAEISS Drone Challenge, AIR 3 at IIT Indore, and Top 30 of 300+ at IIT Bombay.' },
  { rx: /hire|fit|why|role|stack|skill|sde|education|gpa/i, route: 'role_fit', k: 'bulk', label: 'Inspect Backend Work →',
    ans: 'Tashvi is a fourth-year B.Tech Computer Engineering student at SGSITS Indore (7.81 GPA, 2023–2027) shipping production distributed backends (Node.js, gRPC, RabbitMQ, PostgreSQL, Docker/K8s) and AI pipelines (Python, FastAPI, LangGraph, Qdrant, RAGAS).' }
];

function askAgent(q) {
  const log = $('#aiLog');
  log.insertAdjacentHTML('beforeend', `<div class="ai-msg usr">${q.replace(/</g, '&lt;')}</div>`);
  const hit = AI_KB.find(x => x.rx.test(q)) || AI_KB[AI_KB.length - 1];
  const btn = hit.k ? `<button class="ai-src" type="button" data-open="${hit.k}">${hit.label}</button>`
                    : `<button class="ai-src" type="button" onclick="location.hash='#vault'">${hit.label}</button>`;
  log.insertAdjacentHTML('beforeend', `<div class="ai-msg bot"><span class="ai-route">[Intent: ${hit.route}]</span>${hit.ans}<br>${btn}</div>`);
  log.scrollTop = log.scrollHeight;
}
$('#aiFab').addEventListener('click', () => { $('#aiDrawer').classList.toggle('open'); $('#aiIn').focus(); });
$('#aiClose').addEventListener('click', () => $('#aiDrawer').classList.remove('open'));
$('#aiForm').addEventListener('submit', e => {
  e.preventDefault();
  const v = $('#aiIn').value.trim(); if (!v) return;
  $('#aiIn').value = ''; askAgent(v);
});
$$('.ai-chip').forEach(c => c.addEventListener('click', () => askAgent(c.dataset.q)));
$('#aiLog').addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openK(b.dataset.open); });

/* ---------- KONAMI CODE EASTER EGG ---------- */
const K = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let ki = 0;
addEventListener('keydown', e => {
  ki = (e.key === K[ki] || e.key.toLowerCase() === K[ki]) ? ki + 1 : 0;
  if (ki === K.length) {
    ki = 0; dr.classList.add('roll'); setTimeout(() => dr.classList.remove('roll'), 900);
    burst(dx, dy, 200, 12); ang += 3;
  }
});
