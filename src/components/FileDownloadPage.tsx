import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  CheckCircle2,
  Clock3,
  Copy,
  ExternalLink,
  FileVideo,
  Fingerprint,
  Link2,
  Play,
  ShieldCheck,
  Sparkles,
  TimerReset,
} from "lucide-react";
import { fileDownloadMock, fileDownloadSteps, relatedFiles } from "../data/content";

export function FileDownloadPage() {
  return (
    <main className="page file-download-page">
      <section className="file-hero">
        <motion.div
          className="file-copy"
          initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="micro-label">
            <ShieldCheck size={15} />
            Защищённая страница
          </p>

          <h1>Файл готов</h1>

          <p>
            Файл уже обработан ботом. Скачивание доступно по защищённой ссылке.
          </p>

          <div className="file-expire-card">
            <Clock3 size={18} />
            <div>
              <span>Ссылка активна ещё</span>
              <strong>{fileDownloadMock.expiresIn}</strong>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="file-card"
          initial={{ opacity: 0, x: 16, filter: "blur(12px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.06, duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="file-превью-area">
            <div className="file-превью-grid" />
            <span className="file-blade-line" />
            <span className="file-petal petal-one" />
            <span className="file-petal petal-two" />
            <button className="file-play-button" aria-label="Открыть превью">
              <Play size={24} />
            </button>
          </div>

          <div className="file-info-area">
            <div className="file-status-line">
              <span>
                <CheckCircle2 size={16} />
                готово
              </span>
              <small>{fileDownloadMock.id}</small>
            </div>

            <h2>{fileDownloadMock.title}</h2>

            <div className="file-meta-grid">
              <span>{fileDownloadMock.source}</span>
              <span>{fileDownloadMock.format}</span>
              <span>{fileDownloadMock.quality}</span>
              <span>{fileDownloadMock.size}</span>
              <span>{fileDownloadMock.duration}</span>
              <span>{fileDownloadMock.delivery}</span>
            </div>

            <div className="file-main-actions">
              <button className="download-primary">
                <ArrowDownToLine size={18} />
                Скачать файл
              </button>
              <button className="download-secondary">
                <Copy size={16} />
                Копировать ссылку
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="file-процесс-panel">
        {fileDownloadSteps.map((step, index) => (
          <article className={`file-step ${step.status}`} key={step.label}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{step.label}</strong>
            <i />
          </article>
        ))}
      </section>

      <section className="file-details-layout">
        <article className="file-detail-card token-card">
          <div className="detail-head">
            <div>
              <p className="micro-label">ключ доступа</p>
              <h3>Защищённая ссылка</h3>
            </div>
            <Fingerprint size={20} />
          </div>

          <div className="token-line">
            <Link2 size={16} />
            <span>telonyx.app/d/{fileDownloadMock.token}</span>
          </div>

          <p>
            Ссылка работает ограниченное время и не превращается в постоянную публичную раздачу.
          </p>
        </article>

        <article className="file-detail-card">
          <div className="detail-head">
            <div>
              <p className="micro-label">версии файла</p>
              <h3>Связанные версии</h3>
            </div>
            <FileVideo size={20} />
          </div>

          <div className="related-file-list">
            {relatedFiles.map((file) => (
              <div className="related-file-row" key={file.title}>
                <div>
                  <strong>{file.title}</strong>
                  <span>{file.meta}</span>
                </div>
                <small>{file.state}</small>
              </div>
            ))}
          </div>
        </article>

        <article className="file-detail-card">
          <div className="detail-head">
            <div>
              <p className="micro-label">контроль ссылки</p>
              <h3>Контроль доставки</h3>
            </div>
            <TimerReset size={20} />
          </div>

          <div className="guard-list">
            <span>
              <Sparkles size={15} />
              скачивание больших файлов через сайт
            </span>
            <span>
              <ShieldCheck size={15} />
              ссылка доступна ограниченное время
            </span>
            <span>
              <ExternalLink size={15} />
              возврат в Telegram
            </span>
          </div>
        </article>
      </section>
    </main>
  );
}
