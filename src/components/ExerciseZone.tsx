import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import {
  Difficulty,
  SectionId,
  getExercisesForSection,
} from '../data/sectionsData';
import { fmtEs, parseUserNumber } from '../math/triangleMath';
import { MathTex } from './MathTex';
import { TriangleDiagram } from './TriangleDiagram';

interface ExerciseZoneProps {
  sectionId: SectionId;
}

const DIFFICULTIES: { id: Difficulty; label: string }[] = [
  { id: 'basico', label: 'Básico' },
  { id: 'intermedio', label: 'Intermedio' },
  { id: 'avanzado', label: 'Avanzado' },
];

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
      setShowSolution(true);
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

      {/* Selector de ejercicio + progreso */}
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
            <div className="flex flex-col sm:flex-row sm:items-end gap-2.5">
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

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-[#1c2b8c] hover:bg-[#15216e] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  Comprobar
                </button>
                <button
                  type="button"
                  onClick={() => setShowSolution((s) => !s)}
                  className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    showSolution
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700/70 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/60'
                      : 'bg-transparent border-stone-300 dark:border-slate-700 text-stone-700 dark:text-slate-200 hover:border-[#1c2b8c] hover:text-[#1c2b8c] dark:hover:border-[#9cb0ff] dark:hover:text-[#9cb0ff]'
                  }`}
                >
                  {showSolution ? (
                    <>
                      <EyeOff className="w-4 h-4" />
                      Ocultar solución
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4" />
                      Ver solución
                    </>
                  )}
                </button>
              </div>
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
                  . Puedes ver el resto de datos hallados en el dibujo o pasar al siguiente ejercicio.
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
                  . Revisa los datos hallados en el dibujo y la resolución paso a paso.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Diagrama de apoyo del ejercicio */}
        <div className="lg:col-span-5 rounded-xl bg-[#faf7f2] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono-math mb-1.5">
            <span className="text-stone-500 dark:text-slate-400">
              {showSolution ? 'Datos conocidos y hallados' : 'Solo datos conocidos'}
            </span>
            {showSolution && (
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                ● Hallados
              </span>
            )}
          </div>
          <TriangleDiagram spec={current.diagram} showSolution={showSolution} />
        </div>
      </div>

      {/* Resolución paso a paso */}
      {showSolution && (
        <div className="pt-5 border-t border-stone-200/80 dark:border-slate-800 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
              Resolución paso a paso
            </h4>
            <span className="font-mono-math text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Solución: {fmtEs(current.answer, 2)} {current.unit}
            </span>
          </div>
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
