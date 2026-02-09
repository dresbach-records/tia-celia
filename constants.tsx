
import { Product, Review, BusinessInfo } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Padaria Tia Célia",
  address: "R. Ernesto Alves, 1966 - Centro, Taquara/RS",
  phone: "(51) 3542-1234",
  whatsapp: "5551996949516",
  hours: {
    week: "Segunda a Sábado: 07h às 19h30",
    weekend: "Domingos e Feriados: 08h às 12h / 15h às 19h"
  }
};

// Logo reconstruída em SVG para máxima fidelidade e performance
export const LOGO_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
  <style>
    .vinho { fill: #7A2E2E; }
    .trigo { fill: #D6A15C; }
    .serif { font-family: 'Playfair Display', serif; font-weight: bold; }
    .sans { font-family: 'Montserrat', sans-serif; }
  </style>
  
  <!-- Estrelas e Arco -->
  <path d="M 120 135 A 80 80 0 0 1 280 135" fill="none" stroke="#D6A15C" stroke-width="2" />
  <g class="trigo">
    <path d="M 200 105 L 203 111 L 210 111 L 204 115 L 206 122 L 200 118 L 194 122 L 196 115 L 190 111 L 197 111 Z" /> <!-- Star center -->
    <path d="M 170 115 L 173 119 L 178 119 L 174 122 L 175 127 L 170 124 L 165 127 L 166 122 L 162 119 L 167 119 Z" /> <!-- Star left 1 -->
    <path d="M 145 128 L 148 132 L 153 132 L 149 135 L 150 140 L 145 137 L 140 140 L 141 135 L 137 132 L 142 132 Z" /> <!-- Star left 2 -->
    <path d="M 230 115 L 233 119 L 238 119 L 234 122 L 235 127 L 230 124 L 225 127 L 226 122 L 222 119 L 227 119 Z" /> <!-- Star right 1 -->
    <path d="M 255 128 L 258 132 L 263 132 L 259 135 L 260 140 L 255 137 L 250 140 L 251 135 L 247 132 L 252 132 Z" /> <!-- Star right 2 -->
  </g>

  <!-- Cupcake Icon -->
  <g transform="translate(185, 80) scale(0.6)">
    <path class="vinho" d="M 10 30 Q 25 10 40 30 L 45 45 L 5 45 Z" />
    <rect class="trigo" x="10" y="45" width="30" height="15" rx="2" />
  </g>

  <!-- TIA CÉLIA -->
  <text x="200" y="180" text-anchor="middle" class="vinho serif" style="font-size: 52px; letter-spacing: 2px;">TIA CÉLIA</text>
  
  <!-- PADARIA & CONFEITARIA -->
  <g transform="translate(200, 205)">
    <line x1="-100" y1="-8" x2="-85" y2="-8" stroke="#D6A15C" stroke-width="2" />
    <text x="0" y="0" text-anchor="middle" class="trigo sans" style="font-size: 14px; font-weight: bold; letter-spacing: 3px;">PADARIA &amp; CONFEITARIA</text>
    <line x1="85" y1="-8" x2="100" y2="-8" stroke="#D6A15C" stroke-width="2" />
  </g>

  <!-- Trigo Footer -->
  <g class="trigo" transform="translate(200, 235) scale(0.8)">
    <path d="M -30 0 Q -15 15 0 0 Q -15 -15 -30 0" opacity="0.6" />
    <path d="M 30 0 Q 15 15 0 0 Q 15 -15 30 0" opacity="0.6" />
    <circle cx="0" cy="-5" r="4" class="vinho" /> <!-- Coffee bean placeholder center -->
  </g>

  <!-- DESDE 1972 -->
  <text x="200" y="260" text-anchor="middle" class="trigo sans" style="font-size: 10px; opacity: 0.8;">DESDE 1972</text>
</svg>
`)}`;

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Cuca Tradicional Alemã',
    category: 'Cucas Tradicionais',
    description: 'Massa fofinha com cobertura generosa de farofa crocante. Receita exclusiva mantida desde 1972.',
    price: 28.00,
    imageUrl: 'https://images.unsplash.com/photo-1601000223032-90161044c3f8?q=80&w=800&auto=format&fit=crop',
    altText: 'Cuca tradicional alemã com farofa crocante por cima',
    isDailySpecial: true
  },
  {
    id: '2',
    name: 'Torta Holandesa Gourmet',
    category: 'Tortas Artesanais RS',
    description: 'Camadas cremosas com o toque especial da Tia Célia e finalização com biscoitos finos.',
    price: 115.00,
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop',
    altText: 'Torta holandesa com cobertura de chocolate e biscoitos laterais'
  },
  {
    id: '3',
    name: 'Kit Festa Premium',
    category: 'Salgados',
    description: '100 salgadinhos variados e 50 docinhos artesanais para seu evento.',
    price: 240.00,
    imageUrl: 'https://images.unsplash.com/photo-1541533848490-bc8115cd6522?q=80&w=800&auto=format&fit=crop',
    altText: 'Bandeja com mini salgadinhos variados'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Maria Silva',
    role: 'Taquarense Fiel',
    text: 'A melhor cuca da região, sem dúvidas! O atendimento é sempre impecável e os produtos são sempre fresquinhos.',
    rating: 5,
    date: '2023-10-22'
  },
  {
    id: '2',
    author: 'Ricardo Santos',
    role: 'Cliente há 10 anos',
    text: 'Encomendei o bolo de aniversário da minha filha e superou as expectativas. Lindo e delicioso!',
    rating: 5,
    date: '2023-11-05'
  }
];
