import React from 'react';
import { X, ShieldCheck, FileText, AlertTriangle, Mail, Activity, CreditCard, Building2, Zap } from 'lucide-react';

interface InfoModalProps {
  page: string;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ page, onClose }) => {
  const getContent = () => {
    switch (page) {
      case 'features':
        return {
          title: "Features",
          icon: <Zap className="text-teal-400" size={24} />,
          content: (
            <div className="space-y-4 text-gray-300">
              <p>MedLens.AI uses advanced multimodal AI to analyze diverse medical inputs:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Lab Reports:</strong> Extracts values, identifies abnormalities, and explains them in plain English.</li>
                <li><strong>Prescriptions:</strong> Deciphers handwritten notes and provides clear dosage instructions.</li>
                <li><strong>Pill Identification:</strong> Identifies medications from photos and lists their uses.</li>
                <li><strong>Medical Bills:</strong> Breaks down charges and explains insurance codes.</li>
                <li><strong>X-Rays & Scans:</strong> Provides a basic visual explanation of radiology findings (informational only).</li>
              </ul>
            </div>
          )
        };
      case 'how-it-works':
        return {
          title: "How it Works",
          icon: <Activity className="text-blue-400" size={24} />,
          content: (
            <div className="space-y-4 text-gray-300">
              <p>Using MedLens is simple and secure:</p>
              <ol className="list-decimal pl-5 space-y-4">
                <li>
                  <span className="font-bold text-white">Upload or Snap:</span> 
                  <p>Take a photo of your document/medication or upload a file (Image or PDF).</p>
                </li>
                <li>
                  <span className="font-bold text-white">AI Analysis:</span> 
                  <p>Our secure AI engine processes the image to extract text and context.</p>
                </li>
                <li>
                  <span className="font-bold text-white">Review Results:</span> 
                  <p>Get a simplified summary, key findings, and definitions of complex terms.</p>
                </li>
                <li>
                  <span className="font-bold text-white">Take Action:</span> 
                  <p>Read the generated advice and consult your doctor with better questions.</p>
                </li>
              </ol>
            </div>
          )
        };
      case 'pricing':
        return {
          title: "Pricing",
          icon: <CreditCard className="text-green-400" size={24} />,
          content: (
            <div className="space-y-4 text-gray-300">
              <div className="p-4 bg-teal-900/20 border border-teal-700/50 rounded-lg">
                <h3 className="text-xl font-bold text-white mb-2">Standard Plan</h3>
                <p className="text-2xl font-bold text-teal-400 mb-2">Free</p>
                <p>All features of MedLens.AI are currently free to use for individuals.</p>
              </div>
              <div className="p-4 bg-gray-700/30 border border-gray-600/50 rounded-lg opacity-75">
                <h3 className="text-xl font-bold text-gray-400 mb-2">Pro (Coming Soon)</h3>
                <p className="text-lg text-gray-500">History storage, multi-page PDF analysis, and export to health apps.</p>
              </div>
            </div>
          )
        };
      case 'clinics':
        return {
          title: "For Clinics",
          icon: <Building2 className="text-purple-400" size={24} />,
          content: (
            <div className="space-y-4 text-gray-300">
              <p>MedLens for Enterprise helps healthcare providers streamline patient education.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Patient Engagement:</strong> Automatically generate simplified discharge summaries.</li>
                <li><strong>API Access:</strong> Integrate MedLens analysis directly into your EHR system.</li>
                <li><strong>Custom Branding:</strong> Whitelabel solutions for hospital networks.</li>
              </ul>
              <p className="mt-4 pt-4 border-t border-gray-700">Contact our sales team for a demo.</p>
            </div>
          )
        };
      case 'privacy':
        return {
          title: "Privacy Policy",
          icon: <ShieldCheck className="text-green-400" size={24} />,
          content: (
            <div className="space-y-4 text-gray-300 text-sm">
              <p><strong>Last Updated: October 2023</strong></p>
              <p>Your privacy is paramount. MedLens.AI operates with a "Privacy First" architecture.</p>
              <h4 className="font-bold text-white mt-2">1. Data Processing</h4>
              <p>Images uploaded are processed in real-time by our AI providers. We do not store your personal medical images on our servers after the analysis session is complete.</p>
              <h4 className="font-bold text-white mt-2">2. No Account Required</h4>
              <p>You can use the basic features of MedLens without creating an account, ensuring your identity remains anonymous.</p>
              <h4 className="font-bold text-white mt-2">3. Third-Party Services</h4>
              <p>We use secure, enterprise-grade AI models (Google Gemini) which adhere to strict data compliance standards.</p>
            </div>
          )
        };
      case 'terms':
        return {
          title: "Terms of Use",
          icon: <FileText className="text-yellow-400" size={24} />,
          content: (
            <div className="space-y-4 text-gray-300 text-sm">
              <p>By accessing MedLens.AI, you agree to these Terms of Use.</p>
              <h4 className="font-bold text-white mt-2">1. Informational Use Only</h4>
              <p>MedLens is an information tool, not a medical device. You agree not to use it for diagnosis or treatment.</p>
              <h4 className="font-bold text-white mt-2">2. Accuracy</h4>
              <p>While we strive for high accuracy, AI can make errors. You must verify all information with the original document and a professional.</p>
              <h4 className="font-bold text-white mt-2">3. Liability</h4>
              <p>MedLens.AI and its creators are not liable for any actions taken based on the information provided by this app.</p>
            </div>
          )
        };
      case 'disclaimer':
        return {
          title: "Medical Disclaimer",
          icon: <AlertTriangle className="text-red-400" size={24} />,
          content: (
            <div className="space-y-4 text-gray-300">
              <div className="p-4 bg-red-900/20 border border-red-800 rounded-lg">
                <h4 className="font-bold text-red-400 mb-2">NOT A DOCTOR</h4>
                <p>MedLens.AI is an artificial intelligence system. It cannot examine you, know your medical history, or provide a diagnosis.</p>
              </div>
              <p>Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.</p>
              <p>Never disregard professional medical advice or delay in seeking it because of something you have read on this application.</p>
              <p>If you think you may have a medical emergency, call your doctor or emergency services immediately.</p>
            </div>
          )
        };
      case 'contact':
        return {
          title: "Contact Us",
          icon: <Mail className="text-blue-400" size={24} />,
          content: (
            <div className="space-y-4 text-gray-300">
              <p>We'd love to hear from you. Whether you have feedback, feature requests, or business inquiries.</p>
              <div className="flex flex-col gap-4 mt-4">
                 <a href="#" className="flex items-center gap-3 p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors">
                   <Mail className="text-teal-400" />
                   <span>hello@medlens.ai</span>
                 </a>
                 <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                   <p className="text-sm text-gray-500">Headquarters</p>
                   <p className="text-gray-300">San Francisco, CA</p>
                 </div>
              </div>
            </div>
          )
        };
      default:
        return { title: "Info", icon: null, content: null };
    }
  };

  const { title, icon, content } = getContent();

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-gray-800 w-full max-w-2xl max-h-[85vh] rounded-2xl shadow-2xl border border-gray-700 flex flex-col overflow-hidden animate-scale-up">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700 bg-gray-800/50">
          <div className="flex items-center gap-3">
            {icon}
            <h2 className="text-2xl font-bold text-white">{title}</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-gray-700 hover:bg-gray-600 rounded-full text-gray-300 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto custom-scrollbar">
          {content}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700 bg-gray-900/30 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;