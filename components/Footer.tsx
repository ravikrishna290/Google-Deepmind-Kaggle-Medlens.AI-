import React from 'react';
import { Activity, Mail, Github, Twitter, Scan } from 'lucide-react';

interface FooterProps {
  onLinkClick: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  return (
    <footer className="bg-[#0B0F19] text-gray-400 py-16 px-4 mt-auto border-t border-gray-800 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-teal-900/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12 relative z-10">
        
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-3 mb-6 group cursor-default">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-teal-900/20 border border-teal-500/20">
                <Scan className="w-5 h-5 text-teal-400 absolute" strokeWidth={1.5} />
                <Activity className="w-3 h-3 text-cyan-300 relative z-10" strokeWidth={2.5} />
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">MedLens<span className="text-teal-400">.AI</span></h2>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed mb-6">
            Your intelligent multimodal medical assistant. We simplify complex medical data into clear, actionable insights for everyone.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Product</h3>
          <ul className="space-y-3 text-sm">
            <li><button onClick={() => onLinkClick('features')} className="hover:text-teal-400 transition-colors text-left">Features</button></li>
            <li><button onClick={() => onLinkClick('how-it-works')} className="hover:text-teal-400 transition-colors text-left">How it Works</button></li>
            <li><button onClick={() => onLinkClick('pricing')} className="hover:text-teal-400 transition-colors text-left">Pricing</button></li>
            <li><button onClick={() => onLinkClick('clinics')} className="hover:text-teal-400 transition-colors text-left">For Clinics</button></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Support</h3>
          <ul className="space-y-3 text-sm">
            <li><button onClick={() => onLinkClick('privacy')} className="hover:text-teal-400 transition-colors text-left">Privacy Policy</button></li>
            <li><button onClick={() => onLinkClick('terms')} className="hover:text-teal-400 transition-colors text-left">Terms of Use</button></li>
            <li><button onClick={() => onLinkClick('disclaimer')} className="hover:text-teal-400 transition-colors text-left">Disclaimer</button></li>
            <li><button onClick={() => onLinkClick('contact')} className="hover:text-teal-400 transition-colors text-left">Contact Us</button></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Connect</h3>
          <div className="flex space-x-3 mb-6">
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-teal-500/50 hover:bg-teal-900/20 hover:text-teal-400 transition-all"
              aria-label="Twitter"
            >
              <Twitter size={18} />
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-teal-500/50 hover:bg-teal-900/20 hover:text-teal-400 transition-all"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a 
              href="mailto:hello@medlens.ai" 
              className="p-2 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-teal-500/50 hover:bg-teal-900/20 hover:text-teal-400 transition-all"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
          <p className="text-xs text-gray-600">
            Questions? <a href="mailto:hello@medlens.ai" className="text-teal-500 hover:underline">hello@medlens.ai</a>
          </p>
        </div>
      </div>

      <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
        <p className="text-center md:text-left max-w-xl">
          <strong>Important:</strong> MedLens.AI is for informational purposes only and does not provide professional medical advice.
        </p>
        <p>&copy; {new Date().getFullYear()} MedLens.AI</p>
      </div>
    </footer>
  );
};

export default Footer;