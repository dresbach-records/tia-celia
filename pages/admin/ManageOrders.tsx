
import React, { useState } from 'react';
import AdminLayout from './AdminLayout';
import { BUSINESS_INFO } from '../../constants';

const ManageOrders: React.FC = () => {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const mockOrders = [
    { id: '#1284', client: 'Ana Paula', phone: '51998877665', items: '2 Cucas Alemãs, 1 Torta Holandesa', message: 'Gostaria de saber se tem a cuca fresca para hoje à tarde.', date: 'Há 5 min', status: 'Novo' },
    { id: '#1283', client: 'Marcos Silva', phone: '51992233445', items: 'Kit Festa Premium', message: 'Orçamento para aniversário dia 20.', date: 'Há 2h', status: 'Atendido' },
    { id: '#1282', client: 'Carla Dias', phone: '51988774411', items: 'Torta Marta Rocha', message: 'Tamanho médio para 15 pessoas.', date: 'Ontem', status: 'Novo' },
  ];

  return (
    <AdminLayout title="Pedidos e Consultas">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Inbox List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-2xl shadow-sm border border-vinho/5 overflow-hidden">
            <div className="p-4 bg-vinho/5 border-b border-vinho/5">
              <h3 className="text-xs font-bold text-vinho uppercase tracking-widest">Inbox de Mensagens</h3>
            </div>
            <div className="divide-y divide-vinho/5">
              {mockOrders.map(order => (
                <div 
                  key={order.id} 
                  onClick={() => setSelectedOrder(order)}
                  className={`p-4 cursor-pointer hover:bg-slate-50 transition-colors ${selectedOrder?.id === order.id ? 'bg-trigo/5 border-l-4 border-trigo' : ''}`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold text-vinho text-sm">{order.client}</span>
                    <span className="text-[10px] text-slate-400">{order.date}</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">{order.items}</p>
                  {order.status === 'Novo' && <span className="mt-2 inline-block w-2 h-2 rounded-full bg-vinho"></span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detail View */}
        <div className="lg:col-span-2">
          {selectedOrder ? (
            <div className="bg-white rounded-3xl shadow-sm border border-vinho/5 p-8 animate-fadeIn">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-vinho mb-1">{selectedOrder.client}</h3>
                  <p className="text-sm text-slate-400">ID do Lead: {selectedOrder.id} • Recebido via Site</p>
                </div>
                <span className={`px-4 py-1 rounded-full text-xs font-bold uppercase ${selectedOrder.status === 'Novo' ? 'bg-vinho text-white' : 'bg-green-100 text-green-700'}`}>
                  {selectedOrder.status}
                </span>
              </div>

              <div className="space-y-6">
                <div className="bg-creme p-6 rounded-2xl">
                  <p className="text-xs font-bold text-trigo uppercase tracking-widest mb-3">Interesse Demonstrado</p>
                  <p className="text-lg font-bold text-vinho">{selectedOrder.items}</p>
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Mensagem do Cliente</p>
                  <p className="text-slate-600 bg-slate-50 p-6 rounded-2xl italic leading-relaxed">
                    "{selectedOrder.message}"
                  </p>
                </div>

                <div className="pt-8 border-t border-slate-100 flex gap-4">
                  <a 
                    href={`https://wa.me/${selectedOrder.phone}?text=Olá ${selectedOrder.client}, recebemos sua consulta sobre ${selectedOrder.items} através do nosso site.`}
                    target="_blank"
                    className="flex-1 bg-green-500 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-500/20 hover:scale-[1.02] transition-transform"
                  >
                    <span className="material-icons">chat</span> Responder no WhatsApp
                  </a>
                  <button className="px-6 bg-slate-100 text-slate-400 rounded-xl hover:bg-slate-200 transition-colors">
                    <span className="material-icons">archive</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center bg-white rounded-3xl border border-dashed border-vinho/10 text-slate-400 p-12 text-center">
              <span className="material-icons text-6xl mb-4">mail_outline</span>
              <p className="text-lg font-serif italic">Selecione uma consulta para visualizar os detalhes e responder ao cliente de Taquara.</p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default ManageOrders;
