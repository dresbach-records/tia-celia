
import React from 'react';
import AdminLayout from './AdminLayout';
import { INITIAL_REVIEWS } from '../../constants';

const ManageReviews: React.FC = () => {
  return (
    <AdminLayout title="Moderação de Reviews">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {INITIAL_REVIEWS.map(review => (
          <div key={review.id} className="bg-white p-6 rounded-2xl border border-vinho/10 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 bg-green-500 text-white text-[8px] font-bold uppercase tracking-widest">Aprovado</div>
            <div className="flex gap-4 items-center mb-4">
              <div className="w-10 h-10 bg-massa rounded-full flex items-center justify-center font-bold text-vinho">{review.author[0]}</div>
              <div>
                <h4 className="font-bold text-vinho text-sm">{review.author}</h4>
                <div className="flex text-trigo">
                  {[...Array(5)].map((_, i) => <span key={i} className="material-icons text-[10px]">star</span>)}
                </div>
              </div>
            </div>
            <p className="text-slate-500 text-xs italic line-clamp-3 mb-6">"{review.text}"</p>
            <div className="flex justify-end gap-2 pt-4 border-t border-slate-50">
              <button className="p-2 text-slate-400 hover:text-red-500 transition-colors"><span className="material-icons">delete</span></button>
              <button className="bg-vinho/5 text-vinho px-4 py-2 rounded-lg text-[10px] font-bold">Ocultar do Site</button>
            </div>
          </div>
        ))}
        
        {/* Pending review example */}
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 shadow-sm relative">
          <div className="absolute top-0 right-0 p-2 bg-amber-500 text-white text-[8px] font-bold uppercase tracking-widest">Pendente</div>
          <div className="flex gap-4 items-center mb-4">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-amber-600">M</div>
            <div>
              <h4 className="font-bold text-amber-900 text-sm">Maurício Fritz</h4>
              <p className="text-[10px] text-amber-600">Há 15 minutos</p>
            </div>
          </div>
          <p className="text-amber-800 text-xs italic mb-6">"Melhor café da manhã de Taquara. O atendimento da família é o diferencial!"</p>
          <div className="flex justify-end gap-2 pt-4">
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-[10px] font-bold flex items-center gap-1 shadow-sm">
              <span className="material-icons text-xs">check</span> Aprovar Agora
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ManageReviews;
