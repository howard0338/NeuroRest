import React from 'react';
import { TeamMember } from '../types';

const team: TeamMember[] = [
  {
    id: 1,
    name: "林世和",
    role: "CEO / Biomedical Materials",
    credentials: "14 Int. Journals, ROC Patents, Future Tech Award Winner. 5+ Years Collab with NTU Hospital Neurology.",
    imageUrl: "https://i.postimg.cc/02YGKKWN/tu-pian2.jpg"
  },
  {
    id: 2,
    name: "陳庠聿",
    role: "CMO / Mechanical Eng.",
    credentials: "Product feasibility, hardware design, & strategy optimization. Integrates resources for market testing.",
    imageUrl: "https://i.postimg.cc/269hm4SJ/lu.jpg"
  },
  {
    id: 3,
    name: "陳玟萱",
    role: "COO / Medical Eng.",
    credentials: "Translates insomnia needs to core product efficacy. Defines AI sleep module performance.",
    imageUrl: "https://picsum.photos/id/338/300/300"
  },
  {
    id: 4,
    name: "林位青",
    role: "CTO / Software Dev",
    credentials: "Expert in UI/UX & Web Eng. Leverages GenAI tools for design and UX research flows.",
    imageUrl: "https://i.postimg.cc/7YF1fMnD/lin-wei.jpg"
  },
  {
    id: 5,
    name: "徐永鴻",
    role: "CFO / Finance Mgmt",
    credentials: "Financial planning, user research, product validation & market testing strategies.",
    imageUrl: "https://picsum.photos/id/433/300/300"
  },
  {
    id: 6,
    name: "吳發杰",
    role: "PM / Chatbot Dev",
    credentials: "Design Thinking & Product Planning. Sustainable engineering design with UI/UX experience.",
    imageUrl: "https://picsum.photos/id/996/300/300"
  }
];

export const Team: React.FC = () => {
  return (
    <section id="team" className="py-24 md:py-32 bg-silver-50 border-t border-silver-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-light text-silver-900 mb-4">
            The <span className="font-semibold">Minds</span> Behind NeuroRest
          </h2>
          <p className="text-silver-500 max-w-2xl mx-auto">
            A confluence of neuroscience, engineering, and artificial intelligence experts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {team.map((member) => (
            <div key={member.id} className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm border border-silver-100 hover:shadow-md transition-shadow">
              <div className="relative w-32 h-32 mb-6 group mx-auto">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-silver-300 to-white opacity-20 group-hover:scale-105 transition-transform duration-500"></div>
                <img 
                  src={member.imageUrl} 
                  alt={member.name}
                  className="w-full h-full object-cover object-center rounded-full transition-all duration-500 border-2 border-white shadow-lg"
                />
              </div>
              <h3 className="text-lg font-semibold text-silver-900 mb-1">{member.name}</h3>
              <p className="text-sm font-medium text-silver-600 mb-4 tracking-wide uppercase">{member.role}</p>
              <div className="w-10 h-px bg-silver-200 mb-4"></div>
              <p className="text-sm text-silver-500 leading-relaxed max-w-xs">{member.credentials}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};