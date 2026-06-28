import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="py-32 px-8 flex flex-col items-center text-center max-w-4xl mx-auto">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6"
      >
        Execute Code Anywhere
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-lg md:text-xl text-white mb-12 max-w-2xl leading-relaxed"
      >
        A secure REST API to execute Python, C++, and Java inside isolated Docker containers.
      </motion.p>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex items-center gap-4"
      >
        <a href="#generate" className="bg-white text-black border border-white px-8 py-3.5 rounded-xl font-medium hover:bg-black hover:text-white transition-all active:scale-95">
          Generate API Key
        </a>
        <a href="#docs" className="bg-black text-white border border-white px-8 py-3.5 rounded-xl font-medium hover:bg-white hover:text-black transition-all active:scale-95">
          View Documentation
        </a>
      </motion.div>
    </section>
  );
}
