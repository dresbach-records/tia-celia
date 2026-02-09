
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const VisitUs: React.FC = () => {
  return (
    <div className="page-transition py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h1 className="text-5xl font-serif font-bold text-vinho mb-8">Venha nos Visitar</h1>
            <p className="text-lg text-slate-600 mb-12">
              Estamos localizados no coração de Taquara, prontos para te receber com o cheirinho de pão fresco e um café quentinho.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-trigo/10 text-trigo rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-icons">location_on</span>
                </div>
                <div>
                  <h3 className="font-bold text-vinho text-xl mb-1">Nosso Endereço</h3>
                  <p className="text-slate-500">{BUSINESS_INFO.address}</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-trigo/10 text-trigo rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-icons">schedule</span>
                </div>
                <div>
                  <h3 className="font-bold text-vinho text-xl mb-1">Horário de Atendimento</h3>
                  <p className="text-slate-500">{BUSINESS_INFO.hours.week}</p>
                  <p className="text-slate-500">{BUSINESS_INFO.hours.weekend}</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-trigo/10 text-trigo rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-icons">phone</span>
                </div>
                <div>
                  <h3 className="font-bold text-vinho text-xl mb-1">Telefone e WhatsApp</h3>
                  <p className="text-slate-500">{BUSINESS_INFO.phone}</p>
                  <p className="text-slate-500">{BUSINESS_INFO.whatsapp} (WhatsApp)</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Confeitaria+Tia+Celia+Taquara"
                target="_blank"
                className="bg-vinho text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 shadow-lg"
              >
                <span className="material-icons text-sm">directions</span>
                Como Chegar
              </a>
            </div>
          </div>

          <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            {/* Embedded map placeholder */}
            <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
               <div className="text-center p-8">
                 <span className="material-icons text-6xl text-vinho mb-4">map</span>
                 <p className="text-vinho font-bold">Mapa de Taquara/RS</p>
                 <p className="text-sm text-slate-500">Visualize nossa localização privilegiada no centro.</p>
               </div>
            </div>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3489.837785898642!2d-50.78822452431586!3d-29.654099613285595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9519191f006c8605%3A0xcf18553d00874a0c!2sConfeitaria%20Tia%20Celia!5e1!3m2!1spt-BR!2sbr!4v1770676197517!5m2!1spt-BR!2sbr" 
              className="absolute inset-0 w-full h-full border-0" 
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitUs;
