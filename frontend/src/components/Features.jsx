import { FiCheck } from 'react-icons/fi';

const features = [
  "Docker Sandboxed Execution",
  "API Key Authentication",
  "Redis Rate Limiting",
  "BullMQ Queue",
  "Python",
  "C++",
  "Java"
];

export default function Features() {
  return (
    <section className="py-32 px-8 bg-black border-y border-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-6 tracking-tight text-white">Features</h2>
          <p className="text-white text-xl">Everything you need to run arbitrary code securely.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-black border border-white rounded-2xl p-6 flex flex-col gap-5 shadow-sm hover:bg-white hover:text-black transition-colors group">
              <div className="w-12 h-12 bg-white text-black group-hover:bg-black group-hover:text-white rounded-[14px] flex items-center justify-center shrink-0 border border-transparent group-hover:border-white">
                <FiCheck size={24} />
              </div>
              <span className="font-semibold text-lg leading-snug text-white group-hover:text-black">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
