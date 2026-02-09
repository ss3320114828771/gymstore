"use client";
import React from 'react';

export default function AboutPage() {
  const stats = [
    { label: "Elite Trainers", value: "50+", color: "from-orange-500 to-red-600" },
    { label: "Modern Equipments", value: "1.2k", color: "from-blue-500 to-indigo-600" },
    { label: "Happy Clients", value: "15k+", color: "from-pink-500 to-rose-600" },
    { label: "Global Outlets", value: "24", color: "from-emerald-400 to-cyan-500" },
  ];

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 overflow-hidden">
      {/* Introduction Section */}
      <section className="max-w-7xl mx-auto mb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-600 to-pink-600 rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-700"></div>
            <img 
              src="/n1.jpeg" 
              alt="Gym Culture" 
              className="relative rounded-[2.5rem] shadow-2xl border border-white/10 grayscale hover:grayscale-0 transition duration-700 card-3d"
            />
          </div>
          
          <div className="space-y-8">
            <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-none">
              More Than A <br />
              <span className="text-orange-500 bg-gradient-to-r from-orange-500 to-yellow-300 bg-clip-text text-transparent">
                Power House
              </span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              Founded with a vision to redefine human potential, **IRON CORE** provides 
              medical-grade gym equipment that bridges the gap between science and 
              strength. We believe in high-performance living, where every rep 
              counts towards a masterpiece of health.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-orange-500 hover:text-white transition-all duration-300">
                Our Story
              </button>
              <button className="px-8 py-4 glass border border-white/20 rounded-xl font-bold hover:bg-white/10 transition-all">
                The Lab
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Poly-Colored Stats */}
      <section className="max-w-7xl mx-auto mb-32 grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass p-8 rounded-3xl text-center card-3d border-b-4 border-white/5">
            <h2 className={`text-4xl font-black bg-gradient-to-br ${stat.color} bg-clip-text text-transparent mb-2`}>
              {stat.value}
            </h2>
            <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Customer & Suggestion Section */}
      <section className="max-w-7xl mx-auto">
        <div className="glass rounded-[4rem] p-10 md:p-20 relative overflow-hidden">
          {/* Background Decorative Poly-Shape */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 blur-[120px] rounded-full"></div>
          
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black uppercase mb-4">Customer Suggestions</h2>
            <p className="text-gray-400">Voices of the Iron Core community driving our innovation.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Suggestion Card 1 */}
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-orange-500 text-xl">★</span>
                ))}
              </div>
              <p className="italic text-gray-300 mb-6">"The ergonomic grip on the n2.jpeg dumbbell series is life-changing for my wrist recovery."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-tr from-orange-500 to-red-600 rounded-full flex items-center justify-center font-bold">JD</div>
                <div>
                  <h4 className="font-bold">John Doe</h4>
                  <p className="text-xs text-gray-500">Pro Athlete</p>
                </div>
              </div>
            </div>

            {/* Suggestion Card 2 */}
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-orange-500 text-xl">★</span>
                ))}
              </div>
              <p className="italic text-gray-300 mb-6">"Finally a gym that understands pet care. The n3.jpeg section helped me train without leaving my dog home."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-tr from-blue-500 to-cyan-500 rounded-full flex items-center justify-center font-bold">SM</div>
                <div>
                  <h4 className="font-bold">Sarah Miller</h4>
                  <p className="text-xs text-gray-500">Fitness Blogger</p>
                </div>
              </div>
            </div>

            {/* Suggestion Card 3 */}
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-orange-500 text-xl">★</span>
                ))}
              </div>
              <p className="italic text-gray-300 mb-6">"The importance of exercise notes on the site helped me fix my squat posture. Amazing content!"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-tr from-pink-500 to-purple-600 rounded-full flex items-center justify-center font-bold">RK</div>
                <div>
                  <h4 className="font-bold">Ryan King</h4>
                  <p className="text-xs text-gray-500">Gym Owner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Decorative images footer for About */}
      <div className="flex gap-4 mt-20 opacity-30 grayscale hover:grayscale-0 transition duration-1000">
        <img src="/n4.jpeg" className="h-40 flex-1 object-cover rounded-2xl" />
        <img src="/n5.jpeg" className="h-40 flex-1 object-cover rounded-2xl" />
      </div>
    </main>
  );
}