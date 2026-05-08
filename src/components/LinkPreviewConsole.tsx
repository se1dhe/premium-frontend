import { AnimatePresence, motion } from "framer-motion";
import { Check, Link2, LockKeyhole, Play, Send, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

const steps = [
  "Вход",
  "Ссылка",
  "Анализ",
  "Превью",
  "Файл",
];

const qualities = ["MP4", "MP3", "480p", "720p", "1080p"];

export function LinkPreviewConsole() {
  const [authorized, setAuthorized] = useState(false);
  const [input, setInput] = useState("");
  const [resolved, setResolved] = useState(false);

  const hasLink = input.trim().length > 7;
  const canAnalyze = authorized && hasLink;
  const isReady = authorized && resolved;

  const activeStep = useMemo(() => {
    if (isReady) return 4;
    if (canAnalyze) return 2;
    if (authorized) return 1;
    return 0;
  }, [authorized, canAnalyze, isReady]);

  function login() {
    setAuthorized(true);
  }

  function analyze() {
    if (!canAnalyze) return;
    setResolved(true);
  }

  return (
    <section className="link-console flow-console" id="preview">
      <div className="flow-shell">
        <div className="flow-header">
          <div className="flow-title">
            <span>Предпросмотр</span>
            <h2>Вход. Ссылка. Файл.</h2>
            <p>
              Сначала войдите через Telegram. Затем вставьте ссылку — после анализа появятся превью,
              формат и качество.
            </p>
          </div>

          <div className={`flow-state ${isReady ? "is-ready" : authorized ? "is-waiting" : "is-locked"}`}>
            {isReady ? <Check size={16} /> : authorized ? <Sparkles size={16} /> : <LockKeyhole size={16} />}
            <span>{isReady ? "готово" : authorized ? "ожидание ссылки" : "нужен вход"}</span>
          </div>
        </div>

        <div className="flow-steps" aria-label="Сценарий загрузки">
          {steps.map((step, index) => (
            <div
              key={step}
              className={`flow-step-dot ${index <= activeStep ? "is-active" : ""} ${index === activeStep ? "is-current" : ""}`}
            >
              <i />
              <span>{step}</span>
            </div>
          ))}
        </div>

        <div className="flow-main">
          <div className="flow-visual">
            <motion.div
              className="flow-katana"
              animate={{ x: ["-5%", "5%", "-5%"], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
              className="flow-orbit flow-orbit-a"
              animate={{ rotate: [0, 10, 0], scale: [0.98, 1.02, 0.98] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="flow-orbit flow-orbit-b"
              animate={{ rotate: [0, -12, 0], scale: [1.02, 0.98, 1.02] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
              className={`flow-center ${isReady ? "is-ready" : ""}`}
              animate={{ scale: [1, 1.025, 1] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            >
              {isReady ? <Play size={42} /> : authorized ? <Sparkles size={38} /> : <LockKeyhole size={38} />}
            </motion.div>

            <div className="flow-petal petal-a" />
            <div className="flow-petal petal-b" />
            <div className="flow-petal petal-c" />
          </div>

          <div className="flow-controls">
            <button
              type="button"
              className={`flow-telegram ${authorized ? "is-authorized" : ""}`}
              onClick={login}
            >
              <Send size={18} />
              <span>{authorized ? "Telegram подключён" : "Войти через Telegram"}</span>
            </button>

            <div className={`flow-input ${!authorized ? "is-disabled" : ""}`}>
              <Link2 size={19} />
              <input
                disabled={!authorized}
                value={input}
                onChange={(event) => {
                  setInput(event.target.value);
                  setResolved(false);
                }}
                placeholder={authorized ? "Вставьте ссылку" : "Сначала вход через Telegram"}
              />
            </div>

            <button
              type="button"
              className="flow-analyze"
              disabled={!canAnalyze}
              onClick={analyze}
            >
              <Sparkles size={18} />
              <span>Анализировать</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {isReady ? (
            <motion.div
              key="ready"
              className="flow-result"
              initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(10px)" }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            >
              <div>
                <span>Превью готово</span>
                <strong>YouTube · выберите формат</strong>
              </div>

              <div className="flow-quality">
                {qualities.map((quality) => (
                  <button
                    key={quality}
                    type="button"
                    className={quality === "720p" ? "is-active" : ""}
                  >
                    {quality}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="locked"
              className="flow-result flow-result-compact is-muted"
              initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(10px)" }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="result-status-line">
                <span>Формат и качество</span>
                <strong>Станут доступны после анализа ссылки</strong>
              </div>

              <div className="flow-quality is-locked">
                {qualities.map((quality) => (
                  <button key={quality} type="button" disabled>
                    {quality}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
