import React from 'react';
import { Brain, Waves, ShieldCheck } from 'lucide-react';
import { Feature } from '../types';

const features: Feature[] = [
  {
    id: 1,
    title: "AI Sleep Analysis",
    description: "Our proprietary algorithms map your circadian rhythm with clinical precision, adjusting stimulation in real-time.",
    icon: <Brain className="w-8 h-8 text-silver-700" />
  },
  {
    id: 2,
    title: "Neuro-Feedback Loop",
    description: "Closed-loop auditory and magnetic stimulation that gently guides your brainwaves into Delta and Theta states.",
    icon: <Waves className="w-8 h-8 text-silver-700" />
  },
  {
    id: 3,
    title: "Non-Invasive Interface",
    description: "Designed with biocompatible materials. No electrodes, no discomfort—just a weightless, silent halo.",
    icon: <ShieldCheck className="w-8 h-8 text-silver-700" />
  }
];

export const Features: React.FC = () => {
  return (
    <section id="technology" className="py-24 md:py-32 bg-white/60 backdrop-blur-sm relative border-b border-silver-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-light text-silver-900 mb-6">
            Engineered for <span className="font-semibold">Deep Restoration</span>
          </h2>
          <div className="h-px w-24 bg-silver-300"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.id}
              className="group p-8 rounded-2xl border border-silver-100 bg-white/50 hover:bg-white hover:shadow-xl hover:shadow-silver-200/40 transition-all duration-500 cursor-default"
            >
              <div className="mb-6 p-4 inline-block rounded-xl bg-white border border-silver-100 shadow-sm group-hover:scale-110 transition-transform duration-500">
                {feature.icon}
              </div>
              <h3 className="text-xl font-medium text-silver-900 mb-4 group-hover:text-silver-700">
                {feature.title}
              </h3>
              <p className="text-silver-500 leading-relaxed text-sm md:text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};