import React from 'react';

export default function Navbar() {
  return (
    <nav className="w-full bg-[#FBF9F4]/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 px-6 py-4 md:px-16 flex justify-between items-center">
      <div className="flex flex-col">
        <span className="font-serif text-xl tracking-wider font-bold">K-Nal</span>
        <span className="text-[10px] tracking-[0.2em] text-[#A3845E] uppercase">Restaurante</span>
      </div>
      
      <div className="hidden md:flex space-x-8 text-xs tracking-widest text-[#2C2A29]/80 font-medium uppercase">
        <a href="#sobre" className="hover:text-[#A3845E] transition-colors">Sobre Nós</a>
        <a href="#buffet" className="hover:text-[#A3845E] transition-colors">Nosso Buffet & Sushi</a>
        <a href="#localizacao" className="hover:text-[#A3845E] transition-colors">Funcionamento & Localização</a>
      </div>
    </nav>
  );
}