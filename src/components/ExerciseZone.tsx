import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  HelpCircle,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import {
  Difficulty,
  ExerciseDiagramSpec,
  SectionId,
  getExercisesForSection,
} from '../data/sectionsData';
import {
  edgeLabelPos,
  fmtEs,
  layoutTriangleSVG,
  parseUserNumber,
  tanD,
} from '../math/triangleMath';
import { MathTex } from './MathTex';

interface ExerciseZoneProps {
  sectionId: SectionId;
}

const DIFFICULTIES: { id: Difficulty; label: string }[] = [
  { id: 'basico', label: 'Básico' },
  { id: 'intermedio', label: 'Intermedio' },
  { id: 'avanzado', label: 'Avanzado' },
];

function ExerciseDiagram({ spec }: { spec: ExerciseDiagramSpec }) {
  const w = 300;
  const h = 190;

  if (spec.kind === 'right') {
    const pA = { x: 64, y: 150 };
    const pB = { x: 244, y: 150 };
    const pC = { x: 64, y: 38 };
    return (
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-auto max-h-[190px] select-none"
        role="img"
        aria-label="Esquema del triángulo rectángulo del ejercicio"
      >
        <polygon
          points={`${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}`}
          className="fill-[#1c2b8c]/[0.07] dark:fill-[#7c94ff]/[0.14]"
        />
        <path
          d={`M ${pA.x} ${pA.y - 12} L ${pA.x + 12} ${pA.y - 12} L ${pA.x + 12} ${pA.y}`}
          fill="none"
          className="stroke-[#1c2b8c] dark:stroke-[#9cb0ff]"
          strokeWidth="1.5"
        />
        <line
          x1={pA.x}
          y1={pA.y}
          x2={pB.x}
          y2={pB.y}
          className={spec.unknownKey === 'c' ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-stone-700 dark:stroke-slate-300'}
          strokeWidth={spec.unknownKey === 'c' ? 2.6 : 2}
        />
        <line
          x1={pA.x}
          y1={pA.y}
          x2={pC.x}
          y2={pC.y}
          className={spec.unknownKey === 'b' ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-stone-700 dark:stroke-slate-300'}
          strokeWidth={spec.unknownKey === 'b' ? 2.6 : 2}
        />
        <line
          x1={pB.x}
          y1={pB.y}
          x2={pC.x}
          y2={pC.y}
          className={spec.unknownKey === 'a' ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-[#1c2b8c] dark:stroke-[#7c94ff]'}
          strokeWidth={spec.unknownKey === 'a' ? 2.8 : 2.2}
        />

        <text x={pA.x - 10} y={pA.y + 12} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[11px] font-bold">A</text>
        <text x={pB.x + 10} y={pB.y + 12} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[11px] font-bold">B</text>
        <text x={pC.x - 10} y={pC.y - 6} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[11px] font-bold">C</text>

        <text x={pA.x - 10} y={(pA.y + pC.y) / 2 + 4} textAnchor="end" className="fill-stone-800 dark:fill-slate-200 font-mono-math text-[11px] font-semibold">
          {spec.bLabel}
        </text>
        <text x={(pA.x + pB.x) / 2} y={pA.y + 18} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 font-mono-math text-[11px] font-semibold">
          {spec.cLabel}
        </text>
        <text x={(pB.x + pC.x) / 2 + 12} y={(pB.y + pC.y) / 2 - 8} textAnchor="start" className="fill-[#1c2b8c] dark:fill-[#9cb0ff] font-mono-math text-[11px] font-semibold">
          {spec.aLabel}
        </text>

        {spec.angleBLabel && (
          <text x={pB.x - 24} y={pB.y - 8} textAnchor="end" className="fill-amber-700 dark:fill-amber-300 font-mono-math text-[10.5px] font-semibold">
            {spec.angleBLabel}
          </text>
        )}
        {spec.angleCLabel && (
          <text x={pC.x + 14} y={pC.y + 24} textAnchor="start" className="fill-emerald-700 dark:fill-emerald-300 font-mono-math text-[10.5px] font-semibold">
            {spec.angleCLabel}
          </text>
        )}
      </svg>
    );
  }

  if (spec.kind === 'oblique') {
    const { pA, pB, pC } = layoutTriangleSVG(spec.a, spec.b, spec.c, spec.A, w, h, 46, 30, 34);
    const lblA = edgeLabelPos(pB, pC, pA, 15);
    const lblB = edgeLabelPos(pA, pC, pB, 15);
    const lblC = edgeLabelPos(pA, pB, pC, 16);
    return (
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-auto max-h-[190px] select-none"
        role="img"
        aria-label="Esquema del triángulo del ejercicio"
      >
        <polygon
          points={`${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}`}
          className="fill-[#1c2b8c]/[0.07] dark:fill-[#7c94ff]/[0.14]"
        />
        <line
          x1={pB.x}
          y1={pB.y}
          x2={pC.x}
          y2={pC.y}
          className={spec.highlightSide === 'a' ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-[#1c2b8c] dark:stroke-[#7c94ff]'}
          strokeWidth={spec.highlightSide === 'a' ? 2.6 : 2}
        />
        <line
          x1={pA.x}
          y1={pA.y}
          x2={pC.x}
          y2={pC.y}
          className={spec.highlightSide === 'b' ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-stone-700 dark:stroke-slate-300'}
          strokeWidth={spec.highlightSide === 'b' ? 2.6 : 2}
        />
        <line
          x1={pA.x}
          y1={pA.y}
          x2={pB.x}
          y2={pB.y}
          className={spec.highlightSide === 'c' ? 'stroke-amber-600 dark:stroke-amber-400' : 'stroke-stone-700 dark:stroke-slate-300'}
          strokeWidth={spec.highlightSide === 'c' ? 2.6 : 2}
        />

        <circle cx={pA.x} cy={pA.y} r="3.5" className="fill-[#1c2b8c] dark:fill-[#9cb0ff]" />
        <circle cx={pB.x} cy={pB.y} r="3.5" className="fill-[#1c2b8c] dark:fill-[#9cb0ff]" />
        <circle cx={pC.x} cy={pC.y} r="3.5" className="fill-[#1c2b8c] dark:fill-[#9cb0ff]" />

        <text x={pA.x - 10} y={pA.y + 12} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[10.5px] font-bold">A</text>
        <text x={pB.x + 10} y={pB.y + 12} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[10.5px] font-bold">B</text>
        <text x={pC.x} y={pC.y - 9} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 text-[10.5px] font-bold">C</text>

        <text x={lblA.x} y={lblA.y} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 font-mono-math text-[10.5px] font-semibold">{spec.aLabel}</text>
        <text x={lblB.x} y={lblB.y} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 font-mono-math text-[10.5px] font-semibold">{spec.bLabel}</text>
        <text x={lblC.x} y={lblC.y} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 font-mono-math text-[10.5px] font-semibold">{spec.cLabel}</text>

        {spec.ALabel && (
          <text x={pA.x + 18} y={pA.y - 6} className="fill-amber-700 dark:fill-amber-300 font-mono-math text-[10px] font-semibold">
            {spec.ALabel}
          </text>
        )}
        {spec.BLabel && (
          <text x={pB.x - 18} y={pB.y - 6} textAnchor="end" className="fill-emerald-700 dark:fill-emerald-300 font-mono-math text-[10px] font-semibold">
            {spec.BLabel}
          </text>
        )}
        {spec.CLabel && (
          <text x={pC.x} y={pC.y + 18} textAnchor="middle" className="fill-[#1c2b8c] dark:fill-[#9cb0ff] font-mono-math text-[10px] font-semibold">
            {spec.CLabel}
          </text>
        )}
      </svg>
    );
  }

  // Double tangent mini diagram
  const gY = 148;
  const tA = tanD(spec.alphaDeg);
  const tB = tanD(spec.betaDeg);
  const topY = 34;
  let pA: { x: number; y: number };
  let pB: { x: number; y: number };
  let pBase: { x: number; y: number };

  if (spec.mode === 'same') {
    pA = { x: 36, y: gY };
    pBase = { x: 252, y: gY };
    const ratio = tA / Math.max(tB, tA + 0.1);
    pB = { x: pBase.x - (pBase.x - pA.x) * ratio, y: gY };
  } else {
    pA = { x: 36, y: gY };
    pB = { x: 264, y: gY };
    const frac = (1 / tA) / (1 / tA + 1 / tB);
    pBase = { x: pA.x + (pB.x - pA.x) * frac, y: gY };
  }
  const pTop = { x: pBase.x, y: topY };

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="w-full h-auto max-h-[190px] select-none"
      role="img"
      aria-label="Esquema del método de la doble tangente"
    >
      <line x1="16" y1={gY} x2={w - 16} y2={gY} className="stroke-stone-400 dark:stroke-slate-600" strokeWidth="1.6" />
      <polygon points={`${pA.x},${pA.y} ${pBase.x},${pBase.y} ${pTop.x},${pTop.y}`} className="fill-[#1c2b8c]/[0.07] dark:fill-[#7c94ff]/[0.14]" />
      <line x1={pBase.x} y1={pBase.y} x2={pTop.x} y2={pTop.y} className="stroke-[#1c2b8c] dark:stroke-[#9cb0ff]" strokeWidth="3.5" strokeLinecap="round" />
      <line x1={pA.x} y1={pA.y} x2={pTop.x} y2={pTop.y} className="stroke-[#1c2b8c] dark:stroke-[#7c94ff]" strokeWidth="1.9" />
      <line x1={pB.x} y1={pB.y} x2={pTop.x} y2={pTop.y} className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.9" />

      <circle cx={pA.x} cy={pA.y} r="3.5" className="fill-[#1c2b8c] dark:fill-[#9cb0ff]" />
      <circle cx={pB.x} cy={pB.y} r="3.5" className="fill-amber-600 dark:fill-amber-400" />

      <text x={pA.x + 14} y={gY - 6} className="fill-[#1c2b8c] dark:fill-[#9cb0ff] font-mono-math text-[10px] font-semibold">
        {spec.alphaLabel}
      </text>
      <text
        x={spec.mode === 'same' ? pB.x + 14 : pB.x - 14}
        y={gY - 6}
        textAnchor={spec.mode === 'same' ? 'start' : 'end'}
        className="fill-amber-700 dark:fill-amber-300 font-mono-math text-[10px] font-semibold"
      >
        {spec.betaLabel}
      </text>

      <text x={(pA.x + pB.x) / 2} y={gY + 20} textAnchor="middle" className="fill-stone-800 dark:fill-slate-200 font-mono-math text-[10.5px] font-semibold">
        d = {spec.dLabel}
      </text>
      <text x={pBase.x + 8} y={(pTop.y + gY) / 2 + 4} textAnchor="start" className="fill-[#1c2b8c] dark:fill-[#9cb0ff] font-mono-math text-[10.5px] font-bold">
        {spec.hLabel}
      </text>
      {spec.xLabel && spec.mode === 'same' && (
        <text x={(pB.x + pBase.x) / 2} y={gY + 13} textAnchor="middle" className="fill-stone-500 dark:fill-slate-400 font-mono-math text-[9.5px]">
          {spec.xLabel}
        </text>
      )}
    </svg>
  );
}

export function ExerciseZone({ sectionId }: ExerciseZoneProps) {
  const [difficulty, setDifficulty] = useState<Difficulty>('basico');
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [variant, setVariant] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect' | 'invalid'>('idle');
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [solvedIds, setSolvedIds] = useState<Set<string>>(() => new Set());

  // Reset exercise state when switching section
  useEffect(() => {
    setDifficulty('basico');
    setExerciseIndex(0);
    setVariant(0);
    setInputValue('');
    setStatus('idle');
    setShowHint(false);
    setShowSolution(false);
  }, [sectionId]);

  const exercises = useMemo(
    () => getExercisesForSection(sectionId, difficulty, variant),
    [sectionId, difficulty, variant]
  );

  const current = exercises[exerciseIndex] ?? exercises[0];

  const resetAttempt = () => {
    setInputValue('');
    setStatus('idle');
    setShowHint(false);
    setShowSolution(false);
  };

  const handleSelectDifficulty = (diff: Difficulty) => {
    setDifficulty(diff);
    setExerciseIndex(0);
    resetAttempt();
  };

  const handleSelectExercise = (idx: number) => {
    setExerciseIndex(idx);
    resetAttempt();
  };

  const handleNewVariant = () => {
    setVariant((prev) => (prev + 1) % 3);
    resetAttempt();
  };

  const handleNextExercise = () => {
    if (exerciseIndex < exercises.length - 1) {
      setExerciseIndex(exerciseIndex + 1);
      resetAttempt();
    } else if (difficulty === 'basico') {
      setDifficulty('intermedio');
      setExerciseIndex(0);
      resetAttempt();
    } else if (difficulty === 'intermedio') {
      setDifficulty('avanzado');
      setExerciseIndex(0);
      resetAttempt();
    } else {
      setVariant((prev) => (prev + 1) % 3);
      setExerciseIndex(0);
      resetAttempt();
    }
  };

  const handleCheck = (e: FormEvent) => {
    e.preventDefault();
    const parsed = parseUserNumber(inputValue);
    if (parsed === null) {
      setStatus('invalid');
      return;
    }

    const isOk = Math.abs(parsed - current.answer) <= current.tolerance;
    if (isOk) {
      setStatus('correct');
      setSolvedIds((prev) => {
        const next = new Set(prev);
        next.add(current.id);
        return next;
      });
    } else {
      setStatus('incorrect');
      setShowSolution(true);
    }
  };

  const solvedInLevel = exercises.filter((ex) => solvedIds.has(ex.id)).length;

  return (
    <section className="rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm transition-colors duration-300 space-y-6">
      {/* Cabecera de la zona de práctica */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-stone-200/80 dark:border-slate-800">
        <div>
          <p className="font-mono-math text-xs text-[#1c2b8c] dark:text-[#9cb0ff] font-medium">
            Práctica interactiva · Corrección inmediata
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-stone-900 dark:text-slate-100">
            Ejercicios graduados
          </h3>
        </div>

        {/* Selector de dificultad limpio */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Seleccionar nivel de dificultad"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-stone-100 dark:bg-slate-800"
          >
            {DIFFICULTIES.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => handleSelectDifficulty(d.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  difficulty === d.id
                    ? 'bg-[#1c2b8c] text-white shadow-sm'
                    : 'text-stone-600 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Selector de ejercicio + progreso en texto limpio (sin píldoras) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {exercises.map((ex, idx) => {
            const isSolved = solvedIds.has(ex.id);
            const isActive = idx === exerciseIndex;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => handleSelectExercise(idx)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1c2b8c]/[0.08] dark:bg-[#7c94ff]/20 border-[#1c2b8c]/40 dark:border-[#9cb0ff]/40 text-[#1c2b8c] dark:text-[#c7d4ff]'
                    : 'bg-transparent border-stone-200 dark:border-slate-700 text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-100'
                }`}
              >
                <span>Ejercicio {idx + 1}</span>
                {isSolved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 text-xs text-stone-500 dark:text-slate-400">
          <span className="font-mono-math">
            {solvedInLevel} / {exercises.length} resueltos en este nivel
          </span>
          <button
            type="button"
            onClick={handleNewVariant}
            className="inline-flex items-center gap-1.5 font-medium text-[#1c2b8c] dark:text-[#9cb0ff] hover:underline underline-offset-4 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Otros datos
          </button>
        </div>
      </div>

      {/* Cuerpo del ejercicio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Enunciado + formulario de respuesta */}
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-2">
            <h4 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
              {current.title}
            </h4>
            <p className="text-sm sm:text-[15px] leading-relaxed text-stone-700 dark:text-slate-200">
              {current.statement}
            </p>
            {current.statementTex && (
              <div className="pt-1">
                <MathTex tex={current.statementTex} display />
              </div>
            )}
          </div>

          <form onSubmit={handleCheck} className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-end gap-3">
              <label className="flex-1 block space-y-1.5">
                <span className="text-xs font-semibold text-stone-600 dark:text-slate-400">
                  {current.questionLabel} (redondea a 2 decimales, admite coma o punto)
                </span>
                <div className="relative flex items-center">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={inputValue}
                    onChange={(e) => {
                      setInputValue(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="Ej. 12,45"
                    className="w-full rounded-xl border border-stone-300 dark:border-slate-700 bg-[#faf7f2] dark:bg-slate-950 px-4 py-2.5 pr-14 font-mono-math text-base text-stone-900 dark:text-slate-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#1c2b8c] dark:focus:ring-[#7c94ff] transition-shadow"
                  />
                  <span className="absolute right-4 font-mono-math text-sm font-medium text-stone-500 dark:text-slate-400 select-none">
                    {current.unit}
                  </span>
                </div>
              </label>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#1c2b8c] hover:bg-[#15216e] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                Comprobar
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-slate-400 hover:text-[#1c2b8c] dark:hover:text-[#9cb0ff] transition-colors cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {showHint ? 'Ocultar pista' : 'Ver pista'}
              </button>

              {status !== 'idle' && (
                <button
                  type="button"
                  onClick={() => setShowSolution((s) => !s)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-slate-400 hover:text-[#1c2b8c] dark:hover:text-[#9cb0ff] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {showSolution ? 'Ocultar resolución' : 'Ver resolución paso a paso'}
                </button>
              )}

              <button
                type="button"
                onClick={handleNextExercise}
                className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#1c2b8c] dark:text-[#9cb0ff] hover:underline underline-offset-4 cursor-pointer"
              >
                Siguiente ejercicio
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>

          {/* Pista */}
          {showHint && (
            <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 px-4 py-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
              <span className="font-semibold">Pista: </span>
              {current.hint}
            </div>
          )}

          {/* Feedback de validación */}
          {status === 'invalid' && (
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 px-4 py-3 text-sm text-amber-900 dark:text-amber-200 flex items-center gap-2.5">
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span>Introduce un valor numérico válido (por ejemplo, 14,25).</span>
            </div>
          )}

          {status === 'correct' && (
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 px-4 py-3.5 text-sm text-emerald-900 dark:text-emerald-200 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
              <div className="space-y-1">
                <div className="font-semibold">¡Correcto! Excelente resolución.</div>
                <p className="text-xs sm:text-sm opacity-90">
                  Valor exacto redondeado:{' '}
                  <span className="font-mono-math font-semibold">
                    {fmtEs(current.answer, 2)} {current.unit}
                  </span>
                  . Puedes pasar al siguiente ejercicio o aumentar la dificultad.
                </p>
              </div>
            </div>
          )}

          {status === 'incorrect' && (
            <div className="rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 px-4 py-3.5 text-sm text-rose-900 dark:text-rose-200 flex items-start gap-3">
              <XCircle className="w-5 h-5 shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
              <div className="space-y-1">
                <div className="font-semibold">No coincide con la solución esperada</div>
                <p className="text-xs sm:text-sm opacity-90">
                  El resultado esperado es{' '}
                  <span className="font-mono-math font-semibold">
                    {fmtEs(current.answer, 2)} {current.unit}
                  </span>
                  . Revisa la resolución paso a paso a continuación y prueba con otros datos.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Diagrama de apoyo del ejercicio */}
        <div className="lg:col-span-5 rounded-xl bg-[#faf7f2] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 p-4">
          <div className="text-[11px] font-mono-math text-stone-500 dark:text-slate-400 mb-1">
            Croquis de referencia
          </div>
          <ExerciseDiagram spec={current.diagram} />
        </div>
      </div>

      {/* Resolución paso a paso (se muestra automáticamente si falla, o a petición si acierta) */}
      {showSolution && (
        <div className="pt-5 border-t border-stone-200/80 dark:border-slate-800 space-y-3">
          <h4 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
            Resolución paso a paso
          </h4>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {current.steps.map((step, idx) => (
              <li
                key={idx}
                className="rounded-xl bg-[#faf7f2] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 px-4 py-3.5 space-y-1.5"
              >
                <div className="font-mono-math text-xs font-semibold text-[#1c2b8c] dark:text-[#9cb0ff]">
                  {step.label}
                </div>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-300">
                  {step.explanation}
                </p>
                <div className="pt-1 text-stone-900 dark:text-slate-100">
                  <MathTex tex={step.formulaTex} display />
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
