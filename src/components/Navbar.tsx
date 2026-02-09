"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-[100] glass px-6 py-4 flex justify-between items-center border-b border-white/10">
      <div className="text-2xl font-black tracking-tighter bg-gradient-to-r from-orange-500 to-yellow-300 bg-clip-text text-transparent">
        IRON CORE
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-8 font-semibold uppercase text-sm">
        <Link href="/" className="hover:text-orange-400 transition">Home</Link>
        <Link href="/about" className="hover:text-orange-400 transition">About</Link>
        <Link href="/pets" className="hover:text-orange-400 transition">Pet Care</Link>
        <Link href="/contact" className="hover:text-orange-400 transition">Contact</Link>
      </div>

      {/* Mobile Toggle - High Visibility */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden p-2 rounded-lg bg-orange-600 shadow-lg shadow-orange-900/50"
      >
        <div className={`w-6 h-0.5 bg-white mb-1.5 transition ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
        <div className={`w-6 h-0.5 bg-white mb-1.5 ${isOpen ? 'opacity-0' : ''}`}></div>
        <div className={`w-6 h-0.5 bg-white ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
      </button>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black/95 flex flex-col items-center justify-center gap-8 text-3xl font-bold transition-all duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
        <Link href="/" onClick={() => setIsOpen(false)}>HOME</Link>
        <Link href="/about" onClick={() => setIsOpen(false)}>ABOUT</Link>
        <Link href="/pets" onClick={() => setIsOpen(false)}>PET CARE</Link>
        <Link href="/contact" onClick={() => setIsOpen(false)}>CONTACT</Link>
      </div>
    </nav>
  );
}