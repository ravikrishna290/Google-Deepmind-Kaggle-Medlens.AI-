import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import CameraCapture from './components/CameraCapture';
import AnalysisResult from './components/AnalysisResult';
import HomeView from './components/HomeView'; // Now Landing Page
import ScanningPage from './components/ScanningPage';
import InfoModal from './components/InfoModal';
import { AppState, MedicalAnalysis } from './types';
import { analyzeMedicalImage } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [analysis, setAnalysis] = useState<MedicalAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [infoPage, setInfoPage] = useState<string | null>(null);

  // Helper to convert File to Base64
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  // --- NAVIGATION HANDLERS ---
  
  const handleStartScanning = () => {
    setAppState(AppState.SCANNING_PAGE);
  };

  const handleCameraCapture = (src: string) => {
    setUploadedImages(prev => [...prev, src]);
    setAppState(AppState.SCANNING_PAGE); // Return to Scanning Page with preview
  };

  const handleFilesSelect = async (files: File[]) => {
    try {
      const promises = files.map(f => fileToBase64(f));
      const results = await Promise.all(promises);
      setUploadedImages(prev => [...prev, ...results]);
    } catch (err) {
      setError("Failed to process files.");
    }
  };

  const handleRemoveImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
    if (uploadedImages.length <= 1) {
       setError(null); // Clear errors if we are removing the last one or emptying list
    }
  };

  const handleAnalyze = async () => {
    if (uploadedImages.length === 0) return;
    
    setAppState(AppState.ANALYZING);
    setError(null);
    
    try {
      const result = await analyzeMedicalImage(uploadedImages);
      setAnalysis(result);
      setAppState(AppState.RESULT);
    } catch (err: any) {
      console.error(err);
      const errorMessage = err.message || "Unknown error occurred";
      // Clean up error message for UI
      const displayError = errorMessage.includes("SAFETY") 
        ? "The document content triggered our safety filters. Please try a clearer medical document." 
        : `Analysis failed: ${errorMessage}`;
      
      setError(displayError);
      setAppState(AppState.SCANNING_PAGE); // Go back to scanning page on error
    }
  };

  const resetApp = () => {
    setAppState(AppState.LANDING);
    setUploadedImages([]);
    setAnalysis(null);
    setError(null);
  };

  // --- RENDER ---

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100">
      <Header onLogoClick={resetApp} />
      
      <main className="flex-1 w-full mx-auto flex flex-col">
        
        {/* PAGE 1: LANDING */}
        {appState === AppState.LANDING && (
          <div className="animate-fade-in w-full">
            <HomeView onStartScanning={handleStartScanning} />
          </div>
        )}

        {/* PAGE 2: SCANNING & UPLOAD */}
        {(appState === AppState.SCANNING_PAGE) && (
          <div className="w-full">
            <ScanningPage 
              onCameraClick={() => setAppState(AppState.CAMERA)}
              onFilesSelect={handleFilesSelect}
              images={uploadedImages}
              onRemoveImage={handleRemoveImage}
              onAnalyze={handleAnalyze}
            />
            {error && (
               <div className="max-w-md mx-auto mt-4 p-4 bg-red-900/50 text-red-200 rounded-xl text-center border border-red-800 animate-pulse">
                 <p className="font-semibold">{error}</p>
                 <button onClick={() => setError(null)} className="text-xs underline mt-2 hover:text-white">Dismiss</button>
               </div>
            )}
          </div>
        )}

        {/* CAMERA MODAL */}
        {appState === AppState.CAMERA && (
          <CameraCapture 
            onCapture={handleCameraCapture} 
            onClose={() => setAppState(AppState.SCANNING_PAGE)} 
          />
        )}

        {/* LOADING STATE */}
        {appState === AppState.ANALYZING && (
          <div className="fixed inset-0 bg-gray-900/95 z-50 flex flex-col items-center justify-center text-center p-6 animate-fade-in text-white">
             <div className="relative">
                <div className="w-24 h-24 border-4 border-gray-700 rounded-full"></div>
                <div className="w-24 h-24 border-4 border-teal-500 rounded-full animate-spin absolute top-0 border-t-transparent"></div>
             </div>
             <h2 className="text-2xl font-bold mt-8 mb-2">Analyzing your documents...</h2>
             <p className="text-gray-400 max-w-xs">Using Gemini 3 Pro to extract medical insights securely.</p>
          </div>
        )}

        {/* PAGE 3: RESULTS */}
        {appState === AppState.RESULT && analysis && (
          <div className="w-full min-h-screen pt-20 md:pt-24">
            <AnalysisResult 
              data={analysis} 
              images={uploadedImages} 
              onReset={resetApp} 
            />
          </div>
        )}

      </main>
      
      {/* Footer is visible on landing page */}
      {appState === AppState.LANDING && <Footer onLinkClick={setInfoPage} />}

      {/* Info Modal Overlay for Footer Links */}
      {infoPage && (
        <InfoModal 
          page={infoPage} 
          onClose={() => setInfoPage(null)} 
        />
      )}
    </div>
  );
};

export default App;