export default function Footer() {
  const tech = ['Node.js', 'Express', 'Docker', 'BullMQ', 'Redis'];
  
  return (
    <footer className="py-16 px-8 border-t border-white text-center bg-black">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <div className="flex items-center gap-3 font-bold text-xl mb-12 text-white">
          <span className="font-mono bg-white text-black px-2.5 py-1 rounded-lg text-sm">{"<>"}</span>
          <span>LUCGE- Let Ur Code Get Executed</span>
        </div>
        
        <div className="mb-10">
          <p className="text-xs font-semibold text-white mb-6 uppercase tracking-[0.2em]">Built Using</p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {tech.map((item, idx) => (
              <span key={idx} className="text-white font-medium">{item}</span>
            ))}
          </div>
        </div>
        
        <p className="text-sm text-white mt-8">
          &copy; {new Date().getFullYear()} LUCGE- Let Ur Code Get Executed. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
