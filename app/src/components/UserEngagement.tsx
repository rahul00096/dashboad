'use client';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, ReferenceArea 
} from 'recharts';

const chartData = [
  { name: 'Sat', likes: 46, views: 36, post: 15 },
  { name: 'Sun', likes: 45, views: 36, post: 25 },
  { name: 'Mon', likes: 35, views: 28, post: 30 },
  { name: 'Tus', likes: 35, views: 20, post: 33 },
  { name: 'Wed', likes: 38, views: 10, post: 30 },
  { name: 'Thu', likes: 35, views: 15, post: 30 },
  { name: 'Fri', likes: 45, views: 21, post: 36 },
];

const Legend = ({ color, label }: any) => (
  <div className="flex items-center gap-2">
    <div 
      className="w-4 h-4 rounded-full border-[3px] bg-white shadow-sm" 
      style={{ borderColor: color }}
    ></div>
    <span className="text-[15px] font-bold text-[#1E1B4B]">{label}</span>
  </div>
);

export default function UserEngagement() {
  return (
    <div className="w-full">
      
      {/* 1. Heading & Dropdown OUTSIDE the card (As per Image) */}
      <div className="flex justify-between items-center mb-6 px-1">
        <h2 className="text-[24px] font-extrabold text-[#1E1B4B] tracking-tight">User Engagement</h2>
        <div className="bg-white px-4 py-2 rounded-2xl shadow-sm border border-gray-50 flex items-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors">
          <span className="text-[13px] font-bold text-[#1E1B4B]">Week</span>
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M1 1L5 5L9 1" stroke="#1E1B4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* 2. Main White Card */}
      <div className="bg-white p-6 md:p-8 rounded-[40px] shadow-sm border border-gray-50 h-[450px] flex flex-col">
        
        {/* Legends Row (Centered exactly as image) */}
        <div className="flex justify-center gap-8 md:gap-12 mb-10">
          <Legend color="#00E5FF" label="Likes" />
          <Legend color="#2D28D4" label="Views" />
          <Legend color="#B4A9FF" label="Post" />
        </div>

        {/* Chart Area */}
        <div className="flex-1 w-full -ml-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F1" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#9CA3AF', fontSize: 13, fontWeight: 600}} 
                dy={15} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#9CA3AF', fontSize: 13, fontWeight: 600}} 
                tickFormatter={(v) => `${v}M`} 
                dx={-5}
              />
              <Tooltip 
                cursor={false}
                contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }} 
              />
              
              {/* Vertical Reference Line on Sunday (Image Match) */}
              <ReferenceArea x1="Sun" x2="Sun" stroke="#2D28D4" strokeOpacity={0.5} strokeWidth={1.5} />

              {/* Likes Line (Cyan) */}
              <Line 
                type="monotone" 
                dataKey="likes" 
                stroke="#00E5FF" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#00E5FF', strokeWidth: 2, stroke: '#fff' }} 
                activeDot={{ r: 6 }}
              />
              
              {/* Views Line (Deep Blue) */}
              <Line 
                type="monotone" 
                dataKey="views" 
                stroke="#2D28D4" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#2D28D4', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6 }}
              />
              
              {/* Post Line (Dashed Purple) */}
              <Line 
                type="monotone" 
                dataKey="post" 
                stroke="#B4A9FF" 
                strokeWidth={3} 
                strokeDasharray="6 6" 
                dot={{ r: 4, fill: '#B4A9FF', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}