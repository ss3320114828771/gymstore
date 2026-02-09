export default function Home() {
  return (
    <main className="pt-20">
      {/* 3D Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-center p-4">
        <img src="/n1.jpeg" alt="Hero" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="relative z-10 card-3d">
          <h1 className="text-6xl md:text-8xl font-black italic uppercase leading-none">
            Break Your <br/><span className="text-orange-500">Limits</span>
          </h1>
          <p className="mt-6 text-gray-300 max-w-lg mx-auto">Premium gym equipment for those who refuse to be average.</p>
        </div>
      </section>

      {/* Importance of Exercise Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="glass p-8 rounded-3xl border-l-8 border-orange-600">
          <h2 className="text-4xl font-bold mb-6">Why Exercise Matters</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Physical exertion is the catalyst for cellular regeneration. By engaging in resistance training with our equipment (featured in <span className="font-bold">n4.jpeg</span>), you optimize hormonal balance, improve cognitive function, and strengthen the cardiovascular system.
          </p>
          <div className="aspect-video w-full mt-6 rounded-xl overflow-hidden shadow-2xl">
            {/* YouTube Embed for Importance */}
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/wWGulLAa0O0" 
              title="Gym Importance"
              allowFullScreen
            ></iframe>
          </div>
        </div>
        <img src="/n5.jpeg" className="rounded-3xl card-3d shadow-2xl" alt="Gym Importance" />
      </section>

      {/* Multi-Colored Social Hub Buttons */}
      <section className="py-16 px-4 flex flex-wrap justify-center gap-6">
         <button className="px-10 py-5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 shadow-[0_10px_30px_rgba(37,99,235,0.4)] card-3d font-bold">Facebook</button>
         <button className="px-10 py-5 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 shadow-[0_10px_30px_rgba(16,185,129,0.4)] card-3d font-bold">WhatsApp</button>
         <button className="px-10 py-5 rounded-2xl bg-gradient-to-r from-red-600 to-pink-600 shadow-[0_10px_30px_rgba(220,38,38,0.4)] card-3d font-bold">YouTube</button>
         <button className="px-10 py-5 rounded-2xl bg-gradient-to-r from-gray-800 to-black shadow-[0_10px_30px_rgba(0,0,0,0.4)] card-3d font-bold">GitHub</button>
      </section>
    </main>
  );
}