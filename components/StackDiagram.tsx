export default function StackDiagram() {
  return (
    <div className="stack-graphic" data-stack-diagram>
      <svg
        viewBox="0 0 520 440"
        role="img"
        aria-label="Techiedoods capability map: product, platform, data and AI, cloud, and design connected to one delivery core."
      >
        <circle className="diagram-ring" cx="260" cy="220" r="170" />
        <circle className="diagram-ring diagram-ring--dashed" cx="260" cy="220" r="118" />
        <circle className="diagram-ring diagram-ring--faint" cx="260" cy="220" r="62" />

        <g className="diagram-paths">
          <path className="diagram-path" data-draw d="M260 220C202 190 154 150 104 105" />
          <path className="diagram-path" data-draw d="M260 220C318 190 366 150 416 105" />
          <path className="diagram-path" data-draw d="M260 220C320 250 370 292 422 330" />
          <path className="diagram-path" data-draw d="M260 220C200 250 150 292 98 330" />
          <path className="diagram-path" data-draw d="M260 220V70" />
        </g>

        <g className="diagram-node" data-node>
          <circle cx="104" cy="105" r="4" />
          <text x="104" y="87" textAnchor="middle">
            Product
          </text>
        </g>
        <g className="diagram-node" data-node>
          <circle cx="416" cy="105" r="4" />
          <text x="416" y="87" textAnchor="middle">
            Platform
          </text>
        </g>
        <g className="diagram-node" data-node>
          <circle cx="422" cy="330" r="4" />
          <text x="422" y="354" textAnchor="middle">
            Data &amp; AI
          </text>
        </g>
        <g className="diagram-node" data-node>
          <circle cx="98" cy="330" r="4" />
          <text x="98" y="354" textAnchor="middle">
            Cloud
          </text>
        </g>
        <g className="diagram-node" data-node>
          <circle cx="260" cy="70" r="4" />
          <text x="260" y="52" textAnchor="middle">
            Design
          </text>
        </g>

        <g className="diagram-core" data-node>
          <circle cx="260" cy="220" r="46" />
          <text className="diagram-core-mark" x="260" y="227" textAnchor="middle">
            TD
          </text>
        </g>
      </svg>
    </div>
  );
}
