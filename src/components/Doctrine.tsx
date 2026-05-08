import { motion } from "framer-motion";
import { doctrineCards } from "../data/content";

export function Doctrine() {
  return (
    <section className="section" id="doctrine">
      <div className="section-head">
        <span className="section-index">01</span>
        <div>
          <p className="section-kicker">Doctrine</p>
          <h2>Дизайн должен иметь характер.</h2>
        </div>
      </div>

      <div className="doctrine-grid">
        {doctrineCards.map((card, index) => (
          <motion.article
            className="doctrine-card"
            key={card.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
          >
            <card.icon size={26} />
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
