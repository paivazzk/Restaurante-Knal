import React from 'react';

export default function Pilares() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-3 border border-gray-200 bg-white shadow-sm divide-y md:divide-y-0 md:divide-x divide-gray-200">
        
        
        <div className="p-8 md:p-12 text-center flex flex-col items-center">
          <span className="font-serif text-sm text-[#A3845E] mb-4 block tracking-widest">01</span>
          <h3 className="font-serif text-xl text-[#1C1C1C] mb-4">Self-Service Completo</h3>
          <p className="text-gray-500 text-xs md:text-sm leading-relaxed max-w-xs">
            Uma variedade diária de pratos quentes e frios, preparados com ingredientes frescos e o tempero de tradição mineira.
          </p>
        </div>

        
        <div className="p-8 md:p-12 text-center flex flex-col items-center">
          <span className="font-serif text-sm text-[#A3845E] mb-4 block tracking-widest">02</span>
          <h3 className="font-serif text-xl text-[#1C1C1C] mb-4">Churrasco na Brasa</h3>
          <p className="text-gray-500 text-xs md:text-sm leading-relaxed max-w-xs">
            Cortes selecionados assados no ponto ideal, trazendo o sabor marcante da brasa para cada refeição.
          </p>
        </div>

        
        <div className="p-8 md:p-12 text-center flex flex-col items-center">
          <span className="font-serif text-sm text-[#A3845E] mb-4 block tracking-widest">03</span>
          <h3 className="font-serif text-xl text-[#1C1C1C] mb-4">Culinária Japonesa</h3>
          <p className="text-gray-500 text-xs md:text-sm leading-relaxed max-w-xs">
            O grande diferencial da casa: sushis e sashimis sempre frescos, artesanais, preparados na hora por especialistas.
          </p>
        </div>

      </div>
    </section>
  );
}