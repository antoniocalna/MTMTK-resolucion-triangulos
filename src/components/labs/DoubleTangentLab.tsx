import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { fmtClean, fmtEs, sinD, tanD } from '../../math/triangleMath';
import { MathTex } from '../MathTex';

type DoubleTangentMode = 'same' | 'opposite';

export function DoubleTangentLab() {
  const [mode, setMode] = useState<DoubleTangentMode>('same');
  const [alpha, setAlpha] = useState(30);
  const [beta, setBeta] = useState(50);
  const [dist, setDist] = useState(40);

  const handleReset = () => {
    setMode('same');
    setAlpha(30);
    setBeta(50);
    setDist(40);
  };

  // In same-side mode, ensure beta > alpha + 5
  const handleAlpha = (val: number) => {
    setAlpha(val);
    if (mode === 'same' && val >= beta - 6) {
      setBeta(Math.min(76, val + 6));
    }
  };
  const handleBeta = (val: number) => {
    setBeta(val);
    if (mode === 'same' && val <= alpha + 6) {
      setAlpha(Math.max(15, val - 6));
    }
  };

  const tA = tanD(alpha);
  const tB = tanD(beta);

  let h: number;
  let x1: number;
  let x2: number;

  if (mode === 'same') {
    const safeBeta = Math.max(beta, alpha + 5);
    const tb = tanD(safeBeta);
    x2 = (dist * tA) / (tb - tA); // distance from closer point B to base
    x1 = x2 + dist; // distance from farther point A to base
    h = x2 * tb;
  } else {
    h = (dist * tA * tB) / (tA + tB);
    x1 = h / tA;
    x2 = h / tB;
  }

  const visualB = h / sinD(mode === 'same' ? Math.max(beta, alpha + 5) : beta);

  // Project cleanly into 480x300 SVG
  const viewW = 480;
  const viewH = 300;
  const groundY = 244;
  const padX = 52;
  const maxTopY = 44;

  const totalSpan = mode === 'same' ? x1 : x1 + x2;
  const scale = Math.min((viewW - 2 * padX) / Math.max(totalSpan, 0.1), (groundY - maxTopY) / Math.max(h, 0.1));

  let pBase: { x: number; y: number };
  let pTop: { x: number; y: number };
  let pA: { x: number; y: number };
  let pB: { x: number; y: number };

  if (mode === 'same') {
    const drawnW = x1 * scale;
    const startX = (viewW - drawnW) / 2;
    pA = { x: startX, y: groundY };
    pB = { x: startX + dist * scale, y: groundY };
    pBase = { x: startX + x1 * scale, y: groundY };
    pTop = { x: pBase.x, y: groundY - h * scale };
  } else {
    const drawnW = (x1 + x2) * scale;
    const startX = (viewW - drawnW) / 2;
    pA = { x: startX, y: groundY };
    pBase = { x: startX + x1 * scale, y: groundY };
    pB = { x: startX + (x1 + x2) * scale, y: groundY };
    pTop = { x: pBase.x, y: groundY - h * scale };
  }

  const effBeta = mode === 'same' ? Math.max(beta, alpha + 5) : beta;
  const liveTex =
    mode === 'same'
      ? `h = \\dfrac{${dist} \\cdot \\operatorname{tg} ${alpha}^\\circ \\cdot \\operatorname{tg} ${effBeta}^\\circ}{\\operatorname{tg} ${effBeta}^\\circ - \\operatorname{tg} ${alpha}^\\circ} = ${fmtEs(h, 2)}\\text{ m}`
      : `h = \\dfrac{${dist} \\cdot \\operatorname{tg} ${alpha}^\\circ \\cdot \\operatorname{tg} ${beta}^\\circ}{\\operatorname{tg} ${alpha}^\\circ + \\operatorname{tg} ${beta}^\\circ} = ${fmtEs(h, 2)}\\text{ m}`;

  return (
    <div className="rounded-2xl border p-5 sm:p-8 lab-shell transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-4 sm:p-6 shadow-sm transition-colors duration-300">
            <svg
              viewBox={`0 0 ${viewW} ${viewH}`}
              className="w-full h-auto max-h-[300px] select-none"
              role="img"
              aria-label="Diagrama interactivo del método de la doble tangente"
            >
              <defs>
                <pattern id="grid-dt" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    className="stroke-stone-100 dark:stroke-slate-800/70"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width={viewW} height={viewH} rx="8" fill="url(#grid-dt)" />

              {/* Ground horizon */}
              <line
                x1={20}
                y1={groundY}
                x2={viewW - 20}
                y2={groundY}
                className="stroke-stone-400 dark:stroke-slate-600"
                strokeWidth="2"
              />

              {/* Shaded triangles */}
              <polygon
                points={`${pA.x},${pA.y} ${pBase.x},${pBase.y} ${pTop.x},${pTop.y}`}
                className="fill-[#1c2b8c]/[0.06] dark:fill-[#7c94ff]/[0.12]"
              />
              <polygon
                points={`${pB.x},${pB.y} ${pBase.x},${pBase.y} ${pTop.x},${pTop.y}`}
                className="fill-amber-500/[0.08] dark:fill-amber-400/[0.12]"
              />

              {/* Stylized tower silhouette along vertical h */}
              <rect
                x={pBase.x - 5}
                y={pTop.y}
                width={10}
                height={groundY - pTop.y}
                rx="2"
                className="fill-[#1c2b8c]/20 dark:fill-[#9cb0ff]/25 stroke-[#1c2b8c] dark:stroke-[#9cb0ff]"
                strokeWidth="1.6"
              />

              {/* Right angle mark at base */}
              <path
                d={`M ${pBase.x - 12} ${groundY} L ${pBase.x - 12} ${groundY - 12} L ${pBase.x} ${groundY - 12}`}
                fill="none"
                className="stroke-stone-600 dark:stroke-slate-400"
                strokeWidth="1.4"
              />

              {/* Sight lines */}
              <line
                x1={pA.x}
                y1={pA.y}
                x2={pTop.x}
                y2={pTop.y}
                className="stroke-[#1c2b8c] dark:stroke-[#7c94ff]"
                strokeWidth="2.4"
              />
              <line
                x1={pB.x}
                y1={pB.y}
                x2={pTop.x}
                y2={pTop.y}
                className="stroke-amber-600 dark:stroke-amber-400"
                strokeWidth="2.4"
              />

              {/* Distance bracket d */}
              <line
                x1={pA.x}
                y1={groundY + 22}
                x2={pB.x}
                y2={groundY + 22}
                className="stroke-stone-700 dark:stroke-slate-300"
                strokeWidth="1.6"
              />
              <line x1={pA.x} y1={groundY + 17} x2={pA.x} y2={groundY + 27} className="stroke-stone-700 dark:stroke-slate-300" strokeWidth="1.6" />
              <line x1={pB.x} y1={groundY + 17} x2={pB.x} y2={groundY + 27} className="stroke-stone-700 dark:stroke-slate-300" strokeWidth="1.6" />
              <text
                x={(pA.x + pB.x) / 2}
                y={groundY + 38}
                textAnchor="middle"
                className="fill-stone-800 dark:fill-slate-200 font-mono-math text-[12px] font-semibold"
              >
                d = {dist} m
              </text>

              {/* Same-side x label */}
              {mode === 'same' && (
                <text
                  x={(pB.x + pBase.x) / 2}
                  y={groundY + 16}
                  textAnchor="middle"
                  className="fill-stone-500 dark:fill-slate-400 font-mono-math text-[11px]"
                >
                  x = {fmtEs(x2, 1)} m
                </text>
              )}

              {/* Height label */}
              <text
                x={mode === 'same' ? pBase.x + 12 : pBase.x + 12}
                y={(pTop.y + groundY) / 2 + 4}
                textAnchor="start"
                className="fill-[#1c2b8c] dark:fill-[#9cb0ff] font-mono-math text-[12.5px] font-bold"
              >
                h = {fmtEs(h, 1)} m
              </text>

              {/* Observer points A and B */}
              <circle cx={pA.x} cy={pA.y} r="4.5" className="fill-[#1c2b8c] dark:fill-[#9cb0ff] stroke-white dark:stroke-slate-900" strokeWidth="2" />
              <text x={pA.x - 10} y={pA.y + 14} textAnchor="middle" className="fill-stone-900 dark:fill-slate-100 text-[12px] font-bold">
                A
              </text>
              <text x={pA.x + 24} y={pA.y - 7} className="fill-[#1c2b8c] dark:fill-[#9cb0ff] font-mono-math text-[11.5px] font-semibold">
                {alpha}°
              </text>

              <circle cx={pB.x} cy={pB.y} r="4.5" className="fill-amber-600 dark:fill-amber-400 stroke-white dark:stroke-slate-900" strokeWidth="2" />
              <text x={pB.x + (mode === 'opposite' ? 10 : 0)} y={pB.y + 14} textAnchor="middle" className="fill-stone-900 dark:fill-slate-100 text-[12px] font-bold">
                B
              </text>
              <text
                x={mode === 'same' ? pB.x + 22 : pB.x - 24}
                y={pB.y - 7}
                textAnchor={mode === 'same' ? 'start' : 'end'}
                className="fill-amber-700 dark:fill-amber-300 font-mono-math text-[11.5px] font-semibold"
              >
                {effBeta}°
              </text>
            </svg>

            <div className="mt-3 pt-3 border-t border-stone-100 dark:border-slate-800 text-center text-sm text-stone-700 dark:text-slate-200">
              <MathTex tex={liveTex} display />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
              <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                Altura calculada h
              </div>
              <div className="mt-1 font-mono-math text-sm font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">
                {fmtEs(h, 2)} m
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
              <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                {mode === 'same' ? 'Distancia base x' : 'Bases x₁ · x₂'}
              </div>
              <div className="mt-1 font-mono-math text-xs sm:text-sm font-semibold text-stone-900 dark:text-slate-100">
                {mode === 'same' ? `${fmtEs(x2, 2)} m` : `${fmtEs(x1, 1)} · ${fmtEs(x2, 1)}`}
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
              <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                Visual desde B
              </div>
              <div className="mt-1 font-mono-math text-xs sm:text-sm font-semibold text-stone-900 dark:text-slate-100">
                {fmtEs(visualB, 2)} m
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border p-5 sm:p-6 lab-controls space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
              Posición de observadores
            </h3>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-600 dark:text-slate-300 hover:bg-stone-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-stone-200/60 dark:bg-slate-800/80">
            <button
              type="button"
              onClick={() => {
                setMode('same');
                if (beta <= alpha + 6) setBeta(Math.min(76, alpha + 12));
              }}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'same'
                  ? 'bg-[#1c2b8c] text-white shadow-sm'
                  : 'text-stone-700 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              Mismo lado
            </button>
            <button
              type="button"
              onClick={() => setMode('opposite')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'opposite'
                  ? 'bg-[#1c2b8c] text-white shadow-sm'
                  : 'text-stone-700 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              Lados opuestos
            </button>
          </div>

          <div className="space-y-4">
            <label className="block space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-stone-700 dark:text-slate-200">
                  Separación entre puntos (d)
                </span>
                <span className="font-mono-math font-semibold text-stone-900 dark:text-slate-100">
                  {fmtClean(dist)} m
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={120}
                step={2}
                value={dist}
                onChange={(e) => setDist(Number(e.target.value))}
                className="w-full math-slider"
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-stone-700 dark:text-slate-200">
                  Ángulo desde A (α)
                </span>
                <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">
                  {alpha}°
                </span>
              </div>
              <input
                type="range"
                min={15}
                max={65}
                step={1}
                value={alpha}
                onChange={(e) => handleAlpha(Number(e.target.value))}
                className="w-full math-slider"
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-stone-700 dark:text-slate-200">
                  Ángulo desde B (β)
                </span>
                <span className="font-mono-math font-semibold text-amber-700 dark:text-amber-300">
                  {effBeta}°
                </span>
              </div>
              <input
                type="range"
                min={mode === 'same' ? 22 : 15}
                max={76}
                step={1}
                value={effBeta}
                onChange={(e) => handleBeta(Number(e.target.value))}
                className="w-full math-slider"
              />
            </label>
          </div>

          <p className="text-xs leading-relaxed text-stone-600 dark:text-slate-400 pt-2 border-t border-stone-200/70 dark:border-slate-700/70">
            {mode === 'same'
              ? 'Al estar en el mismo lado, las tangentes se restan en el denominador porque x₁ − x₂ = d.'
              : 'Al situarse en lados opuestos, las tangentes se suman en el denominador porque x₁ + x₂ = d.'}
          </p>
        </div>
      </div>
    </div>
  );
}
