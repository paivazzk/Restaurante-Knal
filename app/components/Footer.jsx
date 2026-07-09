import React from 'react';

export default function Footer() {
  return (
    <footer id="localizacao" className="bg-[#1C1C1C] text-gray-400 pt-16 pb-8 px-6 md:px-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 pb-12 border-b border-gray-800">
        
        
        <div className="flex flex-col space-y-4">
          <div className="flex flex-col text-white">
            <span className="font-serif text-2xl tracking-wider font-bold">K-Nal</span>
            <span className="text-[10px] tracking-[0.2em] text-[#A3845E] uppercase">Restaurante</span>
          </div>
          <p className="text-xs leading-relaxed max-w-xs text-gray-400">
            Self-Service, Delivery & Culinária Japonesa. Uma instituição gastronômica no coração de Lavras — Minas Gerais.
          </p>
        </div>

        
        <div className="flex flex-col space-y-3">
          <span className="text-[10px] tracking-[0.2em] text-[#A3845E] uppercase font-bold flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#A3845E]"></span> Funcionamento
          </span>
          <h4 className="font-serif text-lg text-white font-medium">Segunda a Sábado</h4>
          <p className="text-sm font-serif text-[#A3845E]">11h — 14h30</p>
        </div>

        
        <div className="flex flex-col space-y-4">
          <span className="text-[10px] tracking-[0.2em] text-[#A3845E] uppercase font-bold flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#A3845E]"></span> Localização
          </span>
          <h4 className="text-sm text-white">Lavras — Minas Gerais, Brasil</h4>
        </div>

      </div>

    </footer>
  );
}