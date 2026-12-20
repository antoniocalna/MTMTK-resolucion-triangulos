import { SECTIONS, SectionId } from '../data/sectionsData';

interface HeaderProps {
  dark: boolean;
  onToggleDark: () => void;
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
}

export function Header({
  dark,
  onToggleDark,
  activeSection,
  onSelectSection,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-sm bg-[#faf7f2]/85 dark:bg-[#0e1117]/85 border-b border-stone-200/80 dark:border-slate-800/80 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Zona 1: Emblema del libro abierto + LA MATEMATECA (clicable a lamatemateca.ai.studio) */}
        <a
          href="https://lamatemateca.ai.studio/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 text-stone-900 dark:text-[#f3f0ea] hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1c2b8c]"
          aria-label="Ir a La matemateca"
        >
          {/* Emblema SVG libro abierto */}
          <svg
            viewBox="0 0 32 32"
            className="w-7 h-7 shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M16 9.5C13.2 7.4 8.6 6.8 4.5 7.7V23.2C8.6 22.3 13.2 22.9 16 25C18.8 22.9 23.4 22.3 27.5 23.2V7.7C23.4 6.8 18.8 7.4 16 9.5Z"
              className="fill-[#1c2b8c]/10 dark:fill-[#7c94ff]/15 stroke-[#1c2b8c] dark:stroke-[#9cb0ff]"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M16 9.5V25"
              className="stroke-[#1c2b8c] dark:stroke-[#9cb0ff]"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M8.5 12.2H12.5M8.5 16H12.5M19.5 12.2H23.5M19.5 16H23.5"
              className="stroke-[#1c2b8c]/70 dark:stroke-[#9cb0ff]/75"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-brand text-lg sm:text-xl tracking-tight">
            LA MATEMATECA
          </span>
        </a>

        {/* Zona 2: Enlaces limpios de navegación en escritorio */}
        <nav
          aria-label="Apartados de la actividad"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onSelectSection(sec.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#1c2b8c] dark:text-[#9cb0ff] font-semibold'
                    : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-100'
                }`}
              >
                {sec.shortTitle}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#1c2b8c] dark:bg-[#9cb0ff]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zona 3: Lámpara de escritorio verde/latón clicable para alternar modo oscuro */}
        <button
          type="button"
          onClick={onToggleDark}
          title={dark ? 'Encender lámpara (modo claro)' : 'Apagar lámpara (modo oscuro)'}
          aria-label={dark ? 'Activar modo claro' : 'Activar modo oscuro'}
          aria-pressed={dark}
          className="group relative inline-flex items-center justify-center w-11 h-11 rounded-xl border border-stone-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 hover:border-stone-300 dark:hover:border-slate-700 shadow-sm transition-all cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c2b8c]"
        >
          <svg
            viewBox="0 0 36 36"
            className="w-7 h-7 transition-transform duration-200 group-hover:scale-105"
            fill="none"
            aria-hidden="true"
          >
            {/* Haz cálido de luz cuando está encendida (modo claro) */}
            {!dark && (
              <path
                d="M11 16L6.5 29H29.5L25 16H11Z"
                fill="url(#lampGlow)"
                className="transition-opacity duration-300"
              />
            )}
            <defs>
              <linearGradient id="lampGlow" x1="18" y1="16" x2="18" y2="29" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Base y mástil de latón */}
            <path
              d="M13 29.5H23"
              stroke={dark ? '#9c7c38' : '#b88b2e'}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M18 29.5V17.5"
              stroke={dark ? '#9c7c38' : '#c69a3b'}
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Cordón tirador de latón */}
            <path
              d="M21.5 16.5V21"
              stroke={dark ? '#8d6e2d' : '#c69a3b'}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle
              cx="21.5"
              cy="21.8"
              r="1.1"
              fill={dark ? '#8d6e2d' : '#d4a843'}
            />

            {/* Bombilla interior visible bajo la pantalla */}
            <ellipse
              cx="18"
              cy="16.2"
              rx="4.2"
              ry="1.6"
              fill={dark ? '#334155' : '#fde68a'}
            />

            {/* Pantalla verde clásica de biblioteca */}
            <path
              d="M9.5 15.8C9.9 10.8 13.4 8.2 18 8.2C22.6 8.2 26.1 10.8 26.5 15.8H9.5Z"
              fill={dark ? '#134432' : '#1b7350'}
              stroke={dark ? '#23694f' : '#13573c'}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Brillo sutil en la pantalla verde */}
            <path
              d="M13 11.4C14.3 10.3 16 9.8 18 9.8"
              stroke={dark ? '#348365' : '#6ee7b7'}
              strokeOpacity={dark ? '0.45' : '0.65'}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Remate superior de latón */}
            <circle
              cx="18"
              cy="7.5"
              r="1.3"
              fill={dark ? '#9c7c38' : '#d4a843'}
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
