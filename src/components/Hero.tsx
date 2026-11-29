import { ArrowRight } from 'lucide-react';
import './Hero.css';

export function Hero() {
  return (
    <section
      id="inicio"
      className="hero"
      aria-label="Apresentação do Ateliê Dani Art Confeitaria Artesanal"
    >
      {/* CAMADA 1 — COZINHA */}
      <div className="hero__backdrop" aria-hidden="true">
        <img
          src="/images/hero-kitchen.jpg"
          alt=""
          className="hero__kitchen-bg gs-hero-kitchen"
          fetchPriority="high"
        />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__stage">
        {/* CAMADA 2 — MONOGRAMA EDITORIAL (atrás da confeiteira) */}
        <div className="hero__monogram-layer gs-hero-monogram" aria-hidden="true">
          <span className="hero__monogram-letters serif-title">
            <span className="hero__monogram-d">D</span>
            <span className="hero__monogram-a serif-italic">A</span>
          </span>
        </div>

        {/* CAMADA 3 — CONFEITEIRA COM TRANSPARÊNCIA REAL */}
        <div className="hero__chef-layer gs-hero-chef">
          <img
            src="/images/hero-chef-cutout.png"
            alt="Confeiteira do Ateliê Dani Art Confeitaria Artesanal"
            className="hero__chef-img"
            fetchPriority="high"
          />
        </div>

        {/* CAMADA 2b & 4 — IDENTIDADE DA MARCA E DETALHES EDITORIAIS */}
        <div className="hero__brand-layer">
          <span className="hero__eyebrow gs-hero-text">Pâtisserie &amp; Encomendas</span>

          <h1 className="hero__title serif-title gs-hero-text">
            Ateliê <span className="serif-italic">Dani Art</span>
          </h1>

          <div className="hero__divider gs-hero-line" aria-hidden="true" />

          <p className="hero__signature gs-hero-text">Confeitaria Artesanal</p>

          <div className="hero__actions gs-hero-text">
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
