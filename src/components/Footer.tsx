export function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-stone-600 dark:text-slate-400">
        <p className="text-center sm:text-left">
          <a
            href="https://lamatemateca.ai.studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-stone-800 dark:text-slate-200 hover:text-[#1c2b8c] dark:hover:text-[#9cb0ff] transition-colors"
          >
            La matemateca
          </a>
          . Creada por Antonio Calzadilla.
        </p>

        <p className="text-center sm:text-right text-xs sm:text-sm">
          Licencia{' '}
          <a
            href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline decoration-stone-400 dark:decoration-slate-600 underline-offset-4 hover:text-[#1c2b8c] dark:hover:text-[#9cb0ff] transition-colors"
          >
            CC BY-NC-SA 4.0 (Creative Commons)
          </a>
        </p>
      </div>
    </footer>
  );
}
