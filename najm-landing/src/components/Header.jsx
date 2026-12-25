function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label="NAJM - accueil">NAJM<span>.</span></a>
        <nav aria-label="Navigation principale">
          <a href="#programme">Programme</a>
          <a href="#projet">Projet</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="button button-primary header-button" href="#contact">Rejoindre</a>
      </div>
    </header>
  );
}

export default Header;
