import React, { useState } from 'react';
import { DiaryEntry, ViewState, RiskLevel } from './types';
import { analyzeEntry, generatePhilosopherReply } from './services/geminiService';
import DiaryInput from './components/DiaryInput';
import LetterView from './components/LetterView';
import SafetyAlert from './components/SafetyAlert';
import { BookOpenIcon, HistoryIcon } from './components/Icons';

function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [currentEntryId, setCurrentEntryId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSafetyAlert, setShowSafetyAlert] = useState(false);

  // Helper to get current entry
  const currentEntry = entries.find(e => e.id === currentEntryId);

  const handleStartWriting = () => {
    setView('writing');
  };

  const handleDiarySubmit = async (content: string) => {
    setIsLoading(true);
    const newId = Date.now().toString();
    const tempEntry: DiaryEntry = {
      id: newId,
      date: new Date().toISOString(),
      content: content,
    };

    // 1. Save locally first
    setEntries(prev => [tempEntry, ...prev]);
    setCurrentEntryId(newId);
    
    try {
      // 2. Analyze
      const analysis = await analyzeEntry(content);
      
      // Update entry with analysis
      setEntries(prev => prev.map(e => e.id === newId ? { ...e, analysis } : e));

      // 3. Safety Check
      if (analysis.riskLevel === RiskLevel.HIGH) {
        setIsLoading(false);
        setShowSafetyAlert(true);
        setView('writing'); // Stay on writing to not lose context, but show alert
        return;
      }

      // 4. Generate Reply
      const reply = await generatePhilosopherReply(content, analysis.recommendedPersonaId);
      
      // Update entry with reply
      setEntries(prev => prev.map(e => e.id === newId ? { ...e, reply } : e));
      
      setIsLoading(false);
      setView('reading');

    } catch (error) {
      console.error("Process failed", error);
      setIsLoading(false);
      alert("時光信箱連線不穩定，請稍後再試。");
    }
  };

  const handleViewHistoryEntry = (id: string) => {
    setCurrentEntryId(id);
    setView('reading');
  };

  const renderHeader = () => (
    <header className="sticky top-0 z-10 w-full bg-[#f5f5f4]/80 backdrop-blur-md border-b border-stone-200 mb-8">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          onClick={() => setView('landing')} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="bg-stone-800 text-white p-1.5 rounded-md group-hover:bg-stone-700 transition-colors">
            <BookOpenIcon className="w-5 h-5" />
          </div>
          <span className="font-serif text-xl font-bold text-stone-800 tracking-tight">Timebox</span>
        </div>

        {entries.length > 0 && view !== 'history' && (
          <button 
            onClick={() => setView('history')}
            className="flex items-center gap-2 text-stone-600 hover:text-stone-900 transition-colors text-sm font-medium"
          >
            <HistoryIcon className="w-4 h-4" />
            <span className="hidden sm:inline">歷史信件</span>
          </button>
        )}
      </div>
    </header>
  );

  return (
    <div className="min-h-screen bg-[#f5f5f4] text-stone-800 selection:bg-stone-200">
      {renderHeader()}

      <main className="container mx-auto px-4 pb-12">
        {/* Landing View */}
        {view === 'landing' && (
          <div className="max-w-3xl mx-auto text-center pt-12 md:pt-20 animate-in fade-in zoom-in duration-700">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-stone-900 mb-6 leading-tight">
              將焦慮投遞給<br/>
              <span className="text-stone-600 italic">過去的智慧</span>
            </h1>
            <p className="text-lg text-stone-600 mb-10 max-w-xl mx-auto leading-relaxed">
              這是一個連接當下困惑與歷史智慧的空間。寫下你的煩惱，讓馬可·奧理略、尼采或佛陀為你回信。
            </p>
            <button
              onClick={handleStartWriting}
              className="px-10 py-4 bg-stone-800 text-white rounded-full text-lg font-medium shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              開始書寫
            </button>
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="text-center">
                 <div className="w-16 h-16 mx-auto bg-stone-300 rounded-full mb-3 overflow-hidden">
                    <div className="w-full h-full bg-stone-600"></div>
                 </div>
                 <p className="text-sm font-serif font-bold">奧理略</p>
                 <p className="text-xs text-stone-500">斯多葛</p>
              </div>
              <div className="text-center">
                 <div className="w-16 h-16 mx-auto bg-stone-300 rounded-full mb-3 overflow-hidden">
                    <div className="w-full h-full bg-red-700"></div>
                 </div>
                 <p className="text-sm font-serif font-bold">尼采</p>
                 <p className="text-xs text-stone-500">存在主義</p>
              </div>
              <div className="text-center">
                 <div className="w-16 h-16 mx-auto bg-stone-300 rounded-full mb-3 overflow-hidden">
                    <div className="w-full h-full bg-amber-600"></div>
                 </div>
                 <p className="text-sm font-serif font-bold">悉達多</p>
                 <p className="text-xs text-stone-500">佛教</p>
              </div>
              <div className="text-center">
                 <div className="w-16 h-16 mx-auto bg-stone-300 rounded-full mb-3 overflow-hidden">
                    <div className="w-full h-full bg-blue-800"></div>
                 </div>
                 <p className="text-sm font-serif font-bold">亞里斯多德</p>
                 <p className="text-xs text-stone-500">中庸</p>
              </div>
            </div>
          </div>
        )}

        {/* Writing View */}
        {view === 'writing' && (
          <DiaryInput onSubmit={handleDiarySubmit} isLoading={isLoading} />
        )}

        {/* Reading View */}
        {view === 'reading' && currentEntry && (
          <LetterView entry={currentEntry} onBack={() => setView('landing')} />
        )}

        {/* History View */}
        {view === 'history' && (
          <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-serif font-bold mb-8 flex items-center gap-3">
              <HistoryIcon className="w-6 h-6" />
              時光檔案
            </h2>
            <div className="space-y-4">
              {entries.map(entry => (
                <div 
                  key={entry.id} 
                  onClick={() => handleViewHistoryEntry(entry.id)}
                  className="bg-white p-5 rounded-lg border border-stone-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">
                      {new Date(entry.date).toLocaleDateString()}
                    </span>
                    {entry.analysis && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-stone-100 text-stone-500">
                        {entry.analysis.sentiment}
                      </span>
                    )}
                  </div>
                  <p className="text-stone-700 font-serif line-clamp-2 mb-3">
                    {entry.content}
                  </p>
                  {entry.reply && (
                    <div className="flex items-center gap-2 text-stone-500 text-xs mt-2 pt-2 border-t border-stone-100">
                       <span className="w-2 h-2 rounded-full bg-green-500"></span>
                       <span>已收到回信</span>
                    </div>
                  )}
                </div>
              ))}
              {entries.length === 0 && (
                <div className="text-center py-12 text-stone-400">
                  尚無信件記錄
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Overlays */}
      {showSafetyAlert && (
        <SafetyAlert onClose={() => setShowSafetyAlert(false)} />
      )}
    </div>
  );
}

export default App;