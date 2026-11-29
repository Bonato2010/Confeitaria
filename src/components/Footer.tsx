import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__title serif-title">Ateliê Dani Art Confeitaria</span>
          <p className="footer__tagline">Pâtisserie artesanal & encomendas sob medida.</p>
        </div>

        <p className="footer__copy">
          © {currentYear} Ateliê Dani Art Confeitaria. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
