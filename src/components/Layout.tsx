import { useState, useEffect, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, Globe, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#050505] selection:bg-rockstar-orange selection:text-black">
      {/* Navigation Rail */}
      <nav className="fixed left-0 top-0 bottom-0 w-[80px] border-r border-editorial-line flex flex-col items-center py-10 z-[100] bg-black">
        <Link to="/" className="w-10 h-10 bg-rockstar-orange flex items-center justify-center rounded-xs font-black text-black text-xl mb-16 hover:scale-110 transition-transform">
          R
        </Link>

        <div className="flex flex-col gap-10">
          {[
            { name: 'Games', path: '/games' },
            { name: 'News', path: '/news' },
            { name: 'Media', path: '/videos' },
            { name: 'Social', path: '/' },
            { name: 'Careers', path: '/careers' }
          ].map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`nav-rail-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-6 items-center">
          <button className="text-editorial-dim hover:text-white transition-colors">
            <Search size={18} />
          </button>
          <button className="text-editorial-dim hover:text-white transition-colors">
            <Globe size={18} />
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="pl-[80px] min-h-screen flex flex-col relative overflow-x-hidden">
        {/* User Stats Top Right */}
        <div className="absolute top-10 right-10 z-50 flex items-center gap-4">
           <div className="text-right">
             <div className="text-xs font-black uppercase">User_772</div>
             <div className="text-[10px] uppercase font-bold text-editorial-dim tracking-widest">Rank: Elite</div>
           </div>
           <div className="w-10 h-10 rounded-full bg-[#151515] border border-rockstar-orange flex items-center justify-center overflow-hidden">
             <User size={20} className="text-white/50" />
           </div>
        </div>

        <main className="flex-grow">
          {children}
        </main>

        {/* Ticker / Bottom Bar Placeholder only on specific layouts if needed, 
            but for global consistency, we'll keep the footer for deep links */}
        <footer className="border-t border-editorial-line bg-black/50 py-4 px-10 flex items-center justify-between z-40">
           <div className="flex items-center gap-10 text-[10px] uppercase font-bold tracking-[0.2em] text-editorial-dim">
             <span>Live Event: <span className="text-white">Double XP in GTA Online for the next 48 hours</span></span>
             <span className="hidden md:inline text-white/10">|</span>
             <span className="hidden md:inline">Status: <span className="text-white">Social Club Servers Online</span></span>
             <span className="hidden md:inline text-white/10">|</span>
             <span className="hidden lg:inline">Version: <span className="text-white">2.4.1 Build 8802</span></span>
           </div>
           
           <div className="flex items-center gap-6">
             <Share2 size={14} className="text-editorial-dim hover:text-white cursor-pointer" />
             <span className="text-[8px] uppercase tracking-widest text-editorial-dim">© 2026 Rockstar North</span>
           </div>
        </footer>
      </div>
    </div>
  );
}
