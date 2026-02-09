
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LOGO_SVG } from '../../constants';

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Login simplificado para demonstração
    if (email && password) {
      navigate('/admin');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-massa flex items-center justify-center px-4 overflow-y-auto py-10">
      <div className="bg-white p-8 lg:p-12 rounded-3xl shadow-2xl border border-vinho/5 w-full max-w-md my-auto">
        <div className="text-center mb-10">
          <div className="w-32 h-32 bg-white rounded-2xl mx-auto mb-6 flex items-center justify-center overflow-hidden border border-vinho/10 p-2 shadow-inner">
            <img src={LOGO_SVG} alt="Logo Tia Célia" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-2xl font-bold text-vinho">Painel da Empresa</h1>
          <p className="text-slate-500 text-sm mt-2">Padaria Tia Célia - Gestão Interna</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-vinho uppercase tracking-widest mb-2">E-mail Corporativo</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 border border-vinho/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-vinho/20 outline-none transition-all"
              placeholder="admin@tiacelia.com.br"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-vinho uppercase tracking-widest mb-2">Senha de Acesso</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-vinho/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-vinho/20 outline-none transition-all"
              placeholder="••••••••"
              required
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-vinho text-white font-bold py-4 rounded-xl shadow-lg shadow-vinho/20 hover:scale-[1.02] transition-transform"
          >
            Acessar Sistema
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center">
            <button 
              onClick={() => navigate('/')}
              className="text-xs font-bold text-slate-400 hover:text-vinho transition-colors flex items-center gap-1"
            >
              <span className="material-icons text-sm">arrow_back</span>
              Voltar ao Site
            </button>
            <p className="text-xs text-slate-300 italic">v2.1.0-stable</p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
