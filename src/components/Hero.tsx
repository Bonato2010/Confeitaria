import { ArrowRight } from 'lucide-react';
import './Hero.css';

export function Hero() {
  return (
    <section
      id="inicio"
      className="hero"
      aria-label="Apresentação do Ateliê Dani Art Confeitaria Artesanal"
    >
      <div className="hero__backdrop" aria-hidden="true">
        <img
          src="/images/hero-kitchen.jpg"
          alt=""
          className="hero__kitchen-bg"
          fetchPriority="high"
        />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__layout">
        <div className="hero__portrait-wrap gs-hero">
          <div className="hero__portrait-frame">
            <img
              src="/images/hero-chef.jpg"
              alt="Confeiteira do Ateliê Dani Art Confeitaria Artesanal com braços cruzados"
              className="hero__portrait-img"
              fetchPriority="high"
            />
          </div>
        </div>

        <div className="hero__brand-col">
          <span className="hero__eyebrow gs-hero">Pâtisserie &amp; Encomendas</span>

          <h1 className="hero__title serif-title gs-hero">
            Ateliê Dani Art
          </h1>

          <p className="hero__signature gs-hero">
            <span className="hero__signature-line" aria-hidden="true" />
            <span>Confeitaria Artesanal</span>
          </p>

          <div className="hero__actions gs-hero">
            <a href="#colecao" className="btn btn-primary">
              <span>Explorar Coleção</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#encomendas" className="btn btn-light-outline">
              Encomendas Personalizadas
            </a>
          </div>
        </div>
      </div>

      <div className="hero__scroll-indicator" aria-hidden="true">
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
