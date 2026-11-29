import { ORDER_STEPS } from '../data/atelierData';
import './HowToOrderSection.css';

export function HowToOrderSection() {
  return (
    <section id="como-encomendar" className="section how-to-order">
      <div className="container">
        <header className="section-header gs-reveal">
          <span className="eyebrow">Processo Artesanal</span>
          <h2 className="serif-title section-header__title">
            Como <span className="serif-italic">Encomendar</span>
          </h2>
          <p className="section-header__lead">
            Um atendimento próximo para garantir que cada detalhe chegue perfeito à sua mesa.
          </p>
        </header>

        <div className="steps__grid">
          {ORDER_STEPS.map((item) => (
            <div key={item.step} className="step-card gs-reveal">
              <span className="step-card__number serif-title">{item.step}</span>
              <h3 className="step-card__title serif-title">{item.title}</h3>
              <p className="step-card__desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
