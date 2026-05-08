import { Check, Crown } from "lucide-react";
import { pricingPlans } from "../data/content";

export function PricingPage() {
  return (
    <main className="page inner-page">
      <div className="page-title">
        <p className="micro-label">тарифы</p>
        <h1>Прайс TelOnyx</h1>
        <p>
          Понятные лимиты, честная очередь, качество и скачивание больших файлов через сайт.
        </p>
      </div>

      <section className="pricing-grid">
        {pricingPlans.map((plan) => (
          <article className={plan.accent ? "price-card accent" : "price-card"} key={plan.name}>
            {plan.accent && (
              <div className="рекомендуем">
                <Crown size={15} />
                рекомендуем
              </div>
            )}

            <small>{plan.caption}</small>
            <h2>{plan.name}</h2>
            <strong className="price-value">{plan.price}</strong>

            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <Check size={16} />
                  {feature}
                </li>
              ))}
            </ul>

            <button>{plan.accent ? "Активировать Plus" : "Выбрать тариф"}</button>
          </article>
        ))}
      </section>

      <section className="billing-note">
        <strong>Оплата</strong>
        <p>
          Здесь предусмотрено место под Telegram Stars, оплату USDT TRC20, инвойсы, историю платежей и
          автопродление подписки.
        </p>
      </section>
    </main>
  );
}
