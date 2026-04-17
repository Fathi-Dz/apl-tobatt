import { useEffect, useState } from "react";

export default function SurahDetail({ surah, onBack, isDarkMode }) {
  const [detail, setDetail] = useState(null);
  const [bookmarkedAyats, setBookmarkedAyats] = useState([]);

  useEffect(() => {
    fetch(`https://api.quran.gading.dev/surah/${surah}`).then(res => res.json()).then(data => setDetail(data.data));
    window.scrollTo(0, 0);
  }, [surah]);

  const toggleBookmark = (id) => {
    setBookmarkedAyats(prev => prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]);
  };

  if (!detail) return (
    <div className="flex flex-col items-center justify-center mt-32 gap-6 animate-pulse">
      <div className={`w-12 h-12 border-4 border-t-transparent rounded-full animate-spin ${isDarkMode ? 'border-[#FDFBF7]' : 'border-[#0f172a]'}`}></div>
      <p className="text-[10px] font-black uppercase tracking-[0.5em] opacity-50">Menyiapkan Kalamullah</p>
    </div>
  );

  return (
    <div className="pb-32">
      {/* Tombol Back */}
      <button onClick={onBack} className={`mb-16 px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest border transition-all duration-500 active:scale-95
        ${isDarkMode ? 'bg-[#FDFBF7] text-[#0f172a] border-transparent' : 'bg-[#0f172a] text-[#FDFBF7] border-transparent'}`}>
        ← Kembali
      </button>

      {/* Hero Header */}
      <div className="text-center mb-24">
        <h2 className="text-6xl md:text-7xl font-black uppercase italic mb-6 tracking-tighter transition-all duration-1000">
          {detail.name.transliteration.id}
        </h2>
        <p className="text-6xl font-arabic mb-12 opacity-90">{detail.name.short}</p>
        <div className="flex items-center justify-center gap-4 opacity-40">
          <div className="h-[1px] w-12 bg-current"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">{detail.revelation.id} • {detail.numberOfVerses} Ayat</span>
          <div className="h-[1px] w-12 bg-current"></div>
        </div>
        {detail.number !== 9 && (
          <p className="text-4xl font-arabic mt-16 opacity-80 leading-relaxed tracking-wide">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
        )}
      </div>

      {/* List Ayat */}
      <div className="space-y-10">
        {detail.verses.map((ayat) => {
          const isBookmarked = bookmarkedAyats.includes(ayat.number.inSurah);
          return (
            <div key={ayat.number.inSurah} className={`group p-8 md:p-12 rounded-[48px] border transition-all duration-700 ease-out
              ${isDarkMode ? 'bg-white/5 border-white/5 hover:bg-white/[0.08]' : 'bg-white border-[#0f172a]/5 shadow-sm hover:shadow-xl hover:-translate-y-1'}`}>
              
              <div className="flex justify-between items-start mb-12">
                <div className="flex gap-4">
                  {/* Nomor Ayat Octagon */}
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    <div className={`absolute inset-0 transition-all duration-1000 rotate-45 ${isDarkMode ? 'bg-white/10 group-hover:bg-[#FDFBF7] group-hover:rotate-[225deg]' : 'bg-[#0f172a]/5 group-hover:bg-[#0f172a] group-hover:rotate-[225deg]'}`}
                      style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)' }}></div>
                    <span className={`relative text-[11px] font-black transition-colors duration-700 ${isDarkMode ? 'group-hover:text-[#0f172a]' : 'group-hover:text-[#FDFBF7]'}`}>{ayat.number.inSurah}</span>
                  </div>

                  {/* Bookmark Button */}
                  <button onClick={() => toggleBookmark(ayat.number.inSurah)} 
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 border
                    ${isBookmarked 
                      ? (isDarkMode ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-[#0f172a] border-[#0f172a] text-[#FDFBF7]') 
                      : (isDarkMode ? 'border-white/10 text-white/20 hover:text-white' : 'border-[#0f172a]/10 text-[#0f172a]/20 hover:text-[#0f172a]')}`}>
                    🔖
                  </button>
                </div>

                <audio controls className={`h-8 w-40 md:w-64 transition-all duration-500 opacity-20 hover:opacity-100 ${isDarkMode ? 'invert' : ''}`} src={ayat.audio.primary} />
              </div>

              {/* Teks Arab */}
              <p className="text-right text-4xl md:text-5xl leading-[2.2] font-arabic mb-12 tracking-wide transition-all duration-700">
                {ayat.text.arab}
              </p>

              {/* Terjemahan */}
              <div className={`pt-8 border-t border-dashed transition-all duration-700 ${isDarkMode ? 'border-white/10' : 'border-[#0f172a]/10'}`}>
                <p className={`text-sm md:text-base leading-relaxed italic mb-4 font-medium ${isDarkMode ? 'text-[#FDFBF7]/40' : 'text-[#0f172a]/40'}`}>
                  {ayat.text.transliteration.en}
                </p>
                <p className={`text-base md:text-lg leading-relaxed font-medium ${isDarkMode ? 'text-[#FDFBF7]/80' : 'text-[#0f172a]/80'}`}>
                  {ayat.translation.id}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@700&display=swap');
        .font-arabic { font-family: 'Amiri', serif; direction: rtl; }
      `}} />
    </div>
  );
}