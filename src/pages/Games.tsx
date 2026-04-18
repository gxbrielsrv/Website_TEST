import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { GAMES } from '../constants';
import { ChevronRight, Filter } from 'lucide-react';

export default function Games() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <div className="px-10 py-20 border-b border-editorial-line">
        <h1 className="mb-6">Games</h1>
        <p className="max-w-xl text-editorial-dim font-medium uppercase tracking-[4px] text-xs leading-loose italic">
          Defining the standard for open-world immersion, cinematic storytelling, and technical excellence. Explore our legacy of frontier-pushing interactive entertainment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
         {GAMES.map((game, i) => (
           <Link 
             to={`/games/${game.id}`} 
             key={game.id} 
             className="group p-10 border-r border-b border-editorial-line hover:bg-white/[0.02] transition-colors flex flex-col"
           >
              <div className="text-[10px] font-black text-rockstar-orange mb-6 tracking-[2px]">{game.releaseDate.toUpperCase()}</div>
              
              <div className="aspect-[3/4] overflow-hidden mb-10 bg-black relative">
                 <img src={game.thumbnail} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="" referrerPolicy="no-referrer" />
                 <div className="absolute inset-0 border border-white/5 pointer-events-none" />
              </div>

              <div className="mt-auto">
                 <h2 className="text-3xl font-display font-black uppercase tracking-tight mb-4 group-hover:text-rockstar-orange transition-colors">
                   {game.title}
                 </h2>
                 <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-editorial-dim italic">
                    <span>{game.platforms[0]} & More</span>
                    <div className="px-2 py-1 border border-editorial-line">{game.rating}</div>
                 </div>
              </div>
           </Link>
         ))}

         {/* Grid Placeholders */}
         {[1, 2, 3].map((n) => (
           <div key={n} className="p-10 border-r border-b border-editorial-line opacity-20">
              <div className="aspect-[3/4] bg-white/5 border border-dashed border-white/20 flex items-center justify-center p-12 text-center">
                 <span className="text-[10px] font-black uppercase tracking-[4px]">Project Under Development</span>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}
