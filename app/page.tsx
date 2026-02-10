"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { Rocket, Star, Zap, AlertTriangle, Play, Info } from 'lucide-react';
import { ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

// --- THEME CONFIGURATION ---
const COLORS = {
  bg: "bg-[#050B14]", // Deep Void
  surface: "bg-[#0F1623]", // Panel
  primary: "text-[#FF2E88]", // Neon Pink
  accent: "text-[#00F0FF]", // Cyber Blue
  success: "text-[#39FF14]", // Matrix Green
  text: "text-[#E2E8F0]",
  subtext: "text-[#94A3B8]"
};

// --- COMPONENT: STARFIELD BACKGROUND ---
const Starfield = () => {
  const [stars, setStars] = useState<any[]>([]);

  useEffect(() => {
    // Generate random stars for that deep space feel (client-side only to avoid hydration mismatch)
    setStars(Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 3 + 2,
    })));
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
          }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: star.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
};

// --- COMPONENT: HERO SECTION ---
const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  
  return (
    <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden z-10">
      <motion.div 
        style={{ y: y1 }}
        className="text-center px-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#FF2E88] via-[#00F0FF] to-[#39FF14]">
            ESCAPE<br/>VELOCITY
          </h1>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className={`text-xl md:text-2xl ${COLORS.subtext} max-w-2xl mx-auto font-light`}
        >
          Why do some anime launch into the mainstream<br/>while others remain trapped in gravity?
        </motion.p>
      </motion.div>

      <motion.div 
        className="absolute bottom-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="flex flex-col items-center">
          <span className="text-xs tracking-[0.3em] text-gray-500 mb-2">INITIATE LAUNCH SEQUENCE</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-[#FF2E88] to-transparent"></div>
        </div>
      </motion.div>
    </section>
  );
};

// --- COMPONENT: THE FUNNEL (Scrolly-telling) ---
const FunnelSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-20%" });
  
  return (
    <section ref={ref} className="min-h-screen py-32 flex items-center relative z-10">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className={`text-5xl font-bold mb-6 ${COLORS.text}`}>The Great Filter</h2>
          <div className="space-y-8 text-lg text-gray-400 leading-relaxed">
            <p>
              Every year, hundreds of studios release new shows.
              <span className="text-white font-bold"> 15,000+ anime</span> exist in our dataset.
            </p>
            <p>
              But "Escape Velocity" — breaking into the mainstream consciousness (Top 25% popularity) — is rare.
            </p>
            <div className={`p-6 border border-gray-800 bg-gray-900/50 rounded-xl`}>
              <h3 className={`${COLORS.primary} text-xl font-bold mb-2`}>The 75% Graveyard</h3>
              <p>Most shows fail to escape because they specialize. Great animation but bad story. Great story but cheap visuals.</p>
            </div>
          </div>
        </div>
        
        {/* Animated Visualization Block */}
        <div className="h-[400px] w-full bg-gray-900/30 rounded-3xl border border-gray-800 p-8 flex items-center justify-center relative overflow-hidden">
            {isInView && (
              <motion.div 
                className="grid grid-cols-10 gap-1"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.02 } }
                }}
              >
                {Array.from({ length: 100 }).map((_, i) => (
                   <motion.div
                    key={i}
                    variants={{
                      hidden: { scale: 0, opacity: 0 },
                      visible: { scale: 1, opacity: i < 25 ? 1 : 0.2 } // Only 25% light up fully
                    }}
                    className={`w-3 h-3 rounded-full ${i < 25 ? 'bg-[#39FF14] shadow-[0_0_10px_#39FF14]' : 'bg-gray-700'}`}
                   />
                ))}
              </motion.div>
            )}
            <div className="absolute bottom-4 right-6 text-right">
              <span className="text-4xl font-bold text-white">25%</span>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Success Rate</p>
            </div>
        </div>
      </div>
    </section>
  );
};

// --- COMPONENT: THE FORMULA (The Engines) ---
const EngineCard = ({ title, icon: Icon, color, delay, value }: { title: string; icon: any; color: string; delay: number; value: number }) => {
  const bgColor = color.replace('text-', '').replace('[', '').replace(']', '');
  
  return (
    <motion.div 
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ delay, duration: 0.6 }}
      className="p-8 rounded-2xl bg-[#0F1623] border border-gray-800 hover:border-gray-600 transition-colors group"
    >
      <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform" style={{ backgroundColor: `${bgColor}10` }}>
        <Icon className={color} size={24} />
      </div>
      <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
      <div className="w-full bg-gray-800 h-2 rounded-full mt-4 mb-2 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          transition={{ delay: delay + 0.4, duration: 1 }}
          className="h-full"
          style={{ backgroundColor: bgColor }}
        />
      </div>
      <p className="text-xs text-gray-500 text-right">Correlation Impact: {value}%</p>
    </motion.div>
  );
};

