import { useId, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { gsap, useGSAP, reducedMotion } from '../lib/motion.js';

/* ---------- helpers ---------- */
const hexOk = (h) => /^#[0-9a-fA-F]{6}$/.test(h);
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

function Frame({ title, caption, children }) {
  return (
    <figure className="visual">
      <figcaption className="eyebrow">{title}</figcaption>
      <div className="visual-body">{children}</div>
      {caption && <p className="small muted visual-caption">{caption}</p>}
    </figure>
  );
}

/* ---------- steps ---------- */
function Steps({ data }) {
  return (
    <Frame title="Process">
      <ol className="steps">
        {data.map((s, i) => (
          <li key={s}>
            <span className="steps-n" aria-hidden="true">
              {i + 1}
            </span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

/* ---------- Gestalt ---------- */
function Gestalt() {
  const dots = (xs, y) => xs.map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill="currentColor" />);
  return (
    <Frame title="Gestalt principles" caption="Our visual system groups things automatically — use that on purpose.">
      <div className="grid grid-3 visual-grid">
        <div className="mini-panel">
          <svg viewBox="0 0 160 70" role="img" aria-label="Proximity: two groups of dots separated by a gap">
            {dots([14, 34, 54], 20)}
            {dots([14, 34, 54], 50)}
            {dots([106, 126, 146], 20)}
            {dots([106, 126, 146], 50)}
          </svg>
          <strong>Proximity</strong>
          <span className="xs muted">Close = related</span>
        </div>
        <div className="mini-panel">
          <svg viewBox="0 0 160 70" role="img" aria-label="Similarity: a row of circles with one group of squares">
            {[14, 44, 74, 104, 134].map((x, i) =>
              i % 2 ? <rect key={x} x={x - 8} y="27" width="16" height="16" rx="3" fill="var(--accent)" /> : <circle key={x} cx={x} cy="35" r="8" fill="currentColor" />
            )}
          </svg>
          <strong>Similarity</strong>
          <span className="xs muted">Alike = same type</span>
        </div>
        <div className="mini-panel">
          <svg viewBox="0 0 160 70" role="img" aria-label="Common region: dots enclosed in a rounded box">
            <rect x="8" y="8" width="70" height="54" rx="10" fill="none" stroke="var(--accent)" strokeWidth="2" />
            {dots([26, 44, 62], 26)}
            {dots([26, 44, 62], 46)}
            {dots([104, 122, 140], 26)}
            {dots([104, 122, 140], 46)}
          </svg>
          <strong>Common region</strong>
          <span className="xs muted">Same box = group</span>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Fitts ---------- */
function Fitts() {
  const [d, setD] = useState(400);
  const [w, setW] = useState(40);
  const id = Math.log2(d / w + 1);
  const hard = id > 4.5 ? 'Hard to hit' : id > 3 ? 'Moderate' : 'Easy to hit';
  const idD = useId();
  const idW = useId();
  return (
    <Frame title="Try Fitts’s Law" caption="Index of difficulty (Shannon form) = log₂(distance ÷ width + 1). Lower is faster. Numbers are illustrative, not a prediction of exact time.">
      <div className="grid grid-2">
        <div className="stack-sm">
          <label htmlFor={idD} className="label">
            Distance to target: <span className="mono">{d}px</span>
          </label>
          <input id={idD} type="range" min="60" max="900" step="10" value={d} onChange={(e) => setD(+e.target.value)} />
          <label htmlFor={idW} className="label">
            Target width: <span className="mono">{w}px</span>
          </label>
          <input id={idW} type="range" min="16" max="200" step="2" value={w} onChange={(e) => setW(+e.target.value)} />
        </div>
        <div className="stack-sm">
          <div className="fitts-track" aria-hidden="true">
            <span className="fitts-cursor" />
            <span className="fitts-target" style={{ left: `${(d / 900) * 78 + 4}%`, width: Math.max(12, w / 3.2) }} />
          </div>
          <div className="row-between">
            <span className="mono strong">{id.toFixed(2)} bits</span>
            <span className={`badge ${id > 4.5 ? 'warn' : 'success'}`}>{hard}</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Type scale ---------- */
const RATIOS = [
  ['1.125', 'Major second'],
  ['1.2', 'Minor third'],
  ['1.25', 'Major third'],
  ['1.333', 'Perfect fourth'],
  ['1.5', 'Perfect fifth'],
];
function TypeScale() {
  const [base, setBase] = useState(16);
  const [ratio, setRatio] = useState('1.25');
  const rows = [
    ['Caption', -1],
    ['Body', 0],
    ['Heading 4', 1],
    ['Heading 3', 2],
    ['Heading 2', 3],
    ['Heading 1', 4],
  ].map(([n, p]) => [n, Math.round(base * Number(ratio) ** p * 10) / 10]);
  const a = useId();
  const b = useId();
  return (
    <Frame title="Type scale generator" caption="Copy these sizes into your style sheet. Pair them with line heights (≈1.6 body, ≈1.2 headings).">
      <div className="grid grid-2">
        <div className="field">
          <label htmlFor={a}>Base size (px)</label>
          <input id={a} className="input" type="number" min="12" max="24" value={base} onChange={(e) => setBase(Math.min(24, Math.max(12, +e.target.value || 16)))} />
        </div>
        <div className="field">
          <label htmlFor={b}>Ratio</label>
          <select id={b} className="select" value={ratio} onChange={(e) => setRatio(e.target.value)}>
            {RATIOS.map(([v, n]) => (
              <option key={v} value={v}>
                {v} — {n}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="scale-rows">
        {rows.map(([name, px]) => (
          <div key={name} className="scale-row">
            <span className="xs muted nowrap">
              {name} · {px}px
            </span>
            <span style={{ fontSize: Math.min(px, 56), lineHeight: 1.2, fontWeight: px > 22 ? 650 : 450 }}>Design is how it works</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ---------- Contrast checker ---------- */
function ContrastTool() {
  const [fg, setFg] = useState('#f5f5f5');
  const [bg, setBg] = useState('#101114');
  const a = useId();
  const b = useId();
  const valid = hexOk(fg) && hexOk(bg);
  const r = valid ? contrast(fg, bg) : 0;
  const pass = (min) => (r >= min ? <span className="badge success">Pass</span> : <span className="badge danger">Fail</span>);
  return (
    <Frame title="Contrast checker (WCAG 2.x)" caption="AA needs 4.5:1 for normal text and 3:1 for large text and UI component boundaries. AAA needs 7:1 and 4.5:1.">
      <div className="grid grid-2">
        <div className="field">
          <label htmlFor={a}>Text colour</label>
          <div className="row" style={{ flexWrap: 'nowrap' }}>
            <input id={a} className="input" style={{ maxWidth: 70 }} type="color" value={hexOk(fg) ? fg : '#000000'} onChange={(e) => setFg(e.target.value)} aria-label="Text colour picker" />
            <input className="input" value={fg} onChange={(e) => setFg(e.target.value)} aria-label="Text colour hex" spellCheck={false} />
          </div>
        </div>
        <div className="field">
          <label htmlFor={b}>Background colour</label>
          <div className="row" style={{ flexWrap: 'nowrap' }}>
            <input id={b} className="input" style={{ maxWidth: 70 }} type="color" value={hexOk(bg) ? bg : '#ffffff'} onChange={(e) => setBg(e.target.value)} aria-label="Background colour picker" />
            <input className="input" value={bg} onChange={(e) => setBg(e.target.value)} aria-label="Background colour hex" spellCheck={false} />
          </div>
        </div>
      </div>
      {valid ? (
        <>
          <div className="contrast-sample" style={{ color: fg, background: bg }}>
            <strong style={{ fontSize: 24 }}>Large text sample</strong>
            <span>Normal body text sample — the quick brown fox jumps over the lazy dog.</span>
          </div>
          <div className="row" aria-live="polite">
            <strong className="mono" style={{ fontSize: '1.4rem' }}>
              {r.toFixed(2)}:1
            </strong>
            <span className="small muted">Normal AA</span>
            {pass(4.5)}
            <span className="small muted">Large AA</span>
            {pass(3)}
            <span className="small muted">Normal AAA</span>
            {pass(7)}
          </div>
        </>
      ) : (
        <p className="error-text">Enter colours as 6-digit hex, for example #1a2b3c.</p>
      )}
    </Frame>
  );
}

/* ---------- Grid & spacing ---------- */
function GridVisual() {
  const [cols, setCols] = useState(12);
  const [gutter, setGutter] = useState(16);
  const id = useId();
  return (
    <Frame title="Grid and spacing" caption="Content snaps to columns; gaps come from a spacing scale (multiples of 4 or 8).">
      <div className="chips" role="group" aria-label="Number of columns">
        {[4, 8, 12].map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={cols === c} onClick={() => setCols(c)}>
            {c} columns
          </button>
        ))}
      </div>
      <label htmlFor={id} className="label" style={{ marginTop: 12, display: 'block' }}>
        Gutter: <span className="mono">{gutter}px</span>
      </label>
      <input id={id} type="range" min="8" max="32" step="4" value={gutter} onChange={(e) => setGutter(+e.target.value)} />
      <div className="grid-demo" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: gutter }} aria-hidden="true">
        {Array.from({ length: cols }).map((_, i) => (
          <span key={i} />
        ))}
      </div>
      <div className="spacing-scale" aria-label="Example spacing scale">
        {[4, 8, 12, 16, 24, 32, 48, 64].map((s) => (
          <div key={s}>
            <span style={{ width: s, height: 12 }} />
            <span className="xs muted mono">{s}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ---------- Wireframe ---------- */
function WireframeVisual() {
  return (
    <Frame title="Annotated homepage wireframe" caption="Structure and priority only — no colour, imagery or final type.">
      <svg className="wire" viewBox="0 0 520 340" role="img" aria-label="Wireframe of a homepage with header, hero, three cards, call to action and footer">
        <rect x="10" y="10" width="500" height="320" rx="8" fill="none" stroke="currentColor" strokeOpacity=".4" />
        <rect x="20" y="20" width="480" height="28" rx="4" className="w-fill" />
        <text x="30" y="38">Logo · Menu · Reservations · Contact · [Book a table]</text>
        <rect x="20" y="58" width="480" height="110" rx="4" className="w-fill" />
        <text x="34" y="86" className="w-big">Headline: value in under 10 words</text>
        <text x="34" y="106">Supporting sentence</text>
        <rect x="34" y="120" width="110" height="28" rx="14" className="w-btn" />
        <text x="50" y="138" className="w-btn-t">Book a table</text>
        <rect x="360" y="70" width="128" height="86" rx="4" className="w-img" />
        <text x="384" y="118">Image</text>
        {[20, 182, 344].map((x) => (
          <g key={x}>
            <rect x={x} y="180" width="156" height="78" rx="4" className="w-fill" />
            <text x={x + 12} y="204">Card title</text>
            <text x={x + 12} y="222">Short description</text>
          </g>
        ))}
        <rect x="20" y="268" width="480" height="28" rx="4" className="w-fill" />
        <text x="34" y="286">Proof: rating · press · testimonial</text>
        <rect x="20" y="304" width="480" height="18" rx="4" className="w-fill" />
        <text x="34" y="317" fontSize="10">Footer: hours · address · links</text>
        <g className="w-note">
          <circle cx="12" cy="34" r="9" />
          <text x="12" y="38" textAnchor="middle">1</text>
          <circle cx="12" cy="113" r="9" />
          <text x="12" y="117" textAnchor="middle">2</text>
          <circle cx="12" cy="219" r="9" />
          <text x="12" y="223" textAnchor="middle">3</text>
        </g>
      </svg>
      <ol className="small muted wire-notes">
        <li>Primary action stays visible in the header.</li>
        <li>First screen states what, for whom and what to do next.</li>
        <li>Three cards: equal weight, one action each.</li>
      </ol>
    </Frame>
  );
}

/* ---------- Tokens ---------- */
const PRIMS = { 'purple.400': '#a78bfa', 'blue.500': '#3b82f6', 'green.500': '#22a06b', 'amber.400': '#f4b860' };
function Tokens() {
  const [pick, setPick] = useState('purple.400');
  const color = PRIMS[pick];
  const textOn = contrast('#101114', color) > contrast('#ffffff', color) ? '#101114' : '#ffffff';
  const id = useId();
  return (
    <Frame title="Token layers" caption="Change one semantic mapping and every component that uses it updates.">
      <div className="token-layers">
        <div>
          <span className="eyebrow">Primitive</span>
          <code>{pick}</code> = <code>{color}</code>
        </div>
        <span aria-hidden="true">→</span>
        <div>
          <span className="eyebrow">Semantic</span>
          <code>color.action.primary</code>
        </div>
        <span aria-hidden="true">→</span>
        <div>
          <span className="eyebrow">Component</span>
          <button type="button" className="token-btn" style={{ background: color, color: textOn }} tabIndex={-1}>
            Reserve a table
          </button>
        </div>
      </div>
      <div className="field" style={{ maxWidth: 320, marginTop: 14 }}>
        <label htmlFor={id}>Map color.action.primary to…</label>
        <select id={id} className="select" value={pick} onChange={(e) => setPick(e.target.value)}>
          {Object.keys(PRIMS).map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </div>
    </Frame>
  );
}

/* ---------- Fidelity ---------- */
function Fidelity() {
  return (
    <Frame title="Three fidelities of the same hero">
      <div className="grid grid-3">
        <div className="mini-panel">
          <div className="fid low">Headline + CTA + image</div>
          <strong>Low</strong>
          <span className="xs muted">What goes where?</span>
        </div>
        <div className="mini-panel">
          <div className="fid mid">
            <b>Seasonal Italian, a short walk from the station</b>
            <span>Book a table</span>
          </div>
          <strong>Mid</strong>
          <span className="xs muted">Does the hierarchy work?</span>
        </div>
        <div className="mini-panel">
          <div className="fid high">
            <b>Seasonal Italian, a short walk from the station</b>
            <em>Book a table</em>
          </div>
          <strong>High</strong>
          <span className="xs muted">Detail and handoff</span>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Breakpoints ---------- */
function Breakpoints() {
  const [w, setW] = useState(1024);
  const cols = w < 600 ? 1 : w < 1024 ? 2 : w < 1440 ? 3 : 4;
  const name = w < 600 ? 'Mobile' : w < 1024 ? 'Tablet' : w < 1440 ? 'Desktop' : 'Large desktop';
  const id = useId();
  return (
    <Frame title="Breakpoint explorer" caption="Example rule: 1 column under 600px, 2 under 1024px, 3 under 1440px, 4 above. Choose real breakpoints from where your content breaks.">
      <label htmlFor={id} className="label">
        Viewport width: <span className="mono">{w}px</span> · <strong>{name}</strong> · {cols} column{cols > 1 ? 's' : ''}
      </label>
      <input id={id} type="range" min="320" max="1600" step="10" value={w} onChange={(e) => setW(+e.target.value)} />
      <div className="bp-frame" aria-hidden="true">
        <div className="bp-inner" style={{ width: `${(w / 1600) * 100}%`, gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Easing (GSAP) ---------- */
const EASES = [
  ['none', 'Linear'],
  ['power2.in', 'Ease-in'],
  ['power2.out', 'Ease-out'],
  ['power2.inOut', 'Ease-in-out'],
  ['back.out(1.7)', 'Back-out (overshoot)'],
];
function Easing() {
  const [ease, setEase] = useState('power2.out');
  const [dur, setDur] = useState(0.6);
  const dot = useRef(null);
  const root = useRef(null);
  const fn = gsap.parseEase(ease);
  const pts = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    return `${(t * 200).toFixed(1)},${(110 - fn(t) * 90).toFixed(1)}`;
  }).join(' ');
  const id = useId();
  useGSAP(
    () => {
      gsap.set(dot.current, { x: 0 });
    },
    { scope: root }
  );
  const play = () => {
    if (reducedMotion()) {
      gsap.set(dot.current, { x: 'random(120, 120)' });
      return;
    }
    gsap.fromTo(dot.current, { x: 0 }, { x: () => dot.current.parentElement.clientWidth - 28, duration: dur, ease, overwrite: true });
  };
  return (
    <Frame title="Easing explorer (GSAP)" caption="Typical durations: 100–200 ms micro-interactions, 200–300 ms UI transitions, 300–500 ms larger transitions.">
      <div ref={root} className="grid grid-2">
        <div className="stack-sm">
          <div className="chips" role="group" aria-label="Easing curve">
            {EASES.map(([v, n]) => (
              <button key={v} type="button" className="chip" aria-pressed={ease === v} onClick={() => setEase(v)}>
                {n}
              </button>
            ))}
          </div>
          <label htmlFor={id} className="label">
            Duration: <span className="mono">{dur.toFixed(2)}s</span>
          </label>
          <input id={id} type="range" min="0.1" max="1.5" step="0.05" value={dur} onChange={(e) => setDur(+e.target.value)} />
          <button type="button" className="btn primary" onClick={play}>
            <Play size={16} aria-hidden="true" /> Play
          </button>
        </div>
        <div className="stack-sm">
          <svg viewBox="0 0 200 120" className="ease-curve" role="img" aria-label={`Easing curve for ${ease}`}>
            <line x1="0" y1="110" x2="200" y2="110" className="grid-line" stroke="var(--border)" />
            <line x1="0" y1="20" x2="200" y2="20" stroke="var(--border)" strokeDasharray="3 4" />
            <polyline points={pts} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
          <div className="ease-track" aria-hidden="true">
            <span ref={dot} className="ease-dot" />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Sitemap ---------- */
function Sitemap() {
  const tree = [
    ['Home', []],
    ['Menu', ['Starters', 'Main course', 'Desserts', 'Drinks']],
    ['Reservations', ['Group bookings']],
    ['Private dining', []],
    ['About', []],
    ['Contact', []],
  ];
  return (
    <Frame title="Restaurant sitemap example" caption="A sitemap is a hierarchy of pages; the page inventory behind it records purpose, audience, action and priority.">
      <div className="sitemap">
        <div className="sm-root">Casa Verde</div>
        <ul className="sm-level">
          {tree.map(([name, kids]) => (
            <li key={name}>
              <span className="sm-node">{name}</span>
              {kids.length > 0 && (
                <ul>
                  {kids.map((k) => (
                    <li key={k}>
                      <span className="sm-node sub">{k}</span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

/* ---------- User flow ---------- */
function Flow() {
  const box = (x, y, t, w = 120) => (
    <g key={t}>
      <rect x={x} y={y} width={w} height="38" rx="8" className="f-box" />
      <text x={x + w / 2} y={y + 24} textAnchor="middle">{t}</text>
    </g>
  );
  return (
    <Frame title="Booking task flow" caption="Good flows include decisions, error paths and an end state.">
      <svg className="flow" viewBox="0 0 640 210" role="img" aria-label="Flow: start, choose date and party size, are times available, yes enter details then confirm, no suggest nearest times and go back">
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
          </marker>
        </defs>
        <g stroke="currentColor" strokeWidth="1.6" fill="none" markerEnd="url(#arr)">
          <path d="M120 40 H150" />
          <path d="M270 40 H300" />
          <path d="M420 40 H450" />
          <path d="M570 40 H590" />
          <path d="M360 66 V120" />
          <path d="M300 150 H220" />
          <path d="M160 130 V68" />
        </g>
        {box(0, 21, 'Start: Book a table', 120)}
        {box(150, 21, 'Date + party size', 120)}
        <g>
          <polygon points="360,10 420,40 360,70 300,40" className="f-box" />
          <text x="360" y="44" textAnchor="middle">Times?</text>
        </g>
        {box(450, 21, 'Enter details', 120)}
        {box(590, 21, 'Confirm', 50)}
        {box(100, 120, 'Suggest nearest times', 120)}
        <text x="368" y="96" className="f-label">No</text>
        <text x="424" y="32" className="f-label">Yes</text>
        <text x="300" y="196" className="f-label">Email confirmation within 1 minute · error path returns to date step</text>
      </svg>
    </Frame>
  );
}

/* ---------- Workflow (Level 10) ---------- */
const PHASES = ['Discovery', 'Requirements', 'Research', 'UX strategy', 'Creative direction', 'Wireframing', 'High-fidelity UI', 'Prototyping', 'Testing', 'Handover'];
function Workflow({ data }) {
  const current = data?.current || 0;
  return (
    <Frame title="Client workflow" caption="Every phase ends with a deliverable and a written approval checkpoint.">
      <ol className="phases">
        {PHASES.map((p, i) => (
          <li key={p} className={i + 1 === current ? 'current' : i + 1 < current ? 'past' : ''} aria-current={i + 1 === current ? 'step' : undefined}>
            <span aria-hidden="true">{i + 1}</span>
            {p}
          </li>
        ))}
      </ol>
    </Frame>
  );
}

/* ---------- Evidence ---------- */
function Evidence() {
  const rows = [
    ['Evidence', 'success', 'Observed or measured, with a source.', '“5 of 6 participants could not find the booking button.”'],
    ['Assumption', 'warn', 'Believed, but unproven.', '“Our customers prefer video.”'],
    ['Hypothesis', 'accent', 'An assumption written so it can be tested.', '“If booking moves to the header, more visitors will start a booking.”'],
  ];
  return (
    <Frame title="Evidence ladder" caption="Label every claim in a research report with one of these.">
      <div className="grid grid-3">
        {rows.map(([n, tone, d, ex]) => (
          <div key={n} className="mini-panel left">
            <span className={`badge ${tone}`}>{n}</span>
            <span className="small">{d}</span>
            <span className="xs muted">{ex}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export default function Visual({ visual }) {
  if (!visual) return null;
  switch (visual.type) {
    case 'steps':
      return <Steps data={visual.data} />;
    case 'gestalt':
      return <Gestalt />;
    case 'fitts':
      return <Fitts />;
    case 'typescale':
      return <TypeScale />;
    case 'contrast':
      return <ContrastTool />;
    case 'grid':
      return <GridVisual />;
    case 'wireframe':
      return <WireframeVisual />;
    case 'tokens':
      return <Tokens />;
    case 'fidelity':
      return <Fidelity />;
    case 'breakpoints':
      return <Breakpoints />;
    case 'easing':
      return <Easing />;
    case 'sitemap':
      return <Sitemap />;
    case 'flow':
      return <Flow />;
    case 'workflow':
      return <Workflow data={visual.data} />;
    case 'evidence':
      return <Evidence />;
    default:
      return null;
  }
}
