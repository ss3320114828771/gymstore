export default function Footer() {
  return (
    <footer className="mt-20 glass rounded-t-[4rem] p-10 md:p-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        <div>
          <h2 className="text-3xl font-black italic text-orange-500 mb-4">IRON CORE</h2>
          <p className="text-gray-400">Leading the fitness revolution with advanced engineering and 3D precision.</p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4 underline decoration-orange-500">FIND US</h3>
          <p className="text-gray-400">123 Power Ave, Gym District</p>
          <div className="w-full h-32 bg-gray-800 rounded-xl mt-4 relative overflow-hidden">
             {/* Placeholder for map */}
             <div className="absolute inset-0 flex items-center justify-center text-xs opacity-50">MAP VIEW ENABLED</div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-xl font-bold mb-2">FOLLOW</h3>
          <div className="flex gap-4">
            <span className="p-3 bg-blue-600 rounded-full cursor-pointer hover:scale-110 transition">FB</span>
            <span className="p-3 bg-red-600 rounded-full cursor-pointer hover:scale-110 transition">YT</span>
            <span className="p-3 bg-sky-500 rounded-full cursor-pointer hover:scale-110 transition">TW</span>
          </div>
        </div>
      </div>
    </footer>
  );
}