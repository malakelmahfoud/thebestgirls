import program from "../data/program";
import FeatureCard from "./FeatureCard";
import SectionTitle from "./SectionTitle";

function Program() {
  return (
    <section id="programme" className="program-section">
      <div className="container">
        <SectionTitle
          kicker="Le programme"
          title="Apprendre, pratiquer, livrer."
          text="Trois temps forts, un même objectif : rendre chaque étudiant autonome."
        />
        <div className="feature-grid">
          {program.map((item) => (
            <FeatureCard
              key={item.id}
              number={item.number}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Program;
