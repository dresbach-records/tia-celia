
import React from 'react';
import AdminLayout from './AdminLayout';
import { BUSINESS_INFO } from '../../constants';

const AdminSettings: React.FC = () => {
  return (
    <AdminLayout title="Configurações e Perfil">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Horários e Contatos */}
        <section className="bg-white p-8 rounded-3xl border border-vinho/10 shadow-sm space-y-6">
          <h3 className="font-bold text-vinho mb-6 flex items-center gap-2 border-b pb-4">
            <span className="material-icons text-trigo">schedule</span> Estabelecimento
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">WhatsApp Oficial (Exibe no Site)</label>
              <input 
                type="text" 
                defaultValue={BUSINESS_INFO.whatsapp} 
                className="w-full bg-slate-50 border border-vinho/5 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-vinho/10"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Telefone Fixo</label>
              <input 
                type="text" 
                defaultValue={BUSINESS_INFO.phone} 
                className="w-full bg-slate-50 border border-vinho/5 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-vinho/10"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Horário Semanal</label>
              <input 
                type="text" 
                defaultValue={BUSINESS_INFO.hours.week} 
                className="w-full bg-slate-50 border border-vinho/5 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-vinho/10"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Horário Fins de Semana</label>
              <input 
                type="text" 
                defaultValue={BUSINESS_INFO.hours.weekend} 
                className="w-full bg-slate-50 border border-vinho/5 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-vinho/10"
              />
            </div>
          </div>
          <button className="w-full bg-vinho text-white py-4 rounded-xl font-bold shadow-lg shadow-vinho/20 hover:scale-[1.01] transition-transform">
            Salvar Dados do Estabelecimento
          </button>
        </section>

        {/* Perfil e Segurança */}
        <div className="space-y-8">
          <section className="bg-white p-8 rounded-3xl border border-vinho/10 shadow-sm">
            <h3 className="font-bold text-vinho mb-6 flex items-center gap-2 border-b pb-4">
              <span className="material-icons text-trigo">person</span> Meu Perfil
            </h3>
            <div className="flex items-center gap-6 mb-6">
              <div className="w-20 h-20 bg-massa rounded-2xl flex items-center justify-center text-vinho font-bold text-2xl border border-vinho/10">
                TC
              </div>
              <div>
                <button className="text-xs font-bold text-vinho border border-vinho/20 px-4 py-2 rounded-lg hover:bg-vinho/5 transition-all">Alterar Foto</button>
                <p className="text-[10px] text-slate-400 mt-2">Formatos aceitos: JPG, PNG ou WebP.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Nome Completo</label>
                <input type="text" defaultValue="Administrador Tia Célia" className="w-full bg-slate-50 border border-vinho/5 rounded-xl px-4 py-3 outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">E-mail de Acesso</label>
                <input type="email" defaultValue="contato@tiacelia.com.br" className="w-full bg-slate-50 border border-vinho/5 rounded-xl px-4 py-3 outline-none" />
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl border border-vinho/10 shadow-sm">
            <h3 className="font-bold text-vinho mb-6 flex items-center gap-2 border-b pb-4">
              <span className="material-icons text-trigo">security</span> Segurança
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl">
                <div>
                  <p className="text-sm font-bold text-vinho">Verificação em 2 Etapas</p>
                  <p className="text-[10px] text-slate-500">Mais segurança para seu login</p>
                </div>
                <div className="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                </div>
              </div>
              <button className="text-xs font-bold text-vinho border-b border-vinho/20 hover:border-vinho pb-1">Alterar senha de acesso</button>
            </div>
          </section>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;
