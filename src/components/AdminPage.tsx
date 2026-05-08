import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  BadgeDollarSign,
  Ban,
  BarChart3,
  Bell,
  Bot,
  CheckCircle2,
  CloudDownload,
  CreditCard,
  Database,
  Flag,
  Megaphone,
  PanelLeft,
  Radio,
  Search,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
} from "lucide-react";
import {
  adminBanners,
  adminCharts,
  adminDownloads,
  adminKpis,
  adminPayments,
  adminQueueLanes,
  adminSections,
  adminUsers,
  AdminSectionId,
} from "../data/content";

function MiniChart({ values, label }: { values: number[]; label: string }) {
  const max = Math.max(...values);
  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 100;
      const y = 100 - (value / max) * 88;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="mini-chart" aria-label={label}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <polyline points={points} />
      </svg>
      <div className="chart-bars">
        {values.map((value, index) => (
          <i key={`${label}-${index}`} style={{ height: `${Math.max(16, (value / max) * 100)}%` }} />
        ))}
      </div>
    </div>
  );
}

function StatusPill({ value }: { value: string }) {
  return <span className={`status-pill status-${value}`}>{value}</span>;
}

export function AdminPage() {
  const [section, setSection] = useState<AdminSectionId>("overview");
  const active = useMemo(() => adminSections.find((item) => item.id === section), [section]);

  return (
    <main className="page admin-workspace">
      <section className="admin-shell">
        <aside className="admin-nav-panel">
          <div className="admin-nav-title">
            <PanelLeft size={18} />
            <div>
              <strong>Админ-панель</strong>
              <span>Пользователи · загрузки · платежи · рассылки</span>
            </div>
          </div>

          <div className="admin-section-list">
            {adminSections.map((item) => (
              <button
                key={item.id}
                className={section === item.id ? "active" : ""}
                onClick={() => setSection(item.id)}
              >
                <span>{item.label}</span>
                <small>{item.description}</small>
              </button>
            ))}
          </div>
        </aside>

        <section className="admin-main-panel">
          <div className="admin-topbar">
            <div>
              <p className="micro-label">админка</p>
              <h1>{active?.label}</h1>
              <span>{active?.description}</span>
            </div>

            <div className="admin-top-actions">
              <button>
                <Search size={16} />
                Поиск
              </button>
              <button>
                <SlidersHorizontal size={16} />
                Фильтры
              </button>
              <button className="accent-action">
                <Bell size={16} />
                Рассылка
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              className="admin-section-motion"
              initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(8px)" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
          {section === "overview" && (
            <div className="admin-section-content">
              <div className="admin-kpi-grid">
                {adminKpis.map((item, index) => {
                  const chart = [adminCharts.users, adminCharts.visits, adminCharts.downloads, adminCharts.revenue][index];

                  return (
                    <article className="admin-kpi-card" key={item.label}>
                      <div className="kpi-head">
                        <span>{item.label}</span>
                        <strong>{item.delta}</strong>
                      </div>
                      <b>{item.value}</b>
                      <MiniChart values={chart} label={item.label} />
                    </article>
                  );
                })}
              </div>

              <div className="admin-dashboard-grid">
                <article className="admin-card wide">
                  <div className="admin-card-head">
                    <div>
                      <p className="micro-label">воронка действий</p>
                      <h2>Путь пользователя</h2>
                    </div>
                    <Sparkles size={20} />
                  </div>

                  <div className="funnel-map">
                    {[
                      ["Визиты", "8 931", 100],
                      ["Превью", "6 220", 70],
                      ["Загрузки", "4 905", 55],
                      ["Регистрации", "1 284", 31],
                      ["Оплаты", "312", 18],
                    ].map(([label, value, width]) => (
                      <div className="funnel-row" key={label}>
                        <span>{label}</span>
                        <i style={{ width: `${width}%` }} />
                        <strong>{value}</strong>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="admin-card">
                  <div className="admin-card-head">
                    <div>
                      <p className="micro-label">состояние сервисов</p>
                      <h2>Сервисы</h2>
                    </div>
                    <ShieldCheck size={20} />
                  </div>

                  <div className="service-stack">
                    {([
                      ["обработчик загрузок", "работает", Activity],
                      ["очередь RabbitMQ", "стабильно", Radio],
                      ["кэш Redis", "прогрет", Database],
                      ["защита", "чисто", ShieldCheck],
                    ] as const).map(([name, state, Icon]) => (
                      <div className="service-line" key={String(name)}>
                        <Icon size={17} />
                        <span>{name}</span>
                        <StatusPill value={String(state)} />
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          )}

          {section === "users" && (
            <div className="admin-section-content">
              <div className="admin-card">
                <div className="admin-card-head">
                  <div>
                    <p className="micro-label">пользователи</p>
                    <h2>Пользователи</h2>
                  </div>
                  <Users size={20} />
                </div>

                <div className="admin-data-table user-table">
                  <div className="table-head">
                    <span>Пользователь</span>
                    <span>Тариф</span>
                    <span>Загрузки</span>
                    <span>Сумма</span>
                    <span>Статус</span>
                    <span>Регистрация</span>
                  </div>

                  {adminUsers.map((user) => (
                    <div className="table-row" key={user.user}>
                      <strong>{user.user}</strong>
                      <span>{user.plan}</span>
                      <span>{user.downloads}</span>
                      <span>{user.spent}</span>
                      <StatusPill value={user.status} />
                      <span>{user.joined}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="admin-tools-grid">
                <article className="admin-tool-card">
                  <Ban size={19} />
                  <h3>Блокировки пользователей</h3>
                  <p>Блокировка пользователей, доменов, повторяющихся ошибок и подозрительных URL.</p>
                </article>
                <article className="admin-tool-card">
                  <Users size={19} />
                  <h3>Сегменты аудитории</h3>
                  <p>Free, Plus, Pro, неактивные пользователи, рефералы, ошибки оплаты, активная аудитория.</p>
                </article>
                <article className="admin-tool-card">
                  <Flag size={19} />
                  <h3>Метки безопасности</h3>
                  <p>Жалобы, ограничения, лимиты, audit log действий администратора.</p>
                </article>
              </div>
            </div>
          )}

          {section === "downloads" && (
            <div className="admin-section-content">
              <div className="admin-card">
                <div className="admin-card-head">
                  <div>
                    <p className="micro-label">история загрузок</p>
                    <h2>Загрузки</h2>
                  </div>
                  <CloudDownload size={20} />
                </div>

                <div className="admin-data-table download-table">
                  <div className="table-head">
                    <span>Источник</span>
                    <span>Название</span>
                    <span>Формат</span>
                    <span>Статус</span>
                    <span>Канал</span>
                    <span>Время</span>
                  </div>

                  {adminDownloads.map((item) => (
                    <div className="table-row" key={`${item.source}-${item.time}`}>
                      <strong>{item.source}</strong>
                      <span>{item.title}</span>
                      <span>{item.format}</span>
                      <StatusPill value={item.status} />
                      <span>{item.route}</span>
                      <span>{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {section === "payments" && (
            <div className="admin-section-content">
              <div className="admin-dashboard-grid">
                <article className="admin-card wide">
                  <div className="admin-card-head">
                    <div>
                      <p className="micro-label">аналитика оплат</p>
                      <h2>Пополнения</h2>
                    </div>
                    <BadgeDollarSign size={20} />
                  </div>
                  <MiniChart values={adminCharts.revenue} label="Пополнения" />
                </article>

                <article className="admin-card">
                  <div className="admin-card-head">
                    <div>
                      <p className="micro-label">способы оплаты</p>
                      <h2>Каналы</h2>
                    </div>
                    <CreditCard size={20} />
                  </div>
                  <div className="payment-methods">
                    <span>Telegram Stars <b>58%</b></span>
                    <span>USDT TRC20 <b>31%</b></span>
                    <span>Ручной инвойс <b>11%</b></span>
                  </div>
                </article>
              </div>

              <div className="admin-card">
                <div className="admin-data-table payment-table">
                  <div className="table-head">
                    <span>Пользователь</span>
                    <span>Метод</span>
                    <span>Сумма</span>
                    <span>Тариф</span>
                    <span>Статус</span>
                  </div>
                  {adminPayments.map((payment) => (
                    <div className="table-row" key={`${payment.user}-${payment.method}`}>
                      <strong>{payment.user}</strong>
                      <span>{payment.method}</span>
                      <span>{payment.amount}</span>
                      <span>{payment.plan}</span>
                      <StatusPill value={payment.status} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {section === "banners" && (
            <div className="admin-section-content">
              <div className="admin-tools-grid banners-grid">
                {adminBanners.map((banner) => (
                  <article className="banner-card" key={banner.title}>
                    <div className="banner-превью-art">
                      <span />
                      <i />
                    </div>
                    <h3>{banner.title}</h3>
                    <p>{banner.place}</p>
                    <div>
                      <strong>CTR {banner.ctr}</strong>
                      <StatusPill value={banner.status} />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {section === "queues" && (
            <div className="admin-section-content">
              <div className="admin-card">
                <div className="admin-card-head">
                  <div>
                    <p className="micro-label">очереди обработки</p>
                    <h2>Очереди</h2>
                  </div>
                  <Bot size={20} />
                </div>

                <div className="queue-lanes">
                  {adminQueueLanes.map((lane) => (
                    <div className="queue-lane" key={lane.lane}>
                      <div>
                        <strong>{lane.lane}</strong>
                        <span>{lane.worker} · waiting {lane.waiting}</span>
                      </div>
                      <div className="lane-meter">
                        <i style={{ width: `${lane.load}%` }} />
                      </div>
                      <StatusPill value={lane.state} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {section === "broadcast" && (
            <div className="admin-section-content">
              <div className="admin-dashboard-grid">
                <article className="admin-card wide">
                  <div className="admin-card-head">
                    <div>
                      <p className="micro-label">рассылка пользователям</p>
                      <h2>Рассылка</h2>
                    </div>
                    <Megaphone size={20} />
                  </div>

                  <div className="broadcast-composer">
                    <div>Сегмент: Plus истёк · язык: RU · канал: личное сообщение</div>
                    <textarea defaultValue={"Верни PLUS на 1 день и скачай видео в 720p без ожидания."} />
                    <button className="accent-action">Подготовить кампанию</button>
                  </div>
                </article>

                <article className="admin-card">
                  <div className="admin-card-head">
                    <div>
                      <p className="micro-label">доставка</p>
                      <h2>Статусы</h2>
                    </div>
                    <CheckCircle2 size={20} />
                  </div>

                  <div className="payment-methods">
                    <span>Доставлено <b>93%</b></span>
                    <span>Открыто <b>41%</b></span>
                    <span>Клики <b>12%</b></span>
                  </div>
                </article>
              </div>
            </div>
          )}

          {section === "settings" && (
            <div className="admin-section-content">
              <div className="admin-tools-grid">
                <article className="admin-tool-card">
                  <Settings2 size={19} />
                  <h3>Лимиты тарифов</h3>
                  <p>Тихая настройка правил: дневные лимиты, качество и приоритет доступа.</p>
                </article>
                <article className="admin-tool-card">
                  <AlertTriangle size={19} />
                  <h3>Защита</h3>
                  <p>Ограничения, подозрительные ссылки, повторы ошибок и ручные исключения.</p>
                </article>
                <article className="admin-tool-card">
                  <BarChart3 size={19} />
                  <h3>Аналитика</h3>
                  <p>Возвраты, конверсия, популярные платформы и слабые места сценария.</p>
                </article>
              </div>
            </div>
          )}
            </motion.div>
          </AnimatePresence>
        </section>
      </section>
    </main>
  );
}
