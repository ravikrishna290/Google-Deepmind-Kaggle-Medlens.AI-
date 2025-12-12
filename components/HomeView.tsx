import React, { useEffect, useState } from 'react';
import { 
  ArrowRight, 
  Activity, 
  ScanLine, 
  Play, 
  Receipt,
  Pill,
  Brain,
  ShieldCheck,
  CheckCircle,
  Lock,
  Database,
  Search,
  FileText,
  ChevronRight,
  Zap,
  Globe,
  Sparkles
} from 'lucide-react';

interface HomeViewProps {
  onStartScanning: () => void;
}

const DEMO_CASES = [
  {
    id: 'lab',
    label: 'Lab Reports',
    icon: <Activity size={18} />,
    color: 'teal',
    title: 'Blood Test Analysis',
    rawContext: 'Hemoglobin: 11.2 g/dL (Ref: 13.5-17.5)',
    aiSummary: 'Your Hemoglobin is 11.2, which is slightly low (Mild Anemia).',
    aiDetails: ['Eat iron-rich foods (spinach, red meat)', 'Monitor fatigue levels', 'Follow up in 4 weeks']
  },
  {
    id: 'rx',
    label: 'Prescriptions',
    icon: <Receipt size={18} />,
    color: 'purple',
    title: 'Handwritten Rx Decoder',
    rawContext: 'Rx: Amox... 500mg, TID, 7 days',
    aiSummary: 'Amoxicillin 500mg Capsules.',
    aiDetails: ['Take 1 pill 3 times daily', 'Complete full 7 days', 'Take with food to avoid upset stomach']
  },
  {
    id: 'scan',
    label: 'X-Rays & Scans',
    icon: <ScanLine size={18} />,
    color: 'blue',
    title: 'Radiology Report Summary',
    rawContext: 'Impression: No acute cardiopulmonary abnormality.',
    aiSummary: 'Great news: The scan is normal.',
    aiDetails: ['Lungs are clear', 'Heart size is normal', 'No fractures detected']
  }
];

