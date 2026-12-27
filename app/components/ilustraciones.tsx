type Props = { className?: string };

const r = (n: number) => Math.round(n * 10) / 10;

function Reflejo({ x, y, anchos, color }: { x: number; y: number; anchos: number[]; color: string }) {
  return (
    <g className="reflejo" fill={color}>
      {anchos.map((w, i) => (
        <rect key={i} x={x - w / 2} y={y + i * 15} width={w} height={6} rx={3} opacity={r(1 - i * 0.09)} />
      ))}
    </g>
  );
}

function Loto({ x, y, escala = 1 }: { x: number; y: number; escala?: number }) {
  const petalo = "M0 0C-17-14-15-42 0-58C15-42 17-14 0 0Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <ellipse cy={5} rx={78} ry={11} fill="#0b3a42" opacity={0.45} />
      <ellipse cx={-6} cy={1} rx={62} ry={9} fill="#3f9384" />
      {[-72, 72, -46, 46].map((a, i) => (
        <path key={a} d={petalo} transform={`rotate(${a})`} fill={i < 2 ? "#e88f8d" : "#f4aca3"} />
      ))}
      <path d={petalo} transform="rotate(-22)" fill="#f9c7ba" />
      <path d={petalo} transform="rotate(22)" fill="#f7b9ad" />
      <path d={petalo} fill="#fde2d6" />
    </g>
  );
}

export function Amanecer({ className }: Props) {
  return (
    <svg viewBox="0 0 1440 450" preserveAspectRatio="xMidYMin slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sol" x2="0" y2="1">
          <stop stopColor="#fbd065" />
          <stop offset="1" stopColor="#f58f5a" />
        </linearGradient>
        <linearGradient id="agua" gradientUnits="userSpaceOnUse" x1="0" y1="190" x2="0" y2="330">
          <stop stopColor="#5fa9a3" />
          <stop offset="1" stopColor="#0f4a52" />
        </linearGradient>
      </defs>
      <circle cx={720} cy={190} r={178} fill="#fff" opacity={0.28} />
      <circle cx={720} cy={190} r={142} fill="url(#sol)" />
      <path d="M0 92C120 40 210 60 320 112C410 152 500 168 610 192H0Z" fill="#eda093" />
      <path d="M1440 70C1320 30 1220 66 1110 122C1020 164 930 172 830 192H1440Z" fill="#eda093" />
      <path d="M0 142C110 104 220 128 310 160C370 180 440 186 500 192H0Z" fill="#3b7f80" />
      <path d="M1440 128C1340 96 1240 132 1150 164C1090 184 1010 188 950 192H1440Z" fill="#3b7f80" />
      <rect y={190} width={1440} height={260} fill="url(#agua)" />
      <Reflejo x={720} y={200} anchos={[270, 214, 236, 168, 188, 120, 134, 76]} color="#fbc765" />
      <g fill="none" stroke="#bfe3dc" strokeWidth={1.5} opacity={0.4}>
        <ellipse cx={872} cy={292} rx={92} ry={14} />
        <ellipse cx={872} cy={292} rx={132} ry={22} />
        <ellipse cx={872} cy={292} rx={180} ry={32} />
      </g>
      <Loto x={872} y={288} escala={0.82} />
    </svg>
  );
}

export function Ondas({ className }: Props) {
  const colores = ["#d5ece7", "#b3dcd5", "#84c2bb", "#4c9995", "#1f6b70"];
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      {colores.map((c, i) => (
        <circle key={c} cx={200} cy={200 + i * 9} r={196 - i * 34} fill={c} />
      ))}
      <circle cx={200} cy={246} r={24} fill="#f6bd45" />
    </svg>
  );
}

export function Chakras({ className }: Props) {
  const puntos: [number, string][] = [
    [72, "#8d5fb8"],
    [112, "#4a56a8"],
    [165, "#3d9fcb"],
    [210, "#3fa36c"],
    [250, "#f4cf3f"],
    [286, "#ef8a3c"],
    [320, "#d9483f"],
  ];
  return (
    <svg viewBox="0 0 440 440" className={className} role="img" aria-label="Figura en meditación con sus siete chakras, rodeada de luz dorada">
      <circle cx={220} cy={220} r={216} fill="#fdeabb" />
      <circle cx={220} cy={220} r={180} fill="#fad780" />
      <circle cx={220} cy={220} r={144} fill="#f6bd45" />
      <ellipse cx={220} cy={380} rx={172} ry={16} fill="#0b3a42" opacity={0.2} />
      <g fill="#0f4a52">
        <ellipse cx={220} cy={106} rx={36} ry={44} />
        <path d="M204 138H236V160C238 172 272 172 286 186C298 200 304 240 318 270C330 296 346 316 352 332L334 342C314 324 292 294 278 256L272 238C268 270 270 300 280 330H160C170 300 172 270 168 238L162 256C148 294 126 324 106 342L88 332C94 316 110 296 122 270C136 240 142 200 154 186C168 172 202 172 204 160Z" />
        <path d="M168 312C120 318 62 340 56 362C52 382 92 384 130 382L300 384C350 386 388 382 384 362C378 340 320 318 272 312Z" />
      </g>
      <path d="M134 378C180 372 250 352 300 340C262 366 210 380 172 383Z" fill="#2b6f74" />
      {puntos.map(([y, c]) => (
        <g key={y}>
          <circle cx={220} cy={y} r={14} fill="#fff" opacity={0.3} />
          <circle cx={220} cy={y} r={9} fill={c} stroke="#fff" strokeWidth={2} />
        </g>
      ))}
    </svg>
  );
}

