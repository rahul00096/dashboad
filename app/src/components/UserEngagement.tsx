'use client';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { name: 'Sat', likes: 46, views: 36, post: 15 },
  { name: 'Sun', likes: 45, views: 36, post: 25 },
  { name: 'Mon', likes: 35, views: 28, post: 30 },
  { name: 'Tus', likes: 35, views: 20, post: 33 },
  { name: 'Wed', likes: 38, views: 10, post: 30 },
  { name: 'Thu', likes: 35, views: 15, post: 30 },
  { name: 'Fri', likes: 45, views: 21, post: 36 },
];

const Legend = ({ color, label, isDashed }: any) => (
  <div className="flex items-center gap-2">
    <div 
      className={`w-3.5 h-3.5 rounded-full border-[3px] bg-white`} 
      style={{ borderColor: color, borderStyle: isDashed ? 'dashed' : 'solid' }}
    ></div>
    <span className="text-[14px] font-semibold text-[#1E1B4B]/60">{label}</span>
  </div>
);

export default function UserEngagement() {
  return (
    <div className="bg-white p-8 rounded-[35px] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-50 h-[420px] flex flex-col">
      <div className="flex justify-between items-center mb-12">
        <div className="flex gap-8 ml-2">
          <Legend color="#00E5FF" label="Likes" />
          <Legend color="#2D28D4" label="Views" />
          <Legend color="#B4A9FF" label="Post" isDashed />
        </div>
        <div className="bg-[#F9FAFB] px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer border border-gray-100">
          <span className="text-[13px] font-bold text-[#1E1B4B]">Week</span>
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="#1E1B4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      </div>

      <div className="flex-1 w-full -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F1" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{fill: '#9CA3AF', fontSize: 13, fontWeight: 500}} 
              dy={15} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{fill: '#9CA3AF', fontSize: 13, fontWeight: 500}} 
              tickFormatter={(v) => `${v}M`} 
              dx={-10}
            />
            <Tooltip 
              cursor={{ stroke: '#2D28D4', strokeWidth: 1 }}
              contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }} 
            />
            
            {/* Cyan Line (Likes) */}
            <Line 
              type="monotone" 
              dataKey="likes" 
              stroke="#00E5FF" 
              strokeWidth={3} 
              dot={{ r: 5, fill: '#00E5FF', strokeWidth: 3, stroke: '#fff' }} 
              activeDot={{ r: 7, strokeWidth: 0 }}
            />
            
            {/* Deep Blue Line (Views) */}
            <Line 
              type="monotone" 
              dataKey="views" 
              stroke="#2D28D4" 
              strokeWidth={3} 
              dot={{ r: 5, fill: '#2D28D4', strokeWidth: 3, stroke: '#fff' }}
              activeDot={{ r: 7, strokeWidth: 0 }}
            />
            
            {/* Purple Dashed Line (Post) */}
            <Line 
              type="monotone" 
              dataKey="post" 
              stroke="#B4A9FF" 
              strokeWidth={3} 
              strokeDasharray="8 8" 
              dot={{ r: 5, fill: '#B4A9FF', strokeWidth: 3, stroke: '#fff' }}
              activeDot={{ r: 7, strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}