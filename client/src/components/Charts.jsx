import { useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '../lib/motion.js';

/** Simple responsive SVG bar chart with a text-table alternative for screen readers. */
export function BarChart({ data, height = 170, tone = '', label, unit = '' }) {
  const ref = useRef(null);
  const step = 46;
  const W = Math.max(data.length * step, 120);
  const H = height;
  const base = H - 24;
  const max = Math.max(1, ...data.map((d) => d.value));
  const key = data.map((d) => d.value).join(',');

  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.from(ref.current.querySelectorAll('.bar'), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.6, stagger: 0.05, ease: 'power3.out' });
    },
    { scope: ref, dependencies: [key] }
  );

  return (
    <div ref={ref}>
      <svg className="chart" viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={label} preserveAspectRatio="xMidYMid meet" style={{ maxHeight: height + 40 }}>
        <line className="grid-line" x1="0" x2={W} y1={base} y2={base} />
        <line className="grid-line" x1="0" x2={W} y1={base - (base - 18) / 2} y2={base - (base - 18) / 2} strokeDasharray="3 4" />
        {data.map((d, i) => {
          const h = d.value > 0 ? Math.max(4, (d.value / max) * (base - 18)) : 0;
          const x = i * step + 9;
          return (
            <g key={d.label + i}>
              <rect className={`bar ${tone}`} x={x} y={base - h} width={step - 18} height={h} rx="5">
                <title>{`${d.label}: ${d.value}${unit}`}</title>
              </rect>
              {d.value > 0 && (
                <text x={x + (step - 18) / 2} y={base - h - 5} textAnchor="middle">
                  {d.value}
                </text>
              )}
              <text x={x + (step - 18) / 2} y={H - 6} textAnchor="middle">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
      <table className="sr-only">
        <caption>{label}</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.label + d.day}>
              <th scope="row">{d.day || d.label}</th>
              <td>{`${d.value}${unit}`}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Calendar-style activity strip (14 columns). */
export function ActivityStrip({ days }) {
  const level = (n) => (n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : 3);
  const active = days.filter((d) => d.count > 0).length;
  return (
    <div>
      <div className="heat" role="img" aria-label={`${active} active day${active === 1 ? '' : 's'} in the last ${days.length} days`}>
        {days.map((d) => (
          <span key={d.day} data-l={level(d.count)} title={`${d.day}: ${d.count} action${d.count === 1 ? '' : 's'}`} />
        ))}
      </div>
      <div className="row-between xs muted" style={{ marginTop: 8 }}>
        <span>{days.length} days ago</span>
        <span>Today</span>
      </div>
    </div>
  );
}
