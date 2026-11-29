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

      {/* PALCO ÚNICO INTEGRADO */}
      <div className="container hero__stage">
        {/* CAMADA 2 — MONOGRAMA DA (parcialmente atrás do braço da confeiteira) */}
        <div className="hero__monogram-layer gs-hero-monogram" aria-hidden="true">
          <svg
            viewBox="0 0 360 320"
            className="hero__monogram-svg"
            role="presentation"
          >
            <defs>
              <linearGradient id="champagneGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F4E4C8" />
                <stop offset="45%" stopColor="#DEC39B" />
                <stop offset="100%" stopColor="#B89364" />
              </linearGradient>
              <filter id="editorialShadow" x="-10%" y="-10%" width="130%" height="130%">
                <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#180D07" floodOpacity="0.55" />
              </filter>
            </defs>
            <text
              x="16"
              y="224"
              fill="url(#champagneGold)"
              filter="url(#editorialShadow)"
              className="hero__monogram-char hero__monogram-char--d"
            >
              D
            </text>
            <text
              x="148"
              y="272"
              fill="url(#champagneGold)"
              filter="url(#editorialShadow)"
              className="hero__monogram-char hero__monogram-char--a"
            >
              A
            </text>
          </svg>
        </div>

        {/* CAMADA 3 — CONFEITEIRA EM PRIMEIRO PLANO COM TRANSPARÊNCIA REAL */}
        <div className="hero__chef-layer gs-hero-chef">
          <img
            src="/images/hero-chef-cutout.png"
            alt="Confeiteira do Ateliê Dani Art Confeitaria Artesanal"
            className="hero__chef-img"
            fetchPriority="high"
          />
        </div>

        {/* CAMADA 4 — IDENTIDADE DA MARCA E ORNAMENTOS EDITORIAIS */}
        <div className="hero__brand-layer">
          {/* Ornamento superior */}
          <svg
            viewBox="0 0 220 26"
            className="hero__ornament hero__ornament--top gs-hero-ornament"
            aria-hidden="true"
          >
            <path
              d="M12 18 H82 C92 18 98 11 110 11 C122 11 128 18 138 18 H208"
              fill="none"
              stroke="rgba(222, 195, 155, 0.85)"
              strokeWidth="1"
            />
            <path
              d="M95 16 C99 10 105 9 110 14 C115 9 121 10 125 16"
              fill="none"
              stroke="rgba(222, 195, 155, 0.75)"
              strokeWidth="1"
            />
            <polygon points="110,2 112,7 117,7 113,10 114,15 110,12 106,15 107,10 103,7 108,7" fill="#DEC39B" />
          </svg>

          <div className="hero__atelier-row gs-hero-text">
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

          <h1 className="hero__title gs-hero-text">DANI ART</h1>

          <p className="hero__signature gs-hero-text">CONFEITARIA ARTESANAL</p>

          {/* Ornamento inferior */}
          <svg
            viewBox="0 0 220 26"
            className="hero__ornament hero__ornament--bottom gs-hero-ornament"
            aria-hidden="true"
          >
            <path
              d="M12 8 H82 C92 8 98 15 110 15 C122 15 128 8 138 8 H208"
              fill="none"
              stroke="rgba(222, 195, 155, 0.85)"
              strokeWidth="1"
            />
            <path
              d="M95 10 C99 16 105 17 110 12 C115 17 121 16 125 10"
              fill="none"
              stroke="rgba(222, 195, 155, 0.75)"
              strokeWidth="1"
            />
            <polygon points="110,24 112,19 117,19 113,16 114,11 110,14 106,11 107,16 103,19 108,19" fill="#DEC39B" />
          </svg>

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
    </section>
  );
}
