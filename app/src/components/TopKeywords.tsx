'use client';

export default function TopKeywords() {
  const words = [
    { name: "Packers", pop: 85, search: "2M+", color: "#1A16B5" },
    { name: "Starbucks", pop: 65, search: "200K+", color: "#4F46E5" },
    { name: "Dead to Me", pop: 55, search: "100K+", color: "#6366F1" },
    { name: "Robert Clary", pop: 45, search: "80K+", color: "#818CF8" },
    { name: "1899", pop: 45, search: "80K+", color: "#A5B4FC" },
  ];

  return (
    <div className="w-full">
      {/* 1. Card Heading (Outside the Card) */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-[22px] font-bold text-[#1E1B4B]">Top Keywords</h2>
        <div className="flex gap-2">
          <div className="bg-white px-4 py-1.5 rounded-2xl shadow-sm border border-gray-50 text-[13px] font-bold text-[#1E1B4B] flex items-center gap-2 cursor-pointer">
            USA <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div className="bg-white px-4 py-1.5 rounded-2xl shadow-sm border border-gray-50 text-[13px] font-bold text-[#1E1B4B] flex items-center gap-1 cursor-pointer">
            Check All <svg width="6" height="10" viewBox="0 0 6 10" fill="none" className="ml-1"><path d="M1 9L5 5L1 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
      </div>

      {/* 2. Main White Card */}
      <div className="bg-white p-6 md:p-8 rounded-[40px] shadow-sm border border-gray-50 h-[480px] flex flex-col">
        
        {/* Internal Card Date */}
        <div className="text-center mb-6">
          <h3 className="text-[15px] font-semibold text-[#1E1B4B]/60">Today, 18 Nov 2022</h3>
        </div>

        {/* Column Labels */}
        <div className="grid grid-cols-[50px_1fr_100px] text-[14px] font-medium text-gray-400 mb-2 px-1">
          <span>Sr.</span>
          <span className="md:pl-10">Name</span>
          <span className="text-right">Search</span>
        </div>

        {/* List of Keywords with Dividers */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {words.map((w, i) => (
            <div key={i}>
              {/* Divider Line */}
              <div className="h-[1px] w-full bg-gray-100 my-4" />
              
              <div className="flex flex-col gap-3 px-1">
                {/* Data Row */}
                <div className="grid grid-cols-[50px_1fr_100px] items-center">
                  <span className="text-[16px] font-bold text-gray-400">0{i+1}</span>
                  <span className="text-[17px] font-bold text-[#1E1B4B] md:pl-10">{w.name}</span>
                  <span className="text-[16px] font-bold text-gray-400 text-right">{w.search}</span>
                </div>
                
                {/* Progress Bar Exactly as Image */}
                <div className="ml-[50px] md:ml-[95px] bg-gray-100 h-[7px] rounded-full overflow-hidden relative">
                  <div 
                    className="h-full rounded-full transition-all duration-1000" 
                    style={{ width: `${w.pop}%`, backgroundColor: w.color }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}