const petals = [
  { left: '7%', delay: '0s', duration: '14s' },
  { left: '19%', delay: '2.4s', duration: '17s' },
  { left: '31%', delay: '4.1s', duration: '15s' },
  { left: '43%', delay: '1.2s', duration: '18s' },
  { left: '56%', delay: '3.2s', duration: '16s' },
  { left: '68%', delay: '5s', duration: '14s' },
  { left: '79%', delay: '1.8s', duration: '17s' },
  { left: '91%', delay: '3.8s', duration: '15s' },
]

function SakuraTree({ side }: { side: 'left' | 'right' }) {
  return (
    <svg className={`sakura-tree sakura-tree-${side}`} viewBox="0 0 96 220" aria-hidden="true">
      <g className="sakura-branches">
        <path className="sakura-branch sakura-trunk" pathLength="1" d="M48 220 V178 H44 V140 H38 V104 H32 V68 H24 V38 H16 V12" />
        <path className="sakura-branch sakura-limb-one" pathLength="1" d="M38 104 H54 V82 H66 V58 H78 V38 H86" />
        <path className="sakura-branch sakura-limb-two" pathLength="1" d="M32 68 H20 V52 H10 V32 H6" />
        <path className="sakura-branch sakura-limb-three" pathLength="1" d="M44 140 H58 V118 H70 V94 H82 V74 H90" />
        <path className="sakura-branch sakura-limb-four" pathLength="1" d="M24 38 H36 V22 H44 V8" />
      </g>
      <g className="sakura-blossoms">
        <g className="sakura-blossom" transform="translate(16 12)">
          <rect x="-4" y="0" width="4" height="4" />
          <rect x="4" y="0" width="4" height="4" />
          <rect x="0" y="-4" width="4" height="4" />
          <rect x="0" y="4" width="4" height="4" />
          <rect x="0" y="0" width="4" height="4" className="sakura-center" />
        </g>
        <g className="sakura-blossom" transform="translate(86 38)">
          <rect x="-4" y="0" width="4" height="4" />
          <rect x="4" y="0" width="4" height="4" />
          <rect x="0" y="-4" width="4" height="4" />
          <rect x="0" y="4" width="4" height="4" />
          <rect x="0" y="0" width="4" height="4" className="sakura-center" />
        </g>
        <g className="sakura-blossom" transform="translate(6 32)">
          <rect x="-4" y="0" width="4" height="4" />
          <rect x="4" y="0" width="4" height="4" />
          <rect x="0" y="-4" width="4" height="4" />
          <rect x="0" y="4" width="4" height="4" />
          <rect x="0" y="0" width="4" height="4" className="sakura-center" />
        </g>
        <g className="sakura-blossom" transform="translate(90 74)">
          <rect x="-4" y="0" width="4" height="4" />
          <rect x="4" y="0" width="4" height="4" />
          <rect x="0" y="-4" width="4" height="4" />
          <rect x="0" y="4" width="4" height="4" />
          <rect x="0" y="0" width="4" height="4" className="sakura-center" />
        </g>
        <g className="sakura-blossom" transform="translate(44 8)">
          <rect x="-4" y="0" width="4" height="4" />
          <rect x="4" y="0" width="4" height="4" />
          <rect x="0" y="-4" width="4" height="4" />
          <rect x="0" y="4" width="4" height="4" />
          <rect x="0" y="0" width="4" height="4" className="sakura-center" />
        </g>
      </g>
    </svg>
  )
}

export default function SakuraScene() {
  return (
    <div className="sakura-scene" aria-hidden="true">
      <SakuraTree side="left" />
      <SakuraTree side="right" />
      {petals.map(({ left, delay, duration }) => (
        <span
          key={left}
          className="sakura-petal"
          style={{ left, animationDelay: delay, animationDuration: duration }}
        />
      ))}
    </div>
  )
}
