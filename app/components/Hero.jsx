import React from 'react';

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-4 pt-16 pb-12 max-w-4xl mx-auto">
      <div className="flex items-center space-x-3 text-xs tracking-[0.3em] text-[#A3845E] uppercase mb-6">
        <span className="w-8 h-[1px] bg-[#A3845E]/50"></span>
        <span>Lavras — Minas Gerais</span>
        <span className="w-8 h-[1px] bg-[#A3845E]/50"></span>
      </div>

      <h1 className="font-serif text-4xl md:text-6xl text-[#1C1C1C] leading-tight mb-6">
        Tradição e Variedade <br /> no Coração de Lavras
      </h1>

      <p className="text-gray-600 max-w-xl text-sm md:text-base leading-relaxed mb-10">
        Há mais de 20 anos servindo o melhor do Self-Service, Churrasco e uma Culinária Japonesa excepcional.
      </p>

      
      <div className="w-full max-w-3xl aspect-[16/10] overflow-hidden shadow-sm">
        <img 
          src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80" 
          alt="Sushi K-Nal" 
          className="w-full h-full object-cover transition-transform duration-700"
        />
      </div>
    </section>
  );
}