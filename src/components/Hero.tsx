import { motion } from "motion/react";
import { Compass, Sparkles, Target, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <div className="relative overflow-hidden py-16 sm:py-24 bg-[#E4E3E0]">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#141414 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-6"
          >
            <div className="p-3 bg-white rounded-xl shadow-sm border border-gray-200">
              <Compass className="w-10 h-10 text-[#141414]" />
            </div>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-7xl font-sans font-medium tracking-tight text-[#141414] mb-6"
          >
            Design Your <br />
            <span className="italic font-serif">Future Career</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10"
          >
            AI-driven personalized roadmaps to bridge the gap between where you are 
            and where you want to be.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <a 
              href="#generate"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#141414] text-white rounded-full font-medium hover:bg-gray-800 transition-all shadow-lg active:scale-95"
            >
              Start Generating <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
