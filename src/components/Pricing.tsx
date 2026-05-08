import { Check, Crown } from "lucide-react";
import { prices } from "../data/content";

export function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="section-head">
        <span className="section-index">04</span>
        <div>
          <p className="section-kicker">Pricing</p>
          <h2>Тарифы без базарного блеска.</h2>
        </div>
      </div>

      <div className="pricing-grid">
        {prices.map((plan) => (
          <article className={plan.hot ? "price-card hot" : "price-card"} key={plan.name}>
            {plan.hot && (
              <div className="hot-mark">
                <Crown size={16} />
                recommended
              </div>
            )}
            <p className="price-sub">{plan.sub}</p>
            <h3>{plan.name}</h3>
            <div className="price">{plan.price}</div>
            <ul>
              {plan.lines.map((line) => (
                <li key={line}>
                  <Check size={17} />
                  {line}
                </li>
              ))}
            </ul>
            <button>{plan.hot ? "Activate Plus" : "Select plan"}</button>
          </article>
        ))}
      </div>
    </section>
  );
}
