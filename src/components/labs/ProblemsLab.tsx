import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { cosD, fmtEs, sinD } from '../../math/triangleMath';
import { MathTex } from '../MathTex';

type ScenarioId = 'faros' | 'lago' | 'torre-inclinada';

export function ProblemsLab() {
  const [scenario, setScenario] = useState<ScenarioId>('faros');

  // Scenario 1: Triangulación de barco desde dos faros (Teorema del seno)
  const [faroDist, setFaroDist] = useState(10); // km
  const [faroAngA, setFaroAngA] = useState(52);
  const [faroAngB, setFaroAngB] = useState(64);

  // Scenario 2: Distancia entre dos embarcaderos en un lago (Teorema del coseno)
  const [lagoB, setLagoB] = useState(150);
  const [lagoC, setLagoC] = useState(210);
  const [lagoAng, setLagoAng] = useState(66);

  // Scenario 3: Torre inclinada
  const [torreDist, setTorreDist] = useState(40);
  const [torreElev, setTorreElev] = useState(42);
  const [torreLean, setTorreLean] = useState(8);

  const handleReset = () => {
    setFaroDist(10);
    setFaroAngA(52);
    setFaroAngB(64);
    setLagoB(150);
    setLagoC(210);
    setLagoAng(66);
    setTorreDist(40);
    setTorreElev(42);
    setTorreLean(8);
  };

  const viewW = 480;
  const viewH = 290;

  // Computations per scenario
  const faroAngC = 180 - faroAngA - faroAngB;
  const distBarcoA = (faroDist * sinD(faroAngB)) / sinD(faroAngC);
  const distBarcoB = (faroDist * sinD(faroAngA)) / sinD(faroAngC);
  const distCosta = distBarcoA * sinD(faroAngA);

  const lagoAB = Math.sqrt(lagoB ** 2 + lagoC ** 2 - 2 * lagoB * lagoC * cosD(lagoAng));
  const lagoArea = 0.5 * lagoB * lagoC * sinD(lagoAng);

  const baseAngle = 90 + torreLean;
  const topAngle = Math.max(5, 180 - torreElev - baseAngle);
  const torreLen = (torreDist * sinD(torreElev)) / sinD(topAngle);
  const torreVerticalH = torreLen * cosD(torreLean);

  const renderFarosSvg = () => {
    const pA = { x: 80, y: 230 };
    const pB = { x: 400, y: 230 };
    const pxSpan = pB.x - pA.x;
    const scale = pxSpan / faroDist;
    const bx = pA.x + distBarcoA * cosD(faroAngA) * scale;
    const by = Math.max(42, pA.y - distBarcoA * sinD(faroAngA) * scale);
    const pShip = { x: Math.min(430, Math.max(50, bx)), y: by };

    return (
      <svg viewBox={`0 0 ${viewW} ${viewH}`} className="w-full h-auto max-h-[290px] select-none" role="img" aria-label="Triangulación de un barco desde dos faros">
        {/* Sea tint */}
        <rect x="0" y="0" width={viewW} height="230" rx="8" className="fill-sky-50/70 dark:fill-sky-950/25" />
        {/* Coast strip */}
        <rect x="0" y="230" width={viewW} height="60" rx="0" className="fill-stone-100 dark:fill-slate-800/70" />
        <line x1="0" y1="230" x2={viewW} y2="230" className="stroke-stone-300 dark:stroke-slate-700" strokeWidth="2" />

        {/* Perpendicular distance to coast */}
        <line
          x1={pShip.x}
          y1={pShip.y}
          x2={pShip.x}
          y2={230}
          className="stroke-sky-600/50 dark:stroke-sky-400/50"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        {/* Sight triangle */}
        <polygon
          points={`${pA.x},${pA.y} ${pB.x},${pB.y} ${pShip.x},${pShip.y}`}
          className="fill-[#1c2b8c]/[0.08] dark:fill-[#7c94ff]/[0.16]"
        />
        <line x1={pA.x} y1={pA.y} x2={pShip.x} y2={pShip.y} className="stroke-[#1c2b8c] dark:stroke-[#7c94ff]" strokeWidth="2.4" />
        <line x1={pB.x} y1={pB.y} x2={pShip.x} y2={pShip.y} className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.4" />
        <line x1={pA.x} y1={pA.y} x2={pB.x} y2={pB.y} className="stroke-stone-700 dark:stroke-slate-300" strokeWidth="2.2" />

        {/* Lighthouses */}
        {[
          { p: pA, label: `Faro A (${faroAngA}°)` },
          { p: pB, label: `Faro B (${faroAngB}°)` },
        ].map((f) => (
          <g key={f.label}>
            <circle cx={f.p.x} cy={f.p.y} r="6" className="fill-[#1c2b8c] dark:fill-[#9cb0ff] stroke-white dark:stroke-slate-900" strokeWidth="2" />
            <text x={f.p.x} y={f.p.y + 22} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[11.5px] font-semibold">
              {f.label}
            </text>
          </g>
        ))}

        {/* Ship marker */}
        <g transform={`translate(${pShip.x}, ${pShip.y})`}>
          <path d="M -12 2 L 12 2 L 8 9 L -8 9 Z" className="fill-[#1c2b8c] dark:fill-[#9cb0ff]" />
          <path d="M 0 2 L 0 -10 L 9 0 Z" className="fill-amber-500" />
          <text x="0" y="-15" textAnchor="middle" className="fill-stone-900 dark:fill-slate-100 font-mono-math text-[11px] font-bold">
            Barco ({faroAngC}°)
          </text>
        </g>

        {/* Labels */}
        <text x={(pA.x + pB.x) / 2} y={248} textAnchor="middle" className="fill-stone-700 dark:fill-slate-300 font-mono-math text-[12px] font-semibold">
          {faroDist} km
        </text>
        <text x={(pA.x + pShip.x) / 2 - 14} y={(pA.y + pShip.y) / 2} textAnchor="end" className="fill-[#1c2b8c] dark:fill-[#9cb0ff] font-mono-math text-[11.5px] font-semibold">
          {fmtEs(distBarcoA, 2)} km
        </text>
        <text x={(pB.x + pShip.x) / 2 + 14} y={(pB.y + pShip.y) / 2} textAnchor="start" className="fill-amber-700 dark:fill-amber-300 font-mono-math text-[11.5px] font-semibold">
          {fmtEs(distBarcoB, 2)} km
        </text>
      </svg>
    );
  };

  const renderLagoSvg = () => {
    const pO = { x: 240, y: 246 };
    const maxL = Math.max(lagoB, lagoC, 220);
    const scale = 175 / maxL;
    const half = (lagoAng / 2) * (Math.PI / 180);
    const pA = { x: pO.x - lagoB * scale * Math.sin(half), y: pO.y - lagoB * scale * Math.cos(half) };
    const pB = { x: pO.x + lagoC * scale * Math.sin(half), y: pO.y - lagoC * scale * Math.cos(half) };

    return (
      <svg viewBox={`0 0 ${viewW} ${viewH}`} className="w-full h-auto max-h-[290px] select-none" role="img" aria-label="Distancia entre embarcaderos de un lago">
        <rect width={viewW} height={viewH} rx="8" className="fill-stone-50/70 dark:fill-slate-900" />
        {/* Stylized lake blob between A and B */}
        <ellipse
          cx={(pA.x + pB.x) / 2}
          cy={(pA.y + pB.y) / 2 + 6}
          rx={Math.max(44, Math.hypot(pB.x - pA.x, pB.y - pA.y) * 0.44)}
          ry={38}
          className="fill-sky-200/60 dark:fill-sky-900/40 stroke-sky-400/50 dark:stroke-sky-700/60"
          strokeWidth="1.5"
        />

        <polygon
          points={`${pO.x},${pO.y} ${pA.x},${pA.y} ${pB.x},${pB.y}`}
          className="fill-[#1c2b8c]/[0.06] dark:fill-[#7c94ff]/[0.12]"
        />

        <line x1={pO.x} y1={pO.y} x2={pA.x} y2={pA.y} className="stroke-stone-700 dark:stroke-slate-300" strokeWidth="2.3" />
        <line x1={pO.x} y1={pO.y} x2={pB.x} y2={pB.y} className="stroke-stone-700 dark:stroke-slate-300" strokeWidth="2.3" />
        <line x1={pA.x} y1={pA.y} x2={pB.x} y2={pB.y} className="stroke-[#1c2b8c] dark:stroke-[#7c94ff]" strokeWidth="3" strokeDasharray="6 3" />

        {[
          { p: pO, l: `Mirador O (${lagoAng}°)`, dy: 20 },
          { p: pA, l: 'Embarcadero A', dy: -14 },
          { p: pB, l: 'Embarcadero B', dy: -14 },
        ].map((pt) => (
          <g key={pt.l}>
            <circle cx={pt.p.x} cy={pt.p.y} r="5" className="fill-[#1c2b8c] dark:fill-[#9cb0ff] stroke-white dark:stroke-slate-900" strokeWidth="2" />
            <text x={pt.p.x} y={pt.p.y + pt.dy} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[11.5px] font-semibold">
              {pt.l}
            </text>
          </g>
        ))}

        <text x={(pO.x + pA.x) / 2 - 14} y={(pO.y + pA.y) / 2 + 8} textAnchor="end" className="fill-stone-700 dark:fill-slate-300 font-mono-math text-[11.5px] font-medium">
          {lagoB} m
        </text>
        <text x={(pO.x + pB.x) / 2 + 14} y={(pO.y + pB.y) / 2 + 8} textAnchor="start" className="fill-stone-700 dark:fill-slate-300 font-mono-math text-[11.5px] font-medium">
          {lagoC} m
        </text>
        <text x={(pA.x + pB.x) / 2} y={(pA.y + pB.y) / 2 - 10} textAnchor="middle" className="fill-[#1c2b8c] dark:fill-[#9cb0ff] font-mono-math text-[13px] font-bold">
          AB = {fmtEs(lagoAB, 2)} m
        </text>
      </svg>
    );
  };

  const renderTorreSvg = () => {
    const groundY = 236;
    const pObs = { x: 86, y: groundY };
    const pBase = { x: 300, y: groundY };
    const scale = (pBase.x - pObs.x) / torreDist;
    const leanRad = (torreLean * Math.PI) / 180;
    const drawnLen = Math.min(185, torreLen * scale);
    const pTop = {
      x: pBase.x + drawnLen * Math.sin(leanRad),
      y: pBase.y - drawnLen * Math.cos(leanRad),
    };

    return (
      <svg viewBox={`0 0 ${viewW} ${viewH}`} className="w-full h-auto max-h-[290px] select-none" role="img" aria-label="Longitud de una torre inclinada">
        <rect width={viewW} height={viewH} rx="8" className="fill-stone-50/70 dark:fill-slate-900" />
        <line x1="20" y1={groundY} x2={viewW - 20} y2={groundY} className="stroke-stone-400 dark:stroke-slate-600" strokeWidth="2" />

        {/* Vertical plumb reference */}
        <line x1={pBase.x} y1={pBase.y} x2={pBase.x} y2={pTop.y - 16} className="stroke-stone-400 dark:stroke-slate-600" strokeWidth="1.4" strokeDasharray="4 4" />

        {/* Triangle fill */}
        <polygon points={`${pObs.x},${pObs.y} ${pBase.x},${pBase.y} ${pTop.x},${pTop.y}`} className="fill-[#1c2b8c]/[0.07] dark:fill-[#7c94ff]/[0.14]" />

        {/* Sight line */}
        <line x1={pObs.x} y1={pObs.y} x2={pTop.x} y2={pTop.y} className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.3" strokeDasharray="6 3" />

        {/* Inclined tower beam */}
        <line x1={pBase.x} y1={pBase.y} x2={pTop.x} y2={pTop.y} className="stroke-[#1c2b8c] dark:stroke-[#7c94ff]" strokeWidth="9" strokeLinecap="round" />

        <circle cx={pObs.x} cy={pObs.y} r="5" className="fill-amber-600 dark:fill-amber-400 stroke-white dark:stroke-slate-900" strokeWidth="2" />
        <text x={pObs.x} y={groundY + 20} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[11.5px] font-semibold">
          Observador ({torreElev}°)
        </text>
        <text x={(pObs.x + pBase.x) / 2} y={groundY + 18} textAnchor="middle" className="fill-stone-700 dark:fill-slate-300 font-mono-math text-[12px] font-semibold">
          {torreDist} m
        </text>
        <text x={pBase.x} y={groundY + 20} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 font-mono-math text-[11.5px] font-semibold">
          {baseAngle}°
        </text>
        <text x={pTop.x + 14} y={(pBase.y + pTop.y) / 2} textAnchor="start" className="fill-[#1c2b8c] dark:fill-[#9cb0ff] font-mono-math text-[12.5px] font-bold">
          L = {fmtEs(torreLen, 2)} m
        </text>
        <text x={pBase.x + 4} y={pTop.y - 6} textAnchor="start" className="fill-stone-500 dark:fill-slate-400 font-mono-math text-[11px]">
          Inclinación {torreLean}°
        </text>
      </svg>
    );
  };

  const liveTex =
    scenario === 'faros'
      ? `d_A = \\dfrac{${faroDist} \\cdot \\operatorname{sen} ${faroAngB}^\\circ}{\\operatorname{sen} ${faroAngC}^\\circ} = ${fmtEs(distBarcoA, 2)}\\text{ km}`
      : scenario === 'lago'
      ? `AB = \\sqrt{${lagoB}^2 + ${lagoC}^2 - 2\\cdot${lagoB}\\cdot${lagoC}\\cos ${lagoAng}^\\circ} = ${fmtEs(lagoAB, 2)}\\text{ m}`
      : `L = \\dfrac{${torreDist} \\cdot \\operatorname{sen} ${torreElev}^\\circ}{\\operatorname{sen} ${topAngle}^\\circ} = ${fmtEs(torreLen, 2)}\\text{ m}`;

  return (
    <div className="rounded-2xl border p-5 sm:p-8 lab-shell transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 p-4 sm:p-6 shadow-sm transition-colors duration-300">
            {scenario === 'faros' && renderFarosSvg()}
            {scenario === 'lago' && renderLagoSvg()}
            {scenario === 'torre-inclinada' && renderTorreSvg()}
            <div className="mt-3 pt-3 border-t border-stone-100 dark:border-slate-800 text-center text-sm text-stone-700 dark:text-slate-200">
              <MathTex tex={liveTex} display />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {scenario === 'faros' && (
              <>
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
                  <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">Faro A → Barco</div>
                  <div className="mt-1 font-mono-math text-sm font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">{fmtEs(distBarcoA, 2)} km</div>
                </div>
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
                  <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">Faro B → Barco</div>
                  <div className="mt-1 font-mono-math text-sm font-semibold text-stone-900 dark:text-slate-100">{fmtEs(distBarcoB, 2)} km</div>
                </div>
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
                  <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">Distancia a costa</div>
                  <div className="mt-1 font-mono-math text-sm font-semibold text-stone-900 dark:text-slate-100">{fmtEs(distCosta, 2)} km</div>
                </div>
              </>
            )}
            {scenario === 'lago' && (
              <>
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
                  <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">Distancia AB</div>
                  <div className="mt-1 font-mono-math text-sm font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">{fmtEs(lagoAB, 2)} m</div>
                </div>
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
                  <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">Herramienta</div>
                  <div className="mt-1 text-xs sm:text-sm font-semibold text-stone-900 dark:text-slate-100">T. del coseno</div>
                </div>
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
                  <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">Área triangular</div>
                  <div className="mt-1 font-mono-math text-xs sm:text-sm font-semibold text-stone-900 dark:text-slate-100">{fmtEs(lagoArea, 0)} m²</div>
                </div>
              </>
            )}
            {scenario === 'torre-inclinada' && (
              <>
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
                  <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">Longitud real L</div>
                  <div className="mt-1 font-mono-math text-sm font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">{fmtEs(torreLen, 2)} m</div>
                </div>
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
                  <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">Altura vertical</div>
                  <div className="mt-1 font-mono-math text-sm font-semibold text-stone-900 dark:text-slate-100">{fmtEs(torreVerticalH, 2)} m</div>
                </div>
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200/80 dark:border-slate-800 px-3.5 py-3 shadow-sm">
                  <div className="text-[11px] font-medium text-stone-500 dark:text-slate-400">Ángulo cúspide</div>
                  <div className="mt-1 font-mono-math text-sm font-semibold text-stone-900 dark:text-slate-100">{topAngle}°</div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border p-5 sm:p-6 lab-controls space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
              Modelos reales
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

          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-stone-200/60 dark:bg-slate-800/80">
            {(
              [
                { id: 'faros', label: 'Dos faros' },
                { id: 'lago', label: 'Lago' },
                { id: 'torre-inclinada', label: 'Torre' },
              ] as const
            ).map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScenario(sc.id)}
                className={`px-2 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  scenario === sc.id
                    ? 'bg-[#1c2b8c] text-white shadow-sm'
                    : 'text-stone-700 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>

          {scenario === 'faros' && (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Distancia entre faros</span>
                  <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">{faroDist} km</span>
                </div>
                <input type="range" min={4} max={24} step={1} value={faroDist} onChange={(e) => setFaroDist(Number(e.target.value))} className="w-full math-slider" />
              </label>
              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Ángulo desde Faro A</span>
                  <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">{faroAngA}°</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={80}
                  step={1}
                  value={faroAngA}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setFaroAngA(v);
                    if (v + faroAngB > 155) setFaroAngB(155 - v);
                  }}
                  className="w-full math-slider"
                />
              </label>
              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Ángulo desde Faro B</span>
                  <span className="font-mono-math font-semibold text-amber-700 dark:text-amber-300">{faroAngB}°</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={80}
                  step={1}
                  value={faroAngB}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setFaroAngB(v);
                    if (faroAngA + v > 155) setFaroAngA(155 - v);
                  }}
                  className="w-full math-slider"
                />
              </label>
            </div>
          )}

          {scenario === 'lago' && (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Distancia OA</span>
                  <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">{lagoB} m</span>
                </div>
                <input type="range" min={80} max={260} step={5} value={lagoB} onChange={(e) => setLagoB(Number(e.target.value))} className="w-full math-slider" />
              </label>
              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Distancia OB</span>
                  <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">{lagoC} m</span>
                </div>
                <input type="range" min={80} max={260} step={5} value={lagoC} onChange={(e) => setLagoC(Number(e.target.value))} className="w-full math-slider" />
              </label>
              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Ángulo entre visuales</span>
                  <span className="font-mono-math font-semibold text-amber-700 dark:text-amber-300">{lagoAng}°</span>
                </div>
                <input type="range" min={25} max={130} step={1} value={lagoAng} onChange={(e) => setLagoAng(Number(e.target.value))} className="w-full math-slider" />
              </label>
            </div>
          )}

          {scenario === 'torre-inclinada' && (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Distancia a la base</span>
                  <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">{torreDist} m</span>
                </div>
                <input type="range" min={20} max={80} step={2} value={torreDist} onChange={(e) => setTorreDist(Number(e.target.value))} className="w-full math-slider" />
              </label>
              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Ángulo de elevación</span>
                  <span className="font-mono-math font-semibold text-amber-700 dark:text-amber-300">{torreElev}°</span>
                </div>
                <input type="range" min={25} max={62} step={1} value={torreElev} onChange={(e) => setTorreElev(Number(e.target.value))} className="w-full math-slider" />
              </label>
              <label className="block space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-stone-700 dark:text-slate-200">Inclinación respecto vertical</span>
                  <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">{torreLean}°</span>
                </div>
                <input type="range" min={1} max={18} step={1} value={torreLean} onChange={(e) => setTorreLean(Number(e.target.value))} className="w-full math-slider" />
              </label>
            </div>
          )}

          <p className="text-xs leading-relaxed text-stone-600 dark:text-slate-400 pt-2 border-t border-stone-200/70 dark:border-slate-700/70">
            Cambia de escenario para observar cómo el mismo problema topográfico selecciona el teorema del seno o del coseno según los datos medidos en campo.
          </p>
        </div>
      </div>
    </div>
  );
}
