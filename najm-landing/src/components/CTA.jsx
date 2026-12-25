function CTA({ title, text, email }) {
  return (
    <section id="contact" className="cta-section">
      <div className="container cta-inner">
        <h2>{title}</h2>
        <p>{text}</p>
        <a className="button button-primary" href={`mailto:${email}`}>Rejoindre la formation</a>
      </div>
    </section>
  );
}

export default CTA;
