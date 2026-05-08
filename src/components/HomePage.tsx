import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  CloudDownload,
  Gauge,
  Link2,
  Radio,
  ShieldCheck,
  TimerReset,
} from "lucide-react";
import { LinkPreviewConsole } from "./LinkPreviewConsole";

type HomePageProps = {
  onOpenPricing: () => void;
};

const liveMetrics = [
  {
    label: "В очереди",
    value: "07",
    hint: "активных задач",
    icon: Radio,
  },
  {
    label: "Среднее время",
    value: "8.4s",
    hint: "до готового файла",
    icon: TimerReset,
  },
  {
    label: "Ссылки на скачивание",
    value: "2.1%",
    hint: "через сайт",
    icon: Link2,
  },
  {
    label: "Успешные загрузки",
    value: "99.2%",
    hint: "успешных выдач",
    icon: CheckCircle2,
  },
];

export function HomePage({ onOpenPricing }: HomePageProps) {
  return (
    <main className="page home-page">
      <section className="metrics-hero">
        <motion.div
          className="metrics-stage"
          initial={{ opacity: 0, y: 18, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.08, duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="metrics-orbit">
            <span className="orbit-line orbit-line-a" />
            <span className="orbit-line orbit-line-b" />
            <span className="orbit-line orbit-line-c" />
            <span className="orbit-pulse orbit-pulse-a" />
            <span className="orbit-pulse orbit-pulse-b" />
            <span className="orbit-pulse orbit-pulse-c" />
          </div>

          <div className="metrics-core">
            <div className="core-ring ring-one" />
            <div className="core-ring ring-two" />
            <div className="core-ring ring-three" />

            <div className="core-mark">
              <CloudDownload size={30} />
              <strong>готово</strong>
            </div>
          </div>

          <div className="live-metric-grid">
            {liveMetrics.map((metric, index) => (
              <motion.article
                className={`live-metric-card metric-${index + 1}`}
                key={metric.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.18 + index * 0.07,
                  duration: 0.58,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div>
                  <metric.icon size={18} />
                  <span>{metric.label}</span>
                </div>
                <strong>{metric.value}</strong>
                <small>{metric.hint}</small>
                <i />
              </motion.article>
            ))}
          </div>

          <div className="queue-river" aria-hidden="true">
            {Array.from({ length: 14 }).map((_, index) => (
              <span key={index} style={{ animationDelay: `${index * 0.34}s` }} />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="metrics-hero-actions"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
        >
          <a href="https://t.me/telonyx_dl_bot" target="_blank" rel="noreferrer">
            Открыть бота
            <ArrowRight size={16} />
          </a>

          <button type="button" onClick={onOpenPricing}>
            Смотреть тарифы
          </button>

          <div>
            <Gauge size={16} />
            <span>Ссылка → Превью → Файл</span>
          </div>
        </motion.div>
      </section>

      <LinkPreviewConsole />

      <section className="final-poem-strip">
        <ShieldCheck size={20} />
        <span>Ссылка превращается в готовый файл.</span>
        <Clock3 size={20} />
      </section>
    </main>
  );
}
