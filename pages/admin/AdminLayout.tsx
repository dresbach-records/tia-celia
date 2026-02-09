
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LOGO_SVG } from '../../constants';

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children, title }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { label: 'Visão Geral', icon: 'dashboard', path: '/admin' },
    { label: 'Gestão de Conteúdo', icon: 'edit_note', path: '/admin/conteudo' },
    { label: 'Catálogo de Produtos', icon: 'inventory_2', path: '/admin/produtos' },
    { label: 'Pedidos e Consultas', icon: 'shopping_bag', path: '/admin/pedidos' },
    { label: 'Moderar Reviews', icon: 'reviews', path: '/admin/reviews' },
    { label: 'Configurações', icon: 'settings', path: '/admin/configuracoes' },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full p-6 max-h-screen overflow-hidden">
      <div className="flex flex-col items-center gap-3 mb-8 pb-6 border-b border-white/10 shrink-0">
        <div className="w-16 h-16 bg-white rounded-2xl p-2 shadow-xl shrink-0">
          <img src={LOGO_SVG} alt="Logo" className="w-full h-full object-contain" />
        </div>
        <div className="text-center">
          <h1 className="font-serif font-bold tracking-tight text-lg text-white">TIA CÉLIA</h1>
          <p className="text-[9px] text-trigo uppercase tracking-[0.2em] font-bold">PAINEL ADMINISTRATIVO</p>
        </div>
      </div>
      
      <nav className="flex-1 space-y-2 overflow-y-auto pr-1 scroll-hide">
        {menuItems.map(item => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.path}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className={`group flex items-center gap-4 px-4 py-3.5 rounded-2xl font-semibold transition-all duration-300 text-sm ${
                isActive 
                  ? 'bg-white text-vinho shadow-lg shadow-black/10' 
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className={`material-icons text-xl transition-colors shrink-0 ${
                isActive ? 'text-vinho' : 'text-trigo group-hover:text-white'
              }`}>
                {item.icon}
              </span>
              <span className="whitespace-nowrap">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-white/10 space-y-2 shrink-0">
        <Link to="/" className="flex items-center gap-3 px-4 py-3 text-white/50 hover:text-white text-xs font-bold transition-all rounded-xl hover:bg-white/5">
          <span className="material-icons text-lg shrink-0">visibility</span>
          <span>Ver Site Público</span>
        </Link>
        <Link to="/admin/login" className="flex items-center gap-3 px-4 py-3 text-red-300 hover:text-red-100 font-bold text-xs transition-all rounded-xl hover:bg-red-500/10">
          <span className="material-icons text-lg shrink-0">logout</span>
          <span>Sair do Sistema</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col font-sans">
      {/* Header Mobile - Fixo apenas no topo em mobile */}
      <header className="lg:hidden bg-vinho text-white h-16 px-4 flex justify-between items-center sticky top-0 z-[60] shadow-lg">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSidebarOpen(true)} 
            className="p-2 hover:bg-white/10 rounded-xl transition-colors active:scale-95"
          >
            <span className="material-icons">menu</span>
          </button>
          <span className="font-bold text-xs uppercase tracking-widest text-trigo">Painel</span>
        </div>
        <div className="h-10 w-10 bg-white rounded-lg p-1.5 shadow-md">
          <img src={LOGO_SVG} alt="Logo" className="w-full h-full object-contain" />
        </div>
      </header>

      <div className="flex flex-1 relative">
        {/* Sidebar Desktop - Fixa e travada à esquerda */}
        <aside className="w-72 bg-vinho hidden lg:flex flex-col fixed top-0 left-0 bottom-0 h-full shadow-2xl z-50">
          <SidebarContent />
        </aside>

        {/* Mobile Drawer (Overlay de menu lateral) */}
        {isSidebarOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <div 
              className="absolute inset-0 bg-vinho/40 backdrop-blur-sm transition-opacity duration-300" 
              onClick={() => setIsSidebarOpen(false)}
            ></div>
            <aside className="absolute left-0 top-0 bottom-0 w-80 bg-vinho text-white shadow-2xl animate-slide-in flex flex-col z-[80]">
              <div className="p-4 flex justify-end">
                <button 
                  onClick={() => setIsSidebarOpen(false)} 
                  className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                >
                  <span className="material-icons text-sm">close</span>
                </button>
              </div>
              <SidebarContent />
            </aside>
          </div>
        )}

        {/* Conteúdo Principal - Afastado 72 unidades para não ficar sob a sidebar no Desktop */}
        <main className="flex-1 lg:ml-72 p-6 lg:p-12 min-h-screen">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-3xl lg:text-4xl font-serif font-bold text-vinho">{title}</h2>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Servidor Online • Taquara/RS</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4 bg-white px-5 py-3 rounded-2xl shadow-sm border border-vinho/5 hover:shadow-md transition-shadow">
                <div className="text-right hidden sm:block">
                  <p className="text-[9px] font-bold text-slate-400 uppercase leading-none tracking-tighter">Administrador</p>
                  <p className="text-sm font-bold text-vinho">Adm Tia Célia</p>
                </div>
                <div className="w-11 h-11 bg-vinho rounded-xl flex items-center justify-center text-trigo font-bold shadow-inner ring-4 ring-vinho/5">
                  TC
                </div>
              </div>
            </div>
            
            <div className="animate-fadeIn">
              {children}
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @keyframes slide-in { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        .animate-slide-in { animation: slide-in 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
        .scroll-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

export default AdminLayout;
