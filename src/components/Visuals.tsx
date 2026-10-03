export function DigitalVisual() {
  return (
    <div className="digital-visual" data-tilt aria-hidden="true">
      <div className="mock-browser">
        <div className="browser-bar">
          <span>● ● ●</span>
          <span>city / interface</span>
          <span>↗</span>
        </div>
        <div className="browser-content">
          <div className="mock-sidebar">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="mock-main">
            <span className="mono">IDEIA → INTERFACE</span>
            <strong>
              Clareza em
              <br />
              cada interação.
            </strong>
            <div className="mock-chart">
              {[25, 42, 34, 60, 51, 75, 65, 90, 82, 100].map((h, i) => (
                <i key={i} style={{ height: h + "%" }} />
              ))}
            </div>
            <div className="mock-bottom">
              <span>Desenhado para pessoas</span>
              <span>↗</span>
            </div>
          </div>
        </div>
      </div>
      <span className="visual-coordinate">INTERFACE STUDY — 001</span>
    </div>
  );
}
export function NetworkVisual() {
  return (
    <div className="network-visual" data-tilt aria-hidden="true">
      <svg viewBox="0 0 600 450">
        <defs>
          <radialGradient id="nodeGlow">
            <stop stopColor="#8bddff" stopOpacity=".2" />
            <stop offset="1" stopColor="#8bddff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="225" r="200" fill="url(#nodeGlow)" />
        {Array.from({ length: 18 }, (_, i) => {
          const a = (i * Math.PI) / 9,
            x = 300 + Math.cos(a) * (i % 2 ? 180 : 130),
            y = 225 + Math.sin(a) * (i % 2 ? 170 : 120);
          return (
            <g key={i}>
              <path
                d={`M300 225 L${x} ${y} L${300 + Math.cos(a + 0.7) * 165} ${225 + Math.sin(a + 0.7) * 145}`}
                fill="none"
                stroke="#7aa9bb"
                strokeOpacity=".35"
              />
              <circle
                className="network-node"
                cx={x}
                cy={y}
                r={i % 3 ? 3 : 5}
                fill="#a6e6fa"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            </g>
          );
        })}
        <circle cx="300" cy="225" r="47" fill="#0b1318" stroke="#99ddf4" />
        <text
          x="300"
          y="232"
          textAnchor="middle"
          fill="#e6f4fa"
          fontSize="19"
          fontFamily="monospace"
        >
          AI
        </text>
        <circle
          cx="300"
          cy="225"
          r="68"
          fill="none"
          stroke="#466b7b"
          strokeDasharray="2 8"
        />
      </svg>
      <span className="visual-coordinate">
        INFORMAÇÃO → INTELIGÊNCIA → AÇÃO
      </span>
    </div>
  );
}
export function CinemaVisual() {
  return (
    <div className="cinema-visual" data-tilt aria-hidden="true">
      <div className="cinema-caption">
        <span>CT / MOTION STUDY</span>
        <span>FRAME 001</span>
      </div>
      <div className="sculpture">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="frame-corner one" />
      <div className="frame-corner two" />
      <span className="visual-coordinate">FORMA. LUZ. PRESENÇA.</span>
    </div>
  );
}
