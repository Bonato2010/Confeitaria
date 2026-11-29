import { lazy, Suspense, useState } from 'react';
import { COLLECTION_ITEMS } from '../data/atelierData';
import './CollectionSection.css';

const AtelierLightbox = lazy(() =>
  import('./AtelierLightbox').then((mod) => ({ default: mod.AtelierLightbox }))
);

export function CollectionSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number>(-1);

  const slides = COLLECTION_ITEMS.map((item) => ({
    src: item.image,
    alt: item.alt,
    title: item.title,
    description: item.description,
  }));

  return (
    <section id="colecao" className="section collection">
      <div className="container">
        <header className="section-header gs-reveal">
          <span className="eyebrow">Curadoria do Ateliê</span>
          <h2 className="serif-title section-header__title">
            Coleção & <span className="serif-italic">Expressões</span>
          </h2>
          <p className="section-header__lead">
            Cada criação traduz equilíbrio entre textura, aroma e apresentação editorial.
          </p>
        </header>

        <div className="collection__grid">
          {COLLECTION_ITEMS.map((item, idx) => (
            <article key={item.id} className="collection-card gs-reveal">
              <button
                type="button"
                className="collection-card__media"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Ampliar ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="collection-card__image"
                />
              </button>
              <div className="collection-card__body">
                <span className="collection-card__category">{item.category}</span>
                <h3 className="collection-card__title serif-title">{item.title}</h3>
                <p className="collection-card__desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {lightboxIndex >= 0 && (
        <Suspense fallback={null}>
          <AtelierLightbox
            open={lightboxIndex >= 0}
            index={lightboxIndex}
            slides={slides}
            onClose={() => setLightboxIndex(-1)}
          />
        </Suspense>
      )}
    </section>
  );
}
