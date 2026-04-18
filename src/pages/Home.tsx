import { motion } from 'motion/react';
import { Play, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GAMES } from '../constants';

export default function Home() {
  const latestGame = GAMES.find(g => g.id === 'gta-vi') || GAMES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr,340px] min-h-[calc(100vh-60px)]">
      {/* Hero Section */}
      <section className="relative p-12 lg:p-20 flex flex-col justify-center border-r border-editorial-line overflow-hidden">
        {/* Subtle Gradient Background */}
        <div className="absolute inset-0 bg-radial-[circle_at_80%_20%] from-rockstar-orange/10 via-transparent to-transparent pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <span className="text-rockstar-orange text-sm font-bold uppercase tracking-[4px] mb-4 inline-block">
            Available Fall 2025
          </span>
          <h1 className="mb-10 text-glow">
            Grand<br />Theft<br />Auto VI
          </h1>
          <p className="max-w-md text-editorial-dim text-lg leading-relaxed mb-10 font-medium italic">
            Return to the neon-soaked streets of Vice City in the most immersive, high-stakes open-world experience ever created.
          </p>
          
          <div className="flex gap-4">
            <Link
              to={`/games/${latestGame.id}`}
              className="px-10 py-5 bg-rockstar-orange text-black font-black uppercase text-xs tracking-widest hover:brightness-110 transition-all"
            >
              Pre-order Now
            </Link>
            <button className="px-10 py-5 border border-editorial-line text-white font-black uppercase text-xs tracking-widest hover:bg-white/5 transition-all">
              Watch Trailer
            </button>
          </div>
        </motion.div>
      </section>

      {/* Sidebar - Franchise Spotlight */}
      <aside className="p-10 bg-white/[0.02] flex flex-col">
        <div className="flex items-center justify-between mb-10 text-[10px] uppercase font-black tracking-widest text-editorial-dim">
           <span>Franchise Spotlight</span>
           <div className="flex-grow h-[1px] bg-editorial-line ml-4" />
        </div>

        <div className="space-y-8">
           {GAMES.filter(g => g.id !== 'gta-vi').map((game, i) => (
             <Link to={`/games/${game.id}`} key={game.id} className="group flex gap-4 items-center">
                <div className="w-20 h-24 bg-[#111] border border-editorial-line rounded-xs overflow-hidden relative flex-shrink-0">
                   <img src={game.thumbnail} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="" referrerPolicy="no-referrer" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                </div>
                <div>
                   <h3 className="text-xs font-black uppercase tracking-widest mb-1 group-hover:text-rockstar-orange transition-colors">{game.title}</h3>
                   <span className="text-[10px] font-bold text-editorial-dim uppercase tracking-widest italic">{game.id === 'rdr2' ? 'Playable Now' : 'Legacy Collection'}</span>
                </div>
             </Link>
           ))}
        </div>

        {/* Promo Image */}
        <div className="mt-auto pt-10">
           <div className="aspect-[4/3] bg-editorial-line rounded-sm overflow-hidden relative group">
              <img src="https://picsum.photos/seed/promo/600/450" className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" alt="" />
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                 <span className="text-xs font-black uppercase tracking-widest border-b border-white pb-1">Join the Underground</span>
              </div>
           </div>
        </div>
      </aside>

      {/* Bottom News Bar */}
      <div className="col-span-1 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-editorial-line">
         {[
           { date: 'MAY 12', headline: 'Grand Theft Auto VI: Official Trailer 2 Coming Soon' },
           { date: 'MAY 10', headline: 'New Heists Added to GTA Online: The Diamond Gambit' },
           { date: 'MAY 05', headline: 'Rockstar North Expands Studio Space in Edinburgh' },
           { date: 'MAY 01', headline: 'Community Spotlight: Best Stunts of the Month' }
         ].map((news, i) => (
           <div key={i} className="p-10 border-r last:border-r-0 border-editorial-line hover:bg-white/[0.03] transition-colors cursor-pointer group">
              <div className="text-[10px] font-black text-rockstar-orange mb-4 tracking-widest">{news.date}</div>
              <h4 className="text-sm font-bold uppercase leading-relaxed tracking-tight group-hover:underline cursor-pointer">
                {news.headline}
              </h4>
           </div>
         ))}
      </div>
    </div>
  );
}
