
import React from 'react';
import { Link } from 'react-router-dom';
import { INITIAL_PRODUCTS, BUSINESS_INFO } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden bg-massa">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="z-10">
            <span className="text-trigo font-bold tracking-widest uppercase text-sm mb-4 block">Desde 1972</span>
            <h1 className="text-5xl lg:text-7xl font-serif font-bold text-vinho leading-tight mb-8">
              Tradição e Sabor <span className="text-trigo italic underline decoration-vinho/10">Artesanal</span> em Taquara
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
              Há 53 anos fazendo nossas tortas e cucas para você. Sabor que atravessa gerações com o carinho que sua família merece.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                className="bg-vinho text-white px-8 py-4 rounded-full text-lg font-bold hover:shadow-xl transition-all transform hover:-translate-y-1 shadow-lg shadow-vinho/20"
              >
                Peça pelo WhatsApp
              </a>
              <Link 
                to="/produtos"
                className="border-2 border-trigo text-trigo px-8 py-4 rounded-full text-lg font-bold hover:bg-trigo hover:text-white transition-all flex items-center justify-center"
              >
                Ver Cardápio
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-trigo/10 rounded-full blur-3xl"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop" 
                alt="Pães artesanais saindo do forno da Tia Célia" 
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-vinho mb-4">Nossas Especialidades</h2>
          <div className="w-24 h-1 bg-trigo mx-auto"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          {INITIAL_PRODUCTS.map(product => (
            <div key={product.id} className="group bg-massa rounded-2xl overflow-hidden hover:shadow-2xl transition-all border border-trigo/5">
              <div className="h-64 overflow-hidden">
                <img 
                  src={product.imageUrl} 
                  alt={product.altText} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-vinho mb-2">{product.name}</h3>
                <p className="text-slate-500 text-sm mb-6 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-trigo font-bold text-lg">R$ {product.price.toFixed(2)}</span>
                  <a 
                    href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=Gostaria de pedir: ${product.name}`}
                    className="p-2 bg-vinho text-white rounded-lg hover:bg-vinho/90 transition-colors"
                  >
                    <span className="material-icons text-sm">shopping_cart</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Local Authority Section */}
      <section className="py-24 bg-vinho text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
             <div className="grid grid-cols-2 gap-4">
               <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=400&auto=format&fit=crop" className="rounded-2xl h-48 w-full object-cover" alt="Interior da padaria" />
               <img src="https://images.unsplash.com/photo-1581339399838-2a120c18bba3?q=80&w=400&auto=format&fit=crop" className="rounded-2xl h-48 w-full object-cover mt-8" alt="Tortas artesanais RS" />
             </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl font-serif font-bold mb-8">53 Anos de Tradição e Amor</h2>
            <p className="text-lg text-white/80 leading-relaxed mb-8">
              Fundada em 1972, a Padaria e Confeitaria Tia Célia nasceu de um sonho familiar de trazer o melhor da panificação para a comunidade de Taquara. Ao longo de cinco décadas, mantivemos nossas receitas originais, evoluindo sem perder a essência do "feita em casa".
            </p>
            <div className="flex gap-12">
              <div>
                <span className="block text-4xl font-serif font-bold text-trigo">50k+</span>
                <span className="text-sm uppercase tracking-widest opacity-60">Clientes</span>
              </div>
              <div>
                <span className="block text-4xl font-serif font-bold text-trigo">364</span>
                <span className="text-sm uppercase tracking-widest opacity-60">Dias/Ano</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
