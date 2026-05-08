import { CalendarClock, Gift, History, Settings2 } from "lucide-react";
import { cabinetCards, recentDownloads } from "../data/content";

export function CabinetPage() {
  return (
    <main className="page inner-page">
      <div className="page-title">
        <p className="micro-label">личный кабинет</p>
        <h1>Личный кабинет</h1>
        <p>
          Управление тарифом, лимитами, историей загрузок, вход через Telegram, бонусами и настройками доставки.
        </p>
      </div>

      <section className="cabinet-grid">
        {cabinetCards.map((card) => (
          <article className="cabinet-card" key={card.title}>
            <card.icon size={21} />
            <small>{card.title}</small>
            <strong>{card.value}</strong>
            <span>{card.note}</span>
          </article>
        ))}
      </section>

      <section className="account-layout">
        <article className="account-panel">
          <div className="panel-title">
            <History size={20} />
            <h2>История загрузок</h2>
          </div>

          <div className="account-list">
            {recentDownloads.map((item) => (
              <div className="account-list-row" key={item.title}>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.source} · {item.quality} · {item.time}</span>
                </div>
                <button>Открыть</button>
              </div>
            ))}
          </div>
        </article>

        <aside className="account-side">
          <article>
            <CalendarClock size={20} />
            <h3>Лимиты</h3>
            <p>Plus даёт 20 загрузок в день, приоритетную очередь и быструю ссылку для больших файлов.</p>
          </article>

          <article>
            <Gift size={20} />
            <h3>Рефералы</h3>
            <p>Каждый приглашённый друг добавляет бонусную загрузку, 5 друзей дают Plus на 3 дня.</p>
          </article>

          <article>
            <Settings2 size={20} />
            <h3>Настройки</h3>
            <p>Качество по умолчанию, формат MP3/MP4, язык интерфейса и уведомления Telegram.</p>
          </article>
        </aside>
      </section>
    </main>
  );
}
