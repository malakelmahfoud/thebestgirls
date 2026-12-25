import SectionTitle from "./SectionTitle";

function Project() {
  return (
    <section id="projet" className="project-section">
      <div className="container project-grid">
        <div>
          <SectionTitle
            kicker="Projet du sprint 02"
            title="Une landing page en React."
            light
          />
          <ul className="project-list">
            <li>Vite + React</li>
            <li>JSX &amp; props</li>
            <li>CSS responsive</li>
            <li>Livraison GitHub</li>
          </ul>
        </div>

        <div className="code-card" aria-label="Exemple de code React">
          <div className="code-header"><span></span><span></span><span></span></div>
          <pre><code>{`function App() {
  return (
    <LandingPage />
  );
}`}</code></pre>
        </div>
      </div>
    </section>
  );
}

export default Project;
