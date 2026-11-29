import { CUSTOM_ORDER_HIGHLIGHTS, buildWhatsAppUrl } from '../data/atelierData';
import { Sparkles } from 'lucide-react';
import './CustomOrdersSection.css';

export function CustomOrdersSection() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Gostaria de conversar sobre uma encomenda personalizada no Ateliê Dani Art Confeitaria.'
  );

  return (
    <section id="encomendas" className="section custom-orders">
      <div className="container custom-orders__grid">
        <div className="custom-orders__intro gs-reveal">
          <span className="eyebrow">Sob Medida</span>
          <h2 className="serif-title custom-orders__title">
            Encomendas <span className="serif-italic">Personalizadas</span>
          </h2>
          <p className="custom-orders__lead">
            Projetamos bolos e doces autorais para momentos que pedem atenção aos detalhes,
            harmonia visual e sabor memorável.
          </p>
          <div className="custom-orders__cta-wrap">
            <a
              href={whatsappUrl ?? '#contato'}
              target={whatsappUrl ? '_blank' : undefined}
              rel={whatsappUrl ? 'noopener noreferrer' : undefined}
              className="btn btn-primary"
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>Solicitar Atendimento</span>
            </a>
          </div>
        </div>

        <div className="custom-orders__cards">
          {CUSTOM_ORDER_HIGHLIGHTS.map((item) => (
            <div key={item.title} className="custom-order-item gs-reveal">
              <h3 className="serif-title custom-order-item__title">{item.title}</h3>
              <p className="custom-order-item__desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
