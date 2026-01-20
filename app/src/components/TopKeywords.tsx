'use client';

export default function TopKeywords() {
  const words = [
    { name: "Packers", pop: 85, search: "2M+", color: "#2D28D4" },
    { name: "Starbucks", pop: 65, search: "200K+", color: "#4F46E5" },
    { name: "Dead to Me", pop: 55, search: "100K+", color: "#6366F1" },
    { name: "Robert Clary", pop: 45, search: "70K+", color: "#818CF8" },
    { name: "1899", pop: 40, search: "70K+", color: "#A5B4FC" },
  ];

  return (
    <div className="bg-white p-8 rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 h-[420px]">
      <div className="flex justify-between items-center mb-8 px-2">
        <h3 className="text-[13px] font-bold text-gray-400 uppercase tracking-[0.1em]">Today, 18 Nov 2022</h3>
        <div className="flex gap-3">
          <div className="bg-[#F9FAFB] px-3 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer border border-gray-50">
            <span className="text-[11px] font-bold text-gray-700">USA</span>
            <svg width="8" height="5" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <button className="bg-[#F9FAFB] text-[11px] font-bold px-4 py-1.5 rounded-lg hover:bg-gray-100 transition-colors border border-gray-50 flex items-center gap-1">
            Check All <span className="text-[14px]">›</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-[40px_1fr_1.5fr_1fr] text-[11px] font-black text-gray-300 uppercase tracking-[0.2em] mb-6 px-2">
        <span>Sr.</span>
        <span>Name</span>
        <span className="pl-4">Popularity</span>
        <span className="text-right">Search</span>
      </div>

      <div className="space-y-6 px-2">
        {words.map((w, i) => (
          <div key={i} className="grid grid-cols-[40px_1fr_1.5fr_1fr] items-center">
            <span className="text-[15px] font-bold text-gray-300">0{i+1}</span>
            <span className="text-[15px] font-bold text-[#1E1B4B]">{w.name}</span>
            <div className="bg-gray-50 h-2.5 rounded-full overflow-hidden mx-4">
              <div 
                className="h-full rounded-full transition-all duration-1000 ease-out" 
                style={{ width: `${w.pop}%`, backgroundColor: w.color }}
              ></div>
            </div>
            <span className="text-[15px] font-bold text-[#1E1B4B] text-right">{w.search}</span>
          </div>
        ))}
      </div>
    </div>
  );
}