import { ArrowRight } from 'lucide-react';
import './Hero.css';

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-label="Apresentação do Ateliê Dani Art Confeitaria">
      <div className="hero__media">
        <img
          src="/images/hero-patisserie.jpg"
          alt="Ateliê Dani Art Confeitaria — alta pâtisserie em chocolate e caramelo"
          className="hero__image"
          fetchPriority="high"
        />
        <div className="hero__overlay" aria-hidden="true" />
      </div>

      <div className="container hero__content">
        <span className="hero__eyebrow gs-hero">Ateliê Dani Art Confeitaria</span>
        <h1 className="hero__title serif-title gs-hero">
          A Arte da <span className="serif-italic">Pâtisserie</span>
          <br />
          Artesanal
        </h1>
        <p className="hero__subtitle gs-hero">
          Criações autorais inspiradas na confeitaria francesa, preparadas sob encomenda com
          técnica, delicadeza e ingredientes selecionados.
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

      <div className="hero__scroll-indicator" aria-hidden="true">
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
