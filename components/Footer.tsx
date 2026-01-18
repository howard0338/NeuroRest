import React from 'react';
import { Twitter, Linkedin, Github, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-silver-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-auto">
                <img 
                  src="https://i.postimg.cc/3wHNPDSm/tu-pian1.jpg" 
                  alt="NeuroRest Logo" 
                  className="h-full w-auto object-contain"
                />
              </div>
              <span className="text-xl font-bold tracking-wider text-silver-900 uppercase">NeuroRest</span>
            </div>
            <p className="text-silver-500 text-sm leading-relaxed mb-6 max-w-xs">
              Pioneering the intersection of computational neuroscience and restorative sleep technology.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-silver-50 text-silver-400 hover:text-silver-900 hover:bg-silver-100 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-silver-50 text-silver-400 hover:text-silver-900 hover:bg-silver-100 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-silver-50 text-silver-400 hover:text-silver-900 hover:bg-silver-100 transition-all">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-xs font-semibold text-silver-900 uppercase tracking-wider mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-silver-500">
              <li><a href="#" className="hover:text-silver-900 transition-colors">Technology</a></li>
              <li><a href="#" className="hover:text-silver-900 transition-colors">Research</a></li>
              <li><a href="#" className="hover:text-silver-900 transition-colors">Safety</a></li>
              <li><a href="#" className="hover:text-silver-900 transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-silver-900 uppercase tracking-wider mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-silver-500">
              <li><a href="#" className="hover:text-silver-900 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-silver-900 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-silver-900 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-silver-900 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
             <h4 className="text-xs font-semibold text-silver-900 uppercase tracking-wider mb-6">Contact</h4>
             <ul className="space-y-4 text-sm text-silver-500">
               <li className="flex items-center gap-2">
                 <Mail className="w-4 h-4" />
                 <a href="mailto:hello@neurorest.com" className="hover:text-silver-900 transition-colors">hello@neurorest.com</a>
               </li>
               <li>
                 <p>100 Neural Way<br/>Cambridge, MA 02142</p>
               </li>
             </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-silver-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-silver-400">
            © {new Date().getFullYear()} NeuroRest Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-silver-400">
            <a href="#" className="hover:text-silver-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-silver-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-silver-600 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};