export function Footer() {
  return (
    <footer className="relative border-t border-gold-500/10 py-10">
      <div className="container-edge flex flex-col items-center justify-between gap-5 text-xs text-slate-400 md:flex-row">
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden>
            <path
              d="M10 8 L16 11 L22 8 L22 15 C22 20 19 23 16 25 C13 23 10 20 10 15 Z"
              stroke="#C9A96E"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-bone">The Style System</span>
          <span className="text-slate-400">© {new Date().getFullYear()}</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="transition-colors hover:text-bone">
            Terms
          </a>
          <a href="#" className="transition-colors hover:text-bone">
            Privacy
          </a>
          <a href="#" className="transition-colors hover:text-bone">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
