import { ArrowUpRight, CreditCard, Download, Gauge, LayoutDashboard, Send, ShieldCheck, Users } from "lucide-react";
import { PageId } from "../data/content";

type SiteFooterProps = {
  onPageChange: (page: PageId) => void;
};

const platformGroups = [
  "YouTube",
  "TikTok",
  "Instagram",
  "Facebook",
  "X",
  "Twitch",
  "Vimeo",
  "1000+ платформ",
];

const footerNav: Array<{ label: string; page: PageId; icon: typeof Download }> = [
  { label: "Главная", page: "home", icon: Download },
  { label: "Кабинет", page: "cabinet", icon: Users },
  { label: "Тарифы", page: "pricing", icon: CreditCard },
  { label: "Админка", page: "admin", icon: LayoutDashboard },
  { label: "Страница файла", page: "file", icon: ShieldCheck },
];

const serviceStats = [
  { label: "Доступность", value: "99.2%" },
  { label: "Средняя выдача", value: "8.4s" },
  { label: "В очереди", value: "07" },
];

export function SiteFooter({ onPageChange }: SiteFooterProps) {
  return (
    <footer className="site-footer premium-footer">
      <div className="footer-blade" />

      <div className="footer-main">
        <div className="footer-brand-card">
          <div className="footer-brand-top">
            <img src="/brand/telonyx-signature-mark.svg" alt="TelOnyx" />
            <div>
              <span>TelOnyx</span>
              <strong>Бот загрузок</strong>
            </div>
          </div>

          <p>
            Ссылка превращается в превью, выбор качества и готовый файл в Telegram.
            Большие файлы открываются на защищённой странице скачивания.
          </p>

          <button className="footer-telegram" type="button">
            <Send size={17} />
            <span>Открыть Telegram-бота</span>
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="footer-column">
          <span className="footer-kicker">Навигация</span>
          <div className="footer-nav-grid">
            {footerNav.map((item) => {
              const Icon = item.icon;
              return (
                <button key={item.page} type="button" onClick={() => onPageChange(item.page)}>
                  <Icon size={15} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="footer-column">
          <span className="footer-kicker">Поддержка платформ</span>
          <div className="footer-platforms">
            {platformGroups.map((platform) => (
              <span key={platform}>{platform}</span>
            ))}
          </div>

          <div className="footer-service-card">
            <div>
              <Gauge size={17} />
              <span>Состояние сервиса</span>
            </div>
            <strong>Работает</strong>
          </div>
        </div>
      </div>

      <div className="footer-stats">
        {serviceStats.map((stat) => (
          <div key={stat.label}>
            <span>{stat.label}</span>
            <strong>{stat.value}</strong>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <div className="developer-signature developer-signature-inline">
          <span>Developed by</span>

          <a
            className="developer-link developer-link-person"
            href="https://t.me/se1dhe"
            target="_blank"
            rel="noreferrer"
            aria-label="Открыть Telegram se1dhe"
          >
            <img src="/brand/se1dhe-avatar.jpg" alt="se1dhe" />
            <strong>se1dhe</strong>
          </a>

          <span>for</span>

          <a
            className="developer-link developer-link-site"
            href="https://telonyx.app"
            target="_blank"
            rel="noreferrer"
            aria-label="Открыть telonyx.app"
          >
            <strong>telonyx.app</strong>
          </a>
        </div>

        <div className="footer-bottom-links">
          <button type="button" onClick={() => onPageChange("pricing")}>Тарифы</button>
          <button type="button" onClick={() => onPageChange("cabinet")}>Личный кабинет</button>
          <button type="button" onClick={() => onPageChange("admin")}>Админ-панель</button>
        </div>
      </div>
    </footer>
  );
}
