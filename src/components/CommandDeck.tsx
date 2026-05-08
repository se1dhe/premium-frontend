import { motion } from "framer-motion";
import { commandFeed, features, telemetry } from "../data/content";

export function CommandDeck() {
  return (
    <section className="section deck-section" id="command-deck">
      <div className="section-head">
        <span className="section-index">02</span>
        <div>
          <p className="section-kicker">Command Deck</p>
          <h2>Панель управления, а не набор карточек.</h2>
        </div>
      </div>

      <div className="deck">
        <aside className="deck-rail">
          <div className="rail-brand">刀</div>
          {["OVR", "DL", "PAY", "API", "OPS"].map((item, index) => (
            <button className={index === 0 ? "rail-item active" : "rail-item"} key={item}>
              {item}
            </button>
          ))}
        </aside>

        <div className="deck-main">
          <div className="deck-top">
            <div>
              <p className="micro">TELEGRAM BOT OPERATIONS</p>
              <h3>Downloader Control</h3>
            </div>
            <div className="deck-signal">
              <span />
              SYSTEM CLEAN
            </div>
          </div>

          <div className="telemetry-grid">
            {telemetry.map((item) => (
              <motion.div
                className="telemetry-card"
                key={item.label}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <small>{item.label}</small>
                <strong>{item.value}</strong>
                <span>{item.state}</span>
              </motion.div>
            ))}
          </div>

          <div className="deck-columns">
            <div className="terminal">
              <div className="terminal-head">
                <span />
                live.feed
              </div>
              {commandFeed.map((item) => (
                <div className="feed-line" key={item.title}>
                  <div className="feed-icon">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                  <time>{item.time}</time>
                </div>
              ))}
            </div>

            <div className="feature-stack">
              {features.map((feature) => (
                <article className="feature-row" key={feature.label}>
                  <feature.icon size={20} />
                  <div>
                    <strong>{feature.label}</strong>
                    <p>{feature.value}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
