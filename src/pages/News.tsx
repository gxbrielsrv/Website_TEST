import { motion } from 'motion/react';
import { Search, ChevronRight, Share2 } from 'lucide-react';

const NEWS_ITEMS = [
  {
    image: "https://picsum.photos/seed/n1/1200/675",
    category: "GTA Online",
    date: "April 18, 2026",
    title: "Double Rewards on Salvage Yard Robberies plus New Weekly Discounts",
    excerpt: "Take advantage of increased payouts on high-stakes heists and enjoy major markdowns on luxury vehicles this week."
  },
  {
    image: "https://picsum.photos/seed/n2/1200/675",
    category: "Events",
    date: "April 16, 2026",
    title: "Introducing the New Leonida Outlaws Community Challenges",
    excerpt: "Join forces with the community to unlock exclusive state-wide rewards in the biggest cooperative event yet."
  },
  {
    image: "https://picsum.photos/seed/n3/1200/675",
    category: "Rockstar North",
    date: "April 14, 2026",
    title: "Inside the Studio: Engineering Large Scale Ecosystems",
    excerpt: "A deep dive into the technology powering our next generation of living worlds."
  },
  {
     image: "https://picsum.photos/seed/n4/1200/675",
     category: "RDR Online",
     date: "April 10, 2026",
     title: "Naturalist Bonuses and Limited-Time Apparel",
     excerpt: "The untamed frontier offers new opportunities for explorers and collectors alike."
  }
];

export default function News() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <div className="px-10 py-20 border-b border-editorial-line flex flex-col md:flex-row md:items-end justify-between gap-10">
         <div>
           <h1 className="mb-6">Newswire</h1>
           <p className="max-w-xl text-editorial-dim font-medium uppercase tracking-[4px] text-xs leading-loose italic">
             The latest official updates from Rockstar North. Heists, community events, and studio insights.
           </p>
         </div>
         <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
            <input 
              type="text" 
              placeholder="Search Lab..." 
              className="bg-white/5 border border-editorial-line pl-12 pr-6 py-4 rounded-xs text-[10px] font-black uppercase tracking-[2px] focus:outline-none focus:border-rockstar-orange transition-all w-80"
            />
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
         {NEWS_ITEMS.map((news, i) => (
           <div key={i} className="group p-10 border-r border-b border-editorial-line hover:bg-white/[0.02] transition-colors cursor-pointer flex flex-col">
              <div className="flex items-center gap-4 mb-8">
                 <span className="text-[10px] font-black text-rockstar-orange uppercase tracking-[2px]">{news.date}</span>
                 <div className="h-[1px] w-10 bg-editorial-line" />
                 <span className="text-[10px] font-bold text-editorial-dim uppercase tracking-[2px]">{news.category}</span>
              </div>

              <div className="aspect-video overflow-hidden mb-10 bg-[#111] relative">
                 <img src={news.image} alt={news.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              <h2 className="text-3xl font-display font-black uppercase tracking-tight mb-6 group-hover:text-rockstar-orange transition-colors">
                {news.title}
              </h2>
              
              <p className="text-editorial-dim text-sm leading-relaxed font-medium mb-10 line-clamp-2 italic">
                {news.excerpt}
              </p>

              <div className="mt-auto flex items-center justify-between">
                 <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[2px] border-b border-transparent group-hover:border-rockstar-orange transition-all">
                    <span>Read Full Story</span>
                    <ChevronRight size={12} />
                 </div>
                 <Share2 size={16} className="text-editorial-dim hover:text-white" />
              </div>
           </div>
         ))}
      </div>

      <div className="p-10 flex justify-center border-b border-editorial-line bg-white/[0.01]">
         <button className="px-12 py-5 border border-editorial-line text-[10px] font-black uppercase tracking-[4px] hover:bg-white hover:text-black transition-all">
           Load More Records
         </button>
      </div>
    </div>
  );
}
