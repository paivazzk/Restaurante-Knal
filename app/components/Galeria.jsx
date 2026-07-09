import React from 'react';

export default function Galeria() {
  return (
    <section id="buffet" className="max-w-6xl mx-auto px-6 py-16 text-center">
      <div className="text-xs tracking-[0.3em] text-[#A3845E] uppercase mb-4">Nossa Vitrine</div>
      <h2 className="font-serif text-3xl md:text-4xl text-[#1C1C1C] mb-4">Um passeio pela casa</h2>
      <p className="text-gray-500 text-sm max-w-lg mx-auto mb-12">
        Do buffet de sushis recém-montados aos pratos quentes e à fachada imponente um vislumbre do que espera por você.
      </p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        
        
        <div className="flex flex-col group">
          <div className="w-full aspect-square overflow-hidden mb-3 bg-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=500&q=80" 
              alt="A Fachada — Imponente de três andares" 
              className="w-full h-full object-cover transition-transform duration-500"
            />
          </div>
        </div>

        
        <div className="flex flex-col group">
          <div className="w-full aspect-square overflow-hidden mb-3 bg-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=500&q=80" 
              alt="Sushis especiais preparados na hora" 
              className="w-full h-full object-cover transition-transform duration-500"
            />
          </div>
        </div>

        
        <div className="flex flex-col group">
          <div className="w-full aspect-square overflow-hidden mb-3 bg-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80" 
              alt="Churrasco na brasa, no ponto certo" 
              className="w-full h-full object-cover transition-transform duration-500"
            />
          </div>
        </div>

      </div>
    </section>
  );
}