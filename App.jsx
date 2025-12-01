import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Destinos from './pages/Destinos';
import Ofertas from './pages/Ofertas';
import Contato from './pages/Contato';
import Header from './components/Header';
import Footer from './components/Footer';

// Componente principal que define a estrutura de rotas e seções comuns (cabeçalho e rodapé).
const App = () => {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinos" element={<Destinos />} />
          <Route path="/ofertas" element={<Ofertas />} />
          <Route path="/contato" element={<Contato />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

export default App;