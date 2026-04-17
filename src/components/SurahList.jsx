import { useEffect, useState } from "react";

export default function SurahList({ onSelect, isDarkMode }) {
  const [surah, setSurah] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://api.quran.gading.dev/surah")
      .then(res => res.json())
      .then(data => setSurah(data.data));
  }, []);

  const filtered = surah.filter((s) =>
    s.name.transliteration.id.toLowerCase().includes(search.toLowerCase())
  );

  const lastRead = { name: "Al-Baqarah", number: 2, verse: 142 };
  const bookmarks = [{ name: "Al-Kahf", number: 18 }, { name: "Yasin", number: 36 }];

  // 🎨 PALETTE WARNA SMOOTH
  const c_cream = "#FDFBF7"; // Cream lebih soft & mewah
  const c_navy = "#0F172A";  // Biru tua pekat

  return (
    <div className="w-full px-4 md:px-10 pb-10">
      
      {/* 🔝 STICKY QUICK ACCESS */}
      <div className={`sticky top-[68px] z-50 backdrop-blur-xl pt-4 pb-6 mb-12 border-b transition-all duration-1000
        ${isDarkMode ? 'bg-[#0b1120]/80 border-white/5' : 'bg-[#FDFBF7]/80 border-[#0f172a]/5'}`}>
        <div className="flex flex-col lg:flex-row gap-5">
          
          <div 
            onClick={() => onSelect(lastRead.number)} 
            className={`flex-1 p-6 rounded-[32px] cursor-pointer transition-all duration-700 active:scale-95 shadow-sm
              ${isDarkMode ? 'bg-[#FDFBF7] text-[#0f172a] hover:bg-white' : 'bg-[#0f172a] text-[#FDFBF7] hover:opacity-90'}`}>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40 mb-1">Lanjut Baca</p>
            <h2 className="text-2xl font-black uppercase tracking-tighter">{lastRead.name}</h2>
          </div>

          <div className={`flex-[2] p-4 px-8 rounded-[32px] flex items-center gap-5 overflow-x-auto no-scrollbar border transition-all duration-1000
            ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white/40 border-[#0f172a]/5'}`}>
            <span className="text-[10px] font-black uppercase tracking-widest flex-shrink-0 opacity-30 italic">🔖 Saved</span>
            {bookmarks.map((bm, i) => (
              <div 
                key={i} 
                onClick={() => onSelect(bm.number)} 
                className={`px-5 py-2.5 rounded-2xl border text-[10px] font-black uppercase cursor-pointer transition-all duration-500 hover:scale-105
                  ${isDarkMode ? 'bg-white/5 border-white/10 hover:bg-[#FDFBF7] hover:text-[#0f172a]' : 'bg-[#0f172a]/5 border-[#0f172a]/5 hover:bg-[#0f172a] hover:text-[#FDFBF7]'}`}>
                {bm.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 🔍 SEARCH BAR */}
      <input 
        type="text" 
        placeholder="Cari Surah..." 
        value={search} 
        onChange={(e) => setSearch(e.target.value)}
        className={`w-full px-8 py-5 rounded-[28px] mb-16 border-none outline-none transition-all duration-700
          ${isDarkMode ? 'bg-white/5 text-[#FDFBF7] focus:bg-white/10' : 'bg-white text-[#0f172a] shadow-sm focus:shadow-xl'}`} 
      />

      {/* 📖 GRID SURAH */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filtered.map((s) => (
          <div 
            key={s.number} 
            onClick={() => onSelect(s.number)} 
            className={`group relative p-8 rounded-[40px] cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
              flex justify-between items-center overflow-hidden hover:-translate-y-3
              ${isDarkMode 
                ? 'bg-white/5 border border-white/5 hover:bg-[#FDFBF7]' 
                : 'bg-white border border-[#0f172a]/5 hover:bg-[#0f172a] shadow-sm hover:shadow-2xl'}`}
          >
            <div className="flex items-center gap-6 z-10">
              
              {/* 💠 NOMOR SURAH (OCTAGON SMOOTH) */}
              <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
                <div 
                  className={`absolute inset-0 transition-all duration-1000 ease-in-out
                    ${isDarkMode 
                      ? 'bg-white/10 group-hover:bg-[#0f172a] group-hover:rotate-[135deg]' 
                      : 'bg-[#0f172a]/5 group-hover:bg-[#FDFBF7] group-hover:rotate-[135deg]'}`}
                  style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)' }}
                ></div>
                
                <span className={`relative z-10 text-[11px] font-black transition-all duration-700
                  ${isDarkMode ? 'text-[#FDFBF7] group-hover:text-white' : 'text-[#0f172a] group-hover:text-[#0f172a]'}`}>
                  {s.number}
                </span>
              </div>

              <div className="flex flex-col">
                <h3 className={`font-black text-base uppercase tracking-tight transition-all duration-700 group-hover:translate-x-2
                  ${isDarkMode ? 'text-[#FDFBF7] group-hover:text-[#0f172a]' : 'text-[#0f172a] group-hover:text-[#FDFBF7]'}`}>
                  {s.name.transliteration.id}
                </h3>
                <span className={`text-[9px] font-bold uppercase tracking-[0.2em] opacity-30 transition-all duration-700 group-hover:translate-x-2
                  ${isDarkMode ? 'group-hover:text-[#0f172a]/60' : 'group-hover:text-[#FDFBF7]/60'}`}>
                  {s.numberOfVerses} AYAT
                </span>
              </div>
            </div>

            <p className={`text-4xl font-arabic transition-all duration-1000 z-10 group-hover:scale-110
              ${isDarkMode ? 'text-[#FDFBF7] group-hover:text-[#0f172a]' : 'text-[#0f172a] group-hover:text-[#FDFBF7]'}`}>
              {s.name.short}
            </p>

            {/* Shine Animation - Dibuat lebih halus */}
            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/5 opacity-20 group-hover:animate-shine" />
          </div>
        ))}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@700&display=swap');
        .font-arabic { font-family: 'Amiri', serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        @keyframes shine {
          100% { left: 125%; }
        }
        .animate-shine {
          animation: shine 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}} />
    </div>
  );
}