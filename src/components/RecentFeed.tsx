import { AudioLines, Video } from "lucide-react";
import { motion } from "framer-motion";
import { recentDownloads } from "../data/content";

export function RecentFeed() {
  return (
    <section className="recent-feed" aria-label="Последние скачанные ресурсы">
      <div className="section-heading compact">
        <p className="micro-label">история</p>
        <h2>Лента последних ресурсов</h2>
      </div>

      <div className="feed-board">
        {recentDownloads.map((item, index) => (
          <motion.article
            className="download-row"
            key={`${item.title}-${item.time}`}
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <div className="download-icon">
              {item.type === "audio" ? <AudioLines size={19} /> : <Video size={19} />}
            </div>

            <div className="download-main">
              <strong>{item.title}</strong>
              <span>{item.source} · {item.quality} · {item.size}</span>
              <div className="thin-progress">
                <i style={{ width: `${item.progress}%` }} />
              </div>
            </div>

            <time>{item.time}</time>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
