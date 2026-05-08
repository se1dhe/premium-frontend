import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "./ui";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);

  function toggleTheme() {
    // В этом демо тема переключается визуально через class на html.
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-slate-950/70 px-4 backdrop-blur-2xl sm:px-6 lg:px-8">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-300 text-slate-950 shadow-glow">
            <span className="font-black">T</span>
          </div>
          <div>
            <p className="font-black tracking-[-0.03em] text-white">TelOnyx</p>
            <p className="text-xs text-zinc-500">Premium Frontend</p>
          </div>
        </a>

        <nav className="hidden items-center gap-2 md:flex">
          {["Preview", "Dashboard", "Pricing", "States"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="rounded-2xl px-4 py-2 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            onClick={toggleTheme}
            aria-label="Переключить тему"
            className="rounded-2xl border border-white/10 bg-white/[0.05] p-3 text-zinc-300 transition hover:text-white"
          >
            {dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <Button>Telegram Login</Button>
        </div>

        <button
          onClick={() => setMenuOpen((value) => !value)}
          className="rounded-2xl border border-white/10 bg-white/[0.05] p-3 text-white md:hidden"
          aria-label="Открыть меню"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="mx-auto max-w-7xl pb-5 md:hidden">
          <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-3">
            {["Preview", "Dashboard", "Pricing", "States"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block rounded-2xl px-4 py-3 text-sm font-medium text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <Button className="mt-3 w-full">Telegram Login</Button>
          </div>
        </div>
      )}
    </header>
  );
}
