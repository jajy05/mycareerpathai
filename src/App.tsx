import { useState, useRef } from "react";
import { Hero } from "./components/Hero";
import { RoadmapForm } from "./components/RoadmapForm";
import { RoadmapDisplay } from "./components/RoadmapDisplay";
import { generateRoadmap, RoadmapResponse, RoadmapRequest } from "./services/geminiService";
import { motion, AnimatePresence } from "motion/react";
import { AlertCircle, GraduationCap } from "lucide-react";

export default function App() {
  const [roadmap, setRoadmap] = useState<RoadmapResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const displayRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async (params: RoadmapRequest) => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateRoadmap(params);
      setRoadmap(result);
      
      // Smooth scroll to display
      setTimeout(() => {
        displayRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during analysis.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] selection:bg-black selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#E4E3E0]/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-sans font-semibold tracking-tighter text-xl">
            <GraduationCap className="w-6 h-6" />
            MYCAREERPATH<span className="text-gray-400">AI</span>
          </div>
          <div className="hidden sm:flex gap-8 text-xs font-mono uppercase tracking-widest text-gray-500">
            {/* Links removed as per user request */}
          </div>
        </div>
      </nav>

      <main className="pt-16">
        <Hero />
        
        <RoadmapForm onSubmit={handleGenerate} isLoading={loading} />

        <div className="max-w-7xl mx-auto px-4">
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-xl mx-auto mb-12 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-red-800"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-bold mb-1">Analysis Failed</p>
                  <p>{error}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={displayRef}>
            {roadmap && !loading && (
              <RoadmapDisplay roadmap={roadmap} />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-2 font-sans font-semibold tracking-tighter opacity-50">
              <GraduationCap className="w-5 h-5" />
              MYCAREERPATHAI
            </div>
          </div>
          
        </div>
      </footer>
    </div>
  );
}
