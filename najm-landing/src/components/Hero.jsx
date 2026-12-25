function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">FORMATION WEB · 2026–2027</p>
          <h1>Une semaine.<br />Un sprint. Un projet.</h1>
          <p className="hero-text">
            Apprendre, pratiquer, livrer : chaque semaine donne vie à une
            nouvelle compétence et à un projet concret.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#programme">Découvrir le programme</a>
            <a className="button button-secondary" href="#projet">Voir le projet React</a>
          </div>
        </div>

        <aside className="stats-card" aria-label="Statistiques du programme">
          <div className="stats-card-top">
            <span>SPRINT HUB</span>
            <span className="status-dot">EN COURS</span>
          </div>
          <div className="stats-grid">
            <div><strong>7</strong><span>sprints</span></div>
            <div><strong>5</strong><span>jours / sprint</span></div>
            <div><strong>2</strong><span>groupes</span></div>
          </div>
          <p>Une semaine pour apprendre, créer et livrer.</p>
        </aside>
      </div>
    </section>
  );
}

export default Hero;
