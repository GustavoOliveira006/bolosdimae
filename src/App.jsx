import React, { useState } from 'react';
import './App.css';
import LinkButton from './components/LinkButton';
import CakeGallery from './components/CakeGallery';
import { FaWhatsapp, FaInstagram, FaMapMarkerAlt } from 'react-icons/fa';
import About from './components/About';
import Hours from './components/Hours';


function App() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="container">

      <h1>BolosDiMãe 🍰</h1>
      <p>Feito com carinho, como só mãe sabe fazer!</p>

      <LinkButton 
        text="Fazer pedido personalizado" 
        url="https://wa.me/+5585998160855" 
        icon={FaWhatsapp} 
      />
      <LinkButton 
        text="Ver Instagram" 
        url="https://instagram.com/bolosdimae_" 
        icon={FaInstagram} 
      />
      <LinkButton 
        text="Como chegar na loja" 
        url="https://maps.google.com/?q=BolosDeMãe Maracanaú" 
        icon={FaMapMarkerAlt} 
      />

      <button 
        className="menu-toggle" 
        onClick={() => setShowMenu(!showMenu)}
      >
        {showMenu ? 'Fechar Cardápio' : 'Ver Cardápio'}
      </button>

      {/* Cardápio */}
      {showMenu && <CakeGallery />}

      {/* Quem somos */}
      <About />

      {/* Horário de funcionamento */}
      <Hours />
    </div>
  );
}

export default App;