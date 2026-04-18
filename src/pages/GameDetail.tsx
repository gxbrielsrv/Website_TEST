import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingCart, Star, Calendar, Monitor, ChevronRight, Play } from 'lucide-react';
import { GAMES } from '../constants';

export default function GameDetail() {
  const { id } = useParams<{ id: string }>();
  const game = GAMES.find(g => g.id === id);

  if (!game) {
    return <Navigate to="/" />;
  }

  return (
    <div className="bg-[#050505]">
      {/* Editorial Game Hero */}
      <section className="relative px-10 py-32 lg:py-48 flex flex-col justify-end min-h-[80vh] border-b border-editorial-line overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent z-10" />
          <img
            src={game.heroImage}
            alt={game.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-6 mb-10">
               <span className="px-3 py-1 border border-rockstar-orange text-rockstar-orange font-black text-[10px] uppercase tracking-widest">
                 {game.rating}
               </span>
               <div className="h-[1px] w-20 bg-editorial-line" />
               <span className="text-[10px] uppercase tracking-[4px] font-black text-editorial-dim italic">{game.releaseDate}</span>
            </div>
            
            <h1 className="mb-10 text-glow">{game.title}</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end">
               <p className="text-xl md:text-2xl font-medium text-white/60 leading-relaxed italic border-l-2 border-rockstar-orange pl-6 mb-10 lg:mb-0">
                 {game.description}
               </p>
               <div className="flex gap-4">
                 <button className="flex-1 py-5 bg-rockstar-orange text-black font-black uppercase text-xs tracking-widest hover:brightness-110 transition-all">
                   Buy Game
                 </button>
                 <button className="p-5 border border-editorial-line hover:bg-white/5 transition-all text-white">
                   <Play size={18} fill="currentColor" />
                 </button>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {game.features.map((feature, i) => (
          <div key={i} className="p-10 border-r border-b border-editorial-line group flex flex-col">
             <div className="text-[10px] font-black uppercase tracking-[2px] text-editorial-dim mb-6">0{i+1} Feature</div>
             <div className="aspect-video overflow-hidden mb-10 bg-black">
                <img src={feature.image} alt={feature.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
             </div>
             <div className="mt-auto">
                <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-4 group-hover:text-rockstar-orange transition-colors">
                  {feature.title}
                </h3>
                <p className="text-editorial-dim text-sm leading-relaxed font-medium">
                  {feature.description}
                </p>
             </div>
          </div>
        ))}
      </section>

      {/* Quick Specs */}
      <section className="p-10 lg:p-20 border-b border-editorial-line bg-white/[0.01]">
         <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div>
               <div className="text-[10px] font-black uppercase tracking-[2px] text-editorial-dim mb-4">Platforms</div>
               <div className="text-sm font-bold uppercase tracking-widest">{game.platforms.join(' | ')}</div>
            </div>
            <div>
               <div className="text-[10px] font-black uppercase tracking-[2px] text-editorial-dim mb-4">Franchise</div>
               <div className="text-sm font-bold uppercase tracking-widest">{game.title.includes('Grand Theft Auto') ? 'GTA' : 'Red Dead'}</div>
            </div>
            <div>
               <div className="text-[10px] font-black uppercase tracking-[2px] text-editorial-dim mb-4">Studio</div>
               <div className="text-sm font-bold uppercase tracking-widest">Rockstar North</div>
            </div>
            <div>
               <div className="text-[10px] font-black uppercase tracking-[2px] text-editorial-dim mb-4">Rating</div>
               <div className="text-sm font-bold uppercase tracking-widest">{game.rating} for Mature</div>
            </div>
         </div>
      </section>
    </div>
  );
}
