'use client';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip 
} from 'recharts';

// Custom Dropdown for UI consistency
const Dropdown = ({ label }: { label: string }) => (
  <div className="bg-[#F9FAFB] px-4 py-1.5 rounded-xl flex items-center gap-2 cursor-pointer border border-gray-50">
    <span className="text-[12px] font-bold text-[#1E1B4B]">{label}</span>
    <svg width="8" height="5" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="#1E1B4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
  </div>
);

// 1. User Type (Asymmetric Donut)
const userTypeData = [
  { name: 'Male', value: 45, color: '#3B36DB' },
  { name: 'Female', value: 35, color: '#00E5FF' },
  { name: 'Other', value: 20, color: '#F3F4F6' },
];

export function UserType() {
  return (
    <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-50 h-[380px] flex flex-col">
      <div className="flex justify-between items-center mb-2">
        <p className="text-[14px] font-bold text-gray-400 uppercase tracking-widest">Users Ratio by Gender</p>
        <Dropdown label="Week" />
      </div>
      <div className="flex flex-1 items-center">
        <div className="w-[60%] h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={userTypeData}
                innerRadius={55}
                outerRadius={85}
                paddingAngle={0}
                dataKey="value"
                startAngle={90}
                endAngle={450}
              >
                {userTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="w-[40%] space-y-6">
          {userTypeData.map((item) => (
            <div key={item.name} className="flex items-center gap-4">
              <div className="w-4 h-4 rounded-full border-[3px] bg-white shadow-sm" style={{ borderColor: item.color }}></div>
              <span className="text-[16px] font-bold text-[#1E1B4B]">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 2. User Platform (Vertical Overlapping Bar Chart)
const platformData = [
  { name: 'Mobile', value: 350, full: 450 },
  { name: 'Desktop', value: 180, full: 450 },
  { name: 'Tablate', value: 280, full: 450 },
  { name: 'Other', value: 100, full: 450 },
];

export function Platform() {
  return (
    <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-50 h-[380px] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <p className="text-[14px] font-bold text-gray-400 uppercase tracking-widest">Users Ratio by Platform</p>
        <Dropdown label="Week" />
      </div>
      <div className="flex-1 -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={platformData} barGap={-24}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F1" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} tickFormatter={(v) => `${v}M`} />
            <Tooltip cursor={{fill: 'transparent'}} />
            {/* Background Bar */}
            <Bar dataKey="full" fill="#EEF2FF" radius={[10, 10, 0, 0]} barSize={24} />
            {/* Actual Value Bar */}
            <Bar dataKey="value" fill="#2D28D4" radius={[10, 10, 0, 0]} barSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// 3. User Region (World Map Style)
export function Region() {
  return (
    <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-50 h-[380px] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <p className="text-[14px] font-bold text-gray-400 uppercase tracking-widest">Users Ratio by Region</p>
        <Dropdown label="Week" />
      </div>
      <div className="flex-1 relative flex items-center justify-center">
        {/* Placeholder for World Map SVG - Matches the blue/cyan regions in your image */}
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg" 
          alt="World Map" 
          className="opacity-20 grayscale"
          style={{ filter: 'sepia(100%) saturate(300%) brightness(70%) hue-rotate(180deg)' }}
        />
        {/* Overlaid styling or an actual SVG map component can go here */}
      </div>
    </div>
  );
}