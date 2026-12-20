import { SectionTheory } from '../data/sectionsData';
import { MathTex } from './MathTex';

interface TheoryAndExampleProps {
  theory: SectionTheory;
}

export function TheoryAndExample({ theory }: TheoryAndExampleProps) {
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
        <div>
          <p className="font-mono-math text-xs text-[#1c2b8c] dark:text-[#9cb0ff] font-medium">
            Ejemplo paso a paso
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold text-stone-900 dark:text-slate-100">
            {theory.exampleTitle}
          </h3>
        </div>

        <p className="text-sm leading-relaxed text-stone-800 dark:text-slate-200 bg-[#faf7f2] dark:bg-slate-950/70 border border-stone-200/80 dark:border-slate-800 rounded-xl px-4 py-3.5">
          {theory.examplePrompt}
        </p>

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

        <div className="rounded-xl bg-[#1c2b8c]/[0.06] dark:bg-[#7c94ff]/[0.14] border border-[#1c2b8c]/20 dark:border-[#9cb0ff]/25 px-4 py-3 text-sm font-medium text-[#1c2b8c] dark:text-[#c7d4ff]">
          {theory.exampleConclusion}
        </div>
      </div>
    </section>
  );
}
