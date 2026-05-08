import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Radio, ShieldCheck } from "lucide-react";

const brief = [
  { label: "style", value: "strict noir" },
  { label: "mode", value: "telegram ops" },
  { label: "signal", value: "stable" },
];

export function Hero() {
  return (
    <section className="hero hero-strict" id="top">
      <div className="hero-grid strict-grid">
        <motion.div
          className="hero-copy strict-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, ease: [0.2, 0.9, 0.2, 1] }}
        >
          <div className="eyebrow">
            <span />
            TELONYX INTERFACE SYSTEM
          </div>

          <h1>
            Строгий интерфейс
            <br />
            для Telegram-продукта.
          </h1>

          <p>
            Тёмная командная панель, точная типографика, тонкие сигналы,
            живые состояния и минимум визуального шума.
          </p>

          <div className="brief-strip">
            {brief.map((item) => (
              <div key={item.label}>
                <small>{item.label}</small>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>

          <div className="hero-actions compact-actions">
            <a className="primary-cut" href="#command-deck">
              Открыть command deck
              <ArrowRight size={17} />
            </a>
            <a className="ghost-cut" href="#pipeline">
              Pipeline
            </a>
          </div>
        </motion.div>

        <motion.div
          className="command-preview"
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.2, 0.9, 0.2, 1] }}
        >
          <div className="preview-topline">
            <div>
              <span className="status-dot" />
              LIVE CONTROL
            </div>
            <ShieldCheck size={17} />
          </div>

          <div className="preview-body">
            <div className="preview-map">
              <div className="map-node core-node">T</div>
              <div className="map-node node-a">YT</div>
              <div className="map-node node-b">TG</div>
              <div className="map-node node-c">API</div>
              <span className="map-line line-a" />
              <span className="map-line line-b" />
              <span className="map-line line-c" />
            </div>

            <div className="preview-panel">
              <p className="micro">CURRENT OPERATION</p>
              <h2>download.pipeline</h2>

              <div className="compact-metrics">
                <div>
                  <small>queue</small>
                  <strong>02</strong>
                </div>
                <div>
                  <small>latency</small>
                  <strong>8.4s</strong>
                </div>
                <div>
                  <small>risk</small>
                  <strong>low</strong>
                </div>
              </div>

              <div className="mini-steps">
                <div className="mini-step done">
                  <CheckCircle2 size={16} />
                  metadata locked
                </div>
                <div className="mini-step active">
                  <Radio size={16} />
                  format negotiation
                </div>
                <div className="mini-progress">
                  <span style={{ width: "68%" }} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
