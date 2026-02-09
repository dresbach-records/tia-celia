
import React from 'react';

const History: React.FC = () => {
  return (
    <div className="page-transition py-20">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-5xl font-serif font-bold text-vinho mb-12 text-center">Nossa História em Taquara</h1>
        
        <div className="prose prose-lg max-w-none text-slate-700 leading-relaxed space-y-8">
          <p className="first-letter:text-5xl first-letter:font-serif first-letter:text-trigo first-letter:mr-3 first-letter:float-left">
            A jornada da Padaria Tia Célia começou em uma pequena cozinha em 1972. Movida pela paixão de Dona Célia por massas fofas e aromas que confortam a alma, o que começou como uma simples fornada caseira logo se tornou o ponto de referência para cucas tradicionais e pães quentes em toda a região de Taquara.
          </p>

          <img 
            src="https://images.unsplash.com/photo-1595122245592-45451100f247?q=80&w=1200&auto=format&fit=crop" 
            alt="Mãos artesanais trabalhando a massa na Padaria Tia Célia" 
            className="rounded-3xl shadow-xl w-full h-[400px] object-cover my-12"
          />

          <h2 className="text-3xl font-serif font-bold text-vinho italic">Mais de Meio Século de Excelência</h2>
          <p>
            Diferente das grandes indústrias, aqui o tempo é respeitado. Nossos processos de fermentação natural garantem pães mais saudáveis e saborosos. As famosas "Cucas da Tia Célia" seguem a mesma receita de 50 anos atrás, passada de geração em geração, mantendo vivo o sabor da colonização alemã tão forte em nossa querida Taquara/RS.
          </p>

          <div className="bg-massa p-8 rounded-2xl border-l-4 border-trigo italic">
            "Nosso segredo não está nas máquinas modernas, mas no respeito pelo tempo do pão e no amor por quem o consome." — Família Tia Célia
          </div>

          <p>
            Hoje, somos reconhecidos pela autoridade em Tortas Artesanais RS e por servir o café da manhã mais tradicional da cidade. Operamos 364 dias por ano, garantindo que o pão fresco nunca falte na sua mesa, seja em um dia comum de trabalho ou em uma celebração especial.
          </p>
        </div>
      </div>
    </div>
  );
};

export default History;
