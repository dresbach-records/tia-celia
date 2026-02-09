
import React, { useState } from 'react';
import AdminLayout from './AdminLayout';
import { INITIAL_PRODUCTS } from '../../constants';

const ManageProducts: React.FC = () => {
  const [products, setProducts] = useState(INITIAL_PRODUCTS.map(p => ({...p, active: true})));
  const [editingProduct, setEditingProduct] = useState<any>(null);

  const toggleStatus = (id: string) => {
    setProducts(products.map(p => p.id === id ? {...p, active: !p.active} : p));
  };

  return (
    <AdminLayout title="Catálogo de Produtos">
      <div className="space-y-8">
        <div className="flex justify-end">
          <button 
            onClick={() => setEditingProduct({ name: '', price: 0, category: 'Outros', description: '', altText: '', imageUrl: '' })}
            className="bg-vinho text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-vinho/20 hover:scale-105 transition-transform"
          >
            <span className="material-icons">add</span> Adicionar Produto
          </button>
        </div>

        {editingProduct ? (
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-vinho/10 animate-fadeIn">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-vinho">{editingProduct.id ? 'Editar Produto' : 'Novo Produto'}</h3>
              <button onClick={() => setEditingProduct(null)} className="text-slate-400 hover:text-vinho flex items-center gap-1">
                <span className="material-icons">close</span>Cancelar
              </button>
            </div>
            
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 border-b pb-2">Informações Básicas</h4>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nome do Produto (H3)</label>
                  <input type="text" defaultValue={editingProduct.name} className="w-full border border-vinho/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-vinho/20" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Preço (R$)</label>
                    <input type="number" defaultValue={editingProduct.price} className="w-full border border-vinho/10 rounded-xl px-4 py-3 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Categoria</label>
                    <select className="w-full border border-vinho/10 rounded-xl px-4 py-3 outline-none bg-white">
                      <option>Cucas</option>
                      <option>Tortas</option>
                      <option>Salgados</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Upload da Imagem</label>
                  <div className="border-2 border-dashed border-vinho/10 rounded-xl p-4 text-center hover:bg-vinho/5 transition-colors cursor-pointer">
                    <span className="material-icons text-slate-400">add_a_photo</span>
                    <p className="text-xs text-slate-400 mt-2">Clique ou arraste a foto WebP otimizada</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 bg-trigo/5 p-6 rounded-2xl">
                <h4 className="font-bold text-xs uppercase tracking-widest text-trigo border-b border-trigo/20 pb-2 flex items-center gap-2">
                  <span className="material-icons text-sm">trending_up</span> Otimização SEO
                </h4>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Meta Title</label>
                  <input type="text" placeholder="Ex: Torta de Morango em Taquara" className="w-full border border-trigo/20 rounded-xl px-4 py-3 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Texto Alternativo (Alt Text)</label>
                  <input type="text" defaultValue={editingProduct.altText} className="w-full border border-trigo/20 rounded-xl px-4 py-3 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Palavras-chave</label>
                  <input type="text" placeholder="taquara, rs, padaria, torta" className="w-full border border-trigo/20 rounded-xl px-4 py-3 outline-none" />
                </div>
              </div>

              <div className="md:col-span-2 pt-4">
                <button type="button" onClick={() => setEditingProduct(null)} className="w-full bg-vinho text-white font-bold py-4 rounded-xl shadow-lg shadow-vinho/20">
                  Salvar Produto no Catálogo
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-sm border border-vinho/5 overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <th className="px-6 py-4">Produto</th>
                  <th className="px-6 py-4">Preço</th>
                  <th className="px-6 py-4">Visibilidade</th>
                  <th className="px-6 py-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-vinho/5">
                {products.map(p => (
                  <tr key={p.id} className={`hover:bg-slate-50 transition-colors ${!p.active ? 'opacity-60' : ''}`}>
                    <td className="px-6 py-4 flex items-center gap-3">
                      <img src={p.imageUrl} className="w-12 h-12 rounded-lg object-cover shadow-sm" alt="" />
                      <div>
                        <p className="font-bold text-vinho text-sm">{p.name}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-tighter">{p.category}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-vinho">R$ {p.price.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => toggleStatus(p.id)}
                        className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase transition-all ${
                          p.active ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {p.active ? 'No Ar' : 'Pausado'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => setEditingProduct(p)} className="p-2 text-slate-400 hover:text-vinho"><span className="material-icons text-sm">edit</span></button>
                        <button className="p-2 text-slate-400 hover:text-red-500"><span className="material-icons text-sm">delete</span></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default ManageProducts;
