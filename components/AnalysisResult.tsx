import React, { useState, useEffect, useRef } from 'react';
import { MedicalAnalysis, ChatMessage } from '../types';
import { 
  AlertTriangle, 
  CheckCircle, 
  Activity, 
  Apple, 
  Share2, 
  FileText,
  Search,
  Pill,
  Brain,
  Scan,
  Maximize2,
  Volume2,
  StopCircle,
  MessageSquare,
  Send,
  Loader2,
  X,
  Sparkles,
  TrendingUp,
  Copy,
  Mail,
  Twitter,
  MessageCircle,
  Download,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Minimize2,
  ShieldAlert
} from 'lucide-react';
import { jsPDF } from "jspdf";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area
} from 'recharts';
import { generateSpeech, sendChatMessage, generateSuggestedQuestions } from '../services/geminiService';

interface AnalysisResultProps {
  data: MedicalAnalysis;
  images: string[];
  onReset: () => void;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ data, images, onReset }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  
  // Image Carousel State
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Image Viewer Modal State
  const [isImageViewerOpen, setIsImageViewerOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  // Chat state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [suggestionsLoading, setSuggestionsLoading] = useState(true);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Share Modal state
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');
  
  // Audio Refs for raw PCM playback
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const audioBufferRef = useRef<AudioBuffer | null>(null);

  // Initialize chat suggestions on load
  useEffect(() => {
    let mounted = true;
    const loadSuggestions = async () => {
      const qs = await generateSuggestedQuestions(data.summary);
      if (mounted) {
        setSuggestions(qs);
        setSuggestionsLoading(false);
      }
    };
    loadSuggestions();
    return () => { mounted = false; };
  }, [data.summary]);

  // Cleanup AudioContext on unmount
  useEffect(() => {
    return () => {
      if (sourceNodeRef.current) {
        sourceNodeRef.current.stop();
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isChatOpen]);

  // Handle Zoom logic
  const handleZoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel(prev => Math.min(prev + 0.5, 4));
  };

  const handleZoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel(prev => Math.max(prev - 0.5, 1));
  };
  
  const handleResetZoom = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomLevel(1);
  };

  const handleShare = async () => {
    const shareData = {
      title: `MedLens Analysis: ${data.category}`,
      text: `MedLens AI Analysis - ${data.category}\n\nSummary:\n${data.summary}\n\nDisclaimer: Not medical advice.`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      setIsShareModalOpen(true);
    }
  };

  const handleCopy = () => {
    const textToCopy = `MedLens AI Analysis - ${data.category}\n\nSummary:\n${data.summary}`;
    navigator.clipboard.writeText(textToCopy);
    setCopyStatus('copied');
    setTimeout(() => setCopyStatus('idle'), 2000);
  };

  const getSocialLink = (platform: 'twitter' | 'whatsapp' | 'email') => {
    const text = encodeURIComponent(`MedLens AI Analysis - ${data.category}\n\n${data.summary}`);
    const subject = encodeURIComponent(`MedLens Analysis: ${data.category}`);
    
    switch(platform) {
      case 'twitter':
        return `https://twitter.com/intent/tweet?text=${text}`; 
      case 'whatsapp':
        return `https://wa.me/?text=${text}`;
      case 'email':
        return `mailto:?subject=${subject}&body=${text}`;
      default:
        return '#';
    }
  };

  const decodeBase64 = (base64: string) => {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  };

  const handleTTS = async () => {
    if (isPlaying) {
      if (sourceNodeRef.current) {
        sourceNodeRef.current.stop();
        sourceNodeRef.current = null;
      }
      setIsPlaying(false);
      return;
    }

    try {
      setIsLoadingAudio(true);

      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const ctx = audioContextRef.current;
      
      if (!audioBufferRef.current) {
         const base64Audio = await generateSpeech(data.summary);
         const audioBytes = decodeBase64(base64Audio);
         
         const dataInt16 = new Int16Array(audioBytes.buffer);
         const numChannels = 1;
         const sampleRate = 24000;
         const frameCount = dataInt16.length / numChannels;
         
         const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
         const channelData = buffer.getChannelData(0);
         
         for (let i = 0; i < frameCount; i++) {
           channelData[i] = dataInt16[i] / 32768.0;
         }
         
         audioBufferRef.current = buffer;
      }

      if (audioBufferRef.current) {
        const source = ctx.createBufferSource();
        source.buffer = audioBufferRef.current;
        source.connect(ctx.destination);
        source.onended = () => setIsPlaying(false);
        source.start();
        sourceNodeRef.current = source;
        setIsPlaying(true);
      }

    } catch (err) {
      console.error("TTS Failed", err);
      alert("Could not generate audio at this time.");
    } finally {
      setIsLoadingAudio(false);
    }
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let yPos = 20;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(13, 148, 136); 
    doc.text("MedLens.AI Report", pageWidth / 2, yPos, { align: "center" });
    yPos += 10;
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.setFont("helvetica", "normal");
    doc.text(`Generated: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`, pageWidth / 2, yPos, { align: "center" });
    yPos += 15;

    doc.setDrawColor(200);
    doc.line(margin, yPos, pageWidth - margin, yPos);
    yPos += 15;

    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text(`Category: ${data.category}`, margin, yPos);
    yPos += 10;
    
    doc.setFont("helvetica", "bold");
    doc.text("Summary:", margin, yPos);
    yPos += 7;
    doc.setFont("helvetica", "normal");
    const summaryLines = doc.splitTextToSize(data.summary, pageWidth - (margin * 2));
    doc.text(summaryLines, margin, yPos);
    
    doc.save(`MedLens_Report_${Date.now()}.pdf`);
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');

    setMessages(prev => [...prev, { role: 'model', text: '', isLoading: true }]);

    const validHistory = messages.filter(m => !m.isLoading);
    // Pass ALL images to the chat context
    const responseText = await sendChatMessage(validHistory, text, images);

    setMessages(prev => [
      ...prev.filter(m => !m.isLoading),
      { role: 'model', text: responseText }
    ]);
  };

  const getSeverityColor = (severity?: string) => {
    switch(severity) {
      case 'high': return 'bg-red-900/30 text-red-200 border-red-800';
      case 'medium': return 'bg-orange-900/30 text-orange-200 border-orange-800';
      case 'low': return 'bg-yellow-900/30 text-yellow-200 border-yellow-800';
      default: return 'bg-gray-700/50 text-gray-300 border-gray-600';
    }
  };

  const getConfidenceConfig = (score: number) => {
    if (score >= 80) return { label: 'High Confidence', color: 'text-green-400 border-green-500/30 bg-green-500/10', icon: CheckCircle };
    if (score >= 50) return { label: 'Medium Confidence', color: 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10', icon: AlertTriangle };
    return { label: 'Low Confidence', color: 'text-red-400 border-red-500/30 bg-red-500/10', icon: ShieldAlert };
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
    setZoomLevel(1);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    setZoomLevel(1);
  };

  const currentImageSrc = images[currentImageIndex];
  const isPdf = currentImageSrc?.startsWith('data:application/pdf');

  const confidence = data.confidence_score || 85; // Fallback
  const confConfig = getConfidenceConfig(confidence);

  return (
    <div className="bg-gray-900 rounded-t-3xl shadow-2xl -mt-6 relative z-10 min-h-screen pb-20 animate-slide-up border-t border-gray-700">
      <div className="w-12 h-1 bg-gray-700 rounded-full mx-auto mt-3 md:mt-4 mb-4 md:mb-6" />
      
      <div className="px-4 md:px-6 space-y-6 md:space-y-8 max-w-4xl mx-auto pb-24">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:justify-between items-start border-b border-gray-800 pb-6 gap-4">
          <div className="flex-1">
            <div className="flex items-center flex-wrap gap-2 mb-2">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-teal-900/50 text-teal-300 border border-teal-800">
                {data.category}
              </span>
              <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${confConfig.color}`}>
                <confConfig.icon size={12} />
                <span>{confConfig.label} ({confidence}%)</span>
              </div>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white">Analysis Results</h2>
            <p className="text-sm text-gray-400 mt-1">AI-Powered Insights from {images.length} document{images.length > 1 ? 's' : ''}</p>
          </div>
          
          <div className="flex flex-row gap-3 w-full md:w-auto mt-2 md:mt-0">
             <button 
               onClick={generatePDF} 
               className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 text-teal-400 rounded-xl hover:bg-gray-700 transition-colors border border-gray-700 group" 
               title="Download PDF"
             >
                <Download size={18} className="group-hover:-translate-y-0.5 transition-transform" />
                <span className="md:hidden lg:inline text-sm font-medium">Download</span>
             </button>
             <button 
               onClick={handleShare} 
               className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 text-gray-300 rounded-xl hover:bg-gray-700 transition-colors border border-gray-700 group relative" 
               title="Share Analysis"
             >
                <Share2 size={18} className="group-hover:text-white transition-colors" />
                <span className="md:hidden lg:inline text-sm font-medium">Share</span>
             </button>
          </div>
        </div>

        {/* 1. DOCUMENT REFERENCE CAROUSEL */}
        <section className="bg-black/40 p-4 rounded-xl border border-gray-700">
           <div className="flex items-center justify-between mb-3 text-gray-400 text-sm font-medium">
             <div className="flex items-center gap-2 uppercase tracking-wider">
               <Scan size={16} />
               <h3>Analyzed Documents ({currentImageIndex + 1}/{images.length})</h3>
             </div>
             {images.length > 1 && (
               <div className="flex gap-2">
                 <button onClick={prevImage} className="p-1 hover:text-white bg-gray-800 rounded-full"><ChevronLeft size={16} /></button>
                 <button onClick={nextImage} className="p-1 hover:text-white bg-gray-800 rounded-full"><ChevronRight size={16} /></button>
               </div>
             )}
           </div>
           
           <div 
             className="relative w-full h-48 md:h-64 bg-gray-800 rounded-lg overflow-hidden border border-gray-700 group cursor-zoom-in"
             onClick={() => setIsImageViewerOpen(true)}
           >
              {isPdf ? (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-500">
                  <FileText size={48} className="mb-2" />
                  <span className="text-sm">PDF Document Page {currentImageIndex + 1}</span>
                  <span className="text-xs text-teal-500 mt-2">Tap to view</span>
                </div>
              ) : (
                <>
                  <img src={currentImageSrc} alt={`Analyzed Document ${currentImageIndex + 1}`} className="w-full h-full object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(13,148,136,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(13,148,136,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
                  <div className="absolute top-2 right-2 px-2 py-1 bg-black/60 text-xs text-teal-400 rounded backdrop-blur-sm border border-teal-500/30 flex items-center gap-1 group-hover:bg-teal-900/80 transition-colors">
                    <Maximize2 size={10} /> Full Screen
                  </div>
                </>
              )}
           </div>
           
           {/* Thumbnails if multiple */}
           {images.length > 1 && (
             <div className="flex gap-2 mt-3 overflow-x-auto pb-1 no-scrollbar">
               {images.map((img, idx) => (
                 <button 
                   key={idx} 
                   onClick={() => setCurrentImageIndex(idx)}
                   className={`flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border-2 ${currentImageIndex === idx ? 'border-teal-500 opacity-100' : 'border-transparent opacity-50 hover:opacity-80'} transition-all`}
                 >
                    {img.startsWith('data:application/pdf') ? (
                      <div className="w-full h-full bg-gray-800 flex items-center justify-center"><FileText size={16} className="text-gray-400" /></div>
                    ) : (
                      <img src={img} className="w-full h-full object-cover" />
                    )}
                 </button>
               ))}
             </div>
           )}
        </section>

        {/* 2. SUMMARY & AUDIO */}
        <section>
          <div className="flex items-center justify-between mb-3">
             <div className="flex items-center gap-2 text-teal-400 font-bold text-base md:text-lg">
                <Activity size={20} />
                <h3>SUMMARY</h3>
             </div>
             <button 
               onClick={handleTTS}
               disabled={isLoadingAudio}
               className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                 isPlaying 
                   ? 'bg-teal-500 text-white animate-pulse' 
                   : 'bg-teal-900/30 text-teal-300 hover:bg-teal-900/50'
               } disabled:opacity-50 disabled:cursor-wait`}
             >
               {isLoadingAudio ? <Loader2 size={14} className="animate-spin" /> : (isPlaying ? <StopCircle size={14} /> : <Volume2 size={14} />)}
               {isLoadingAudio ? 'Loading...' : (isPlaying ? 'Stop' : 'Listen')}
             </button>
          </div>
          <div className="text-gray-200 text-sm md:text-base leading-relaxed bg-teal-900/20 p-4 md:p-5 rounded-xl border border-teal-800/50">
            {data.summary}
          </div>
        </section>

        {/* 2.5 FITNESS CHART VISUALIZATION */}
        {data.chart_data && data.chart_data.length > 0 && (
          <section className="animate-fade-in-up">
            <div className="flex items-center gap-2 mb-3 text-cyan-400 font-bold text-base md:text-lg">
              <TrendingUp size={20} />
              <h3>VISUAL TRENDS</h3>
            </div>
            <div className="bg-gray-800/50 p-2 md:p-4 rounded-xl border border-gray-700 h-56 md:h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.chart_data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="label" 
                    stroke="#9ca3af" 
                    tick={{fill: '#9ca3af', fontSize: 10}}
                    tickLine={{stroke: '#4b5563'}}
                  />
                  <YAxis 
                    stroke="#9ca3af"
                    tick={{fill: '#9ca3af', fontSize: 10}}
                    tickLine={{stroke: '#4b5563'}}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6', fontSize: '12px' }}
                    itemStyle={{ color: '#2dd4bf' }}
                    cursor={{ stroke: '#4b5563' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#14b8a6" 
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                    name={data.chart_data[0]?.unit || 'Value'}
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="text-center text-xs text-gray-500 mt-2">
                Showing extracted trend data.
              </div>
            </div>
          </section>
        )}

        {/* 3. KEY FINDINGS */}
        <section>
          <div className="flex items-center gap-2 mb-3 text-indigo-400 font-bold text-base md:text-lg">
            <Search size={20} />
            <h3>DETECTED REGIONS & FINDINGS</h3>
          </div>
          <div className="space-y-3">
            {data.key_findings.map((item, idx) => (
              <div 
                key={idx} 
                className={`p-4 rounded-xl border-2 border-dashed flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-3 ${item.is_abnormal ? 'bg-amber-900/5 border-amber-800/60' : 'bg-gray-800/50 border-gray-600/50'}`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Scan size={14} className="text-gray-500" />
                    <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">Region {String(idx + 1).padStart(2, '0')}</span>
                  </div>
                  <p className="font-medium text-gray-200 text-base md:text-lg">{item.finding}</p>
                </div>
                
                {item.is_abnormal ? (
                   <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-center border whitespace-nowrap self-start md:self-auto ${getSeverityColor(item.severity)}`}>
                     {item.severity === 'high' ? 'High Concern' : item.severity || 'Abnormal'}
                   </span>
                ) : (
                   <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-green-900/20 text-green-300 border border-green-800 text-center whitespace-nowrap self-start md:self-auto">
                     Normal Range
                   </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 4. SIMPLE EXPLANATION */}
        <section>
          <div className="flex items-center gap-2 mb-3 text-purple-400 font-bold text-base md:text-lg">
            <Brain size={20} />
            <h3>SIMPLE EXPLANATION</h3>
          </div>
          <div className="bg-purple-900/20 p-4 md:p-5 rounded-xl text-gray-200 text-sm md:text-base leading-relaxed border border-purple-800/50 shadow-sm relative overflow-hidden">
            <div className="absolute -right-4 -top-4 text-purple-800/20">
               <Brain size={100} />
            </div>
            <p className="relative z-10">{data.simplified_explanation}</p>
          </div>
        </section>

        {/* 5. ACTION PLAN */}
        <section>
          <div className="flex items-center gap-2 mb-3 text-green-400 font-bold text-base md:text-lg">
            <CheckCircle size={20} />
            <h3>ACTION PLAN</h3>
          </div>
          <div className="bg-gray-800 rounded-xl shadow-sm border border-gray-700 overflow-hidden">
             {data.action_plan.map((step, idx) => (
                <div key={idx} className="flex p-4 border-b last:border-b-0 border-gray-700 hover:bg-gray-700/50">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-900/50 text-green-400 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 border border-green-800">
                    {idx + 1}
                  </span>
                  <p className="text-gray-300 text-sm md:text-base">{step}</p>
                </div>
             ))}
          </div>
        </section>

        {/* 6. DIET & LIFESTYLE */}
        {data.diet_fitness_suggestions && data.diet_fitness_suggestions.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-3 text-rose-400 font-bold text-base md:text-lg">
              <Apple size={20} />
              <h3>DIET & LIFESTYLE</h3>
            </div>
            <div className="bg-rose-900/10 rounded-xl p-4 md:p-5 border border-rose-800/50">
               <ul className="space-y-2">
                 {data.diet_fitness_suggestions.map((sug, idx) => (
                   <li key={idx} className="flex items-start text-gray-300 text-sm md:text-base">
                     <span className="mr-2 text-rose-400 mt-1.5">•</span>
                     {sug}
                   </li>
                 ))}
               </ul>
            </div>
          </section>
        )}

        {/* 7. MEDICAL TERMS */}
        {data.medical_terms_defined && data.medical_terms_defined.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-3 text-blue-400 font-bold text-base md:text-lg">
              <Pill size={20} />
              <h3>TERMS & IDENTIFICATION</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {data.medical_terms_defined.map((term, idx) => (
                <div key={idx} className="bg-blue-900/20 p-4 rounded-lg border border-blue-800/50">
                  <p className="font-bold text-blue-300 text-sm mb-1">{term.term}</p>
                  <p className="text-sm text-blue-200/80">{term.definition}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 9. WARNINGS */}
        {data.warnings && data.warnings.length > 0 && (
          <div className="bg-red-900/10 border border-red-800/50 rounded-xl p-4 md:p-5">
            <div className="flex items-center gap-2 mb-3 text-red-400 font-bold">
              <AlertTriangle size={20} />
              <h3>WARNING SIGNS</h3>
            </div>
            <ul className="list-disc list-inside space-y-2 text-red-300 text-sm md:text-base">
              {data.warnings.map((w, idx) => (
                <li key={idx}>{w}</li>
              ))}
            </ul>
          </div>
        )}

        {/* RESET */}
        <div className="pt-2">
          <button 
            onClick={onReset}
            className="w-full py-3 md:py-4 bg-teal-600 hover:bg-teal-500 text-white rounded-2xl font-bold text-base md:text-lg shadow-lg hover:shadow-teal-500/20 transition-colors"
          >
            Scan Another Document
          </button>
        </div>
      </div>

      {/* --- IMAGE VIEWER MODAL --- */}
      {isImageViewerOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col animate-fade-in">
           {/* Controls */}
           <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-50 bg-gradient-to-b from-black/60 to-transparent">
              <div className="text-white text-sm font-medium">
                {currentImageIndex + 1} / {images.length}
              </div>
              <button 
                onClick={() => setIsImageViewerOpen(false)}
                className="p-2 bg-gray-800/50 text-white rounded-full hover:bg-red-500/80 transition-colors"
              >
                <X size={24} />
              </button>
           </div>

           {/* Main Image Area */}
           <div className="flex-1 flex items-center justify-center overflow-hidden relative">
              {isPdf ? (
                 <div className="text-center text-gray-400">
                    <FileText size={64} className="mx-auto mb-4 opacity-50" />
                    <p>PDF Preview Not Available in Full Screen</p>
                 </div>
              ) : (
                <img 
                  src={currentImageSrc} 
                  alt="Full Screen" 
                  className="transition-transform duration-200 ease-out max-w-full max-h-full object-contain"
                  style={{ transform: `scale(${zoomLevel})` }}
                  draggable={false}
                />
              )}

              {/* Navigation Arrows */}
              {images.length > 1 && (
                <>
                  <button 
                    onClick={prevImage}
                    className="absolute left-4 p-3 bg-black/50 text-white rounded-full hover:bg-teal-500 transition-colors"
                  >
                    <ChevronLeft size={32} />
                  </button>
                  <button 
                    onClick={nextImage}
                    className="absolute right-4 p-3 bg-black/50 text-white rounded-full hover:bg-teal-500 transition-colors"
                  >
                    <ChevronRight size={32} />
                  </button>
                </>
              )}
           </div>

           {/* Bottom Toolbar */}
           <div className="p-6 flex justify-center gap-6 z-50 bg-gradient-to-t from-black/80 to-transparent pb-8">
              <button onClick={handleZoomOut} className="p-3 rounded-full bg-gray-800 text-white hover:bg-teal-600 transition-colors" title="Zoom Out">
                 <ZoomOut size={20} />
              </button>
              <button onClick={handleResetZoom} className="p-3 rounded-full bg-gray-800 text-white hover:bg-teal-600 transition-colors" title="Reset Zoom">
                 <Minimize2 size={20} />
              </button>
              <button onClick={handleZoomIn} className="p-3 rounded-full bg-gray-800 text-white hover:bg-teal-600 transition-colors" title="Zoom In">
                 <ZoomIn size={20} />
              </button>
           </div>
        </div>
      )}

      {/* --- SHARE MODAL --- */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-gray-800 w-full max-w-sm rounded-2xl border border-gray-700 shadow-2xl p-6 relative animate-scale-up">
            <button 
              onClick={() => setIsShareModalOpen(false)} 
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
            
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Share2 size={20} className="text-teal-400" /> Share Analysis
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
               {/* Copy */}
               <button 
                 onClick={handleCopy}
                 className="flex flex-col items-center justify-center gap-2 p-4 bg-gray-700/50 hover:bg-gray-700 rounded-xl border border-gray-600 transition-all hover:scale-105"
               >
                 <div className={`w-10 h-10 rounded-full flex items-center justify-center ${copyStatus === 'copied' ? 'bg-green-500/20 text-green-400' : 'bg-gray-600 text-gray-300'}`}>
                   {copyStatus === 'copied' ? <CheckCircle size={20} /> : <Copy size={20} />}
                 </div>
                 <span className="text-sm font-medium text-gray-300">{copyStatus === 'copied' ? 'Copied!' : 'Copy Text'}</span>
               </button>

               {/* Email */}
               <a 
                 href={getSocialLink('email')}
                 className="flex flex-col items-center justify-center gap-2 p-4 bg-gray-700/50 hover:bg-gray-700 rounded-xl border border-gray-600 transition-all hover:scale-105"
               >
                 <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center">
                   <Mail size={20} />
                 </div>
                 <span className="text-sm font-medium text-gray-300">Email</span>
               </a>

               {/* WhatsApp */}
               <a 
                 href={getSocialLink('whatsapp')}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="flex flex-col items-center justify-center gap-2 p-4 bg-gray-700/50 hover:bg-gray-700 rounded-xl border border-gray-600 transition-all hover:scale-105"
               >
                 <div className="w-10 h-10 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center">
                   <MessageCircle size={20} />
                 </div>
                 <span className="text-sm font-medium text-gray-300">WhatsApp</span>
               </a>

               {/* Twitter */}
               <a 
                 href={getSocialLink('twitter')}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="flex flex-col items-center justify-center gap-2 p-4 bg-gray-700/50 hover:bg-gray-700 rounded-xl border border-gray-600 transition-all hover:scale-105"
               >
                 <div className="w-10 h-10 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center">
                   <Twitter size={20} />
                 </div>
                 <span className="text-sm font-medium text-gray-300">Twitter</span>
               </a>
            </div>
            
            <p className="text-center text-xs text-gray-500 mt-6">
              Sensitive data is not stored. Sharing relies on your device's apps.
            </p>
          </div>
        </div>
      )}

      {/* --- CHATBOT FLOATING BUTTON & DRAWER --- */}
      
      {/* Button */}
      {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 w-12 h-12 md:w-14 md:h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-full shadow-2xl flex items-center justify-center z-50 animate-bounce-slow"
        >
          <MessageSquare size={24} />
        </button>
      )}

      {/* Drawer */}
      <div className={`fixed inset-x-0 bottom-0 z-[60] bg-gray-900 border-t border-gray-700 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] transition-transform duration-300 ease-in-out flex flex-col ${isChatOpen ? 'translate-y-0 h-[80vh]' : 'translate-y-full h-0'}`}>
         
         {/* Drawer Header */}
         <div className="flex items-center justify-between p-4 border-b border-gray-800 bg-gray-800/80 backdrop-blur-sm">
           <div className="flex items-center gap-2">
             <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
               <Brain size={16} className="text-white" />
             </div>
             <div>
               <h3 className="font-bold text-white text-sm">MedLens Assistant</h3>
               <p className="text-xs text-green-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Online</p>
             </div>
           </div>
           <button onClick={() => setIsChatOpen(false)} className="p-2 text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-full">
             <X size={20} />
           </button>
         </div>

         {/* Chat Messages */}
         <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-900 custom-scrollbar">
           {messages.length === 0 && (
             <div className="text-center py-8 text-gray-500">
               <p className="mb-4">Ask me anything about your analysis.</p>
               
               {suggestionsLoading ? (
                  <div className="flex justify-center gap-2">
                     <span className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"></span>
                     <span className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-100"></span>
                     <span className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-200"></span>
                  </div>
               ) : (
                 <div className="flex flex-wrap justify-center gap-2">
                   {suggestions.map((s, i) => (
                     <button 
                       key={i} 
                       onClick={() => handleSendMessage(s)}
                       className="flex items-center gap-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-blue-300 text-xs rounded-full border border-gray-700 transition-colors"
                     >
                       <Sparkles size={12} className="text-yellow-400" /> {s}
                     </button>
                   ))}
                 </div>
               )}
             </div>
           )}
           
           {messages.map((msg, i) => (
             <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
               <div className={`max-w-[85%] p-3 rounded-2xl ${
                 msg.role === 'user' 
                   ? 'bg-blue-600 text-white rounded-br-none' 
                   : 'bg-gray-800 text-gray-200 border border-gray-700 rounded-bl-none'
               }`}>
                 {msg.isLoading ? (
                   <div className="flex items-center gap-2">
                     <Loader2 size={14} className="animate-spin" />
                     <span className="text-xs opacity-75">Thinking...</span>
                   </div>
                 ) : (
                   <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                 )}
               </div>
             </div>
           ))}
           <div ref={chatEndRef} />
         </div>

         {/* Chat Input */}
         <div className="p-4 bg-gray-800 border-t border-gray-700 pb-8 safe-area-bottom">
           <form 
             onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputMessage); }}
             className="flex gap-2"
           >
             <input 
               type="text" 
               value={inputMessage}
               onChange={(e) => setInputMessage(e.target.value)}
               placeholder="Type a question..."
               className="flex-1 bg-gray-900 border border-gray-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-gray-500"
             />
             <button 
               type="submit" 
               disabled={!inputMessage.trim()}
               className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
             >
               <Send size={20} />
             </button>
           </form>
         </div>
      </div>
    </div>
  );
};

export default AnalysisResult;