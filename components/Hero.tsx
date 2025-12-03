import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[60vh] md:h-[70vh] w-full bg-neutral-900 overflow-hidden">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=1000&auto=format&fit=crop" 
          alt="Evopack Luxury Showroom" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent" />
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-evo-500 text-sm md:text-base uppercase tracking-[0.3em] mb-4 animate-fade-in-up font-bold">
          Excellence in Motion
        </h2>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-8 tracking-wide drop-shadow-2xl">
          FIND YOUR <br className="md:hidden" /> DREAM CAR
        </h1>
        <p className="text-neutral-300 max-w-lg mx-auto mb-10 text-lg font-light drop-shadow-md">
          Curated collection of the world's finest automobiles.
        </p>
        
        <a 
          href="#inventory"
          className="px-8 py-3 border border-evo-500 text-evo-500 hover:bg-evo-500 hover:text-black transition duration-300 uppercase tracking-widest font-bold text-sm"
        >
          View Collection
        </a>
      </div>
    </div>
  );
};

export default Hero;