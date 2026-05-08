import { motion } from "framer-motion";
import { Menu, Moon, Send, X } from "lucide-react";
import { useState } from "react";
import { nav } from "../data/content";

export function Chrome() {
  const [open, setOpen] = useState(false);

  return (
    <header className="chrome">
      <a className="brand" href="#top" aria-label="TelOnyx home">
        <span className="brand-mark">刀</span>
        <span>
          <strong>TELONYX</strong>
          <small>NOIR SAMURAI</small>
        </span>
      </a>

      <nav className="nav-desktop" aria-label="Главная навигация">
        {nav.map((item) => (
          <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`}>
            {item}
          </a>
        ))}
      </nav>

      <div className="chrome-actions">
        <button className="icon-button" aria-label="Dark mode">
          <Moon size={18} />
        </button>
        <a className="telegram-button" href="#command-deck">
          <Send size={17} />
          Telegram Login
        </a>
      </div>

      <button className="mobile-trigger" onClick={() => setOpen((value) => !value)} aria-label="Меню">
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && (
        <motion.div
          className="mobile-panel"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {nav.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}
          <a className="telegram-button mobile-full" href="#command-deck">
            <Send size={17} />
            Telegram Login
          </a>
        </motion.div>
      )}
    </header>
  );
}
