import './AboutSection.css';

export function AboutSection() {
  return (
    <section id="sobre" className="section about">
      <div className="container about__grid">
        <div className="about__media gs-reveal">
          <img
            src="/images/atelier-atmosphere.jpg"
            alt="Atmosfera acolhedora de pâtisserie francesa com luz natural"
            loading="lazy"
            decoding="async"
            className="about__image"
          />
        </div>

        <div className="about__content gs-reveal">
          <span className="eyebrow">Sobre o Ateliê</span>
          <h2 className="serif-title about__title">
            Ateliê Dani Art <span className="serif-italic">Confeitaria</span>
          </h2>
          <p className="about__text">
            Nascido da paixão pela confeitaria artesanal, o Ateliê Dani Art une a estética
            clássica das pâtisseries francesas ao cuidado de uma produção feita em pequena escala.
          </p>
          <p className="about__text">
            Cada preparo respeita o tempo dos ingredientes, a delicadeza das texturas e o
            acabamento pensado para transformar encontros e celebrações em experiências
            sensoriais.
          </p>
        </div>
      </div>
    </section>
  );
}
