import { motion } from "framer-motion";
import { CircleCheck, Loader2, TriangleAlert } from "lucide-react";
import { pipeline } from "../data/content";

export function Pipeline() {
  return (
    <section className="section" id="pipeline">
      <div className="section-head">
        <span className="section-index">03</span>
        <div>
          <p className="section-kicker">Pipeline</p>
          <h2>Загрузка должна ощущаться живой.</h2>
        </div>
      </div>

      <div className="pipeline-layout">
        <div className="pipeline-card">
          <div className="pipeline-title">
            <div>
              <p className="micro">CURRENT PAYLOAD</p>
              <h3>format-negotiation/telegram-delivery</h3>
            </div>
            <Loader2 className="spin-red" size={24} />
          </div>

          <div className="steps">
            {pipeline.map((step, index) => (
              <div className="step" key={step.label}>
                <div className="step-meta">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{step.label}</strong>
                  {step.status === "done" ? <CircleCheck size={18} /> : <Loader2 size={18} />}
                </div>
                <div className="bar">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${step.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: index * 0.12 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="state-stack">
          <article className="state-card loading">
            <span className="state-icon">◌</span>
            <h3>Preloader</h3>
            <p>Первое впечатление: не спиннер, а запуск ядра продукта.</p>
          </article>

          <article className="state-card empty">
            <span className="state-icon">∅</span>
            <h3>Empty state</h3>
            <p>Пустота должна вести к действию, а не выглядеть как ошибка.</p>
          </article>

          <article className="state-card error">
            <TriangleAlert size={22} />
            <h3>Error state</h3>
            <p>Ошибка объясняет, что произошло, и предлагает retry/fallback.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
