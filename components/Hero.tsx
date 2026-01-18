import React, { useState } from 'react';
import { ArrowRight, Activity } from 'lucide-react';

export const Hero: React.FC = () => {
  const [email, setEmail] = useState('');

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Abstract Background Elements - Adjusted to blend with global background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-silver-100/40 rounded-full blur-3xl mix-blend-multiply animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-silver-200/30 rounded-full blur-3xl mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-sm border border-silver-200 shadow-sm mb-8 animate-fade-in-up">
          <Activity className="w-4 h-4 text-silver-500" />
          <span className="text-xs font-medium text-silver-600 uppercase tracking-wider">Neuro-Modulation Tech v2.0</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-light tracking-tight text-silver-900 mb-8 leading-[1.1]">
          AI-powered neural feedback <br />
          <span className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-silver-900 via-silver-600 to-silver-900">
            sleep onset platform
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-silver-500 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          Unlock the deepest stages of rest through non-invasive, AI-driven neural entrainment. Experience the future of biological restoration.
        </p>

        {/* Input Form */}
        <form 
          action="https://formspree.io/f/xzddeanj" 
          method="POST" 
          className="max-w-md mx-auto relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-silver-200 to-silver-100 rounded-full blur opacity-50 group-hover:opacity-100 transition duration-500"></div>
          <div className="relative flex items-center p-1.5 bg-white rounded-full shadow-lg border border-silver-100">
            <input 
              type="email" 
              name="email"
              placeholder="Enter your email address" 
              className="flex-1 px-6 py-3 bg-transparent outline-none text-silver-800 placeholder-silver-400 text-sm md:text-base"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button 
              type="submit"
              className="px-6 py-3 rounded-full bg-silver-900 text-white text-sm font-medium hover:bg-silver-800 transition-colors flex items-center gap-2"
            >
              Join Waitlist
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        <p className="mt-6 text-xs text-silver-400">
          Limited beta access available Q4 2024. No credit card required.
        </p>
      </div>
    </section>
  );
};