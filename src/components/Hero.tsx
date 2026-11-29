import { ArrowRight } from 'lucide-react';
import './Hero.css';

export function Hero() {
  return (
    <section
      id="inicio"
      className="hero"
      aria-label="Apresentação do Ateliê Dani Art Confeitaria Artesanal"
    >
      {/* CAMADA 1 — COZINHA COM DESFOQUE INTENSO */}
      <div className="hero__backdrop" aria-hidden="true">
        <img
          src="/images/hero-kitchen.jpg"
          alt=""
          className="hero__kitchen-bg gs-hero-kitchen"
          fetchPriority="high"
        />
        <div className="hero__overlay" />
      </div>

      {/* PALCO EDITORIAL */}
      <div className="container hero__stage">
        {/* CAMADA 2 — CONFEITEIRA EM PRIMEIRO PLANO */}
        <div className="hero__chef-layer gs-hero-chef">
          <img
            src="/images/hero-chef-cutout.png"
            alt="Confeiteira do Ateliê Dani Art Confeitaria Artesanal"
            className="hero__chef-img"
            fetchPriority="high"
          />
        </div>

        {/* CAMADA 3 — IDENTIDADE DA MARCA */}
        <div className="hero__brand-layer">
          <svg
            viewBox="0 0 260 26"
            className="hero__ornament hero__ornament--top gs-hero-ornament"
            aria-hidden="true"
          >
            <path
              d="M10 18 H98 C110 18 117 11 130 11 C143 11 150 18 162 18 H250"
              fill="none"
              stroke="rgba(222, 195, 155, 0.85)"
              strokeWidth="1"
            />
            <path
              d="M113 16 C118 10 124 9 130 14 C136 9 142 10 147 16"
              fill="none"
              stroke="rgba(222, 195, 155, 0.75)"
              strokeWidth="1"
            />
            <polygon
              points="130,2 132,7 137,7 133,10 134,15 130,12 126,15 127,10 123,7 128,7"
              fill="#DEC39B"
            />
          </svg>

          <div className="hero__atelier-row gs-hero-eyebrow">
            <span className="hero__wing gs-hero-line" aria-hidden="true">
              <span className="hero__wing-diamond" />
              <span className="hero__wing-line" />
            </span>
            <span className="hero__atelier-word">ATELIÊ</span>
            <span className="hero__wing hero__wing--right gs-hero-line" aria-hidden="true">
              <span className="hero__wing-line" />
              <span className="hero__wing-diamond" />
            </span>
          </div>

          <h1 className="hero__title gs-hero-title">DANI ART</h1>

          <p className="hero__signature gs-hero-signature">CONFEITARIA ARTESANAL</p>

          <svg
            viewBox="0 0 260 26"
            className="hero__ornament hero__ornament--bottom gs-hero-ornament"
            aria-hidden="true"
          >
            <path
              d="M10 8 H98 C110 8 117 15 130 15 C143 15 150 8 162 8 H250"
              fill="none"
              stroke="rgba(222, 195, 155, 0.85)"
              strokeWidth="1"
            />
            <path
              d="M113 10 C118 16 124 17 130 12 C136 17 142 16 147 10"
              fill="none"
              stroke="rgba(222, 195, 155, 0.75)"
              strokeWidth="1"
            />
            <polygon
              points="130,24 132,19 137,19 133,16 134,11 130,14 126,11 127,16 123,19 128,19"
              fill="#DEC39B"
            />
          </svg>

          <div className="hero__actions gs-hero-actions">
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
    </section>
  );
}
