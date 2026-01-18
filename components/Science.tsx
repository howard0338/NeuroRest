import React from 'react';
import { Zap, Activity } from 'lucide-react';

export const Science: React.FC = () => {
  return (
    <section id="science" className="py-24 bg-silver-50/60 backdrop-blur-sm border-t border-silver-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-silver-200 mb-6">
              <span className="w-2 h-2 rounded-full bg-silver-400 animate-pulse"></span>
              <span className="text-xs font-semibold text-silver-500 uppercase tracking-wider">Clinical Data</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-light text-silver-900 mb-6 leading-tight">
              From <span className="font-semibold">Chaos</span> to <span className="font-semibold text-silver-500">Coherence</span>
            </h2>
            
            <p className="text-silver-500 text-lg leading-relaxed mb-8">
              Insomnia is often characterized by hyper-arousal—high-frequency Beta waves that refuse to quiet down.
            </p>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white border border-silver-200 flex items-center justify-center text-silver-400 shadow-sm">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-silver-900 font-medium mb-1">Entrainment Technology</h4>
                  <p className="text-sm text-silver-500 leading-relaxed">
                    Our AI detects irregular frequencies and emits a counter-harmonic signal to gently guide brain activity.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white border border-silver-200 flex items-center justify-center text-silver-400 shadow-sm">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-silver-900 font-medium mb-1">Delta Wave Induction</h4>
                  <p className="text-sm text-silver-500 leading-relaxed">
                    Within 15 minutes, users transition from chaotic 20Hz Beta waves to restorative 2Hz Delta waves.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Visualization */}
          <div className="order-1 lg:order-2 bg-white/90 backdrop-blur-md rounded-3xl p-8 border border-silver-200 shadow-2xl shadow-silver-200/50">
            <div className="space-y-8">
              
              {/* Graph 1: Normal Sleep (Chaotic) */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xs font-semibold text-silver-400 uppercase tracking-wider">Typical Insomnia (Beta &gt; 20Hz)</span>
                  <span className="text-xs text-red-400 font-mono">HIGH AROUSAL</span>
                </div>
                <div className="h-24 bg-silver-50 rounded-lg overflow-hidden relative border border-silver-100 flex items-center">
                   {/* Grid Lines */}
                   <div className="absolute inset-0 grid grid-cols-12 gap-4 opacity-30">
                     {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
                       <div key={i} className="border-r border-silver-200 h-full"></div>
                     ))}
                   </div>
                   
                   {/* Chaotic Line Animation */}
                   <svg className="w-full h-full" preserveAspectRatio="none">
                     <path 
                       d="M0,50 L5,40 L10,60 L15,30 L20,70 L25,45 L30,55 L35,20 L40,80 L45,40 L50,60 L55,30 L60,70 L65,50 L70,20 L75,80 L80,40 L85,60 L90,30 L95,70 L100,50 L105,40 L110,60 L115,30 L120,70 L125,45 L130,55 L135,20 L140,80 L145,40 L150,60 L155,30 L160,70 L165,50 L170,20 L175,80 L180,40 L185,60 L190,30 L195,70 L200,50 L205,40 L210,60 L215,30 L220,70 L225,45 L230,55 L235,20 L240,80 L245,40 L250,60 L255,30 L260,70 L265,50 L270,20 L275,80 L280,40 L285,60 L290,30 L295,70 L300,50"
                       fill="none" 
                       className="stroke-silver-400 stroke-2"
                       style={{ vectorEffect: 'non-scaling-stroke', animation: 'shake 0.5s infinite linear' }}
                     />
                     <style>{`
                       @keyframes shake {
                         0% { transform: translateX(0); }
                         25% { transform: translateX(-2px); }
                         50% { transform: translateX(0); }
                         75% { transform: translateX(2px); }
                         100% { transform: translateX(0); }
                       }
                     `}</style>
                   </svg>
                </div>
              </div>

              {/* Graph 2: Optimized (Smooth) */}
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xs font-semibold text-silver-900 uppercase tracking-wider">NeuralRest Optimized (Delta &lt; 4Hz)</span>
                  <span className="text-xs text-green-500 font-mono">DEEP REST</span>
                </div>
                <div className="h-32 bg-silver-900 rounded-lg overflow-hidden relative border border-silver-800 flex items-center shadow-inner">
                   {/* Grid Lines */}
                   <div className="absolute inset-0 grid grid-cols-6 gap-8 opacity-10">
                     {[0, 1, 2, 3, 4, 5].map((i) => (
                       <div key={i} className="border-r border-white h-full"></div>
                     ))}
                   </div>
                   
                   {/* Smooth Sine Wave Animation */}
                   <div className="w-[200%] h-full absolute top-0 left-0 flex items-center" style={{ animation: 'slide 6s linear infinite' }}>
                      <svg className="w-full h-16" preserveAspectRatio="none">
                        <path 
                          d="M0,32 Q50,-10 100,32 T200,32 T300,32 T400,32 T500,32 T600,32"
                          fill="none" 
                          className="stroke-white stroke-[3px]"
                          style={{ filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.5))' }}
                        />
                      </svg>
                   </div>
                   
                   {/* Scanning Line */}
                   <div className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white to-transparent left-1/2 opacity-50"></div>

                   <style>{`
                     @keyframes slide {
                       from { transform: translateX(0); }
                       to { transform: translateX(-50%); }
                     }
                   `}</style>
                </div>
              </div>
              
            </div>
            
            <div className="mt-6 flex justify-between items-center text-xs text-silver-400 border-t border-silver-100 pt-4">
              <span>Real-time bio-data processing</span>
              <span className="font-mono">Latency: 12ms</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};