import React from 'react';

export default function Historia() {
  return (
    <section id="sobre" className="relative max-w-5xl mx-auto px-6 py-20 text-center">
      <div className="text-xs tracking-[0.3em] text-[#A3845E] uppercase mb-4">
        Nossa História
      </div>
      
     
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
        <span className="text-[15rem] md:text-[24rem] font-serif font-bold text-gray-200/40 translate-y-10">20</span>
      </div>

      <h2 className="font-serif text-3xl md:text-5xl text-[#1C1C1C] mb-12 relative z-10">
        Duas décadas de tradição à mesa
      </h2>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12 text-left text-sm md:text-base text-gray-600 leading-relaxed max-w-4xl mx-auto relative z-10">
        <div className="space-y-4">
          <p>
            Há mais de vinte anos, o Restaurante K-Nal se firmou como um endereço de referência em Lavras. Uma casa construída sobre o compromisso com a qualidade, a variedade e o acolhimento — valores que atravessam gerações de clientes.
          </p>
          <p>
            Instalado em um ambiente amplo e moderno de três andares, o K-Nal oferece o cenário ideal para almoços em família, encontros entre amigos e jantares especiais.
          </p>
        </div>
        <div className="space-y-4">
          <p>
            Cada andar foi pensado para proporcionar conforto e a sensação de pertencer a uma verdadeira instituição gastronômica da cidade.
          </p>
          <p>
            Aqui convivem três pilares: o Self-Service completo, o Churrasco na brasa e — grande diferencial da casa — a Culinária Japonesa, com peças sempre frescas e artesanais que conquistam os paladares mais exigentes.
          </p>
        </div>
      </div>
    </section>
  );
}