function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand brand-light" href="#home" aria-label="NAJM - retour en haut">NAJM<span>.</span></a>
        <p>© {new Date().getFullYear()} NAJM — Formation web G1 &amp; G2</p>
        <nav aria-label="Navigation du pied de page">
          <a href="#programme">Programme</a>
          <a href="#projet">Projet</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
