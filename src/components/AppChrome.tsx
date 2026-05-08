import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { navigation, PageId } from "../data/content";
import { BrandMark } from "./BrandMark";

type AppChromeProps = {
  page: PageId;
  theme: "dark" | "light";
  onPageChange: (page: PageId) => void;
  onThemeToggle: () => void;
};

export function AppChrome({ page, theme, onPageChange, onThemeToggle }: AppChromeProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="app-chrome">
      <button className="brand-lockup" onClick={() => onPageChange("home")}>
        <BrandMark size="sm" />
        <span>
          <strong>TelOnyx</strong>
          <small>бот загрузок</small>
        </span>
      </button>

      <nav className="desktop-nav" aria-label="Основная навигация">
        {navigation.map((item) => (
          <button
            key={item.id}
            className={page === item.id ? "active" : ""}
            onClick={() => onPageChange(item.id)}
          >
            <span>{item.label}</span>
            <small>{item.caption}</small>
          </button>
        ))}
      </nav>

      <div className="chrome-tools">
        <button className="theme-toggle" onClick={onThemeToggle} aria-label="Переключить тему">
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          <span>{theme === "dark" ? "Светлая" : "Тёмная"}</span>
        </button>

        <a className="telegram-login" href="https://t.me/telonyx_dl_bot" target="_blank">
          Открыть бота
        </a>
      </div>

      <button className="mobile-menu-button" onClick={() => setOpen((value) => !value)} aria-label="Меню">
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && (
        <div className="mobile-menu">
          {navigation.map((item) => (
            <button
              key={item.id}
              className={page === item.id ? "active" : ""}
              onClick={() => {
                onPageChange(item.id);
                setOpen(false);
              }}
            >
              <span>{item.label}</span>
              <small>{item.caption}</small>
            </button>
          ))}
          <button className="theme-toggle mobile-theme" onClick={onThemeToggle}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            <span>{theme === "dark" ? "Светлая тема" : "Тёмная тема"}</span>
          </button>
        </div>
      )}
    </header>
  );
}
