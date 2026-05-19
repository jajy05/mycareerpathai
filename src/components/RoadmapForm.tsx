import { useState } from "react";
import { motion } from "motion/react";
import { Search, Bot, Loader2, Check } from "lucide-react";
import { cn } from "../lib/utils";

interface RoadmapFormProps {
  onSubmit: (data: any) => void;
  isLoading: boolean;
}

const POPULAR_CHOICES = [
  "Software Engineer at Google",
  "Data Scientist at Netflix",
  "Product Manager at Meta",
  "UX Designer at Apple",
  "DevOps Engineer at Amazon",
  "Machine Learning Engineer at OpenAI",
  "Frontend Developer at Airbnb",
  "Cybersecurity Analyst at Microsoft",
  "Mobile App Developer at Uber",
  "Full Stack Developer at Stripe"
];

const EXPERIENCE_LEVELS = [
  {
    id: "Beginner",
    title: "Beginner (0-1 years)",
    description: "New to the field or switching careers"
  },
  {
    id: "Intermediate",
    title: "Intermediate (1-3 years)",
    description: "Some experience in the field"
  },
  {
    id: "Advanced",
    title: "Advanced (3+ years)",
    description: "Experienced professional looking to advance"
  }
];

export function RoadmapForm({ onSubmit, isLoading }: RoadmapFormProps) {
  const [formData, setFormData] = useState({
    currentRole: "Student / Transitioning", // Default
    targetRole: "",
    experienceLevel: "Beginner",
    timeframe: "6 months", // Hidden default
    skills: "" // Optional extra
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div id="generate" className="max-w-4xl mx-auto px-4 py-16">
      <form onSubmit={handleSubmit} className="space-y-12">
        
        {/* Step 1: Target Position */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800">What's your dream job?</h2>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" />
            <input 
              type="text"
              required
              placeholder="e.g., Software Engineer at Google, Data Scientist at Netflix..."
              className="w-full pl-12 pr-4 py-5 bg-white border border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-700 text-lg"
              value={formData.targetRole}
              onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
            />
          </div>

          <div className="space-y-3">
            <p className="text-sm text-gray-500">Popular choices:</p>
            <div className="flex flex-wrap gap-2">
              {POPULAR_CHOICES.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  onClick={() => setFormData({ ...formData, targetRole: choice })}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all border",
                    formData.targetRole === choice 
                      ? "bg-primary/10 border-primary text-primary" 
                      : "bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                  )}
                >
                  {choice}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Step 2: Experience Level */}
        <section className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800">What's your experience level?</h2>
          <div className="grid grid-cols-1 gap-4">
            {EXPERIENCE_LEVELS.map((level) => {
              const isSelected = formData.experienceLevel === level.id;
              return (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, experienceLevel: level.id })}
                  className={cn(
                    "flex items-center justify-between p-6 rounded-xl border-2 text-left transition-all",
                    isSelected 
                      ? "border-primary bg-primary/5 shadow-md ring-1 ring-primary" 
                      : "border-gray-100 bg-white hover:border-gray-200"
                  )}
                >
                  <div>
                    <h3 className={cn("font-bold text-lg mb-1", isSelected ? "text-gray-900" : "text-gray-800")}>
                      {level.title}
                    </h3>
                    <p className="text-gray-500">{level.description}</p>
                  </div>
                  <div className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                    isSelected ? "bg-primary border-primary" : "border-gray-200"
                  )}>
                    {isSelected && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Action Button */}
        <div className="pt-4">
          <button 
            type="submit" 
            disabled={isLoading || !formData.targetRole}
            className={cn(
              "w-full py-5 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-3 shadow-lg",
              (isLoading || !formData.targetRole)
                ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                : "bg-gray-200 text-gray-600 hover:bg-gray-300 active:scale-[0.98]" // Background per screenshot is light gray/neutral
            )}
            style={!isLoading && formData.targetRole ? { background: '#D1D5DB', color: '#374151' } : {}}
          >
            {isLoading ? (
              <><Loader2 className="w-6 h-6 animate-spin" /> Distilling Insights...</>
            ) : (
              <><Bot className="w-6 h-6" /> Generate My Gemini-Powered Career Path</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

