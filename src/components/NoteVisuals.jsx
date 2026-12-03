// tables, chart and diagram used inside notes, drawn with the theme colours

function Visual({ title, subtitle, caption, children }) {
  return (
    <figure className="card link-card note-visual">
      <span className="card__title">{title}</span>
      {subtitle && <span className="link-card__text">{subtitle}</span>}
      {children}
      {caption && <figcaption className="meta">{caption}</figcaption>}
    </figure>
  );
}

// the first cell of each row is its header
export function NoteTable({ columns, rows, ...visual }) {
  return (
    <Visual {...visual}>
      <div className="note-table">
        <table>
          <thead>
            <tr>
              {columns.map((c, i) =>
                c ? <th key={i} scope="col">{c}</th> : <td key={i} />,
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map(([head, ...cells]) => (
              <tr key={head}>
                <th scope="row">{head}</th>
                {cells.map((c, i) => (
                  <td key={i}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Visual>
  );
}

// points: { day (days since 1 May), lines, label?, below? }
export function LineChart({ points, months, ticks, label, ...visual }) {
  const x = (day) => 44 + ((day - 15) / (220 - 15)) * 420;
  const y = (lines) => 220 - (lines / 170000) * 200;
  return (
    <Visual {...visual}>
      <svg viewBox="0 0 480 248" className="line-chart" role="img" aria-label={label}>
        {ticks.map((t) => (
          <g key={t}>
            <line className="line-chart__grid" x1="40" x2="476" y1={y(t)} y2={y(t)} />
            <text x="32" y={y(t) + 4} textAnchor="end">{t / 1000}k</text>
          </g>
        ))}
        {months.map(([name, day]) => (
          <text key={name} x={x(day)} y="242" textAnchor="middle">{name}</text>
        ))}
        <polyline
          className="line-chart__line"
          points={points.map((p) => `${x(p.day)},${y(p.lines)}`).join(" ")}
        />
        {points.map((p) => (
          <g key={p.day}>
            <circle className="line-chart__dot" cx={x(p.day)} cy={y(p.lines)} r="4" />
            {p.label && (
              <text
                className="line-chart__value"
                x={x(p.day)}
                y={y(p.lines) + (p.below ? 20 : -11)}
                textAnchor="middle"
              >
                {p.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </Visual>
  );
}

export function FlowDiagram({ steps, ...visual }) {
  return (
    <Visual {...visual}>
      <ol className="flow-diagram">
        {steps.map(([name, detail]) => (
          <li key={name}>
            <span>{name}</span>
            <span className="meta">{detail}</span>
          </li>
        ))}
      </ol>
    </Visual>
  );
}

export function TextDiagram({ text, label, ...visual }) {
  return (
    <Visual {...visual}>
      <pre className="text-diagram" role="img" aria-label={label}>
        {text}
      </pre>
    </Visual>
  );
}
