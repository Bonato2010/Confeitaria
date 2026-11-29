import { lazy, Suspense, useState } from 'react';
import { Expand } from 'lucide-react';
import type { LightboxSlide } from './AtelierLightbox';
import './GallerySection.css';

const AtelierLightbox = lazy(() =>
  import('./AtelierLightbox').then((mod) => ({ default: mod.AtelierLightbox }))
);

const GALLERY_IMAGES: LightboxSlide[] = [
  {
    src: '/images/hero-patisserie.jpg',
    alt: 'Composição editorial de alta confeitaria com brilho espelhado',
    title: 'Acabamento & Textura',
    description: 'Referência visual de glaçagem espelhada em chocolate e caramelo.',
  },
  {
    src: '/images/ingredients-still-life.jpg',
    alt: 'Ingredientes selecionados de pâtisserie em composição clássica',
    title: 'Matéria-Prima Nobre',
    description: 'Cacau, baunilha e ingredientes selecionados que guiam o ateliê.',
  },
  {
    src: '/images/atelier-atmosphere.jpg',
    alt: 'Ambiente editorial de pâtisserie com luz natural',
    title: 'Atmosfera do Ateliê',
    description: 'Luz natural e estética inspirada nas pâtisseries francesas.',
  },
];

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number>(-1);

  return (
    <section id="galeria" className="section gallery">
      <div className="container">
        <header className="section-header gs-reveal">
          <span className="eyebrow">Direção Visual</span>
          <h2 className="serif-title section-header__title">
            Galeria <span className="serif-italic">Editorial</span>
          </h2>
          <p className="section-header__lead">
            Referências de luz, textura e composição que guiam a identidade do ateliê.
          </p>
        </header>

        <div className="gallery__grid">
          {GALLERY_IMAGES.map((item, idx) => (
            <figure
              key={item.src}
              className={`gallery__item gs-reveal ${idx === 0 ? 'gallery__item--featured' : ''}`}
            >
              <button
                type="button"
                className="gallery__trigger"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Ampliar imagem: ${item.title ?? item.alt}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="gallery__image"
                />
                <span className="gallery__zoom-badge" aria-hidden="true">
                  <Expand size={14} />
                </span>
                <figcaption className="gallery__caption">{item.title}</figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {lightboxIndex >= 0 && (
        <Suspense fallback={null}>
          <AtelierLightbox
            open={lightboxIndex >= 0}
            index={lightboxIndex}
            slides={GALLERY_IMAGES}
            onClose={() => setLightboxIndex(-1)}
          />
        </Suspense>
      )}
    </section>
  );
}
