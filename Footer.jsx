import React from 'react';
import { Link } from 'react-router-dom';

// Rodapé contendo a navegação para as páginas principais.
const Footer = () => {
  return (
    <footer className="footer">
      <nav>
        <ul className="footer-nav">
          <li>
            <Link to="/destinos">Destinos</Link>
          </li>
          <li>
            <Link to="/ofertas">Ofertas</Link>
          </li>
          <li>
            <Link to="/contato">Contato</Link>
          </li>
        </ul>
      </nav>
    </footer>
  );
};

export default Footer;