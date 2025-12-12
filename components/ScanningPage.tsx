import React from 'react';
import { Camera, Image as ImageIcon, UploadCloud, FileText, X, FileType, Scan, Plus } from 'lucide-react';
import FileUpload from './FileUpload';

interface ScanningPageProps {
  onCameraClick: () => void;
  onFilesSelect: (files: File[]) => void;
  images: string[];
  onRemoveImage: (index: number) => void;
  onAnalyze: () => void;
}

const ScanningPage: React.FC<ScanningPageProps> = ({ 
  onCameraClick, 
  onFilesSelect, 
  images, 
  onRemoveImage,
  onAnalyze
}) => {
  
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 pt-20 md:pt-24 animate-fade-in relative overflow-hidden">
      
      {/* Brighter background glow centered behind the card - Adjusted size for mobile */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-teal-500/20 rounded-full blur-[80px] md:blur-[120px] -z-10 pointer-events-none"></div>

      <div className="w-full max-w-md md:max-w-2xl relative group">
        {/* Brighter Gradient Border Effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-400/50 to-blue-500/50 rounded-3xl blur opacity-40 group-hover:opacity-60 transition duration-1000"></div>
        
        <div className="relative w-full bg-gray-800/60 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden border border-white/20 flex flex-col">
          
          {/* Header */}
          <div className="p-6 md:p-8 text-center bg-white/5 border-b border-white/10 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-400/50 to-transparent"></div>
            
            <div className="inline-flex items-center justify-center p-2.5 md:p-3 mb-3 md:mb-4 rounded-2xl bg-teal-500/20 border border-teal-400/30 shadow-[0_0_20px_rgba(20,184,166,0.2)]">
               <Scan className="w-6 h-6 md:w-7 md:h-7 text-teal-300" />
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-white mb-2 tracking-tight">Upload Medical Documents</h2>
            <p className="text-gray-300 text-xs md:text-sm max-w-xs mx-auto leading-relaxed">We support multiple pages (PDF, JPG, PNG).</p>
          </div>

          {/* Content Body */}
          <div className="p-5 md:p-8">
            
            {images.length === 0 ? (
              <div className="space-y-6 md:space-y-8">
                {/* Supported Types Grid */}
                <div className="flex flex-wrap justify-center gap-1.5 md:gap-2 text-[10px] md:text-xs text-gray-300 mb-2">
                   {['Lab Report', 'Prescription', 'Medicine', 'X-Ray', 'Food', 'Bill', 'Fitness', 'Symptoms'].map((type) => (
                      <span key={type} className="px-2.5 py-1 md:px-3 md:py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-colors cursor-default whitespace-nowrap">
                        {type}
                      </span>
                   ))}
                </div>

                {/* Upload Actions */}
                <div className="space-y-4 md:space-y-5">
                   {/* Main Camera Button */}
                   <button 
                    onClick={onCameraClick}
                    className="group relative w-full h-20 md:h-24 rounded-2xl bg-gradient-to-r from-teal-500/10 to-blue-500/10 hover:from-teal-500/20 hover:to-blue-500/20 border border-dashed border-teal-500/40 hover:border-teal-400/60 transition-all flex flex-col items-center justify-center gap-2 overflow-hidden shadow-lg hover:shadow-teal-500/10"
                   >
                     <div className="absolute inset-0 bg-teal-400/5 group-hover:bg-teal-400/10 transition-colors"></div>
                     <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-teal-500 flex items-center justify-center text-white shadow-[0_0_15px_rgba(20,184,166,0.5)] group-hover:scale-110 transition-transform">
                       <Camera size={18} className="md:w-5 md:h-5" />
                     </div>
                     <span className="font-semibold text-sm md:text-base text-teal-100 relative z-10 group-hover:text-white transition-colors">Take a Photo</span>
                   </button>
                   
                   <div className="relative flex items-center py-1">
                      <div className="flex-grow border-t border-gray-600/50"></div>
                      <span className="flex-shrink-0 mx-3 md:mx-4 text-gray-400 text-[9px] md:text-[10px] font-bold uppercase tracking-widest">Or Select Files</span>
                      <div className="flex-grow border-t border-gray-600/50"></div>
                   </div>

                   <FileUpload onFilesSelect={onFilesSelect} />
                </div>

                <div className="text-center mt-2">
                   <p className="text-[10px] text-gray-400 flex items-center justify-center gap-1 opacity-80">
                     <UploadCloud size={10} /> Securely processed by Gemini 3.0 Pro
                   </p>
                </div>
              </div>
            ) : (
              // PREVIEW MODE - MULTIPLE FILES
              <div className="space-y-6 animate-fade-in">
                
                {/* Grid of uploaded images */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-h-[50vh] overflow-y-auto custom-scrollbar pr-1">
                   {images.map((src, index) => {
                      const isPdf = src.startsWith('data:application/pdf');
                      return (
                        <div key={index} className="relative aspect-square rounded-xl overflow-hidden bg-black/40 border border-white/10 group shadow-lg">
                           {isPdf ? (
                             <div className="w-full h-full flex flex-col items-center justify-center text-center p-2 bg-gray-900/50">
                               <FileText size={28} className="text-red-400 mb-2" />
                               <span className="text-[10px] text-gray-400">PDF Doc</span>
                             </div>
                           ) : (
                             <img src={src} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
                           )}
                           
                           {/* Remove Button */}
                           <button 
                             onClick={() => onRemoveImage(index)}
                             className="absolute top-1 right-1 p-1.5 bg-black/60 hover:bg-red-500/90 text-white rounded-full backdrop-blur-md border border-white/10 transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100 z-10"
                           >
                             <X size={12} />
                           </button>
                           
                           <div className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/60 rounded text-[10px] text-gray-300 font-mono">
                             #{index + 1}
                           </div>
                        </div>
                      );
                   })}
                   
                   {/* Add More Button Block */}
                   <div className="aspect-square rounded-xl border-2 border-dashed border-gray-600 hover:border-teal-500/50 bg-white/5 hover:bg-white/10 transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group relative overflow-hidden">
                      <FileUpload onFilesSelect={onFilesSelect} />
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <div className="w-8 h-8 rounded-full bg-gray-700 group-hover:bg-teal-600 flex items-center justify-center transition-colors">
                           <Plus size={16} className="text-gray-300 group-hover:text-white" />
                        </div>
                        <span className="text-[10px] text-gray-400 mt-2 font-medium">Add More</span>
                      </div>
                   </div>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={onAnalyze}
                    className="w-full py-3 md:py-4 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-white font-bold text-base md:text-lg rounded-xl shadow-lg shadow-teal-500/30 transition-all flex items-center justify-center gap-2 transform active:scale-[0.98] border border-white/20"
                  >
                    <FileText size={18} className="md:w-5 md:h-5" /> Analyze {images.length} Document{images.length > 1 ? 's' : ''}
                  </button>
                  <p className="text-center text-[10px] text-gray-500 mt-3">
                    Supported: JPG, PNG, PDF. Max 10 files recommended.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScanningPage;