import { useEffect, useState } from 'react';
import { ExerciseZone } from './components/ExerciseZone';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { TheoryAndExample } from './components/TheoryAndExample';
import { CosineLawLab } from './components/labs/CosineLawLab';
import { DoubleTangentLab } from './components/labs/DoubleTangentLab';
import { ProblemsLab } from './components/labs/ProblemsLab';
import { RightTriangleLab } from './components/labs/RightTriangleLab';
import { SineLawLab } from './components/labs/SineLawLab';
import { SECTIONS, SectionId } from './data/sectionsData';

export default function App() {
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const [activeSection, setActiveSection] = useState<SectionId>('rectangulos');

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('lamatemateca-theme', dark ? 'dark' : 'light');
    } catch {
      // ignore storage errors in restricted contexts
    }
  }, [dark]);

  const currentMeta =
    SECTIONS.find((sec) => sec.id === activeSection) ?? SECTIONS[0];

  const handleSelectSection = (id: SectionId) => {
    setActiveSection(id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] text-[#1c1917] dark:bg-[#0e1117] dark:text-[#f3f0ea] transition-colors duration-300">
      <Header
        dark={dark}
        onToggleDark={() => setDark((prev) => !prev)}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-7">
        {/* Banner superior compacto con degradado del color temático RGB(28, 43, 140) */}
        <section className="rounded-2xl bg-gradient-to-br from-[#1c2b8c] via-[#2235a8] to-[#111b5c] text-white px-6 py-6 sm:px-8 sm:py-7 shadow-sm">
          <p className="font-mono-math text-xs sm:text-[13px] tracking-wide text-indigo-100/90">
            VOL. II / TRIGONOMETRÍA · Actividad interactiva
          </p>
          <h1 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Resolución de Triángulos
          </h1>
          <p className="mt-2 text-sm sm:text-base text-indigo-100/90 max-w-3xl">
            Experimenta en tiempo real con razones trigonométricas, teoremas del seno y del coseno, doble tangente y problemas de aplicación.
          </p>
        </section>

        {/* Selector de los 5 apartados */}
        <nav
          aria-label="Seleccionar apartado"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2"
        >
          {SECTIONS.map((sec) => {
            const isActive = sec.id === activeSection;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleSelectSection(sec.id)}
                className={`text-left rounded-xl px-4 py-3 border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#1c2b8c] text-white border-[#1c2b8c] shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-stone-800 dark:text-slate-200 border-stone-200 dark:border-slate-800 hover:border-[#1c2b8c]/40 dark:hover:border-[#7c94ff]/40'
                }`}
              >
                <div
                  className={`font-mono-math text-[11px] font-medium ${
                    isActive ? 'text-indigo-200' : 'text-[#1c2b8c] dark:text-[#9cb0ff]'
                  }`}
                >
                  {sec.number}
                </div>
                <div className="mt-0.5 text-sm font-semibold truncate">
                  {sec.shortTitle}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Encabezado del apartado activo */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pt-1">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-[#f3f0ea]">
              {currentMeta.number}. {currentMeta.title}
            </h2>
            <p className="mt-1 text-sm text-stone-600 dark:text-slate-400">
              {currentMeta.subtitle}
            </p>
          </div>
          <div className="font-mono-math text-xs text-stone-500 dark:text-slate-400">
            Laboratorio · Teoría y ejemplo · Práctica
          </div>
        </div>

        {/* Laboratorio interactivo del apartado */}
        {activeSection === 'rectangulos' && <RightTriangleLab />}
        {activeSection === 'seno' && <SineLawLab />}
        {activeSection === 'coseno' && <CosineLawLab />}
        {activeSection === 'doble-tangente' && <DoubleTangentLab />}
        {activeSection === 'problemas' && <ProblemsLab />}

        {/* Explicación breve + Ejemplo resuelto paso a paso */}
        <TheoryAndExample theory={currentMeta.theory} />

        {/* Zona interactiva de ejercicios graduados */}
        <ExerciseZone sectionId={activeSection} />
      </main>

      <Footer />
    </div>
  );
}
