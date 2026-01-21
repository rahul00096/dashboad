'use client';
import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatsCard({ title, value, change, isUp, isMain }: any) {
  // Mobile par fixed width (min-w-[260px]) aur 'shrink-0' sabse important hai
  const cardBaseClasses = "relative overflow-hidden p-6 rounded-[28px] flex flex-col justify-between h-[160px] min-w-[260px] md:min-w-0 md:w-full transition-all duration-300 hover:shadow-lg shrink-0";

  if (isMain) {
    return (
      <div className={`${cardBaseClasses} bg-[#2D28D4] text-white shadow-xl shadow-indigo-200`}>
        
        {/* Layered Wave at Bottom */}
        <div className="absolute inset-x-0 bottom-0 pointer-events-none z-0">
          <svg
            viewBox="0 0 260 100"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-[85px]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 60C40 40 100 80 180 30C220 10 240 20 260 40V100H0V60Z"
              fill="#1A16B5" 
              fillOpacity="0.6"
            />
            <path
              d="M0 80C50 60 120 110 200 50C230 30 250 40 260 55V100H0V80Z"
              fill="#4F46E5"
              fillOpacity="0.4"
            />
          </svg>
        </div>

        <div className="relative z-10">
          <p className="text-[13px] lg:text-[14px] font-medium opacity-90 tracking-wide">{title}</p>
          <h2 className="text-[32px] lg:text-[42px] font-bold mt-1 leading-tight tracking-tight">{value}</h2>
        </div>

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-1.5 bg-white/10 px-2 py-1.5 rounded-lg border border-white/5">
            <TrendingUp size={14} className="text-[#4ADE80]" />
            <span className="text-[12px] font-bold text-[#4ADE80]">+1.36%</span>
          </div>
          <span className="text-[11px] lg:text-[12px] opacity-80 font-normal">than last week</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`${cardBaseClasses} bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50/50`}>
      <div>
        <p className="text-[13px] lg:text-[14px] text-gray-500 font-medium tracking-wide">{title}</p>
        <h2 className="text-[32px] lg:text-[42px] font-bold mt-1 text-[#1E1B4B] leading-tight tracking-tight">{value}</h2>
      </div>
      
      {change && (
        <div className="flex items-center justify-between mt-auto">
          <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg ${isUp ? 'bg-emerald-50 text-emerald-500' : 'bg-rose-50 text-rose-500'}`}>
            {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span className="text-[12px] font-bold">{change}</span>
          </div>
          <span className="text-[11px] lg:text-[12px] text-gray-400 font-normal">than last week</span>
        </div>
      )}
    </div>
  );
}