const HomeView: React.FC<HomeViewProps> = ({ onStartScanning }) => {
  const [activeDemo, setActiveDemo] = useState(0);

  const scrollToHowItWorks = () => {
    const element = document.getElementById('how-it-works');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <div className="flex flex-col w-full font-sans text-gray-100 overflow-hidden relative">
      <style>{`
        @keyframes scan-line {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-scan {
          animation: scan-line 3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .text-glow {
          text-shadow: 0 0 30px rgba(20, 184, 166, 0.4);
        }
        .perspective-container {
          perspective: 1000px;
        }
        .rotate-card {
          transform: rotateY(-5deg) rotateX(2deg);
          transition: transform 0.5s ease;
        }
        .rotate-card:hover {
          transform: rotateY(0deg) rotateX(0deg);
        }
      `}</style>
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 lg:pt-32 lg:pb-0 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0B0F19]">
        
        {/* Animated Background Layers */}
        <div className="absolute inset-0 -z-10">
            {/* Cyber Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.03)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)] opacity-30"></div>
            
            {/* Ambient Glows */}
            <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-teal-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
            <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] mix-blend-screen"></div>
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10 h-full">
          
          {/* Left Column: Copy */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 animate-fade-in-up">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-900/30 border border-teal-500/30 text-teal-300 text-xs font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(20,184,166,0.1)] backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              <span>Gemini 3.0 Pro Active</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
              Medical Clarity, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500 text-glow">
                Instantly.
              </span>
            </h1>

            <p className="text-lg text-gray-400 max-w-xl font-light leading-relaxed">
              Stop guessing. Snap a photo of your lab reports, prescriptions, or bills and get an instant, plain-English explanation powered by clinical-grade AI.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
              <button 
                onClick={onStartScanning}
                className="group relative px-8 py-4 bg-teal-500 hover:bg-teal-400 text-white rounded-2xl font-bold text-lg shadow-[0_10px_40px_rgba(20,184,166,0.4)] transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <ScanLine className="mr-2 group-hover:rotate-90 transition-transform duration-500" />
                Analyze Document
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={scrollToHowItWorks}
                className="px-8 py-4 bg-gray-800/40 hover:bg-gray-800/80 text-white border border-gray-700/50 hover:border-gray-500 rounded-2xl font-semibold text-lg backdrop-blur-sm transition-all flex items-center justify-center gap-2 group"
              >
                <Play size={18} className="fill-current text-gray-400 group-hover:text-white transition-colors" />
                See How It Works
              </button>
            </div>

            <div className="pt-6 flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-gray-500">
               <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-teal-500" /> HIPAA Compliant Arch</span>
               <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-teal-500" /> AES-256 Encryption</span>
               <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-teal-500" /> No Data Storage</span>
            </div>
          </div>

          {/* Right Column: Interactive Phone Mockup */}
          <div className="relative hidden lg:flex justify-center items-center perspective-[2000px] h-full min-h-[600px]">
             {/* Decorative Elements */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-gray-800/30 rounded-full animate-[spin_60s_linear_infinite]"></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] border border-teal-900/20 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>

             {/* Phone Chassis */}
             <div className="relative w-[320px] h-[640px] bg-[#121212] rounded-[3.5rem] border-4 border-gray-700 shadow-2xl transform rotate-y-[-10deg] rotate-x-[5deg] hover:rotate-y-[0deg] hover:rotate-x-[0deg] transition-transform duration-700 ease-out shadow-[0_30px_60px_rgba(0,0,0,0.6)] z-20 overflow-hidden group">
                
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-7 w-32 bg-black rounded-b-2xl z-30"></div>
                
                {/* Screen Content */}
                <div className="absolute inset-1 bg-gray-900 rounded-[3rem] overflow-hidden flex flex-col">
                   {/* Header UI */}
                   <div className="h-16 bg-gray-900/90 backdrop-blur border-b border-gray-800 flex items-center justify-between px-6 pt-4">
                      <ScanLine size={18} className="text-teal-500" />
                      <div className="text-[10px] font-bold text-teal-500 animate-pulse">LIVE ANALYSIS</div>
                   </div>

                   {/* Camera Viewfinder Area */}
                   <div className="flex-1 relative bg-gray-800/50 p-4">
                      {/* Document Mockup */}
                      <div className="w-full h-full bg-white rounded-2xl shadow-lg p-5 relative overflow-hidden transform scale-[0.9] origin-center rotate-1 opacity-95 transition-transform duration-500 group-hover:scale-100 group-hover:rotate-0">
                         {/* Fake Lab Report Content */}
                         <div className="flex justify-between items-center mb-6">
                            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-500 font-bold text-xs">LAB</div>
                            <div className="w-24 h-2 bg-gray-100 rounded"></div>
                         </div>
                         <div className="space-y-4">
                            <div className="w-full h-3 bg-gray-100 rounded"></div>
                            <div className="w-2/3 h-3 bg-gray-100 rounded"></div>
                            
                            <div className="mt-6 p-3 bg-red-50 border border-red-100 rounded-lg">
                               <div className="flex justify-between mb-1">
                                  <div className="w-20 h-2 bg-red-200 rounded"></div>
                                  <div className="w-8 h-2 bg-red-200 rounded"></div>
                               </div>
                               <div className="w-full h-1 bg-red-100 rounded-full overflow-hidden mt-2">
                                  <div className="w-3/4 h-full bg-red-400"></div>
                               </div>
                            </div>
                            
                            <div className="p-3 bg-green-50 border border-green-100 rounded-lg">
                               <div className="flex justify-between mb-1">
                                  <div className="w-24 h-2 bg-green-200 rounded"></div>
                                  <div className="w-8 h-2 bg-green-200 rounded"></div>
                               </div>
                               <div className="w-full h-1 bg-green-100 rounded-full overflow-hidden mt-2">
                                  <div className="w-1/2 h-full bg-green-400"></div>
                               </div>
                            </div>
                         </div>

                         {/* Scanning Laser */}
                         <div className="absolute left-0 right-0 h-1.5 bg-teal-500 shadow-[0_0_25px_rgba(20,184,166,1)] z-10 animate-scan"></div>
                      </div>

                      {/* Floating UI Elements */}
                      <div className="absolute top-1/3 right-0 bg-black/80 backdrop-blur-xl px-4 py-2 rounded-l-xl border-l-2 border-teal-500 shadow-xl animate-float z-20">
                         <div className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Hemoglobin</div>
                         <div className="text-lg font-mono font-bold text-teal-400">11.2 <span className="text-xs text-red-400">Low</span></div>
                      </div>
                   </div>

                   {/* Bottom UI */}
                   <div className="h-24 bg-black/80 backdrop-blur-xl border-t border-gray-800 flex items-center justify-center pb-4 relative z-20">
                      <div className="w-16 h-16 rounded-full border-4 border-white/20 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer">
                         <div className="w-12 h-12 bg-white rounded-full shadow-[0_0_20px_white]"></div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITY MARQUEE */}
      <div className="w-full bg-gray-900/80 border-y border-teal-900/30 backdrop-blur-md overflow-hidden py-6 relative z-20 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
         {/* Moving Gradient Background behind text */}
         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-teal-900/10 to-transparent opacity-50"></div>
         
         <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:gap-16 text-sm font-bold uppercase tracking-[0.2em] text-teal-100 select-none relative z-10">
           <span className="drop-shadow-[0_0_10px_rgba(45,212,191,0.6)] hover:text-teal-300 transition-colors cursor-default">Blood Tests</span>
           <span className="text-teal-500/40">•</span>
           <span className="drop-shadow-[0_0_10px_rgba(45,212,191,0.6)] hover:text-teal-300 transition-colors cursor-default">MRI Reports</span>
           <span className="text-teal-500/40">•</span>
           <span className="drop-shadow-[0_0_10px_rgba(45,212,191,0.6)] hover:text-teal-300 transition-colors cursor-default">Prescriptions</span>
           <span className="text-teal-500/40">•</span>
           <span className="drop-shadow-[0_0_10px_rgba(45,212,191,0.6)] hover:text-teal-300 transition-colors cursor-default">Vaccine Records</span>
           <span className="text-teal-500/40">•</span>
           <span className="drop-shadow-[0_0_10px_rgba(45,212,191,0.6)] hover:text-teal-300 transition-colors cursor-default">Insurance Bills</span>
           <span className="text-teal-500/40">•</span>
           <span className="drop-shadow-[0_0_10px_rgba(45,212,191,0.6)] hover:text-teal-300 transition-colors cursor-default">X-Rays</span>
        </div>
      </div>

      {/* 3. INTERACTIVE DEMO SECTION (NEW) */}
      <section className="py-24 px-4 bg-[#0F131F]">
         <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
               <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">See It In Action</h2>
               <p className="text-gray-400 max-w-2xl mx-auto">
                  Switch tabs to see how MedLens transforms different medical documents into clear, actionable insights.
               </p>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
               {DEMO_CASES.map((demo, idx) => (
                  <button
                    key={demo.id}
                    onClick={() => setActiveDemo(idx)}
                    className={`px-6 py-3 rounded-full font-bold text-sm transition-all flex items-center gap-2 ${
                       activeDemo === idx 
                         ? `bg-${demo.color}-500 text-white shadow-lg scale-105` 
                         : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                    }`}
                  >
                     {demo.icon}
                     {demo.label}
                  </button>
               ))}
            </div>

            {/* Comparison Card */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-gray-900 rounded-3xl p-6 md:p-10 border border-gray-800 shadow-2xl relative overflow-hidden transition-all duration-500">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 via-blue-500 to-purple-500"></div>
               
               {/* Left: Raw Input */}
               <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-gray-700 to-gray-800 rounded-2xl blur opacity-20"></div>
                  <div className="relative bg-gray-800 rounded-2xl p-6 h-full flex flex-col items-center justify-center border border-gray-700 min-h-[300px]">
                     <div className="w-16 h-16 rounded-2xl bg-gray-700 flex items-center justify-center mb-4 text-gray-400">
                        {DEMO_CASES[activeDemo].icon}
                     </div>
                     <h3 className="text-gray-300 font-bold mb-2">Raw Document</h3>
                     <div className="bg-white p-4 rounded-lg shadow-inner w-full max-w-[250px] rotate-2 group-hover:rotate-0 transition-transform duration-300">
                        <p className="font-mono text-xs text-gray-800 border-l-2 border-red-300 pl-2">
                           {DEMO_CASES[activeDemo].rawContext}
                        </p>
                        <div className="mt-2 h-2 w-full bg-gray-100 rounded"></div>
                        <div className="mt-1 h-2 w-2/3 bg-gray-100 rounded"></div>
                     </div>
                     <div className="mt-6 flex items-center gap-2 text-xs text-gray-500">
                        <Search size={12} />
                        <span>AI Scanning Context...</span>
                     </div>
                  </div>
               </div>

               {/* Right: AI Output */}
               <div className="relative">
                  <div className={`absolute -inset-1 bg-gradient-to-r from-${DEMO_CASES[activeDemo].color}-500/20 to-blue-500/20 rounded-2xl blur opacity-50`}></div>
                  <div className="relative bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 h-full border border-gray-700">
                     <div className="flex items-center gap-2 mb-6">
                        <div className={`p-2 rounded-lg bg-${DEMO_CASES[activeDemo].color}-500/20 text-${DEMO_CASES[activeDemo].color}-400`}>
                           <Sparkles size={18} />
                        </div>
                        <span className="font-bold text-white">AI Analysis Result</span>
                     </div>

                     <h3 className="text-2xl font-bold text-white mb-2">{DEMO_CASES[activeDemo].title}</h3>
                     <p className={`text-${DEMO_CASES[activeDemo].color}-300 text-lg mb-6 leading-relaxed`}>
                        "{DEMO_CASES[activeDemo].aiSummary}"
                     </p>

                     <div className="space-y-3">
                        {DEMO_CASES[activeDemo].aiDetails.map((detail, i) => (
                           <div key={i} className="flex items-start gap-3 p-3 bg-gray-900/50 rounded-xl border border-gray-700/50">
                              <CheckCircle size={16} className={`text-${DEMO_CASES[activeDemo].color}-400 mt-0.5`} />
                              <span className="text-sm text-gray-300">{detail}</span>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* 4. FEATURES GRID (BENTO STYLE) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Medical Vision Engine</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
             The only app that seamlessly combines OCR, Computer Vision, and LLMs to understand health data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6">
           
           {/* Feature 1: Lab Reports (Large) */}
           <div className="col-span-1 md:col-span-6 lg:col-span-8 bg-gray-900/50 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-teal-500/30 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center h-full">
                 <div className="flex-1 text-left">
                    <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                       <Activity size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Smart Lab Analysis</h3>
                    <p className="text-gray-400 leading-relaxed">
                      Don't just read values. Understand them. We highlight abnormalities, explain what they mean for your body, and visualize trends over time using generated charts.
                    </p>
                 </div>
                 <div className="flex-1 w-full flex justify-center">
                    <div className="relative w-full max-w-[280px] aspect-[4/3] bg-gray-800 rounded-xl border border-gray-700 shadow-2xl p-4 flex flex-col gap-3 group-hover:translate-y-[-10px] transition-transform duration-500">
                       <div className="h-2 w-1/3 bg-gray-700 rounded"></div>
                       <div className="h-32 bg-gray-900/50 rounded-lg flex items-end justify-between p-2 pb-0">
                          <div className="w-6 h-[40%] bg-teal-800/50 rounded-t"></div>
                          <div className="w-6 h-[60%] bg-teal-700/50 rounded-t"></div>
                          <div className="w-6 h-[50%] bg-teal-600/50 rounded-t"></div>
                          <div className="w-6 h-[85%] bg-teal-400 rounded-t shadow-[0_0_10px_rgba(45,212,191,0.5)]"></div>
                          <div className="w-6 h-[70%] bg-teal-500/50 rounded-t"></div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Feature 2: Prescriptions */}
           <div className="col-span-1 md:col-span-3 lg:col-span-4 bg-gray-900/50 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-purple-500/30 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Receipt size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Rx Decoder</h3>
              <p className="text-gray-400 text-sm">
                 Can't read the doctor's handwriting? We extract drug names, dosages, and timings instantly.
              </p>
           </div>

           {/* Feature 3: Pill ID */}
           <div className="col-span-1 md:col-span-3 lg:col-span-4 bg-gray-900/50 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-red-500/30 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center text-red-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Pill size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Pill Identifier</h3>
              <p className="text-gray-400 text-sm">
                 Found a loose pill? Snap a photo to identify it and check for safety warnings.
              </p>
           </div>

           {/* Feature 4: Simple Terms (Large) */}
           <div className="col-span-1 md:col-span-6 lg:col-span-8 bg-gray-900/50 backdrop-blur-md rounded-3xl p-8 border border-white/5 hover:border-blue-500/30 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 flex flex-col md:flex-row-reverse gap-8 items-center h-full">
                 <div className="flex-1 text-left md:text-right">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 mb-4 ml-auto group-hover:scale-110 transition-transform duration-300">
                       <Brain size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Jargon Translator</h3>
                    <p className="text-gray-400 leading-relaxed">
                      We convert complex medical terminology into "Explain Like I'm 5" summaries, so you actually understand your diagnosis.
                    </p>
                 </div>
                 <div className="flex-1 w-full flex justify-center">
                    {/* Chat Bubble Visual */}
                    <div className="flex flex-col gap-4 w-full max-w-sm">
                       <div className="bg-gray-800 p-4 rounded-2xl rounded-tl-none border border-gray-700 self-start max-w-[80%]">
                          <div className="h-2 w-20 bg-gray-600 rounded mb-2"></div>
                          <div className="h-2 w-full bg-gray-600 rounded"></div>
                       </div>
                       <div className="bg-blue-600/20 p-4 rounded-2xl rounded-tr-none border border-blue-500/30 self-end max-w-[90%]">
                          <p className="text-xs text-blue-200">"This means your iron is slightly low. Eat more spinach!"</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 5. PRIVACY & SECURITY BLOCK (NEW) */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-[#0B0F19] relative overflow-hidden">
         <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>
         
         <div className="max-w-5xl mx-auto bg-[#131926] rounded-[2.5rem] p-8 md:p-16 border border-gray-800 relative shadow-2xl">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:20px_20px] opacity-20"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
               <div className="flex-1 space-y-6 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-900/30 rounded-full border border-green-800 text-green-400 font-bold text-xs uppercase tracking-wider">
                     <ShieldCheck size={14} /> Privacy First Architecture
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white">Your Health Data stays yours. Always.</h2>
                  <p className="text-gray-400 text-lg leading-relaxed">
                     We don't sell your data. We don't train on your personal records without consent. Your analysis happens in a secure, ephemeral session.
                  </p>
                  <button className="text-teal-400 font-bold hover:text-teal-300 inline-flex items-center gap-1 group">
                     Read Privacy Manifesto <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
               </div>
               
               <div className="flex-1 w-full grid grid-cols-2 gap-4">
                  <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 hover:bg-gray-800 transition-colors">
                     <Lock className="text-teal-400 mb-4" size={32} />
                     <h3 className="font-bold text-white mb-2">Encrypted</h3>
                     <p className="text-xs text-gray-400">AES-256 encryption for all data in transit and at rest.</p>
                  </div>
                  <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 hover:bg-gray-800 transition-colors">
                     <Database className="text-purple-400 mb-4" size={32} />
                     <h3 className="font-bold text-white mb-2">Ephemeral</h3>
                     <p className="text-xs text-gray-400">Images are processed and immediately discarded.</p>
                  </div>
                  <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 hover:bg-gray-800 transition-colors">
                     <Globe className="text-blue-400 mb-4" size={32} />
                     <h3 className="font-bold text-white mb-2">Local First</h3>
                     <p className="text-xs text-gray-400">Processing happens closest to your region.</p>
                  </div>
                  <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 hover:bg-gray-800 transition-colors flex items-center justify-center">
                     <div className="text-center">
                        <span className="block text-3xl font-bold text-white mb-1">100%</span>
                        <span className="text-xs text-gray-400">Anonymous</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* 6. HOW IT WORKS (Timeline Style) */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-5xl mx-auto">
           <div className="text-center mb-16">
             <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Simple Process. Powerful Results.</h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* Connector Line (Desktop) */}
              <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-gray-800 via-teal-900 to-gray-800 -z-10"></div>

              {[
                { title: "Snap Photo", desc: "Take a clear picture of any medical document or item.", icon: <CameraIcon /> },
                { title: "AI Analysis", desc: "Gemini 3.0 Pro processes text & context securely.", icon: <AiIcon /> },
                { title: "Get Insights", desc: "Receive immediate summaries and answers.", icon: <ResultIcon /> },
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                   <div className="w-24 h-24 rounded-full bg-gray-900 border border-gray-700 flex items-center justify-center relative mb-6 shadow-xl group-hover:scale-110 group-hover:border-teal-500/50 transition-all duration-300">
                      <div className="absolute inset-0 bg-teal-500/5 rounded-full blur-xl group-hover:bg-teal-500/20 transition-all"></div>
                      {step.icon}
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gray-800 border border-gray-600 flex items-center justify-center text-white font-bold text-sm">
                        {idx + 1}
                      </div>
                   </div>
                   <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                   <p className="text-gray-400 text-sm max-w-[200px]">{step.desc}</p>
                </div>
              ))}
           </div>
           
           <div className="mt-20 text-center">
             <button 
               onClick={onStartScanning}
               className="px-12 py-5 bg-white text-gray-900 rounded-full font-bold text-xl hover:bg-gray-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.15)] transform hover:-translate-y-1 active:translate-y-0"
             >
               Start Free Analysis
             </button>
             <p className="mt-4 text-gray-500 text-sm">No credit card required • Instant results</p>
           </div>
        </div>
      </section>

    </div>
  );
};

// Simple Icon Components for cleaner code
const CameraIcon = () => (
  <svg className="w-10 h-10 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const AiIcon = () => (
  <svg className="w-10 h-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const ResultIcon = () => (
  <svg className="w-10 h-10 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default HomeView;