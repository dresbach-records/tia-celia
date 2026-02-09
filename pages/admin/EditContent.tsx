
import React, { useState } from 'react';
import AdminLayout from './AdminLayout';

const EditContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'history'>('home');

  return (
    <AdminLayout title="Gestão de Conteúdo">
      <div className="bg-white rounded-3xl shadow-sm border border-vinho/5 overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-vinho/5">
          <button 
            onClick={() => setActiveTab('home')}
            className={`flex-1 py-4 text-sm font-bold uppercase tracking-widest transition-all ${
              activeTab === 'home' ? 'text-vinho bg-vinho/5 border-b-2 border-vinho' : 'text-slate-400 hover:text-vinho'
            }`}
          >
            Editar Home
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-4 text-sm font-bold uppercase tracking-widest transition-all ${
              activeTab === 'history' ? 'text-vinho bg-vinho/5 border-b-2 border-vinho' : 'text-slate-400 hover:text-vinho'
            }`}
          >
            Editar História
          </button>
        </div>

        <div className="p-8 lg:p-12">
          {activeTab === 'home' ? (
            <div className="space-y-8 animate-fadeIn">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <h4 className="font-serif text-xl font-bold text-vinho">Destaque do Dia</h4>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Título do Destaque</label>
                    <input type="text" defaultValue="Cuca Tradicional Alemã" className="w-full border border-vinho/10 rounded-xl px-4 py-3 outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Texto de Chamada</label>
                    <textarea rows={4} className="w-full border border-vinho/10 rounded-xl px-4 py-3 outline-none">Massa fofinha com cobertura generosa de farofa crocante. Receita exclusiva mantida desde 1972.</textarea>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-4 text-center">Imagem em Destaque (Banner)</label>
                  <div className="aspect-video bg-slate-100 rounded-3xl overflow-hidden border-2 border-dashed border-vinho/10 flex flex-col items-center justify-center group cursor-pointer hover:bg-vinho/5 transition-all">
                    <img src="https://images.unsplash.com/photo-1601000223032-90161044c3f8?q=80&w=400" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt="" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                      <span className="bg-white text-vinho px-4 py-2 rounded-xl font-bold text-xs shadow-xl">Trocar Imagem</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pt-8 border-t border-slate-50">
                <button className="bg-vinho text-white px-10 py-4 rounded-xl font-bold shadow-xl shadow-vinho/20">
                  Publicar Alterações na Home
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-8 animate-fadeIn">
              <h4 className="font-serif text-xl font-bold text-vinho">Trajetória de 53 Anos</h4>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-4">Texto Principal (Storytelling)</label>
                <div className="border border-vinho/10 rounded-2xl overflow-hidden shadow-inner bg-slate-50 p-6 min-h-[400px]">
                  <p className="text-slate-700 leading-relaxed mb-4">A jornada da Padaria Tia Célia começou em uma pequena cozinha em 1972...</p>
                  <p className="text-slate-700 leading-relaxed">Movida pela paixão de Dona Célia por massas fofas e aromas que confortam a alma, o que começou como uma simples fornada caseira logo se tornou o ponto de referência para cucas tradicionais em Taquara/RS.</p>
                  {/* Simulação de um editor rich text */}
                  <div className="mt-8 pt-8 border-t border-slate-200 text-center">
                    <button className="text-vinho font-bold text-xs underline decoration-trigo/50">Abrir Editor Avançado</button>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="aspect-square bg-slate-100 rounded-2xl border border-vinho/5 flex items-center justify-center relative group">
                      <span className="material-icons text-slate-300">image</span>
                      <button className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 bg-vinho/10 flex items-center justify-center transition-opacity">
                         <span className="material-icons text-white">add_a_photo</span>
                      </button>
                   </div>
                 ))}
              </div>
              <div className="pt-8 border-t border-slate-50">
                <button className="bg-vinho text-white px-10 py-4 rounded-xl font-bold shadow-xl shadow-vinho/20">
                  Salvar Linha do Tempo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default EditContent;
