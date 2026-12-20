import { useState } from 'react';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';
import {
  describeAngleArc,
  edgeLabelPos,
  fmtClean,
  fmtEs,
  layoutTriangleSVG,
  solveLAL,
  solveLLL,
} from '../../math/triangleMath';
import { MathTex } from '../MathTex';

type CosineMode = 'lal' | 'lll';

export function CosineLawLab() {
  const [mode, setMode] = useState<CosineMode>('lal');
  const [showData, setShowData] = useState(false);
  // LAL
  const [bVal, setBVal] = useState(9);
  const [cVal, setCVal] = useState(13);
  const [angleA, setAngleA] = useState(62);
  // LLL
  const [sA, setSA] = useState(11);
  const [sB, setSB] = useState(9);
  const [sC, setSC] = useState(13);

  const handleReset = () => {
    setMode('lal');
    setBVal(9);
    setCVal(13);
    setAngleA(62);
    setSA(11);
    setSB(9);
    setSC(13);
    setShowData(false);
  };

  const handleModeChange = (next: CosineMode) => {
    setMode(next);
    setShowData(false);
  };

  const sol = mode === 'lal' ? solveLAL(bVal, cVal, angleA) : solveLLL(sA, sB, sC);

  const viewW = 480;
  const viewH = 300;

  const valClass = (given: boolean) =>
    given
      ? 'fill-stone-800 dark:fill-slate-200 font-semibold'
      : showData
      ? 'fill-emerald-700 dark:fill-emerald-400 font-bold'
      : 'fill-amber-700 dark:fill-amber-300 font-bold';

  const angleType = !sol
    ? 'Desigualdad triangular incumplida'
    : Math.abs(sol.A - 90) < 0.25
    ? 'Ángulo recto (Pitágoras)'
    : sol.A < 90
    ? 'Ángulo A agudo (cos A > 0)'
    : 'Ángulo A obtuso (cos A < 0)';

  const formulaUnknownTex = !sol
    ? `\\text{Para formar triángulo: } a + b > c, \\; a + c > b, \\; b + c > a`
    : mode === 'lal'
    ? `a^2 = ${fmtClean(bVal)}^2 + ${fmtClean(cVal)}^2 - 2\\cdot${fmtClean(bVal)}\\cdot${fmtClean(cVal)}\\cos ${angleA}^\\circ`
    : `\\cos A = \\dfrac{${fmtClean(sB)}^2 + ${fmtClean(sC)}^2 - ${fmtClean(sA)}^2}{2\\cdot${fmtClean(sB)}\\cdot${fmtClean(sC)}}`;

  const formulaSolvedTex = !sol
    ? `\\text{Para formar triángulo: } a + b > c, \\; a + c > b, \\; b + c > a`
    : mode === 'lal'
    ? `a = \\sqrt{${fmtClean(bVal)}^2 + ${fmtClean(cVal)}^2 - 2\\cdot${fmtClean(bVal)}\\cdot${fmtClean(cVal)}\\cos ${angleA}^\\circ} = ${fmtEs(sol.a, 2)}`
    : `\\cos A = \\dfrac{${fmtClean(sB)}^2 + ${fmtClean(sC)}^2 - ${fmtClean(sA)}^2}{2\\cdot${fmtClean(sB)}\\cdot${fmtClean(sC)}} \\implies A = ${fmtEs(sol.A, 1)}^\\circ`;

  const liveTex = showData ? formulaSolvedTex : formulaUnknownTex;

  const isAGiven = mode === 'lll';
  const isBGiven = true;
  const isCGiven = true;
  const isAngAGiven = mode === 'lal';

  const renderSvg = () => {
    if (!sol) {
      return (
        <svg
          viewBox={`0 0 ${viewW} ${viewH}`}
          className="w-full h-auto max-h-[300px] select-none"
          role="img"
          aria-label="Triángulo imposible por desigualdad triangular"
        >
          <rect width={viewW} height={viewH} rx="8" className="fill-stone-50 dark:fill-slate-900" />
          <text
            x={viewW / 2}
            y={viewH / 2 - 10}
            textAnchor="middle"
            className="fill-rose-600 dark:fill-rose-400 text-[14px] font-semibold"
          >
            Estos tres lados no cierran un triángulo
          </text>
          <text
            x={viewW / 2}
            y={viewH / 2 + 16}
            textAnchor="middle"
            className="fill-stone-500 dark:fill-slate-400 text-[12px]"
          >
            La suma de dos lados cualesquiera debe superar siempre al tercero.
          </text>
        </svg>
      );
    }

    const { pA, pB, pC } = layoutTriangleSVG(sol.a, sol.b, sol.c, sol.A, viewW, viewH, 74, 50, 52);
    const arcA = describeAngleArc(pA, pB, pC, 30);
    const arcB = describeAngleArc(pB, pC, pA, 24);
    const arcC = describeAngleArc(pC, pA, pB, 24);

    const lblA = edgeLabelPos(pB, pC, pA, 20);
    const lblB = edgeLabelPos(pA, pC, pB, 18);
    const lblC = edgeLabelPos(pA, pB, pC, 20);

    return (
      <svg
        viewBox={`0 0 ${viewW} ${viewH}`}
        className="w-full h-auto max-h-[300px] select-none"
        role="img"
        aria-label="Triángulo interactivo del teorema del coseno"
      >
        <defs>
          <pattern id="grid-cos" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              className="stroke-stone-100 dark:stroke-slate-800/70"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width={viewW} height={viewH} rx="8" fill="url(#grid-cos)" />

        <polygon
          points={`${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}`}
          className="fill-[#1c2b8c]/[0.07] dark:fill-[#7c94ff]/[0.14]"
        />

        {/* Angle arcs */}
        <path
          d={arcA.path}
          fill="none"
          className={
            isAngAGiven
              ? 'stroke-[#1c2b8c] dark:stroke-[#9cb0ff]'
              : showData
              ? 'stroke-emerald-600 dark:stroke-emerald-400'
              : 'stroke-amber-600 dark:stroke-amber-400'
          }
          strokeWidth="2.4"
        />
        <path
          d={arcB.path}
          fill="none"
          className={showData ? 'stroke-emerald-600/80 dark:stroke-emerald-400/80' : 'stroke-amber-600/70 dark:stroke-amber-400/70'}
          strokeWidth="1.5"
        />
        <path
          d={arcC.path}
          fill="none"
          className={showData ? 'stroke-emerald-600/80 dark:stroke-emerald-400/80' : 'stroke-amber-600/70 dark:stroke-amber-400/70'}
          strokeWidth="1.5"
        />

        {/* Edges */}
        <line
          x1={pB.x}
          y1={pB.y}
          x2={pC.x}
          y2={pC.y}
          className="stroke-[#1c2b8c] dark:stroke-[#7c94ff]"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line
          x1={pA.x}
          y1={pA.y}
          x2={pC.x}
          y2={pC.y}
          className="stroke-stone-800 dark:stroke-slate-200"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <line
          x1={pA.x}
          y1={pA.y}
          x2={pB.x}
          y2={pB.y}
          className="stroke-stone-800 dark:stroke-slate-200"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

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

        {/* Side labels */}
        <text x={lblA.x} y={lblA.y} textAnchor="middle" className={`font-mono-math text-[12.5px] ${valClass(isAGiven)}`}>
          {isAGiven ? `a = ${fmtClean(sol.a)}` : showData ? `a = ${fmtEs(sol.a, 2)}` : 'a'}
        </text>
        <text x={lblB.x} y={lblB.y} textAnchor="middle" className={`font-mono-math text-[12px] ${valClass(isBGiven)}`}>
          b = {fmtClean(sol.b)}
        </text>
        <text x={lblC.x} y={lblC.y} textAnchor="middle" className={`font-mono-math text-[12px] ${valClass(isCGiven)}`}>
          c = {fmtClean(sol.c)}
        </text>

        {/* Angle values */}
        <text
          x={arcA.labelPos.x}
          y={arcA.labelPos.y + 3}
          textAnchor="middle"
          className={`font-mono-math text-[11.5px] ${valClass(isAngAGiven)}`}
        >
          {isAngAGiven ? `${fmtClean(sol.A)}°` : showData ? `${fmtEs(sol.A, 1)}°` : 'A'}
        </text>
        <text
          x={arcB.labelPos.x}
          y={arcB.labelPos.y + 3}
          textAnchor="middle"
          className={`font-mono-math text-[10.5px] ${valClass(false)}`}
        >
          {showData ? `${fmtEs(sol.B, 1)}°` : 'B'}
        </text>
        <text
          x={arcC.labelPos.x}
          y={arcC.labelPos.y + 4}
          textAnchor="middle"
          className={`font-mono-math text-[10.5px] ${valClass(false)}`}
        >
          {showData ? `${fmtEs(sol.C, 1)}°` : 'C'}
        </text>
      </svg>
    );
  };

  return (
    <div className="rounded-2xl border p-5 sm:p-8 lab-shell transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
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
            {renderSvg()}
            <div className="mt-3 pt-3 border-t border-stone-100 dark:border-slate-800 text-center text-sm text-stone-700 dark:text-slate-200">
              <MathTex tex={liveTex} display />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
              <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                Ángulos B y C
              </div>
              <div className={`mt-1 font-mono-math text-xs sm:text-sm font-semibold ${showData ? 'text-emerald-700 dark:text-emerald-400' : 'text-stone-400 dark:text-slate-600'}`}>
                {showData && sol ? `${fmtEs(sol.B, 1)}° · ${fmtEs(sol.C, 1)}°` : '—'}
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
              <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                {mode === 'lal' ? 'Lado a hallado' : 'Ángulo A hallado'}
              </div>
              <div className={`mt-1 font-mono-math text-xs sm:text-sm font-semibold ${showData ? 'text-emerald-700 dark:text-emerald-400' : 'text-stone-400 dark:text-slate-600'}`}>
                {showData && sol
                  ? mode === 'lal'
                    ? `a = ${fmtEs(sol.a, 2)} u`
                    : `A = ${fmtEs(sol.A, 1)}°`
                  : '—'}
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
              <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                Área del triángulo
              </div>
              <div className={`mt-1 font-mono-math text-xs sm:text-sm font-semibold ${showData ? 'text-emerald-700 dark:text-emerald-400' : 'text-stone-400 dark:text-slate-600'}`}>
                {showData && sol ? `${fmtEs(sol.area, 2)} u²` : '—'}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border p-5 sm:p-6 lab-controls space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
              Parámetros del coseno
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
              onClick={() => handleModeChange('lal')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'lal'
                  ? 'bg-[#1c2b8c] text-white shadow-sm'
                  : 'text-stone-700 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              Caso LAL (b, c, A)
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('lll')}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'lll'
                  ? 'bg-[#1c2b8c] text-white shadow-sm'
                  : 'text-stone-700 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              Caso LLL (a, b, c)
            </button>
          </div>

          {mode === 'lal' ? (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Lado b</span>
                  <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">
                    {fmtClean(bVal)} u
                  </span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={18}
                  step={0.5}
                  value={bVal}
                  onChange={(e) => setBVal(Number(e.target.value))}
                  className="w-full math-slider"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Lado c</span>
                  <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">
                    {fmtClean(cVal)} u
                  </span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={18}
                  step={0.5}
                  value={cVal}
                  onChange={(e) => setCVal(Number(e.target.value))}
                  className="w-full math-slider"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Ángulo comprendido A</span>
                  <span className="font-mono-math font-semibold text-amber-700 dark:text-amber-300">
                    {angleA}°
                  </span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={150}
                  step={1}
                  value={angleA}
                  onChange={(e) => setAngleA(Number(e.target.value))}
                  className="w-full math-slider"
                />
              </label>
            </div>
          ) : (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Lado a (opuesto a A)</span>
                  <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">
                    {fmtClean(sA)} u
                  </span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={22}
                  step={0.5}
                  value={sA}
                  onChange={(e) => setSA(Number(e.target.value))}
                  className="w-full math-slider"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Lado b</span>
                  <span className="font-mono-math font-semibold text-stone-800 dark:text-slate-200">
                    {fmtClean(sB)} u
                  </span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={18}
                  step={0.5}
                  value={sB}
                  onChange={(e) => setSB(Number(e.target.value))}
                  className="w-full math-slider"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Lado c</span>
                  <span className="font-mono-math font-semibold text-stone-800 dark:text-slate-200">
                    {fmtClean(sC)} u
                  </span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={18}
                  step={0.5}
                  value={sC}
                  onChange={(e) => setSC(Number(e.target.value))}
                  className="w-full math-slider"
                />
              </label>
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
            {showData || mode === 'lal' ? (
              <>
                Estado actual: <span className="font-semibold text-stone-800 dark:text-slate-200">{angleType}</span>.
                Pulsa <span className="font-semibold">Ver datos</span> para mostrar u ocultar todos los elementos calculados.
              </>
            ) : (
              <>
                Ajusta los tres lados y pulsa <span className="font-semibold">Ver datos</span> para descubrir los tres ángulos y el área.
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
