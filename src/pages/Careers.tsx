import { motion } from 'motion/react';
import { MapPin, ArrowRight, Code, Palette, Briefcase, Zap } from 'lucide-react';

const DEPARTMENTS = [
  { name: "Art & Animation", icon: <Palette size={24} />, count: 12 },
  { name: "Technical Engineering", icon: <Code size={24} />, count: 24 },
  { name: "Design", icon: <Briefcase size={24} />, count: 8 },
  { name: "Production", icon: <Zap size={24} />, count: 5 }
];

const OPEN_ROLES = [
  { title: "Senior AI Programmer", dept: "Engineering", location: "Edinburgh", type: "Full-time" },
  { title: "Lead Environment Artist", dept: "Art", location: "Edinburgh", type: "Full-time" },
  { title: "Mission Designer", dept: "Design", location: "Remote/Hybrid", type: "Full-time" },
  { title: "VFX Technical Director", dept: "Art", location: "Edinburgh", type: "Contract" }
];

export default function Careers() {
  return (
    <div className="bg-[#050505] min-h-screen">
      {/* Hero Header */}
      <section className="pt-40 pb-24 border-b border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-rockstar-yellow font-black text-[10px] uppercase tracking-[0.3em] mb-4 inline-block">Work with us</span>
            <h1 className="text-6xl md:text-9xl font-display font-black uppercase tracking-tighter mb-8 leading-[0.85]">
              Build the <br /> Next Evolution
            </h1>
            <p className="text-xl md:text-2xl text-white/40 font-medium max-w-2xl leading-relaxed uppercase tracking-wide">
              We are looking for the world’s most talented creators to help us define the future of interactive entertainment.
            </p>
          </motion.div>
        </div>
        
        {/* Background Graphic */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-rockstar-yellow/5 to-transparent z-0 blur-[100px]" />
      </section>

      {/* Studio Culture */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
             <div>
                <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-8">World Class Studio</h2>
                <div className="space-y-6 text-lg text-white/60 leading-relaxed font-medium">
                  <p>
                    Rockstar North is the developer of Grand Theft Auto and Red Dead Redemption. Our mission is to produce the highest quality, most innovative entertainment in the world.
                  </p>
                  <p>
                    Based in the heart of Edinburgh, we offer a dynamic and collaborative environment where every developer has the opportunity to push the limits of their craft.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-8 mt-12">
                   <div>
                      <h4 className="text-3xl font-display font-black text-white mb-2">350+</h4>
                      <p className="text-xs font-bold uppercase tracking-widest opacity-40">Employees</p>
                   </div>
                   <div>
                      <h4 className="text-3xl font-display font-black text-white mb-2">25+</h4>
                      <p className="text-xs font-bold uppercase tracking-widest opacity-40">Years of History</p>
                   </div>
                </div>
             </div>
             
             <div className="grid grid-cols-2 gap-4">
                <img src="https://picsum.photos/seed/studio1/600/800" className="rounded-sm shadow-2xl" alt="" />
                <div className="flex flex-col gap-4 translate-y-12">
                   <img src="https://picsum.photos/seed/studio2/600/400" className="rounded-sm shadow-2xl" alt="" />
                   <img src="https://picsum.photos/seed/studio3/600/400" className="rounded-sm shadow-2xl" alt="" />
                </div>
             </div>
           </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-24 bg-white text-black">
        <div className="max-w-7xl mx-auto px-6">
           <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-16">Departments</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             {DEPARTMENTS.map((dept, i) => (
               <div key={i} className="group p-8 border border-black/10 hover:bg-black hover:text-white transition-all cursor-pointer">
                  <div className="mb-8 text-rockstar-orange group-hover:text-rockstar-yellow transition-colors">
                    {dept.icon}
                  </div>
                  <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-2">{dept.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-widest opacity-40 group-hover:opacity-60">{dept.count} Open Roles</span>
                    <ArrowRight size={18} className="transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                  </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
           <div className="flex items-end justify-between mb-12">
             <h2 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tighter">Current Openings</h2>
             <span className="text-xs font-bold uppercase tracking-widest opacity-40">{OPEN_ROLES.length} Roles available</span>
           </div>
           
           <div className="space-y-4">
             {OPEN_ROLES.map((role, i) => (
               <div key={i} className="group flex flex-col md:flex-row md:items-center justify-between p-8 bg-white/5 border border-white/5 hover:border-rockstar-yellow transition-all cursor-pointer">
                  <div>
                    <h4 className="text-2xl font-display font-black uppercase tracking-tight mb-2 group-hover:text-rockstar-yellow transition-colors">
                      {role.title}
                    </h4>
                    <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest opacity-40">
                      <span>{role.dept}</span>
                      <div className="flex items-center gap-1">
                        <MapPin size={12} />
                        <span>{role.location}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 md:mt-0 flex items-center gap-8">
                     <span className="hidden md:block text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-white/10">{role.type}</span>
                     <button className="px-6 py-3 border border-white/20 text-xs font-black uppercase tracking-widest group-hover:bg-white group-hover:text-black transition-all">
                       Apply Now
                     </button>
                  </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-rockstar-orange text-black">
        <div className="max-w-7xl mx-auto px-6 text-center">
           <h2 className="text-4xl md:text-7xl font-display font-black uppercase tracking-tighter mb-8">Ready to evolve?</h2>
           <p className="text-xl font-bold uppercase tracking-widest mb-12 opacity-80">Follow us for company news and new roles</p>
           <div className="flex flex-wrap justify-center gap-4">
             <button className="px-10 py-5 bg-black text-white font-black uppercase text-sm tracking-[0.2em] hover:bg-white hover:text-black transition-all">
               General Application
             </button>
             <button className="px-10 py-5 bg-transparent border-2 border-black text-black font-black uppercase text-sm tracking-[0.2em] hover:bg-black hover:text-white transition-all">
               Follow LinkedIn
             </button>
           </div>
        </div>
      </section>
    </div>
  );
}