export function Alas({ className }: Props) {
  const capas = [
    { n: 8, largo: 200, ancho: 21, color: "#fff4ee", desde: 8, paso: 14 },
    { n: 7, largo: 142, ancho: 18, color: "#fbdccf", desde: 12, paso: 15 },
    { n: 6, largo: 88, ancho: 15, color: "#f6bd45", desde: 16, paso: 16 },
  ];
  const ala = capas.map((c, k) => (
    <g key={k} fill={c.color} stroke="#e2917f" strokeWidth={1.5}>
      {Array.from({ length: c.n }, (_, i) => {
        // Las plumas se alargan hacia la punta superior del ala
        const l = r(c.largo * (0.62 + (0.38 * i) / (c.n - 1)));
        const a = c.ancho;
        return (
          <path
            key={i}
            d={`M0 0C${-a} ${r(l * 0.4)} ${-a} ${r(l * 0.85)} 0 ${l}C${a} ${r(l * 0.85)} ${a} ${r(l * 0.4)} 0 0Z`}
            transform={`rotate(${-(c.desde + i * c.paso)})`}
          />
        );
      })}
    </g>
  ));
  return (
    <svg viewBox="0 0 460 340" className={className} role="img" aria-label="Un par de alas abiertas bajo una luz dorada">
      <circle cx={230} cy={150} r={148} fill="#fff" opacity={0.3} />
      <circle cx={230} cy={150} r={104} fill="#fff" opacity={0.35} />
      <g transform="translate(242 130)">{ala}</g>
      <g transform="translate(218 130) scale(-1 1)">{ala}</g>
      <ellipse cx={230} cy={62} rx={46} ry={12} fill="none" stroke="#f6bd45" strokeWidth={8} />
      <circle cx={230} cy={134} r={20} fill="#0f4a52" />
      <circle cx={230} cy={134} r={8} fill="#f6bd45" />
    </svg>
  );
}

function Carta({ giro, x, children }: { giro: number; x: number; children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} 390) rotate(${giro}) translate(-80 -300)`}>
      <rect x={6} y={8} width={160} height={256} rx={14} fill="#a86a12" opacity={0.35} />
      <rect width={160} height={256} rx={14} fill="#f3faf8" />
      <rect x={9} y={9} width={142} height={238} rx={8} fill="#0f4a52" />
      <rect x={16} y={16} width={128} height={224} rx={5} fill="none" stroke="#f6bd45" strokeWidth={1.5} />
      {children}
    </g>
  );
}

export function Cartas({ className }: Props) {
  return (
    <svg viewBox="-36 60 532 350" className={className} role="img" aria-label="Tres cartas del oráculo: la luna, el loto y el sol">
      <Carta giro={-20} x={140}>
        <path d="M94 78A50 50 0 1 0 94 178A62 62 0 0 1 94 78Z" fill="#f3faf8" />
        <circle cx={112} cy={104} r={4} fill="#f6bd45" />
        <circle cx={122} cy={140} r={3} fill="#f6bd45" />
        <circle cx={104} cy={152} r={2.5} fill="#f6bd45" />
      </Carta>
      <Carta giro={20} x={320}>
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M-5-38L0-60L5-38Z" fill="#f58f5a" transform={`translate(80 128) rotate(${i * 30})`} />
        ))}
        <circle cx={80} cy={128} r={32} fill="#f6bd45" />
      </Carta>
      <Carta giro={0} x={230}>
        <circle cx={80} cy={104} r={34} fill="#f6bd45" />
        <Loto x={80} y={168} escala={0.76} />
      </Carta>
    </svg>
  );
}

export function Noche({ className }: Props) {
  const estrellas = [
    [90, 60], [210, 130], [330, 40], [450, 110], [560, 50], [610, 150], [860, 70],
    [905, 150], [1010, 40], [1120, 120], [1240, 60], [1370, 130],
  ];
  return (
    <svg viewBox="0 0 1440 360" preserveAspectRatio="xMidYMin slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="agua-noche" gradientUnits="userSpaceOnUse" x1="0" y1="210" x2="0" y2="300">
          <stop stopColor="#256a70" />
          <stop offset="1" stopColor="#08282f" />
        </linearGradient>
      </defs>
      {estrellas.map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={i % 3 ? 2 : 3} fill="#fdeabb" />
      ))}
      <circle cx={720} cy={112} r={84} fill="#fdeabb" opacity={0.1} />
      <circle cx={720} cy={112} r={56} fill="#fdeabb" />
      <path d="M0 122C120 70 210 90 320 142C410 182 500 192 610 212H0Z" fill="#174f57" />
      <path d="M1440 100C1320 60 1220 96 1110 146C1020 184 930 194 830 212H1440Z" fill="#174f57" />
      <rect y={210} width={1440} height={150} fill="url(#agua-noche)" />
      <Reflejo x={720} y={222} anchos={[150, 112, 128, 84, 94, 52]} color="#fdeabb" />
    </svg>
  );
}
