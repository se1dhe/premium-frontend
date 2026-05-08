import { platformLogos } from "../data/content";

export function PlatformRail() {
  return (
    <section className="platform-rail" aria-label="Поддерживаемые платформы">
      <div className="rail-title">
        <p className="micro-label">площадки</p>
        <h2>Поддерживаемые площадки</h2>
      </div>

      <div className="platform-grid">
        {platformLogos.map((platform) => (
          <article className={`platform-token tone-${platform.tone}`} key={platform.name}>
            <span>{platform.code}</span>
            <strong>{platform.name}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