const EnginesSection = () => {
  return (
    <section className="min-h-screen py-20 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">The Three Engines</h2>
          <p className="text-gray-400 max-w-xl mx-auto">We analyzed 300,000+ reviews. What actually drives popularity? Hint: It&apos;s not just animation.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <EngineCard title="Character" icon={Star} color="text-[#FF2E88]" delay={0.1} value={68} />
          <EngineCard title="Story" icon={Info} color="text-[#00F0FF]" delay={0.2} value={62} />
          <EngineCard title="Animation" icon={Zap} color="text-[#39FF14]" delay={0.3} value={41} />
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-200">
            <AlertTriangle className="inline mr-2 mb-1" size={16}/>
            <span className="font-bold">Surprise Finding:</span> Animation has the <i>weakest</i> correlation with long-term success.
          </div>
        </div>
      </div>
    </section>
  );
};

// --- COMPONENT: THE MULTIPLIER (Key Stat) ---
const MultiplierSection = () => {
  return (
    <section className="h-[80vh] flex items-center justify-center relative z-10 bg-gradient-to-b from-[#050B14] to-[#0a0f1c]">
      <div className="text-center">
        <p className="text-[#00F0FF] uppercase tracking-[0.5em] mb-4 font-bold">The Golden Ratio</p>
        <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="text-[12rem] md:text-[16rem] font-black leading-none text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600"
        >
          5.8<span className="text-6xl text-[#FF2E88]">x</span>
        </motion.div>
        <p className="text-2xl md:text-3xl text-gray-300 mt-4 max-w-3xl mx-auto px-6">
          A &quot;Balanced&quot; anime is 5.8x more likely to achieve escape velocity than a &quot;Specialist.&quot;
        </p>
      </div>
    </section>
  );
};

// --- COMPONENT: INTERACTIVE CHART ---
const InteractiveChart = ({ rawData }: { rawData: any[] | null }) => {
  if (!rawData) return null;

  return (
    <section className="h-screen py-10 flex flex-col justify-center relative z-10">
      <div className="container mx-auto px-6 h-[80%]">
        <h2 className="text-3xl font-bold mb-2">The Orbit Map</h2>
        <p className="text-gray-400 mb-8">Every dot is an anime. High Balance = Right. High Popularity = Top.</p>
        
        <div className="w-full h-full bg-[#0F1623] rounded-3xl border border-gray-800 p-4 shadow-2xl">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <XAxis 
                type="number" 
                dataKey="balance_score" 
                name="Balance" 
                domain={[0, 1]} 
                label={{ value: 'Balance Score (Consistency)', position: 'insideBottom', offset: -10, fill: '#64748b' }}
                tick={{fill: '#64748b'}}
              />
              <YAxis 
                type="number" 
                dataKey="log_members" 
                name="Popularity" 
                label={{ value: 'Log(Popularity)', angle: -90, position: 'insideLeft', fill: '#64748b' }}
                tick={{fill: '#64748b'}}
              />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-gray-900 border border-gray-700 p-4 rounded-lg shadow-xl">
                        <p className="font-bold text-[#00F0FF]">{data.title}</p>
                        <p className="text-xs text-gray-400">{data.studio}</p>
                        <div className="mt-2 text-xs space-y-1">
                          <p>Balance: {data.balance_score}</p>
                          <p>Score: {data.score}</p>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Scatter name="Anime" data={rawData} fill="#8884d8">
                {rawData.map((entry: any, index: number) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.escaped ? '#39FF14' : (entry.balance_score > 0.8 ? '#D2A8FF' : '#FF2E88')} 
                    fillOpacity={entry.escaped ? 0.6 : 0.3}
                  />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        
        <div className="flex justify-center gap-6 mt-6 text-sm">
            <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-[#39FF14] mr-2"></span> Escaped Orbit</div>
            <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-[#FF2E88] mr-2"></span> Gravity Bound</div>
            <div className="flex items-center"><span className="w-3 h-3 rounded-full bg-[#D2A8FF] mr-2"></span> Hidden Gems</div>
        </div>
      </div>
    </section>
  );
};

// --- MAIN PAGE COMPONENT ---
export default function Home() {
  const [animeData, setAnimeData] = useState<any[] | null>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // In a real app, this fetch would grab the JSON we generated
    fetch('/escape_velocity_data.json')
      .then(res => res.json())
      .then(data => setAnimeData(data.data))
      .catch(err => console.error("Data load failed. Did you put the JSON in /public?", err));
  }, []);

  return (
    <main className={`min-h-screen ${COLORS.bg} ${COLORS.text} selection:bg-[#FF2E88] selection:text-white`}>
      <Starfield />
      
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF2E88] to-[#00F0FF] origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      <Hero />
      <FunnelSection />
      <EnginesSection />
      <MultiplierSection />
      <InteractiveChart rawData={animeData} />

      {/* Footer / Conclusion */}
      <footer className="py-20 text-center relative z-10 border-t border-gray-900">
        <h2 className="text-3xl font-bold mb-4">The Verdict</h2>
        <p className="max-w-2xl mx-auto text-gray-500 mb-8">
            Escape velocity isn&apos;t about perfection. It&apos;s about balance. 
            When Character, Story, and Animation fire in sync, gravity loses its hold.
        </p>
        <a 
            href="https://www.kaggle.com/datasets/marlesson/myanimelist-dataset-animes-profiles-reviews" 
            target="_blank"
            className="text-xs text-gray-600 hover:text-[#00F0FF] transition-colors"
        >
            Data Source: Kaggle (Marlesson)
        </a>
      </footer>
    </main>
  );
}
