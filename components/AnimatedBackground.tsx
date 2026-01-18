import React from 'react';

export const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-white pointer-events-none">
      {/* Base Gradient - Subtle vignetting for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,1),_rgba(249,250,251,0.5))]"></div>

      {/* Layer 1: Deep Slow Theta Waves (Bottom, heavy, slow) */}
      <div className="absolute bottom-[-10%] left-0 w-[200%] h-[50vh] flex opacity-40 animate-drift-slow">
        <svg className="w-1/2 h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
           <path fill="#E5E7EB" fillOpacity="0.4" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
        <svg className="w-1/2 h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
           <path fill="#E5E7EB" fillOpacity="0.4" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      {/* Layer 2: Mid-range Alpha Waves (Middle, lighter, medium speed) */}
      <div className="absolute top-[30%] left-0 w-[200%] h-[60vh] flex opacity-20 animate-drift-medium mix-blend-multiply">
        <svg className="w-1/2 h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
           <path fill="#D1D5DB" fillOpacity="0.3" d="M0,160L40,144C80,128,160,96,240,90.7C320,85,400,107,480,138.7C560,171,640,213,720,213.3C800,213,880,171,960,149.3C1040,128,1120,128,1200,144C1280,160,1360,192,1400,208L1440,224L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path>
        </svg>
        <svg className="w-1/2 h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
           <path fill="#D1D5DB" fillOpacity="0.3" d="M0,160L40,144C80,128,160,96,240,90.7C320,85,400,107,480,138.7C560,171,640,213,720,213.3C800,213,880,171,960,149.3C1040,128,1120,128,1200,144C1280,160,1360,192,1400,208L1440,224L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path>
        </svg>
      </div>

      {/* Layer 3: High Frequency Beta/Gamma Spikes (Floating lines, fast) */}
      <div className="absolute top-0 left-0 w-[200%] h-full flex opacity-15 animate-drift-fast pointer-events-none">
          <div className="w-1/2 h-full relative">
             {/* Upper floating line */}
             <svg className="absolute top-[15%] left-0 w-full h-32 blur-[1px]" preserveAspectRatio="none">
                 <path d="M0,64 Q100,20 200,64 T400,64 T600,64 T800,64 T1000,64 T1200,64 T1400,64" stroke="#9CA3AF" fill="none" strokeWidth="1.5" />
             </svg>
             {/* Lower floating line - slightly complex */}
             <svg className="absolute bottom-[25%] left-0 w-full h-40 blur-[2px]" preserveAspectRatio="none">
                <path d="M0,100 C150,150 300,50 450,100 S750,150 900,100 S1200,50 1350,100 S1650,150 1800,100" stroke="#6B7280" fill="none" strokeWidth="2" />
             </svg>
          </div>
          <div className="w-1/2 h-full relative">
             <svg className="absolute top-[15%] left-0 w-full h-32 blur-[1px]" preserveAspectRatio="none">
                 <path d="M0,64 Q100,20 200,64 T400,64 T600,64 T800,64 T1000,64 T1200,64 T1400,64" stroke="#9CA3AF" fill="none" strokeWidth="1.5" />
             </svg>
             <svg className="absolute bottom-[25%] left-0 w-full h-40 blur-[2px]" preserveAspectRatio="none">
                <path d="M0,100 C150,150 300,50 450,100 S750,150 900,100 S1200,50 1350,100 S1650,150 1800,100" stroke="#6B7280" fill="none" strokeWidth="2" />
             </svg>
          </div>
      </div>

      {/* Vertical Pulse Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/0 via-silver-50/10 to-white/0 animate-pulse-slow pointer-events-none"></div>

      <style>{`
        @keyframes drift {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes pulse-vertical {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        .animate-drift-slow {
          animation: drift 80s linear infinite;
        }
        .animate-drift-medium {
          animation: drift 50s linear infinite;
        }
        .animate-drift-fast {
          animation: drift 35s linear infinite;
        }
        .animate-pulse-slow {
          animation: pulse-vertical 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};