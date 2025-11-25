import React, { useState, useEffect } from 'react';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import { ResumeData, INITIAL_RESUME_STATE } from './types';
import { PrinterIcon, EyeIcon, PencilSquareIcon, SparklesIcon } from '@heroicons/react/24/outline';

const App: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData>(INITIAL_RESUME_STATE);
  const [previewScale, setPreviewScale] = useState(0.8);
  const [isMobile, setIsMobile] = useState(false);
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
      const width = window.innerWidth;
      
      // Dynamic scaling logic for the A4 paper
      if (width < 640) setPreviewScale(width / 900);
      else if (width < 1024) setPreviewScale(0.6);
      else if (width < 1400) setPreviewScale(0.75);
      else setPreviewScale(0.9);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50 overflow-hidden font-sans text-slate-900 print:h-auto print:overflow-visible">
      {/* Refined Header */}
      <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 z-40 shrink-0 sticky top-0 no-print print:hidden">
        <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-lg shadow-lg flex items-center justify-center text-white font-serif font-bold text-xl">
              R
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight text-slate-800">Resume Architect</h1>
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold flex items-center gap-1">
                Powered by Gemini <SparklesIcon className="w-3 h-3 text-indigo-500" />
              </p>
            </div>
        </div>
        
        <div className="flex items-center gap-3">
           {isMobile && (
             <button 
                onClick={() => setViewMode(viewMode === 'edit' ? 'preview' : 'edit')}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
             >
                {viewMode === 'edit' ? <EyeIcon className="w-4 h-4"/> : <PencilSquareIcon className="w-4 h-4"/>}
                {viewMode === 'edit' ? 'Preview' : 'Editor'}
             </button>
           )}
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full transition-all shadow-md hover:shadow-lg active:scale-95 text-sm font-medium"
          >
            <PrinterIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Export PDF</span>
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex overflow-hidden relative print:overflow-visible print:h-auto print:block">
        
        {/* Editor Pane */}
        <div className={`
            ${isMobile && viewMode === 'preview' ? 'hidden' : 'flex'}
            w-full lg:w-[45%] h-full z-10 bg-white border-r border-slate-200 shadow-[4px_0_24px_rgba(0,0,0,0.02)]
            print:hidden
        `}>
           <ResumeForm data={resumeData} onChange={setResumeData} />
        </div>

        {/* Preview Pane */}
        <div id="resume-preview-wrapper" className={`
            ${isMobile && viewMode === 'edit' ? 'hidden' : 'flex'}
            flex-1 bg-slate-100/50 relative flex justify-center overflow-y-auto overflow-x-hidden
            print:block print:static print:bg-white print:overflow-visible print:h-auto print:w-full print:m-0 print:p-0
        `}>
            {/* Dot Pattern Background */}
            <div className="absolute inset-0 opacity-[0.4] print:hidden bg-pattern" 
                 style={{ 
                   backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', 
                   backgroundSize: '24px 24px' 
                 }}>
            </div>
            
            <div className="py-12 px-4 min-h-full flex items-start justify-center print:p-0 print:block print:h-auto">
               <ResumePreview data={resumeData} scale={previewScale} />
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;