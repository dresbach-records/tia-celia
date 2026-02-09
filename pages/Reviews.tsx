
import React from 'react';
import { INITIAL_REVIEWS } from '../constants';

const ReviewsPage: React.FC = () => {
  return (
    <div className="page-transition py-20 bg-massa/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif font-bold text-vinho mb-4">O que dizem sobre nós</h1>
          <div className="flex justify-center items-center gap-2 text-trigo mb-4">
            <span className="material-icons">star</span>
            <span className="material-icons">star</span>
            <span className="material-icons">star</span>
            <span className="material-icons">star</span>
            <span className="material-icons">star</span>
            <span className="text-vinho font-bold ml-2">4.8 / 5.0</span>
          </div>
          <p className="text-slate-500">Mais de 1.250 avaliações de clientes satisfeitos em Taquara e região.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INITIAL_REVIEWS.map(review => (
            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-vinho/5">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-vinho/10 rounded-full flex items-center justify-center font-bold text-vinho">
                  {review.author.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-vinho">{review.author}</h3>
                  <p className="text-xs text-trigo font-medium uppercase tracking-widest">{review.role}</p>
                </div>
              </div>
              <div className="flex text-trigo mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="material-icons text-sm">star</span>
                ))}
              </div>
              <p className="text-slate-600 italic leading-relaxed">"{review.text}"</p>
              <p className="text-[10px] text-slate-400 mt-6 uppercase">{new Date(review.date).toLocaleDateString('pt-BR')}</p>
            </div>
          ))}
          
          {/* Static fillers for design depth */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-vinho/5 opacity-80">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-vinho/10 rounded-full flex items-center justify-center font-bold text-vinho">J</div>
              <div>
                <h3 className="font-bold text-vinho">Juliana Mendes</h3>
                <p className="text-xs text-trigo font-medium">Empresária</p>
              </div>
            </div>
            <p className="text-slate-600 italic">"Tradicionalismo e qualidade definem a Tia Célia. Um pedaço da história de Taquara em forma de pão."</p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <button className="bg-vinho text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform shadow-lg">
            Deixar uma avaliação
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;
