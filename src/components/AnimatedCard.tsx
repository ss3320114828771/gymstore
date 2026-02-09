"use client";
import React from 'react';

interface AnimatedCardProps {
  title: string;
  description: string;
  image: string;
  badge?: string;
  color?: string;
}

/**
 * AnimatedCard Component
 * Features: 3D Tilt Effect, Glass-morphism, and Gradient Overlays
 */
export default function AnimatedCard({ 
  title, 
  description, 
  image, 
  badge, 
  color = "from-orange-500 to-red-600" 
}: AnimatedCardProps) {
  return (
    <div className="group perspective-1000 w-full">
      <div className="card-3d relative w-full h-full glass rounded-[2.5rem] p-4 transition-all duration-500 ease-out hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden">
        
        {/* Animated Gradient Background (Inside Card) */}
        <div className={`absolute -inset-1 bg-gradient-to-r ${color} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500`} />

        {/* Image Container with Zoom Effect */}
        <div className="relative h-64 w-full overflow-hidden rounded-[2rem] mb-6">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
          />
          {badge && (
            <div className="absolute top-4 left-4 px-4 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs font-bold tracking-widest uppercase border border-white/20">
              {badge}
            </div>
          )}
        </div>

        {/* Text Content */}
        <div className="px-4 pb-6 relative z-10">
          <h3 className="text-2xl font-black italic uppercase mb-3 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            {title}
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            {description}
          </p>

          {/* 3D "Action" Button */}
          <button className={`w-full py-3 rounded-xl bg-gradient-to-r ${color} font-bold uppercase tracking-tighter text-sm transform transition-all duration-300 group-hover:translate-z-10 group-hover:shadow-lg active:scale-95`}>
            Explore Gear
          </button>
        </div>

        {/* Decorative "Poly" element */}
        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/5 rounded-full blur-3xl group-hover:bg-orange-500/20 transition-colors duration-500" />
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .card-3d {
          transform-style: preserve-3d;
        }
        .group:hover .card-3d {
          transform: rotateX(4deg) rotateY(-4deg);
        }
      `}</style>
    </div>
  );
}