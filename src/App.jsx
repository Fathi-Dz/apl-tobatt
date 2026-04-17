import { useState, useEffect } from "react";
import SurahList from "./components/SurahList.jsx";
import SurahDetail from "./components/SurahDetail.jsx";

export default function App() {
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // State buat Splash Screen

  useEffect(() => {
    // Simulasi loading API atau nunggu komponen siap
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500); // 2.5 detik biar kerasa estetiknya

    const handleScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      {/* 🎬 SPLASH SCREEN LAYER */}
      <div className={`fixed inset-0 z-[999] flex flex-col items-center justify-center transition-all duration-1000 ease-in-out
        ${isLoading ? "opacity-100 visible" : "opacity-0 invisible scale-110"}
        ${isDarkMode ? "bg-[#0b1120]" : "bg-[#FDFBF7]"}`}>
        
        {/* Logo Animasi Napas */}
        <div className="relative mb-8">
          <div className={`absolute inset-0 blur-2xl opacity-20 animate-pulse ${isDarkMode ? "bg-white" : "bg-[#0f172a]"}`}></div>
          <h1 className={`relative text-5xl font-black italic tracking-tighter animate-bounce-slow
            ${isDarkMode ? "text-[#FDFBF7]" : "text-[#0f172a]"}`}>
            NGAJI.NGABSS
          </h1>
        </div>

        {/* Loading Bar Tipis */}
        <div className={`w-40 h-[2px] rounded-full overflow-hidden relative ${isDarkMode ? "bg-white/10" : "bg-[#0f172a]/10"}`}>
          <div className={`absolute inset-0 w-full animate-loading-bar ${isDarkMode ? "bg-[#FDFBF7]" : "bg-[#0f172a]"}`}></div>
        </div>
        
        <p className={`mt-6 text-[10px] font-black uppercase tracking-[0.5em] opacity-30
          ${isDarkMode ? "text-[#FDFBF7]" : "text-[#0f172a]"}`}>
          S u m m u n • B u k m u n
        </p>
      </div>

      {/* 📱 MAIN APP CONTENT */}
      <div className={`min-h-screen font-jakarta transition-colors duration-1000 ease-in-out 
        ${isDarkMode ? 'bg-[#0b1120] text-[#FDFBF7]' : 'bg-[#FDFBF7] text-[#0f172a]'}`}>
        
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap');
          .font-jakarta { font-family: 'Plus Jakarta Sans', sans-serif; }
          
          body { 
            background-color: ${isDarkMode ? '#0b1120' : '#FDFBF7'}; 
            transition: background-color 1s ease; 
            overflow: ${isLoading ? 'hidden' : 'auto'}; 
          }

          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }

          @keyframes loading-bar {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          .animate-loading-bar { animation: loading-bar 2s ease-in-out infinite; }
        `}</style>

        <header className={`sticky top-0 z-[100] border-b backdrop-blur-xl transition-all duration-1000
          ${isDarkMode ? 'bg-[#0b1120]/80 border-white/5' : 'bg-[#FDFBF7]/80 border-[#0f172a]/5'}`}>
          <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
            <h1 className="text-xl font-black uppercase tracking-tighter italic opacity-80">Tobat.App</h1>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`group relative px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest overflow-hidden transition-all duration-500 active:scale-90
                ${isDarkMode ? 'bg-[#FDFBF7] text-[#0f172a]' : 'bg-[#0f172a] text-[#FDFBF7]'}`}
            >
              <span className="relative z-10">{isDarkMode ? '☀️ Light' : '🌙 Dark'}</span>
            </button>
          </div>
        </header>

        <main className="w-full">
          {selectedSurah ? (
            <div className="max-w-4xl mx-auto px-4 py-12"> 
              <SurahDetail
                surah={selectedSurah}
                onBack={() => setSelectedSurah(null)}
                isDarkMode={isDarkMode}
              />
            </div>
          ) : (
            <SurahList onSelect={setSelectedSurah} isDarkMode={isDarkMode} />
          )}
        </main>

        <button
          onClick={scrollToTop}
          className={`fixed bottom-10 right-10 z-[100] w-14 h-14 rounded-3xl flex items-center justify-center shadow-2xl transition-all duration-700 transform
            ${showBackToTop ? "translate-y-0 opacity-100 scale-100" : "translate-y-20 opacity-0 scale-50"}
            ${isDarkMode ? "bg-[#FDFBF7] text-[#0f172a]" : "bg-[#0f172a] text-[#FDFBF7]"}`}
        >
          <span className="text-xl">↑</span>
        </button>
      </div>
    </>
  );
}