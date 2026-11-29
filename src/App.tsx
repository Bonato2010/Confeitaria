import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CollectionSection } from './components/CollectionSection';
import { CustomOrdersSection } from './components/CustomOrdersSection';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { HowToOrderSection } from './components/HowToOrderSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !rootRef.current) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Sequência coordenada de entrada do Hero
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      heroTl
        .from('.gs-hero-kitchen', {
          scale: 1.14,
          opacity: 0,
          duration: 1.15,
          clearProps: 'opacity',
        })
        .from(
          '.gs-hero-chef',
          {
            y: 36,
            scale: 0.97,
            opacity: 0,
            duration: 1,
            clearProps: 'transform,opacity',
          },
          '-=0.75'
        )
        .from(
          '.gs-hero-eyebrow',
          {
            y: 18,
            opacity: 0,
            duration: 0.7,
            clearProps: 'transform,opacity',
          },
          '-=0.65'
        )
        .from(
          '.gs-hero-title',
          {
            y: 32,
            opacity: 0,
            duration: 0.9,
            clearProps: 'transform,opacity',
          },
          '-=0.55'
        )
        .from(
          '.gs-hero-signature',
          {
            y: 18,
            opacity: 0,
            duration: 0.7,
            clearProps: 'transform,opacity',
          },
          '-=0.55'
        )
        .from(
          '.gs-hero-ornament',
          {
            scaleX: 0,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          '-=0.55'
        )
        .from(
          '.gs-hero-line',
          {
            scaleX: 0,
            duration: 0.65,
            clearProps: 'transform',
          },
          '-=0.55'
        )
        .from(
          '.gs-hero-actions',
          {
            y: 18,
            opacity: 0,
            duration: 0.75,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );

      // Paralaxe sutil controlada no scroll do Hero
      gsap.to('.gs-hero-kitchen', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '#inicio',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.gs-hero-chef', {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: '#inicio',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Revelação progressiva das demais seções (sem reanimar ao subir/descer)
      gsap.utils.toArray<HTMLElement>('.gs-reveal').forEach((element, idx) => {
        gsap.from(element, {
          y: 26,
          opacity: 0,
          duration: 0.85,
          delay: (idx % 3) * 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: element,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>
      <Navbar />
      <main id="conteudo-principal">
        <Hero />
        <CollectionSection />
        <CustomOrdersSection />
        <AboutSection />
        <GallerySection />
        <HowToOrderSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
