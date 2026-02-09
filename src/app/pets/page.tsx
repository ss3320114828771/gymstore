export default function Pets() {
  return (
    <div className="pt-32 px-6 pb-20 max-w-5xl mx-auto">
      <h1 className="text-5xl font-black mb-12 text-center text-orange-500">PETS & FITNESS</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass p-6 rounded-2xl">
          <img src="/n2.jpeg" className="rounded-xl h-60 w-full object-cover mb-6" alt="Pets 1" />
          <h3 className="text-2xl font-bold mb-2">Canine Cardio</h3>
          <p className="text-gray-400">Dogs, like humans, require daily physical challenges to maintain joint health. Our gear isn't just for you—use our open floor weights while they play nearby!</p>
        </div>
        <div className="glass p-6 rounded-2xl">
          <img src="/n3.jpeg" className="rounded-xl h-60 w-full object-cover mb-6" alt="Pets 2" />
          <h3 className="text-2xl font-bold mb-2">The Care Routine</h3>
          <p className="text-gray-400">Post-workout care for pets includes hydration and muscle massage. A healthy pet is your best training partner.</p>
        </div>
      </div>
    </div>
  );
}