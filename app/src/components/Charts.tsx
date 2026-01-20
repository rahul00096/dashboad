import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { name: 'Sat', likes: 45, views: 35, post: 15 },
  { name: 'Sun', likes: 48, views: 38, post: 25 },
  { name: 'Mon', likes: 38, views: 28, post: 32 },
  { name: 'Tus', likes: 40, views: 12, post: 30 },
  { name: 'Wed', likes: 35, views: 8, post: 28 },
  { name: 'Thu', likes: 38, views: 18, post: 32 },
  { name: 'Fri', likes: 45, views: 22, post: 38 },
];

export function UserEngagement() {
  return (
    <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-50 h-[420px] flex flex-col">
      <div className="flex justify-between items-center mb-10">
        <div className="flex gap-6">
          <Legend color="#00E5FF" label="Likes" />
          <Legend color="#2D28D4" label="Views" />
          <Legend color="#B4A9FF" label="Post" isDashed />
        </div>
        <select className="bg-[#F9FAFB] text-[12px] font-bold px-4 py-2 rounded-xl border-none outline-none">
          <option>Week</option>
        </select>
      </div>
      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} tickFormatter={(v) => `${v}M`} />
            <Tooltip />
            <Line type="monotone" dataKey="likes" stroke="#00E5FF" strokeWidth={3} dot={{ r: 4, fill: '#00E5FF', strokeWidth: 2, stroke: '#fff' }} />
            <Line type="monotone" dataKey="views" stroke="#2D28D4" strokeWidth={3} dot={{ r: 4, fill: '#2D28D4', strokeWidth: 2, stroke: '#fff' }} />
            <Line type="monotone" dataKey="post" stroke="#B4A9FF" strokeWidth={3} strokeDasharray="5 5" dot={{ r: 4, fill: '#B4A9FF', strokeWidth: 2, stroke: '#fff' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

const Legend = ({ color, label, isDashed }: any) => (
  <div className="flex items-center gap-2">
    <div className={`w-3 h-3 rounded-full border-2`} style={{ borderColor: color, borderStyle: isDashed ? 'dashed' : 'solid' }}></div>
    <span className="text-[14px] font-medium text-gray-500">{label}</span>
  </div>
);

export function TopKeywords() {
  const words = [
    { name: "Packers", pop: 85, search: "2M+", color: "#2D28D4" },
    { name: "Starbucks", pop: 65, search: "200K+", color: "#4F46E5" },
    { name: "Dead to Me", pop: 55, search: "100K+", color: "#6366F1" },
    { name: "Robert Clary", pop: 45, search: "70K+", color: "#818CF8" },
    { name: "1899", pop: 40, search: "70K+", color: "#A5B4FC" },
  ];

  return (
    <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-50 h-[420px]">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-[14px] font-bold text-gray-400 uppercase tracking-widest">Today, 18 Nov 2022</h3>
        <button className="bg-[#F9FAFB] text-[12px] font-bold px-4 py-2 rounded-xl">Check All &gt;</button>
      </div>
      <div className="grid grid-cols-4 text-[11px] font-black text-gray-300 uppercase tracking-[0.2em] mb-6">
        <span>Sr.</span><span>Name</span><span>Popularity</span><span className="text-right">Search</span>
      </div>
      <div className="space-y-6">
        {words.map((w, i) => (
          <div key={i} className="grid grid-cols-4 items-center">
            <span className="text-[14px] font-bold text-gray-300">0{i+1}</span>
            <span className="text-[14px] font-bold text-[#1E1B4B]">{w.name}</span>
            <div className="bg-gray-50 h-2 rounded-full overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${w.pop}%`, backgroundColor: w.color }}></div>
            </div>
            <span className="text-[14px] font-bold text-[#1E1B4B] text-right">{w.search}</span>
          </div>
        ))}
      </div>
    </div>
  );
}