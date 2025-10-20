import React from 'react';
import './CakeGallery.css';
import { FaWhatsapp } from 'react-icons/fa';

const cakes = [
   {
    name: 'Bolo de Cenoura com Chocolate',
    image: '/images/cenochoco.jpg',
    description: 'O mais pedido, Bolo de cenoura com cobertura de chocolate.',
    extras: ['AFOGADINHO : R$30,00 - (8-10 fatias)', 'AFOGADÃO : R$80,00 - (20-25 fatias)' , 'MEGA AFOGADÃO : R$130,00 - (30-35 fatias) ' ],
    message: 'Olá! Gostaria de encomendar o Bolo de Cenoura com Chocolate.'
  },
  {
    name: ' Afogadão de limão 🍋‍🟩',
    image: '/images/boloDeLimao.jpg',
    description: 'Delicioso e irresistível, perfeito para qualquer momento. Faça seu pedido ! 😋.',
    
    extras: ['AFOGADINHO : R$30,00 - (8-10 fatias)', 'AFOGADÃO : R$80,00 - (20-25 fatias)' , 'MEGA AFOGADÃO : R$130,00 - (30-35 fatias) '],
    message: 'Olá! Gostaria de encomendar o Bolo de Afogadão de limão  .'
  },
  {
    name: 'Bolo de Laranja 🍊',
    image: '/images/boloDeLaranja.jpg',
    description: ' Leve, cítrico e molhadinho. O frescor da laranja em cada pedaço.',
    
    extras: ['AFOGADINHO : R$30,00 - (8-10 fatias)', 'AFOGADÃO : R$80,00 - (20-25 fatias)' , 'MEGA AFOGADÃO : R$130,00 - (30-35 fatias) '],
    message: 'Olá! Gostaria de encomendar o Bolo de Laranja.'
  },
  {
    name: 'Bolo de Milho 🌽',
    image: '/images/bolodemilho.jpg',
    description: 'Tradicional e caseiro, com sabor que lembra a casa da vó',
    
    extras:['AFOGADINHO : R$30,00 - (8-10 fatias)', 'AFOGADÃO : R$80,00 - (20-25 fatias)' , 'MEGA AFOGADÃO : R$130,00 - (30-35 fatias) '],
    message: 'Olá! Gostaria de encomendar o Bolo de Milho.'
  },
   {
    name: 'Bolo de Chocolatudo ',
    image: '/images/chocolatudo.jpg',
    description: '🍫 Bolo ChocolatudoChocolate do começo ao fim! Fofinho, molhadinho e coberto com muito sabor.”',
    
    extras: ['AFOGADINHO : R$30,00 - (8-10 fatias)', 'AFOGADÃO : R$80,00 - (20-25 fatias)' , 'MEGA AFOGADÃO : R$130,00 - (30-35 fatias) '],
    message: 'Olá! Gostaria de encomendar o Bolo de Chocolatudo.'
  },
    {
    name: 'Bolo de Chocolate com Morango',
    image: '/images/chocolateComMorango.webp',
    description: ' Bolo de Chocolate com Morango Uma combinação clássica que nunca sai de moda.',
    
    extras: ['AFOGADINHO : R$30,00 - (8-10 fatias)', 'AFOGADÃO : R$80,00 - (20-25 fatias)' , 'MEGA AFOGADÃO : R$130,00 - (30-35 fatias) '],
    message: 'Olá! Gostaria de encomendar o Bolo de Chocolate com Morango.'
  },
      {
    name: 'Bolo de Chocolate com Ninho',
    image: '/images/chocoNinho.jpg',
    description: '✨🍫🥛 Chocolate + Ninho: a dupla que conquista no primeiro pedaço!Irresistível, cremoso e feito para adoçar qualquer momento.',
    
    extras: ['AFOGADINHO : R$30,00 - (8-10 fatias)', 'AFOGADÃO : R$80,00 - (20-25 fatias)' , 'MEGA AFOGADÃO : R$130,00 - (30-35 fatias) '],
    message: 'Olá! Gostaria de encomendar o Bolo de Chocolate com Ninho.'
  },
      {
    name: 'Bolo de Churros',
    image: '/images/churros.jpg',
    description: ' O sabor do churros em forma de bolo! Doce de leite cremoso + massa fofinha = impossível resistir.',
    
    extras: ['AFOGADINHO : R$30,00 - (8-10 fatias)', 'AFOGADÃO : R$80,00 - (20-25 fatias)' , 'MEGA AFOGADÃO : R$130,00 - (30-35 fatias) '],
    message: 'Olá! Gostaria de encomendar o Bolo de Churros.'
  },
    {
    name: 'Bolo Romeu e Julieta',
    image: '/images/RomeuEJulieta.jpg',
    description: 'Romeu e Julieta em forma de bolo! Goiabada + queijo = amor à primeira mordida.',
   
    extras: ['AFOGADINHO : R$30,00 - (8-10 fatias)', 'AFOGADÃO : R$80,00 - (20-25 fatias)' , 'MEGA AFOGADÃO : R$130,00 - (30-35 fatias) '],
    message: 'Olá! Gostaria de encomendar o Bolo Romeu e Julieta.'
  }
];

function CakeGallery() {
  const whatsappNumber ='+5585998160855'; 

  return (
    <section className="gallery">
      <h2>Nossos Bolos</h2>
      <div className="cake-grid">
        {cakes.map((cake, index) => (
          <div key={index} className="cake-card">
            <img src={cake.image} alt={cake.name} />
            <h3>{cake.name}</h3>
            <p>{cake.description}</p>
            <p><strong>Preço:</strong> {cake.price}</p>
            <ul className="extras-list">
              {cake.extras.map((extra, i) => (
                <li key={i}>{extra}</li>
              ))}
            </ul>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(cake.message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-button"
            >
              <FaWhatsapp /> Fazer Pedido
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CakeGallery;