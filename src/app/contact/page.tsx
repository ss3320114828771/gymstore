"use client";
import React, { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const socials = [
    { name: 'WhatsApp', color: 'from-green-500 to-emerald-600', link: '#', icon: 'WA' },
    { name: 'YouTube', color: 'from-red-600 to-rose-700', link: '#', icon: 'YT' },
    { name: 'GitHub', color: 'from-gray-700 to-black', link: '#', icon: 'GH' },
    { name: 'Twitter', color: 'from-blue-400 to-sky-500', link: '#', icon: 'TW' },
    { name: 'Facebook', color: 'from-blue-700 to-indigo-800', link: '#', icon: 'FB' },
  ];

  return (
    <main className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-8xl font-black uppercase italic bg-gradient-to-b from-white to-gray-600 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-orange-500 font-bold tracking-[0.3em] uppercase mt-4">Connect with the Lab</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* 1. Poly-Colored Contact Form */}
          <div className="glass p-8 md:p-12 rounded-[3rem] card-3d relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600"></div>
            <h2 className="text-3xl font-bold mb-8">Send a Message</h2>
            
            <form className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-orange-500 transition"
                  placeholder="hafiz syed sajid hussain"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-orange-500 transition"
                  placeholder="sajidsyedhafizsajidsyed@gmail.com"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Your Inquiry</label>
                <textarea 
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-orange-500 transition"
                  placeholder="Tell us about your fitness goals..."
                ></textarea>
              </div>
              
              <button className="w-full py-5 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl font-black uppercase tracking-widest hover:shadow-[0_10px_30px_rgba(234,88,12,0.4)] transition-all active:scale-95">
                Dispatch Message
              </button>
            </form>
          </div>

          {/* 2. Directions & Socials Column */}
          <div className="space-y-8">
            
            {/* Directions Card */}
            <div className="glass p-8 rounded-[3rem] border-r-8 border-blue-500 card-3d">
              <h3 className="text-2xl font-bold mb-4">Visit Our Headquarters</h3>
              <p className="text-gray-400 mb-6">
                Located in the heart of the Industrial District. Follow the neon signs near the North Pier.
              </p>
              <div className="relative rounded-2xl overflow-hidden h-48 group">
                <img src="/n5.jpeg" className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition duration-700" alt="Map Location" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="px-6 py-2 bg-white text-black font-bold rounded-full cursor-pointer hover:bg-orange-500 hover:text-white transition">
                    Open in Maps
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Grid (Separated Multicolored Buttons) */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-center lg:text-left">Social Ecosystem</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {socials.map((social, idx) => (
                  <a 
                    key={idx} 
                    href={social.link}
                    className={`flex flex-col items-center justify-center py-6 rounded-2xl bg-gradient-to-br ${social.color} card-3d shadow-xl hover:shadow-2xl transition-all`}
                  >
                    <span className="text-2xl font-black mb-1">{social.icon}</span>
                    <span className="text-[10px] uppercase font-bold tracking-tighter">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}