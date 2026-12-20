import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  atanD,
  cosD,
  describeAngleArc,
  fmtClean,
  fmtEs,
  sinD,
  tanD,
} from '../../math/triangleMath';
import { MathTex } from '../MathTex';

type RightMode = 'catetos' | 'hip-ang' | 'cat-ang';

export function RightTriangleLab() {
  const [mode, setMode] = useState<RightMode>('catetos');
  const [bVal, setBVal] = useState(6);
  const [cVal, setCVal] = useState(9);
  const [aVal, setAVal] = useState(12);
  const [angleB, setAngleB] = useState(35);

  const handleReset = () => {
    setMode('catetos');
    setBVal(6);
    setCVal(9);
    setAVal(12);
    setAngleB(35);
  };

  let a: number;
  let b: number;
  let c: number;
  let B: number;
  let C: number;

  if (mode === 'catetos') {
    b = bVal;
    c = cVal;
    a = Math.hypot(b, c);
    B = atanD(b / c);
    C = 90 - B;
  } else if (mode === 'hip-ang') {
    a = aVal;
    B = angleB;
    C = 90 - B;
    b = a * sinD(B);
    c = a * cosD(B);
  } else {
    c = cVal;
    B = angleB;
    C = 90 - B;
    b = c * tanD(B);
    a = c / cosD(B);
  }

  const area = (b * c) / 2;

  // Project right triangle cleanly into 480x300 SVG
  // A (right angle) at bottom-left, B at bottom-right (base c), C at top-left (height b)
  const viewW = 480;
  const viewH = 300;
  const padX = 72;
  const padY = 48;
  const scale = Math.min((viewW - 2 * padX) / Math.max(c, 0.1), (viewH - 2 * padY) / Math.max(b, 0.1));
  const drawW = c * scale;
  const drawH = b * scale;

  const pA = { x: (viewW - drawW) / 2, y: viewH - padY };
  const pB = { x: pA.x + drawW, y: pA.y };
  const pC = { x: pA.x, y: pA.y - drawH };

  const arcB = describeAngleArc(pB, pC, pA, 34);
  const arcC = describeAngleArc(pC, pA, pB, 30);

  const midHyp = { x: (pB.x + pC.x) / 2, y: (pB.y + pC.y) / 2 };
  const hypAngle = Math.atan2(pB.y - pC.y, pB.x - pC.x);
  const hypLabel = {
    x: midHyp.x + Math.sin(hypAngle) * 18,
    y: midHyp.y - Math.cos(hypAngle) * 18,
  };

  const liveTex =
    mode === 'catetos'
      ? `a = \\sqrt{${fmtClean(b)}^2 + ${fmtClean(c)}^2} = ${fmtEs(a, 2)}, \\quad B = \\operatorname{arctg}\\!\\left(\\dfrac{${fmtClean(b)}}{${fmtClean(c)}}\\right) = ${fmtEs(B, 1)}^\\circ`
      : mode === 'hip-ang'
      ? `b = ${fmtClean(a)}\\operatorname{sen}${fmtClean(B)}^\\circ = ${fmtEs(b, 2)}, \\quad c = ${fmtClean(a)}\\cos${fmtClean(B)}^\\circ = ${fmtEs(c, 2)}`
      : `b = ${fmtClean(c)}\\operatorname{tg}${fmtClean(B)}^\\circ = ${fmtEs(b, 2)}, \\quad a = \\dfrac{${fmtClean(c)}}{\\cos ${fmtClean(B)}^\\circ} = ${fmtEs(a, 2)}`;

  return (
    <div className="rounded-2xl border p-5 sm:p-8 lab-shell transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Visualización SVG + Cajitas resumen */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-4 sm:p-6 shadow-sm transition-colors duration-300">
            <svg
              viewBox={`0 0 ${viewW} ${viewH}`}
              className="w-full h-auto max-h-[300px] select-none"
              role="img"
              aria-label="Triángulo rectángulo interactivo"
            >
              {/* Subtle grid background */}
              <defs>
                <pattern id="grid-right" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    className="stroke-stone-100 dark:stroke-slate-800/70"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width={viewW} height={viewH} rx="8" fill="url(#grid-right)" />

              {/* Triangle fill */}
              <polygon
                points={`${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}`}
                className="fill-[#1c2b8c]/[0.07] dark:fill-[#7c94ff]/[0.14]"
              />

              {/* Right angle square at A */}
              <path
                d={`M ${pA.x} ${pA.y - 16} L ${pA.x + 16} ${pA.y - 16} L ${pA.x + 16} ${pA.y}`}
                fill="none"
                className="stroke-[#1c2b8c] dark:stroke-[#9cb0ff]"
                strokeWidth="1.75"
              />

              {/* Angle arcs B and C */}
              <path
                d={arcB.path}
                fill="none"
                className="stroke-amber-600 dark:stroke-amber-400"
                strokeWidth="2"
              />
              <path
                d={arcC.path}
                fill="none"
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="1.8"
                strokeDasharray="3 2"
              />

              {/* Edges */}
              <line
                x1={pA.x}
                y1={pA.y}
                x2={pB.x}
                y2={pB.y}
                className="stroke-stone-800 dark:stroke-slate-200"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <line
                x1={pA.x}
                y1={pA.y}
                x2={pC.x}
                y2={pC.y}
                className="stroke-stone-800 dark:stroke-slate-200"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <line
                x1={pB.x}
                y1={pB.y}
                x2={pC.x}
                y2={pC.y}
                className="stroke-[#1c2b8c] dark:stroke-[#7c94ff]"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Vertices */}
              {[
                { p: pA, label: 'A', dx: -16, dy: 16 },
                { p: pB, label: 'B', dx: 14, dy: 16 },
                { p: pC, label: 'C', dx: -16, dy: -10 },
              ].map((v) => (
                <g key={v.label}>
                  <circle
                    cx={v.p.x}
                    cy={v.p.y}
                    r="4.5"
                    className="fill-[#1c2b8c] dark:fill-[#9cb0ff] stroke-white dark:stroke-slate-900"
                    strokeWidth="2"
                  />
                  <text
                    x={v.p.x + v.dx}
                    y={v.p.y + v.dy}
                    textAnchor="middle"
                    className="fill-stone-900 dark:fill-slate-100 text-[13px] font-semibold"
                  >
                    {v.label}
                  </text>
                </g>
              ))}

              {/* Side labels */}
              <text
                x={pA.x - 14}
                y={(pA.y + pC.y) / 2 + 4}
                textAnchor="end"
                className="fill-stone-700 dark:fill-slate-300 font-mono-math text-[12px] font-medium"
              >
                b = {fmtEs(b, 2)}
              </text>
              <text
                x={(pA.x + pB.x) / 2}
                y={pA.y + 24}
                textAnchor="middle"
                className="fill-stone-700 dark:fill-slate-300 font-mono-math text-[12px] font-medium"
              >
                c = {fmtEs(c, 2)}
              </text>
              <text
                x={hypLabel.x}
                y={hypLabel.y}
                textAnchor="middle"
                className="fill-[#1c2b8c] dark:fill-[#9cb0ff] font-mono-math text-[12.5px] font-semibold"
              >
                a = {fmtEs(a, 2)}
              </text>

              {/* Angle value labels */}
              <text
                x={arcB.labelPos.x - 10}
                y={arcB.labelPos.y + 3}
                textAnchor="end"
                className="fill-amber-700 dark:fill-amber-300 font-mono-math text-[11.5px] font-semibold"
              >
                {fmtEs(B, 1)}°
              </text>
              <text
                x={arcC.labelPos.x + 12}
                y={arcC.labelPos.y + 8}
                textAnchor="start"
                className="fill-emerald-700 dark:fill-emerald-300 font-mono-math text-[11.5px] font-semibold"
              >
                {fmtEs(C, 1)}°
              </text>
            </svg>

            <div className="mt-3 pt-3 border-t border-stone-100 dark:border-slate-800 text-center text-sm text-stone-700 dark:text-slate-200">
              <MathTex tex={liveTex} display />
            </div>
          </div>

          {/* 3 Cajitas resumen en tiempo real */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
              <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                Razones de B
              </div>
              <div className="mt-1 font-mono-math text-xs sm:text-sm font-semibold text-stone-900 dark:text-slate-100">
                sen = {fmtEs(sinD(B), 3)}
              </div>
              <div className="font-mono-math text-xs text-stone-600 dark:text-slate-400">
                cos = {fmtEs(cosD(B), 3)}
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
              <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                Tangente y ángulos
              </div>
              <div className="mt-1 font-mono-math text-xs sm:text-sm font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">
                tg B = {fmtEs(tanD(B), 3)}
              </div>
              <div className="font-mono-math text-xs text-stone-600 dark:text-slate-400">
                C = {fmtEs(C, 1)}°
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
              <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                Área · Perímetro
              </div>
              <div className="mt-1 font-mono-math text-xs sm:text-sm font-semibold text-stone-900 dark:text-slate-100">
                S = {fmtEs(area, 2)} u²
              </div>
              <div className="font-mono-math text-xs text-stone-600 dark:text-slate-400">
                P = {fmtEs(a + b + c, 2)} u
              </div>
            </div>
          </div>
        </div>

        {/* Panel de controles */}
        <div className="lg:col-span-5 rounded-xl border p-5 sm:p-6 lab-controls space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
              Datos conocidos
            </h3>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-stone-600 dark:text-slate-300 hover:bg-stone-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title="Restablecer valores"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
          </div>

          {/* Selector limpio de modo */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-stone-200/60 dark:bg-slate-800/80">
            {(
              [
                { id: 'catetos', label: 'Catetos b, c' },
                { id: 'hip-ang', label: 'Hip. a y B' },
                { id: 'cat-ang', label: 'Cat. c y B' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMode(opt.id)}
                className={`px-2 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  mode === opt.id
                    ? 'bg-[#1c2b8c] text-white shadow-sm'
                    : 'text-stone-700 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Deslizadores según modo */}
          <div className="space-y-4">
            {mode === 'catetos' && (
              <>
                <label className="block space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-stone-700 dark:text-slate-200">
                      Cateto vertical (b)
                    </span>
                    <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">
                      {fmtEs(bVal, 1)} u
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={15}
                    step={0.5}
                    value={bVal}
                    onChange={(e) => setBVal(Number(e.target.value))}
                    className="w-full math-slider"
                  />
                </label>

                <label className="block space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-stone-700 dark:text-slate-200">
                      Cateto horizontal (c)
                    </span>
                    <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">
                      {fmtEs(cVal, 1)} u
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={15}
                    step={0.5}
                    value={cVal}
                    onChange={(e) => setCVal(Number(e.target.value))}
                    className="w-full math-slider"
                  />
                </label>
              </>
            )}

            {mode === 'hip-ang' && (
              <>
                <label className="block space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-stone-700 dark:text-slate-200">
                      Hipotenusa (a)
                    </span>
                    <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">
                      {fmtEs(aVal, 1)} u
                    </span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={20}
                    step={0.5}
                    value={aVal}
                    onChange={(e) => setAVal(Number(e.target.value))}
                    className="w-full math-slider"
                  />
                </label>

                <label className="block space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-stone-700 dark:text-slate-200">
                      Ángulo agudo (B)
                    </span>
                    <span className="font-mono-math font-semibold text-amber-700 dark:text-amber-300">
                      {angleB}°
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={75}
                    step={1}
                    value={angleB}
                    onChange={(e) => setAngleB(Number(e.target.value))}
                    className="w-full math-slider"
                  />
                </label>
              </>
            )}

            {mode === 'cat-ang' && (
              <>
                <label className="block space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-stone-700 dark:text-slate-200">
                      Cateto contiguo (c)
                    </span>
                    <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">
                      {fmtEs(cVal, 1)} u
                    </span>
                  </div>
                  <input
                    type="range"
                    min={3}
                    max={15}
                    step={0.5}
                    value={cVal}
                    onChange={(e) => setCVal(Number(e.target.value))}
                    className="w-full math-slider"
                  />
                </label>

                <label className="block space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-stone-700 dark:text-slate-200">
                      Ángulo agudo (B)
                    </span>
                    <span className="font-mono-math font-semibold text-amber-700 dark:text-amber-300">
                      {angleB}°
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={72}
                    step={1}
                    value={angleB}
                    onChange={(e) => setAngleB(Number(e.target.value))}
                    className="w-full math-slider"
                  />
                </label>
              </>
            )}
          </div>

          <p className="text-xs leading-relaxed text-stone-600 dark:text-slate-400 pt-2 border-t border-stone-200/70 dark:border-slate-700/70">
            Observa cómo al variar el ángulo <span className="font-mono-math font-semibold">B</span>,
            el cateto opuesto <span className="font-mono-math font-semibold">b</span> crece con el seno
            mientras <span className="font-mono-math font-semibold">C = 90° − B</span> se mantiene complementario.
          </p>
        </div>
      </div>
    </div>
  );
}
