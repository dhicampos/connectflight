import React from 'react';

// Página inicial com uma seção de destaque baseada no protótipo.
const Home = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2>
          O seu próximo <span className="highlight">destino</span> pode estar aqui…
        </h2>
        <p>
          Aqui você encontra uma seleção de <strong>pacotes completos</strong> para as suas
          férias!
        </p>
        <p>
          No <strong>ConnectFlight</strong> você encontra pacotes de viagens nacionais e
          internacionais que incluem passagens aéreas, hotéis, café da manhã, e até
          seguro viagem com <strong>preços arrasadores</strong>!
        </p>
        <p>
          Se você ainda não tem um destino definido, confira nossa seção de ofertas.
        </p>
      </div>
      {/* O SVG abaixo cria a forma de onda vista no protótipo no rodapé da seção. */}
      <svg
        className="wave"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#4f3b78"
          fillOpacity="1"
          d="M0,224L30,202.7C60,181,120,139,180,117.3C240,96,300,96,360,128C420,160,480,224,540,224C600,224,660,160,720,144C780,128,840,160,900,170.7C960,181,1020,171,1080,181.3C1140,192,1200,224,1260,224C1320,224,1380,192,1410,176L1440,160L1440,320L1410,320C1380,320,1320,320,1260,320C1200,320,1140,320,1080,320C1020,320,960,320,900,320C840,320,780,320,720,320C660,320,600,320,540,320C480,320,420,320,360,320C300,320,240,320,180,320C120,320,60,320,30,320L0,320Z"
        ></path>
      </svg>
    </section>
  );
};

export default Home;