
import React, { useState } from 'react';
import { INITIAL_PRODUCTS, BUSINESS_INFO } from '../constants';

const Products: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Todas');
  const categories = ['Todas', 'Cucas Tradicionais', 'Tortas Artesanais RS', 'Salgados', 'Café da manhã Taquara'];

  const filteredProducts = activeCategory === 'Todas' 
    ? INITIAL_PRODUCTS 
    : INITIAL_PRODUCTS.filter(p => p.category === activeCategory || activeCategory === 'Todas');

  return (
    <div className="page-transition py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif font-bold text-vinho mb-4">Nossas Delícias Artesanais</h1>
          <p className="text-slate-500 max-w-2xl mx-auto">Desde 1972, preservando as receitas tradicionais que fazem parte da história de Taquara. Qualidade artesanal em cada detalhe.</p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === cat 
                ? 'bg-vinho text-white shadow-lg' 
                : 'bg-white text-vinho border border-vinho/10 hover:bg-vinho/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-vinho/5">
              <div className="h-56 overflow-hidden bg-massa">
                <img 
                  src={product.imageUrl} 
                  alt={product.altText} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <span className="text-[10px] uppercase font-bold text-trigo tracking-widest mb-1 block">{product.category}</span>
                <h3 className="text-lg font-bold text-vinho mb-3">{product.name}</h3>
                <p className="text-slate-500 text-sm mb-6 h-10 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center pt-4 border-t border-vinho/5">
                  <span className="text-vinho font-bold">R$ {product.price.toFixed(2)}</span>
                  <a 
                    href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=Olá! Gostaria de consultar a disponibilidade de: ${product.name}`}
                    target="_blank"
                    className="flex items-center gap-2 text-xs font-bold text-vinho hover:text-trigo transition-colors"
                  >
                    Consultar
                    <span className="material-icons text-xs">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Order CTA */}
        <div className="mt-20 bg-vinho text-white rounded-3xl p-8 lg:p-16 text-center">
          <h2 className="text-3xl font-serif mb-6">Deseja uma encomenda personalizada?</h2>
          <p className="text-white/70 mb-10 max-w-xl mx-auto">Atendemos pedidos para festas, eventos e casamentos. Bolos sob medida e buffet de salgados artesanais.</p>
          <a 
            href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=Olá! Gostaria de fazer um orçamento para uma encomenda personalizada.`}
            className="inline-block bg-trigo text-white px-10 py-4 rounded-full font-bold shadow-xl hover:scale-105 transition-transform"
          >
            Falar com Atendente
          </a>
        </div>
      </div>
    </div>
  );
};

export default Products;
