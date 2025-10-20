import React from 'react';
import './AboutSection.css';

function AboutSection() {
  return (
    <section className="about">
      <img src="/images/sobre.jpg" alt="Bolo caseiro" />
      <h2>Sobre a BolosDeMãe</h2>
      <p>
        Somos uma confeitaria familiar em Maracanaú, criada com muito amor pela minha tia. Cada bolo é feito com carinho, ingredientes frescos e aquele toque especial que só mãe sabe dar.
      </p>
      <p>
        Aqui você encontra sabores que despertam memórias, acolhem o coração e adoçam qualquer momento.
      </p>
    </section>
  );
}

export default AboutSection;