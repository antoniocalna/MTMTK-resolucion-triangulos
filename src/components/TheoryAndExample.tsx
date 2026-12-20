import { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { SectionTheory } from '../data/sectionsData';
import { MathTex } from './MathTex';
import { TriangleDiagram } from './TriangleDiagram';

interface TheoryAndExampleProps {
  theory: SectionTheory;
}

export function TheoryAndExample({ theory }: TheoryAndExampleProps) {
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    setShowSolution(false);
  }, [theory.exampleTitle]);

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Explicación y fórmulas clave */}
      <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-6 shadow-sm transition-colors duration-300 space-y-5">
        <div>
          <p className="font-mono-math text-xs text-[#1c2b8c] dark:text-[#9cb0ff] font-medium">
            Síntesis teórica
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold text-stone-900 dark:text-slate-100">
            Fórmulas fundamentales
          </h3>
        </div>

        <p className="text-sm leading-relaxed text-stone-700 dark:text-slate-300">
          {theory.summary}
        </p>

        <div className="space-y-3">
          {theory.keyFormulas.map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-[#faf7f2] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 px-4 py-3"
            >
              <div className="text-xs font-medium text-stone-500 dark:text-slate-400 mb-1">
                {item.title}
              </div>
              <MathTex tex={item.tex} display className="text-stone-900 dark:text-slate-100" />
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-stone-200/70 dark:border-slate-800">
          <div className="text-xs font-semibold text-stone-800 dark:text-slate-200 mb-1">
            ¿Cuándo conviene aplicarlo?
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-stone-600 dark:text-slate-400">
            {theory.whenToUse}
          </p>
        </div>
      </div>

      {/* Ejemplo resuelto paso a paso */}
      <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-6 shadow-sm transition-colors duration-300 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-math text-xs text-[#1c2b8c] dark:text-[#9cb0ff] font-medium">
              Ejemplo paso a paso
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-stone-900 dark:text-slate-100">
              {theory.exampleTitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setShowSolution((s) => !s)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              showSolution
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700/70 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/60'
                : 'bg-[#1c2b8c] border-[#1c2b8c] hover:bg-[#15216e] text-white shadow-sm'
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

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <p className="md:col-span-6 text-sm leading-relaxed text-stone-800 dark:text-slate-200 bg-[#faf7f2] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 rounded-xl px-4 py-3.5">
            {theory.examplePrompt}
          </p>

          <div className="md:col-span-6 rounded-xl bg-[#faf7f2] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 p-3.5">
            <div className="flex items-center justify-between gap-2 text-[11px] font-mono-math mb-1">
              <span className="text-stone-500 dark:text-slate-400">
                {showSolution ? 'Datos conocidos y hallados' : 'Solo datos conocidos'}
              </span>
              {showSolution && (
                <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                  ● Hallados
                </span>
              )}
            </div>
            <TriangleDiagram spec={theory.exampleDiagram} showSolution={showSolution} />
          </div>
        </div>

        {showSolution ? (
          <>
            <ol className="space-y-3.5">
              {theory.exampleSteps.map((step, idx) => (
                <li
                  key={idx}
                  className="rounded-xl border border-stone-200/80 dark:border-slate-800/90 px-4 py-3.5 space-y-1.5"
                >
                  <div className="text-xs font-semibold text-[#1c2b8c] dark:text-[#9cb0ff] font-mono-math">
                    {step.label}
                  </div>
                  <p className="text-sm text-stone-600 dark:text-slate-300">
                    {step.explanation}
                  </p>
                  <div className="pt-1 text-stone-900 dark:text-slate-100">
                    <MathTex tex={step.formulaTex} display />
                  </div>
                </li>
              ))}
            </ol>

            <div className="rounded-xl bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-200/80 dark:border-emerald-800/60 px-4 py-3 text-sm font-medium text-emerald-900 dark:text-emerald-200">
              {theory.exampleConclusion}
            </div>
          </>
        ) : (
          <div className="rounded-xl border border-dashed border-stone-300 dark:border-slate-700 px-4 py-5 text-center text-xs sm:text-sm text-stone-500 dark:text-slate-400">
            Intenta plantear el triángulo a partir de los datos conocidos del dibujo y pulsa{' '}
            <span className="font-semibold text-stone-700 dark:text-slate-200">Ver solución</span>{' '}
            para mostrar el resto de datos hallados y el desarrollo paso a paso.
          </div>
        )}
      </div>
    </section>
  );
}
