
import React from 'react';
import AdminLayout from './AdminLayout';
import { INITIAL_PRODUCTS } from '../../constants';

const AdminDashboard: React.FC = () => {
  return (
    <AdminLayout title="Visão Geral">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Clicks WhatsApp', val: '1.284', trend: '+12%', color: 'vinho' },
          { label: 'Leads Pendentes', val: '18', trend: 'Urgente', color: 'trigo' },
          { label: 'Reviews Site', val: '4.8', trend: 'Excelente', color: 'vinho' },
          { label: 'Produtos Ativos', val: '84', trend: 'No Ar', color: 'trigo' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-vinho/5 hover:border-trigo/30 transition-colors">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{stat.label}</p>
            <div className="flex items-end gap-2">
              <h3 className={`text-2xl font-bold text-${stat.color}`}>{stat.val}</h3>
              <span className="text-[10px] text-green-500 font-bold mb-1">{stat.trend}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-vinho/5 overflow-hidden">
          <div className="p-6 border-b border-vinho/5 flex justify-between items-center bg-vinho/5">
            <h3 className="font-bold text-vinho">Últimos Pedidos</h3>
            <button className="text-xs font-bold text-trigo uppercase tracking-widest hover:underline">Ver Todos</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <th className="px-6 py-4">Cliente</th>
                  <th className="px-6 py-4">Interesse</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-vinho/5">
                {[
                  { name: 'Maria Helena', item: 'Torta Holandesa', status: 'Novo' },
                  { name: 'João Carlos', item: 'Cuca de Coco', status: 'Atendido' },
                  { name: 'Patrícia Lima', item: 'Kit Festa', status: 'Novo' },
                ].map((row, i) => (
                  <tr key={i} className="text-sm">
                    <td className="px-6 py-4 font-bold text-vinho">{row.name}</td>
                    <td className="px-6 py-4 text-slate-500">{row.item}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[8px] font-bold uppercase ${row.status === 'Novo' ? 'bg-vinho/10 text-vinho' : 'bg-green-100 text-green-600'}`}>{row.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-vinho/5">
          <h3 className="font-bold text-vinho mb-6 pb-2 border-b border-vinho/5">Dicas de SEO Local</h3>
          <div className="space-y-4">
            <div className="bg-trigo/10 p-4 rounded-2xl border border-trigo/20">
              <p className="text-xs font-bold text-trigo uppercase mb-1">Dica #1</p>
              <p className="text-xs text-vinho leading-relaxed">Mencione sempre "Padaria em Taquara/RS" nas descrições de novos produtos.</p>
            </div>
            <div className="bg-vinho/5 p-4 rounded-2xl border border-vinho/10">
              <p className="text-xs font-bold text-vinho uppercase mb-1">Atenção</p>
              <p className="text-xs text-slate-600 leading-relaxed">Você tem 3 produtos sem "Alt Text" nas imagens. Isso prejudica o ranking.</p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
