import './GallerySection.css';

const GALLERY_IMAGES = [
  {
    src: '/images/hero-patisserie.jpg',
    alt: 'Composição editorial de alta confeitaria com brilho espelhado',
    caption: 'Acabamento & Textura',
    featured: true,
  },
  {
    src: '/images/ingredients-still-life.jpg',
    alt: 'Ingredientes selecionados de pâtisserie em composição clássica',
    caption: 'Matéria-Prima Nobre',
    featured: false,
  },
  {
    src: '/images/atelier-atmosphere.jpg',
    alt: 'Ambiente editorial de pâtisserie com luz natural',
    caption: 'Atmosfera do Ateliê',
    featured: false,
  },
];

export function GallerySection() {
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
          {GALLERY_IMAGES.map((item) => (
            <figure
              key={item.src}
              className={`gallery__item gs-reveal ${item.featured ? 'gallery__item--featured' : ''}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="gallery__image"
              />
              <figcaption className="gallery__caption">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
