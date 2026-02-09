
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { BUSINESS_INFO, LOGO_SVG } from './constants';
import Home from './pages/Home';
import Products from './pages/Products';
import History from './pages/History';
import ReviewsPage from './pages/Reviews';
import VisitUs from './pages/VisitUs';
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import ManageProducts from './pages/admin/ManageProducts';
import ManageOrders from './pages/admin/ManageOrders';
import ManageReviews from './pages/admin/ManageReviews';
import AdminSettings from './pages/admin/Settings';
import EditContent from './pages/admin/EditContent';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');
  if (isAdminPath) return null;

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-vinho/10 z-50">
      <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <img src={LOGO_SVG} alt="Logo Padaria Tia Célia" className="h-20 w-auto object-contain transform scale-125" />
        </Link>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-vinho">
          <span className="material-icons">{isMenuOpen ? 'close' : 'menu'}</span>
        </button>
        <nav className="hidden md:flex items-center gap-8 font-medium">
          <Link to="/" className="hover:text-trigo transition-colors text-vinho">Home</Link>
          <Link to="/produtos" className="hover:text-trigo transition-colors text-vinho">Produtos</Link>
          <Link to="/historia" className="hover:text-trigo transition-colors text-vinho">História</Link>
          <Link to="/avaliacoes" className="hover:text-trigo transition-colors text-vinho">Avaliações</Link>
          <Link to="/visite-nos" className="hover:text-trigo transition-colors text-vinho">Visite-nos</Link>
          <a href={`https://wa.me/${BUSINESS_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="bg-vinho text-white px-6 py-2.5 rounded-full flex items-center gap-2 hover:bg-vinho/90 transition-all shadow-md shadow-vinho/20">
             <span className="material-icons text-sm">chat</span>
            WhatsApp
          </a>
        </nav>
        {isMenuOpen && (
          <div className="absolute top-20 left-0 w-full bg-white border-b border-vinho/10 p-6 flex flex-col gap-4 shadow-xl md:hidden">
            <Link onClick={() => setIsMenuOpen(false)} to="/" className="text-lg font-medium text-vinho">Home</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/produtos" className="text-lg font-medium text-vinho">Produtos</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/historia" className="text-lg font-medium text-vinho">História</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/avaliacoes" className="text-lg font-medium text-vinho">Avaliações</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/visite-nos" className="text-lg font-medium text-vinho">Visite-nos</Link>
          </div>
        )}
      </div>
    </header>
  );
};

const Footer: React.FC = () => {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');
  if (isAdminPath) return null;

  return (
    <footer className="bg-white border-t border-vinho/10 py-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        <div>
          <img src={LOGO_SVG} alt="Logo Padaria Tia Célia" className="h-28 w-auto mb-4 mx-auto md:mx-0 object-contain" />
          <h2 className="font-serif text-2xl text-vinho font-bold mb-4">{BUSINESS_INFO.name}</h2>
          <p className="text-slate-500 leading-relaxed max-w-xs mx-auto md:mx-0">Levando doçura e tradição para a mesa dos taquarenses desde 1972. 364 dias por ano com você.</p>
        </div>
        <div>
          <h3 className="font-bold text-vinho uppercase tracking-widest text-sm mb-6">Contatos</h3>
          <ul className="space-y-4 text-slate-600">
            <li className="flex items-center justify-center md:justify-start gap-3"><span className="material-icons text-trigo">place</span>{BUSINESS_INFO.address}</li>
            <li className="flex items-center justify-center md:justify-start gap-3"><span className="material-icons text-trigo">phone</span>{BUSINESS_INFO.phone}</li>
            <li className="flex items-center justify-center md:justify-start gap-3"><span className="material-icons text-trigo">schedule</span>Aberto diariamente</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-vinho uppercase tracking-widest text-sm mb-6">Redes Sociais</h3>
          <div className="flex justify-center md:justify-start gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-creme flex items-center justify-center border border-vinho/5"><span className="material-icons text-vinho text-sm">photo_camera</span></a>
            <a href="#" className="w-10 h-10 rounded-full bg-creme flex items-center justify-center border border-vinho/5"><span className="material-icons text-vinho text-sm">facebook</span></a>
            <a href={`https://wa.me/${BUSINESS_INFO.whatsapp}`} className="w-10 h-10 rounded-full bg-creme flex items-center justify-center border border-vinho/5"><span className="material-icons text-vinho text-sm">chat</span></a>
          </div>
          <div className="mt-8">
             <Link to="/admin/login" className="text-xs font-bold text-vinho/40 hover:text-vinho transition-colors flex items-center justify-center md:justify-start gap-1">
               <span className="material-icons text-[14px]">lock</span>Área Administrativa
             </Link>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-vinho/5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Padaria Tia Célia. Taquara/RS.
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<div className="pt-20"><Home /></div>} />
            <Route path="/produtos" element={<div className="pt-20"><Products /></div>} />
            <Route path="/historia" element={<div className="pt-20"><History /></div>} />
            <Route path="/avaliacoes" element={<div className="pt-20"><ReviewsPage /></div>} />
            <Route path="/visite-nos" element={<div className="pt-20"><VisitUs /></div>} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/conteudo" element={<EditContent />} />
            <Route path="/admin/produtos" element={<ManageProducts />} />
            <Route path="/admin/pedidos" element={<ManageOrders />} />
            <Route path="/admin/reviews" element={<ManageReviews />} />
            <Route path="/admin/configuracoes" element={<AdminSettings />} />
          </Routes>
        </main>
        <Footer />
        <Routes>
          <Route path="/admin/*" element={null} />
          <Route path="*" element={
            <a href={`https://wa.me/${BUSINESS_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-2 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center w-16 h-16">
               <span className="material-icons text-4xl">chat</span>
            </a>
          } />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
