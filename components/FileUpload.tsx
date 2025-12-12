import React, { useState } from 'react';
import { Upload, AlertCircle, UploadCloud, FileType, Image as ImageIcon, FileText } from 'lucide-react';

interface FileUploadProps {
  onFilesSelect: (files: File[]) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFilesSelect }) => {
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (fileList) {
      validateAndSelect(Array.from(fileList));
    }
  };

  const validateAndSelect = (files: File[]) => {
    if (files.length > 0) {
      const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
      const validFiles: File[] = [];
      let hasInvalid = false;

      files.forEach(file => {
         if (validTypes.some(type => file.type.startsWith(type.replace('/*', '')) || file.type.startsWith('image/'))) {
            validFiles.push(file);
         } else {
            hasInvalid = true;
         }
      });

      if (hasInvalid) {
        setError('Invalid file type. Only Images and PDFs allowed.');
        setTimeout(() => setError(null), 3000);
      } else {
        setError(null);
      }

      if (validFiles.length > 0) {
        onFilesSelect(validFiles);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const fileList = e.dataTransfer.files;
    if (fileList) {
       validateAndSelect(Array.from(fileList));
    }
  };

  return (
    <div className="relative group w-full">
      <input
        type="file"
        accept="image/*,application/pdf"
        multiple
        onChange={handleChange}
        className="hidden"
        id="file-upload"
      />
      
      {/* Animated Gradient Border/Glow */}
      <div 
        className={`absolute -inset-0.5 bg-gradient-to-r from-teal-400 via-blue-500 to-purple-500 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 ${isDragging ? 'opacity-100 animate-pulse' : ''} ${error ? 'from-red-500 via-orange-500 to-red-500 opacity-100' : ''}`}
      ></div>

      <label
        htmlFor="file-upload"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className="relative flex items-center justify-between w-full p-5 bg-gray-900 rounded-2xl cursor-pointer hover:bg-gray-800/90 transition-all duration-300 border border-white/10 shadow-2xl"
      >
        <div className="flex items-center gap-5">
           {/* Icon Box */}
           <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-lg ${
             error 
               ? 'bg-red-500/20 text-red-400 shadow-red-500/20' 
               : 'bg-gradient-to-br from-teal-500/20 to-blue-500/20 text-teal-300 shadow-teal-500/20 group-hover:scale-110 group-hover:from-teal-500/30 group-hover:to-blue-500/30 group-hover:text-white'
           }`}>
             {error ? <AlertCircle size={28} /> : <UploadCloud size={28} />}
           </div>
           
           <div className="text-left">
              {error ? (
                <span className="block font-bold text-red-400 text-sm">{error}</span>
              ) : (
                <>
                   <span className="block font-bold text-gray-100 text-lg group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-teal-300 group-hover:to-blue-300 transition-all">
                      Select Files
                   </span>
                   <div className="flex items-center gap-2 mt-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                      <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-gray-400 bg-gray-800 px-2 py-0.5 rounded border border-gray-700 group-hover:border-blue-500/30 group-hover:text-blue-300 transition-colors">
                        <FileText size={10} /> PDF
                      </span>
                      <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-gray-400 bg-gray-800 px-2 py-0.5 rounded border border-gray-700 group-hover:border-purple-500/30 group-hover:text-purple-300 transition-colors">
                        <ImageIcon size={10} /> Images
                      </span>
                   </div>
                </>
              )}
           </div>
        </div>

        {/* Action Button Visual */}
        <div className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
          isDragging 
            ? 'bg-teal-500 border-teal-500 text-white scale-110' 
            : 'bg-gray-800 border-gray-700 text-gray-400 group-hover:bg-gray-700 group-hover:text-white group-hover:border-gray-500'
        }`}>
           <Upload size={18} className={`transition-transform duration-300 ${isDragging ? 'animate-bounce' : 'group-hover:-translate-y-1'}`} />
        </div>
      </label>
    </div>
  );
};

export default FileUpload;