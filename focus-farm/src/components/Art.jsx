// Flat, stamp-style farm illustrations. They stand in for photography:
// in Framer, swap each for a real photo of the farm.

const C = {
  ink: '#16241B',
  cream: '#FBF8F1',
  shell: '#EADCC2',
  yolk: '#F4B41A',
  comb: '#D2402B',
  clay: '#B9532E',
  brown: '#7A4A2A',
  pond: '#1F5E6E',
  fin: '#163F4A',
  leaf: '#7FA45A',
};

function Broiler() {
  return (
    <g>
      <ellipse cx="100" cy="176" rx="52" ry="6" fill={C.ink} opacity=".12" />
      <path d="M86 150 l-4 24 M112 150 l4 24" stroke={C.yolk} strokeWidth="5" strokeLinecap="round" />
      <path d="M40 112 c0-30 26-50 60-50 c28 0 50 14 54 40 c4 30-22 50-56 50 c-34 0-58-14-58-40z" fill={C.cream} stroke={C.ink} strokeWidth="3" />
      <path d="M40 104 c-12-6-18-20-12-30 c8 4 14 12 18 20" fill={C.cream} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M78 104 c10 18 34 22 48 8" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
      <circle cx="136" cy="56" r="24" fill={C.cream} stroke={C.ink} strokeWidth="3" />
      <path d="M124 34 c0-10 8-12 10-4 c2-10 12-10 12 0 c4-8 12-4 8 4" fill={C.comb} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M158 54 l16 6 l-16 6z" fill={C.yolk} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M154 70 c4 10 0 16-6 14 c-4-2-2-10 2-14" fill={C.comb} stroke={C.ink} strokeWidth="2.5" />
      <circle cx="142" cy="52" r="3.5" fill={C.ink} />
    </g>
  );
}

function Eggs() {
  return (
    <g>
      <ellipse cx="100" cy="174" rx="66" ry="7" fill={C.ink} opacity=".12" />
      <path d="M22 150 h156 l-10 22 h-136z" fill={C.shell} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M44 150 v22 M78 150 v22 M122 150 v22 M156 150 v22" stroke={C.ink} strokeWidth="2" opacity=".35" />
      <ellipse cx="64" cy="118" rx="26" ry="34" fill={C.shell} stroke={C.ink} strokeWidth="3" />
      <ellipse cx="136" cy="118" rx="26" ry="34" fill={C.cream} stroke={C.ink} strokeWidth="3" />
      <ellipse cx="100" cy="100" rx="30" ry="40" fill={C.cream} stroke={C.ink} strokeWidth="3" />
      <path d="M86 78 c4-8 10-12 16-12" stroke={C.ink} strokeWidth="3" strokeLinecap="round" fill="none" opacity=".4" />
      <circle cx="100" cy="40" r="12" fill={C.yolk} stroke={C.ink} strokeWidth="3" />
      <path d="M100 18 v-8 M118 26 l6-6 M82 26 l-6-6 M124 40 h8 M76 40 h-8" stroke={C.yolk} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Turkey() {
  const feathers = [-80, -60, -40, -20, 0, 20, 40, 60, 80];
  return (
    <g>
      <ellipse cx="100" cy="178" rx="54" ry="6" fill={C.ink} opacity=".12" />
      {feathers.map((a, i) => (
        <g key={a} transform={`rotate(${a} 100 120)`}>
          <rect x="88" y="34" width="24" height="88" rx="12" fill={i % 2 ? C.clay : C.brown} stroke={C.ink} strokeWidth="3" />
          <circle cx="100" cy="48" r="5" fill={C.yolk} />
        </g>
      ))}
      <path d="M90 156 l-4 20 M110 156 l4 20" stroke={C.yolk} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="100" cy="128" rx="38" ry="34" fill={C.brown} stroke={C.ink} strokeWidth="3" />
      <path d="M82 120 c8 14 28 14 36 0" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" opacity=".5" />
      <circle cx="100" cy="88" r="16" fill={C.shell} stroke={C.ink} strokeWidth="3" />
      <path d="M104 92 c6 6 6 18 0 24 c-4-6-4-16 0-24z" fill={C.comb} stroke={C.ink} strokeWidth="2.5" />
      <path d="M94 92 l-10 4 l10 4z" fill={C.yolk} stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="98" cy="84" r="3" fill={C.ink} />
    </g>
  );
}

function Fish() {
  return (
    <g>
      <path d="M14 168 c20-8 40-8 60 0 s40 8 60 0 s40-8 52 0" fill="none" stroke={C.pond} strokeWidth="4" strokeLinecap="round" opacity=".5" />
      <circle cx="40" cy="46" r="6" fill="none" stroke={C.pond} strokeWidth="3" opacity=".6" />
      <circle cx="56" cy="28" r="4" fill="none" stroke={C.pond} strokeWidth="3" opacity=".6" />
      <path d="M150 96 l36-30 c4 20 4 52 0 72z" fill={C.fin} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M30 100 c10-30 50-44 90-38 c20 4 34 16 34 34 c0 18-14 30-34 34 c-40 6-80-8-90-30z" fill={C.pond} stroke={C.ink} strokeWidth="3" />
      <path d="M70 66 c20-16 46-16 64-2" fill={C.fin} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M40 112 c30 14 70 16 104 2" fill="none" stroke={C.cream} strokeWidth="3" strokeLinecap="round" opacity=".5" />
      <path d="M34 92 c-14-4-22 0-26 8 M34 100 c-16 4-22 12-22 20 M40 108 c-8 10-8 20-4 28" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
      <circle cx="52" cy="90" r="5" fill={C.cream} stroke={C.ink} strokeWidth="2.5" />
      <circle cx="53" cy="90" r="2" fill={C.ink} />
    </g>
  );
}

function Box() {
  return (
    <g>
      <ellipse cx="100" cy="176" rx="64" ry="7" fill={C.ink} opacity=".12" />
      <path d="M36 82 l64-26 l64 26 v74 l-64 22 l-64-22z" fill={C.shell} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M36 82 l64 24 l64-24 M100 106 v72" fill="none" stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M68 70 l64 24 v20 l-12 4 v-18 l-64-24z" fill={C.yolk} stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M118 132 c10-16 30-18 34-14 c-2 16-18 26-34 14z M118 132 c8-4 16-8 24-10" fill={C.leaf} stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M54 26 v20 M44 36 h20 M47 29 l14 14 M61 29 l-14 14" stroke={C.pond} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

const ART = { broiler: Broiler, eggs: Eggs, turkey: Turkey, fish: Fish, box: Box };

export function Art({ name, className, title }) {
  const Comp = ART[name] ?? Box;
  return (
    <svg viewBox="0 0 200 200" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <Comp />
    </svg>
  );
}

export function LogoMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="var(--forest)" />
      <path d="M8 13 V8 H13 M27 8 H32 V13 M32 27 V32 H27 M13 32 H8 V27" fill="none" stroke="var(--yolk)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="20" cy="21" rx="6.2" ry="8" fill="var(--cream)" />
      <circle cx="20" cy="23" r="2.6" fill="var(--yolk)" />
    </svg>
  );
}
