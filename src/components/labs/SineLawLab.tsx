import { useState } from 'react';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';
import {
  cosD,
  describeAngleArc,
  edgeLabelPos,
  fmtClean,
  fmtEs,
  layoutTriangleSVG,
  sinD,
  solveAAL,
  solveLLA,
} from '../../math/triangleMath';
import { MathTex } from '../MathTex';

type SineMode = 'aal' | 'lla';

export function SineLawLab() {
  const [mode, setMode] = useState<SineMode>('aal');
  const [showData, setShowData] = useState(false);
  const [showCircle, setShowCircle] = useState(true);

  // AAL state
  const [aalA, setAalA] = useState(48);
  const [aalB, setAalB] = useState(66);
  const [aalSideA, setAalSideA] = useState(10);

  // LLA (ambiguous case) state
  const [llaA, setLlaA] = useState(34);
  const [llaB, setLlaB] = useState(12);
  const [llaSideA, setLlaSideA] = useState(8.5);
  const [selectedSolIdx, setSelectedSolIdx] = useState(0);

  const handleReset = () => {
    setMode('aal');
    setShowCircle(true);
    setAalA(48);
    setAalB(66);
    setAalSideA(10);
    setLlaA(34);
    setLlaB(12);
    setLlaSideA(8.5);
    setSelectedSolIdx(0);
    setShowData(false);
  };

  const handleModeChange = (next: SineMode) => {
    setMode(next);
    setShowData(false);
  };

  // Clamp A + B < 170 in AAL mode
  const handleChangeAalA = (val: number) => {
    setAalA(val);
    if (val + aalB > 165) {
      setAalB(165 - val);
    }
  };
  const handleChangeAalB = (val: number) => {
    setAalB(val);
    if (aalA + val > 165) {
      setAalA(165 - val);
    }
  };

  const viewW = 480;
  const viewH = 310;

  // Compute active geometry
  const aalSol = solveAAL(aalA, aalB, aalSideA);
  const llaRes = solveLLA(llaA, llaSideA, llaB);
  const activeIdx = Math.min(selectedSolIdx, Math.max(0, llaRes.solutions.length - 1));
  const activeSol = mode === 'aal' ? aalSol : llaRes.solutions[activeIdx] ?? null;

  const valClass = (given: boolean) =>
    given
      ? 'fill-stone-800 dark:fill-slate-200 font-semibold'
      : showData
      ? 'fill-emerald-700 dark:fill-emerald-400 font-bold'
      : 'fill-amber-700 dark:fill-amber-300 font-bold';

  // For LLA geometric construction (showing compass arc from C of radius a)
  const renderLlaNoSolutionOrAmbiguous = () => {
    const maxReach = Math.max(llaB * cosD(llaA) + llaSideA, llaB + 2, 16);
    const maxHeight = Math.max(llaB * sinD(llaA), llaSideA, 6);
    const padX = 56;
    const padTop = 44;
    const padBottom = 56;
    const scale = Math.min(
      (viewW - 2 * padX) / (maxReach + 2),
      (viewH - padTop - padBottom) / (maxHeight + 1.5)
    );
    const originX = padX + 18;
    const originY = viewH - padBottom;

    const pA = { x: originX, y: originY };
    const pC = {
      x: originX + llaB * cosD(llaA) * scale,
      y: originY - llaB * sinD(llaA) * scale,
    };
    const pFoot = { x: pC.x, y: originY };
    const radiusPx = llaSideA * scale;

    const solPts = llaRes.solutions.map((s) => ({
      sol: s,
      pB: { x: originX + s.c * scale, y: originY },
    }));

    return (
      <svg
        viewBox={`0 0 ${viewW} ${viewH}`}
        className="w-full h-auto max-h-[310px] select-none"
        role="img"
        aria-label="Visualización del caso ambiguo del teorema del seno"
      >
        <defs>
          <pattern id="grid-sine-lla" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              className="stroke-stone-100 dark:stroke-slate-800/70"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width={viewW} height={viewH} rx="8" fill="url(#grid-sine-lla)" />

        {/* Base ray from A */}
        <line
          x1={pA.x - 16}
          y1={originY}
          x2={viewW - 24}
          y2={originY}
          className="stroke-stone-300 dark:stroke-slate-700"
          strokeWidth="1.75"
          strokeDasharray="5 4"
        />

        {/* Height h = b sin A */}
        <line
          x1={pC.x}
          y1={pC.y}
          x2={pFoot.x}
          y2={pFoot.y}
          className="stroke-stone-400 dark:stroke-slate-500"
          strokeWidth="1.4"
          strokeDasharray="3 3"
        />
        <text
          x={pC.x + 6}
          y={(pC.y + pFoot.y) / 2}
          className={`font-mono-math text-[11px] ${valClass(false)}`}
        >
          {showData ? `h = ${fmtEs(llaRes.height, 2)}` : 'h'}
        </text>

        {/* Compass circle centered at C with radius a */}
        <circle
          cx={pC.x}
          cy={pC.y}
          r={radiusPx}
          fill="none"
          className={
            llaRes.solutions.length === 0
              ? 'stroke-rose-500/60 dark:stroke-rose-400/60'
              : 'stroke-[#1c2b8c]/35 dark:stroke-[#9cb0ff]/40'
          }
          strokeWidth="1.75"
          strokeDasharray="5 4"
        />

        {/* Draw solutions */}
        {solPts.map(({ sol, pB }, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <g key={idx}>
              <polygon
                points={`${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}`}
                className={
                  isSelected
                    ? 'fill-[#1c2b8c]/[0.1] dark:fill-[#7c94ff]/[0.18]'
                    : 'fill-amber-500/[0.06] dark:fill-amber-400/[0.08]'
                }
              />
              <line
                x1={pA.x}
                y1={pA.y}
                x2={pB.x}
                y2={pB.y}
                className={
                  isSelected
                    ? 'stroke-stone-800 dark:stroke-slate-200'
                    : 'stroke-amber-600/50 dark:stroke-amber-400/50'
                }
                strokeWidth={isSelected ? 2.5 : 1.5}
              />
              <line
                x1={pC.x}
                y1={pC.y}
                x2={pB.x}
                y2={pB.y}
                className={
                  isSelected
                    ? 'stroke-[#1c2b8c] dark:stroke-[#7c94ff]'
                    : 'stroke-amber-600/70 dark:stroke-amber-400/70'
                }
                strokeWidth={isSelected ? 2.8 : 1.8}
                strokeDasharray={isSelected ? undefined : '5 3'}
              />
              <circle
                cx={pB.x}
                cy={pB.y}
                r={isSelected ? 5 : 4}
                className={
                  isSelected
                    ? 'fill-[#1c2b8c] dark:fill-[#9cb0ff] stroke-white dark:stroke-slate-900'
                    : 'fill-amber-500 stroke-white dark:stroke-slate-900'
                }
                strokeWidth="2"
              />
              <text
                x={pB.x}
                y={pB.y + 18}
                textAnchor="middle"
                className={`font-mono-math text-[11.5px] ${
                  isSelected
                    ? showData
                      ? 'fill-emerald-700 dark:fill-emerald-400 font-bold'
                      : 'fill-amber-700 dark:fill-amber-300 font-bold'
                    : showData
                    ? 'fill-emerald-700/80 dark:fill-emerald-400/80 font-semibold'
                    : 'fill-amber-700/80 dark:fill-amber-300/80 font-semibold'
                }`}
              >
                {solPts.length > 1
                  ? showData
                    ? `B${idx + 1} (${fmtEs(sol.B, 1)}°)`
                    : `B${idx + 1}`
                  : showData
                  ? `B (${fmtEs(sol.B, 1)}°)`
                  : 'B'}
              </text>

              {isSelected && (
                <>
                  {/* Side a (given by slider) */}
                  <text
                    x={(pC.x + pB.x) / 2 + (pB.x >= pC.x ? 12 : -12)}
                    y={(pC.y + pB.y) / 2 - 4}
                    textAnchor={pB.x >= pC.x ? 'start' : 'end'}
                    className="fill-stone-800 dark:fill-slate-200 font-mono-math text-[12px] font-semibold"
                  >
                    a = {fmtClean(llaSideA)}
                  </text>
                  {/* Base c (computed) */}
                  <text
                    x={(pA.x + pB.x) / 2}
                    y={originY + 34}
                    textAnchor="middle"
                    className={`font-mono-math text-[11.5px] ${valClass(false)}`}
                  >
                    {showData ? `c = ${fmtEs(sol.c, 2)}` : 'c'}
                  </text>
                </>
              )}
            </g>
          );
        })}

        {/* Side b (A-C, given by slider) */}
        <line
          x1={pA.x}
          y1={pA.y}
          x2={pC.x}
          y2={pC.y}
          className="stroke-stone-800 dark:stroke-slate-200"
          strokeWidth="2.6"
        />

        {/* Vertices A & C */}
        <circle
          cx={pA.x}
          cy={pA.y}
          r="4.5"
          className="fill-[#1c2b8c] dark:fill-[#9cb0ff] stroke-white dark:stroke-slate-900"
          strokeWidth="2"
        />
        <text
          x={pA.x - 14}
          y={pA.y + 16}
          textAnchor="middle"
          className="fill-stone-900 dark:fill-slate-100 text-[13px] font-semibold"
        >
          A
        </text>
        <text
          x={pA.x + 28}
          y={pA.y - 8}
          className="fill-stone-800 dark:fill-slate-200 font-mono-math text-[11.5px] font-semibold"
        >
          {llaA}°
        </text>

        <circle
          cx={pC.x}
          cy={pC.y}
          r="4.5"
          className="fill-[#1c2b8c] dark:fill-[#9cb0ff] stroke-white dark:stroke-slate-900"
          strokeWidth="2"
        />
        <text
          x={pC.x}
          y={pC.y - 12}
          textAnchor="middle"
          className={
            showData && activeSol
              ? 'fill-emerald-700 dark:fill-emerald-400 font-mono-math text-[12px] font-bold'
              : 'fill-stone-900 dark:fill-slate-100 text-[13px] font-semibold'
          }
        >
          {showData && activeSol ? `C (${fmtEs(activeSol.C, 1)}°)` : 'C'}
        </text>

        {/* Side b label (given) */}
        <text
          x={(pA.x + pC.x) / 2 - 14}
          y={(pA.y + pC.y) / 2 - 8}
          textAnchor="end"
          className="fill-stone-800 dark:fill-slate-200 font-mono-math text-[12px] font-semibold"
        >
          b = {fmtClean(llaB)}
        </text>

        {/* No-solution notice inside diagram */}
        {llaRes.solutions.length === 0 && (
          <text
            x={viewW / 2}
            y={30}
            textAnchor="middle"
            className="fill-rose-600 dark:fill-rose-400 text-[12px] font-semibold"
          >
            {showData
              ? `Sin solución: a (${fmtClean(llaSideA)}) < h (${fmtEs(llaRes.height, 2)}), el arco no corta la base`
              : `a = ${fmtClean(llaSideA)} no alcanza la base (a < h)`}
          </text>
        )}
      </svg>
    );
  };

  const renderAalSvg = () => {
    if (!aalSol) return null;
    const { pA, pB, pC, circumcenter, circumradiusPx } = layoutTriangleSVG(
      aalSol.a,
      aalSol.b,
      aalSol.c,
      aalSol.A,
      viewW,
      viewH,
      74,
      54,
      54
    );

    const arcA = describeAngleArc(pA, pB, pC, 28);
    const arcB = describeAngleArc(pB, pC, pA, 28);
    const arcC = describeAngleArc(pC, pA, pB, 26);

    const lblA = edgeLabelPos(pB, pC, pA, 18);
    const lblB = edgeLabelPos(pA, pC, pB, 18);
    const lblC = edgeLabelPos(pA, pB, pC, 20);

    return (
      <svg
        viewBox={`0 0 ${viewW} ${viewH}`}
        className="w-full h-auto max-h-[310px] select-none"
        role="img"
        aria-label="Triángulo interactivo del teorema del seno"
      >
        <defs>
          <pattern id="grid-sine" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              className="stroke-stone-100 dark:stroke-slate-800/70"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width={viewW} height={viewH} rx="8" fill="url(#grid-sine)" />

        {/* Optional circumcircle */}
        {showCircle && circumradiusPx > 10 && circumradiusPx < 240 && (
          <g>
            <circle
              cx={circumcenter.x}
              cy={circumcenter.y}
              r={circumradiusPx}
              fill="none"
              className="stroke-[#1c2b8c]/25 dark:stroke-[#9cb0ff]/28"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />
            <circle
              cx={circumcenter.x}
              cy={circumcenter.y}
              r="2.5"
              className="fill-[#1c2b8c]/60 dark:fill-[#9cb0ff]/60"
            />
          </g>
        )}

        <polygon
          points={`${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}`}
          className="fill-[#1c2b8c]/[0.07] dark:fill-[#7c94ff]/[0.14]"
        />

        {/* Angle arcs */}
        <path d={arcA.path} fill="none" className="stroke-[#1c2b8c] dark:stroke-[#9cb0ff]" strokeWidth="2" />
        <path d={arcB.path} fill="none" className="stroke-[#1c2b8c] dark:stroke-[#9cb0ff]" strokeWidth="2" />
        <path
          d={arcC.path}
          fill="none"
          className={showData ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-amber-600 dark:stroke-amber-400'}
          strokeWidth="1.75"
        />

        {/* Edges */}
        <line x1={pB.x} y1={pB.y} x2={pC.x} y2={pC.y} className="stroke-[#1c2b8c] dark:stroke-[#7c94ff]" strokeWidth="2.8" />
        <line x1={pA.x} y1={pA.y} x2={pC.x} y2={pC.y} className="stroke-stone-800 dark:stroke-slate-200" strokeWidth="2.4" />
        <line x1={pA.x} y1={pA.y} x2={pB.x} y2={pB.y} className="stroke-stone-800 dark:stroke-slate-200" strokeWidth="2.4" />

        {/* Vertices */}
        {[
          { p: pA, l: 'A', dx: -15, dy: 14 },
          { p: pB, l: 'B', dx: 15, dy: 14 },
          { p: pC, l: 'C', dx: 0, dy: -13 },
        ].map((v) => (
          <g key={v.l}>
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
              {v.l}
            </text>
          </g>
        ))}

        {/* Side labels: a given, b & c unknown until Ver datos */}
        <text x={lblA.x} y={lblA.y} textAnchor="middle" className={`font-mono-math text-[12px] ${valClass(true)}`}>
          a = {fmtClean(aalSol.a)}
        </text>
        <text x={lblB.x} y={lblB.y} textAnchor="middle" className={`font-mono-math text-[12px] ${valClass(false)}`}>
          {showData ? `b = ${fmtEs(aalSol.b, 2)}` : 'b'}
        </text>
        <text x={lblC.x} y={lblC.y} textAnchor="middle" className={`font-mono-math text-[12px] ${valClass(false)}`}>
          {showData ? `c = ${fmtEs(aalSol.c, 2)}` : 'c'}
        </text>

        {/* Angle values: A & B given, C unknown until Ver datos */}
        <text x={arcA.labelPos.x} y={arcA.labelPos.y + 3} textAnchor="middle" className={`font-mono-math text-[11px] ${valClass(true)}`}>
          {aalSol.A}°
        </text>
        <text x={arcB.labelPos.x} y={arcB.labelPos.y + 3} textAnchor="middle" className={`font-mono-math text-[11px] ${valClass(true)}`}>
          {aalSol.B}°
        </text>
        <text x={arcC.labelPos.x} y={arcC.labelPos.y + 4} textAnchor="middle" className={`font-mono-math text-[11px] ${valClass(false)}`}>
          {showData ? `${fmtClean(aalSol.C, 1)}°` : 'C'}
        </text>
      </svg>
    );
  };

  const ratioStr = activeSol ? fmtEs(activeSol.a / sinD(activeSol.A), 2) : '—';

  const formulaUnknownTex =
    mode === 'aal' && aalSol
      ? `\\dfrac{${fmtClean(aalSol.a)}}{\\operatorname{sen} ${aalSol.A}^\\circ} = \\dfrac{b}{\\operatorname{sen} ${aalSol.B}^\\circ} = \\dfrac{c}{\\operatorname{sen} C} = 2R`
      : `\\dfrac{${fmtClean(llaSideA)}}{\\operatorname{sen} ${llaA}^\\circ} = \\dfrac{${fmtClean(llaB)}}{\\operatorname{sen} B} = \\dfrac{c}{\\operatorname{sen} C}`;

  const formulaSolvedTex =
    mode === 'aal' && aalSol
      ? `\\dfrac{${fmtClean(aalSol.a)}}{\\operatorname{sen} ${aalSol.A}^\\circ} = \\dfrac{${fmtEs(aalSol.b, 2)}}{\\operatorname{sen} ${aalSol.B}^\\circ} = \\dfrac{${fmtEs(aalSol.c, 2)}}{\\operatorname{sen} ${fmtClean(aalSol.C, 1)}^\\circ} = ${ratioStr} = 2R`
      : llaRes.solutions.length === 0
      ? `\\operatorname{sen} B = \\dfrac{${fmtClean(llaB)} \\cdot \\operatorname{sen} ${llaA}^\\circ}{${fmtClean(llaSideA)}} = ${fmtEs(llaRes.sinB, 3)} > 1 \\implies \\text{Sin solución}`
      : activeSol
      ? `\\operatorname{sen} B = \\dfrac{${fmtClean(llaB)} \\cdot \\operatorname{sen} ${llaA}^\\circ}{${fmtClean(llaSideA)}} = ${fmtEs(llaRes.sinB, 3)} \\implies B = ${fmtEs(activeSol.B, 1)}^\\circ, \\; c = ${fmtEs(activeSol.c, 2)}`
      : '';

  const liveTex = showData ? formulaSolvedTex : formulaUnknownTex;

  return (
    <div className="rounded-2xl border p-5 sm:p-8 lab-shell transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Visualización izquierda */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-4 sm:p-6 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between gap-2 mb-2 text-[11px] font-mono-math">
              <span className="text-stone-500 dark:text-slate-400">
                {showData ? 'Todos los elementos del triángulo' : 'Solo datos del deslizador e incógnitas'}
              </span>
              {showData && (
                <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                  ● Datos hallados en verde
                </span>
              )}
            </div>
            {mode === 'aal' ? renderAalSvg() : renderLlaNoSolutionOrAmbiguous()}
            <div className="mt-3 pt-3 border-t border-stone-100 dark:border-slate-800 text-center text-sm text-stone-700 dark:text-slate-200">
              <MathTex tex={liveTex} display />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
              <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                {mode === 'aal' ? 'Ángulo C' : 'Soluciones LLA'}
              </div>
              <div className={`mt-1 font-mono-math text-sm font-semibold ${showData ? 'text-emerald-700 dark:text-emerald-400' : 'text-stone-400 dark:text-slate-600'}`}>
                {showData
                  ? mode === 'aal' && aalSol
                    ? `${fmtEs(aalSol.C, 1)}°`
                    : `${llaRes.solutions.length} ${llaRes.solutions.length === 1 ? 'triángulo' : 'triángulos'}`
                  : '—'}
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
              <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                {mode === 'aal' ? 'Lados b · c' : 'Lado c'}
              </div>
              <div className={`mt-1 font-mono-math text-xs sm:text-sm font-semibold ${showData ? 'text-emerald-700 dark:text-emerald-400' : 'text-stone-400 dark:text-slate-600'}`}>
                {showData && activeSol
                  ? mode === 'aal'
                    ? `${fmtEs(activeSol.b, 2)} · ${fmtEs(activeSol.c, 2)}`
                    : `c = ${fmtEs(activeSol.c, 2)} u`
                  : '—'}
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
              <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                Radio circunscrito R
              </div>
              <div className={`mt-1 font-mono-math text-xs sm:text-sm font-semibold ${showData ? 'text-emerald-700 dark:text-emerald-400' : 'text-stone-400 dark:text-slate-600'}`}>
                {showData && activeSol ? `R = ${fmtEs(activeSol.circumradius, 2)} u` : '—'}
              </div>
            </div>
          </div>
        </div>

        {/* Panel derecho */}
        <div className="lg:col-span-5 rounded-xl border p-5 sm:p-6 lab-controls space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
              Configuración del triángulo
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
              onClick={() => handleModeChange('aal')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'aal'
                  ? 'bg-[#1c2b8c] text-white shadow-sm'
                  : 'text-stone-700 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              Caso AAL (único)
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('lla')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'lla'
                  ? 'bg-[#1c2b8c] text-white shadow-sm'
                  : 'text-stone-700 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              Caso LLA (ambiguo)
            </button>
          </div>

          {mode === 'aal' ? (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Lado a</span>
                  <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">
                    {fmtClean(aalSideA)} u
                  </span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={20}
                  step={0.5}
                  value={aalSideA}
                  onChange={(e) => setAalSideA(Number(e.target.value))}
                  className="w-full math-slider"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Ángulo A</span>
                  <span className="font-mono-math font-semibold text-amber-700 dark:text-amber-300">
                    {aalA}°
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={130}
                  step={1}
                  value={aalA}
                  onChange={(e) => handleChangeAalA(Number(e.target.value))}
                  className="w-full math-slider"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Ángulo B</span>
                  <span className="font-mono-math font-semibold text-emerald-700 dark:text-emerald-300">
                    {aalB}°
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={130}
                  step={1}
                  value={aalB}
                  onChange={(e) => handleChangeAalB(Number(e.target.value))}
                  className="w-full math-slider"
                />
              </label>

              <label className="flex items-center gap-2.5 pt-1 text-xs font-medium text-stone-700 dark:text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showCircle}
                  onChange={(e) => setShowCircle(e.target.checked)}
                  className="rounded accent-[#1c2b8c] w-4 h-4"
                />
                Mostrar circunferencia circunscrita (diámetro 2R)
              </label>
            </div>
          ) : (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Ángulo A</span>
                  <span className="font-mono-math font-semibold text-amber-700 dark:text-amber-300">
                    {llaA}°
                  </span>
                </div>
                <input
                  type="range"
                  min={18}
                  max={75}
                  step={1}
                  value={llaA}
                  onChange={(e) => setLlaA(Number(e.target.value))}
                  className="w-full math-slider"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Lado contiguo b</span>
                  <span className="font-mono-math font-semibold text-stone-800 dark:text-slate-200">
                    {fmtClean(llaB)} u
                  </span>
                </div>
                <input
                  type="range"
                  min={6}
                  max={16}
                  step={0.5}
                  value={llaB}
                  onChange={(e) => setLlaB(Number(e.target.value))}
                  className="w-full math-slider"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Lado opuesto a</span>
                  <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">
                    {fmtClean(llaSideA)} u
                  </span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={18}
                  step={0.5}
                  value={llaSideA}
                  onChange={(e) => setLlaSideA(Number(e.target.value))}
                  className="w-full math-slider"
                />
              </label>

              {llaRes.solutions.length === 2 && (
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {llaRes.solutions.map((s, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedSolIdx(idx)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        activeIdx === idx
                          ? 'bg-[#1c2b8c] text-white border-[#1c2b8c]'
                          : 'bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-300 border-stone-200 dark:border-slate-700'
                      }`}
                    >
                      {showData
                        ? `Solución ${idx + 1}: B = ${fmtEs(s.B, 1)}°`
                        : `Solución ${idx + 1} (${idx === 0 ? 'aguda' : 'obtusa'})`}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowData((s) => !s)}
            className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              showData
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700/70 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/60'
                : 'bg-[#1c2b8c] hover:bg-[#15216e] text-white shadow-sm'
            }`}
          >
            {showData ? (
              <>
                <EyeOff className="w-4 h-4" />
                Ocultar datos
              </>
            ) : (
              <>
                <Eye className="w-4 h-4" />
                Ver datos
              </>
            )}
          </button>

          <p className="text-xs leading-relaxed text-stone-600 dark:text-slate-400 pt-2 border-t border-stone-200/70 dark:border-slate-700/70">
            Ajusta los datos conocidos y pulsa <span className="font-semibold">Ver datos</span> para mostrar los lados y ángulos hallados en el dibujo y en la proporción.
          </p>
        </div>
      </div>
    </div>
  );
}
