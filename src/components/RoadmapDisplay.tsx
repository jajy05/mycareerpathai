import { motion } from "motion/react";
import { CheckCircle2, Clock, MapPin, BookOpen, ChevronRight, AlertCircle, Activity } from "lucide-react";
import { RoadmapResponse } from "../services/geminiService";

interface RoadmapDisplayProps {
  roadmap: RoadmapResponse;
}

export function RoadmapDisplay({ roadmap }: RoadmapDisplayProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 py-20">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-12"
      >
        {/* Header Section */}
        <div className="border-b border-gray-200 pb-8">
          <h2 className="text-4xl font-sans font-medium tracking-tighter text-black mb-4">
            {roadmap.title}
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mb-8">
            {roadmap.summary}
          </p>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400">Target Skill Stack</h4>
            <div className="flex flex-wrap gap-2">
              {roadmap.requiredSkills.map((skill, i) => (
                <span 
                  key={i} 
                  className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-lg text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Roadmap Phases */}
        <div className="relative">
          {/* Vertical line for desktop timeline */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gray-200 hidden md:block" />

          <div className="space-y-16">
            {roadmap.phases.map((phase, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative md:pl-24"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 top-0 w-16 h-16 bg-[#141414] rounded-full flex items-center justify-center text-white z-10 hidden md:flex border-4 border-[#E4E3E0]">
                  <span className="font-mono text-lg">{idx + 1}</span>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <h3 className="text-2xl font-serif italic text-black">{phase.name}</h3>
                    <div className="flex items-center gap-2 px-3 py-1 bg-gray-50 border border-gray-200 rounded-full text-xs font-mono text-gray-500 uppercase tracking-wider">
                      <Clock className="w-3 h-3" /> {phase.duration}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Goals */}
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 border-b border-gray-100 pb-2">
                        <MapPin className="w-4 h-4 text-black" /> Success Landmarks
                      </h4>
                      <ul className="space-y-3">
                        {phase.goals.map((goal, i) => (
                          <li key={i} className="flex gap-3 text-sm text-gray-600">
                            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                            {goal}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Actions */}
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 border-b border-gray-100 pb-2">
                        <CheckCircle2 className="w-4 h-4 text-black" /> Action Steps
                      </h4>
                      <ul className="space-y-3">
                        {phase.actions.map((action, i) => (
                          <li key={i} className="flex gap-3 text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 rounded-full bg-black shrink-0 mt-2" />
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Resources */}
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 border-b border-gray-100 pb-2">
                        <BookOpen className="w-4 h-4 text-black" /> Resources
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {phase.resources.map((resource, i) => (
                          <span key={i} className="px-3 py-1 bg-gray-100 rounded text-xs text-gray-600 border border-gray-200">
                            {resource}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer Info: Challenges & Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 bg-red-50/50 rounded-2xl border border-red-100"
          >
            <h4 className="flex items-center gap-2 text-red-900 font-semibold mb-4">
              <AlertCircle className="w-5 h-5" /> Strategy: Overcoming Challenges
            </h4>
            <ul className="space-y-3">
              {roadmap.keyChallenges.map((challenge, i) => (
                <li key={i} className="text-sm text-red-800 flex gap-2 italic">
                  — {challenge}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 bg-green-50/50 rounded-2xl border border-green-100"
          >
            <h4 className="flex items-center gap-2 text-green-900 font-semibold mb-4">
              <Activity className="w-5 h-5" /> Success Indicators
            </h4>
            <ul className="space-y-3">
              {roadmap.successMetrics.map((metric, i) => (
                <li key={i} className="text-sm text-green-800 flex gap-2">
                  <span className="font-mono text-green-600">✓</span> {metric}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Verification & Trust Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-12 border-t border-gray-200 mt-12"
        >
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Verification & Data Sources</h4>
                <p className="text-xs text-gray-500 font-mono uppercase tracking-wider">How we ensure precision</p>
              </div>
            </div>
            
            <p className="text-sm text-gray-600 mb-8 leading-relaxed">
              This roadmap is synthesized using <strong>Gemini 2.0 AI</strong>, anchored in 2024-2025 industry standards. 
              We cross-reference hiring trends, official technical documentation, and professional development frameworks 
              to provide high-fidelity pathing. However, career paths are dynamic; we recommend validating this plan 
              against the following industry-standard sources:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {roadmap.referenceLinks?.map((link, i) => (
                <a 
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-sm transition-all group"
                >
                  <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600 truncate mr-2">{link.title}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-400 shrink-0" />
                </a>
              ))}
              <a 
                href="https://roadmap.sh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-sm transition-all group"
              >
                <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">Roadmap.sh</span>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-400 shrink-0" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
