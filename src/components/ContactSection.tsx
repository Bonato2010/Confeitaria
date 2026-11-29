import { Instagram, MessageCircle } from 'lucide-react';
import { INSTAGRAM_CONFIG, buildWhatsAppUrl } from '../data/atelierData';
import './ContactSection.css';

export function ContactSection() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section id="contato" className="section contact">
      <div className="container contact__box gs-reveal">
        <span className="eyebrow">Atendimento</span>
        <h2 className="serif-title contact__title">
          Vamos criar algo <span className="serif-italic">especial</span> juntos?
        </h2>
        <p className="contact__lead">
          Entre em contato para consultar disponibilidade de agenda e alinhar sua encomenda
          personalizada.
        </p>

        <div className="contact__actions">
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn btn-outline contact__btn-disabled"
              disabled
              title="Número oficial de WhatsApp será configurado em breve"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>WhatsApp Oficial (Em Breve)</span>
            </button>
          )}

          <a
            href={INSTAGRAM_CONFIG.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            <Instagram size={18} aria-hidden="true" />
            <span>{INSTAGRAM_CONFIG.handle}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
