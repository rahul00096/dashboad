'use client';
import { 
  LayoutGrid, Clock3, Users, CircleDollarSign, 
  Megaphone, UserSquare2, Headphones, Settings, LogOut 
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const menuItems = [
    { icon: <LayoutGrid size={22} />, label: "Dashboard", active: true },
    { icon: <Clock3 size={22} />, label: "Analitcs" }, 
    { icon: <Users size={22} />, label: "Audience" },
    { icon: <CircleDollarSign size={22} />, label: "Revenue" },
    { icon: <Megaphone size={22} />, label: "Ads" },
    { icon: <UserSquare2 size={22} />, label: "My Team" },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] lg:hidden" onClick={onClose} />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-[65] w-[280px] bg-white flex flex-col transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:border-r lg:border-gray-100
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        
        {/* --- MOBILE VIEW: Profile Header (Only Mobile) --- */}
        <div className="lg:hidden relative bg-[#2D28D4] p-8 pb-12 rounded-br-[60px] mb-4">
          <div className="flex items-center gap-4">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" 
              className="w-14 h-14 rounded-full border-2 border-white/20 object-cover"
              alt="Profile"
            />
            <div className="text-white">
              <h2 className="text-xl font-bold leading-tight">Shophia</h2>
              <p className="text-xs text-white/60">Product manager</p>
            </div>
          </div>
          <div className="absolute -bottom-[1px] right-0 w-full h-10 bg-white rounded-tl-[50px]"></div>
        </div>

        {/* --- DESKTOP VIEW: ENSO Logo (Only Desktop) --- */}
        <div className="hidden lg:flex items-center gap-3 p-8 mb-4">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="20" fill="#4F46E5"/>
            <circle cx="20" cy="20" r="12" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="45 20"/>
            <circle cx="20" cy="20" r="4" fill="white" fillOpacity="0.4"/>
          </svg>
          <span className="text-[26px] font-black tracking-tight text-[#1E1B4B]">ENSO</span>
        </div>

        {/* Navigation Menu (Common for Both) */}
        <nav className="flex-1 px-5 lg:px-6 space-y-1 overflow-y-auto no-scrollbar">
          {menuItems.map((item, idx) => (
            <div 
              key={idx} 
              onClick={onClose} 
              className={`flex items-center gap-4 px-5 py-3 rounded-2xl cursor-pointer transition-all duration-200
                ${item.active 
                  ? 'bg-white lg:bg-[#EEF2FF] text-[#1E1B4B] lg:text-[#4F46E5] shadow-sm lg:shadow-none' 
                  : 'text-[#9CA3AF] hover:bg-gray-50'}`}
            >
              <span className={item.active ? "text-[#1E1B4B] lg:text-[#4F46E5]" : "text-[#9CA3AF]"}>
                {item.icon}
              </span>
              <span className={`text-[15px] ${item.active ? "font-bold" : "font-medium"}`}>
                {item.label}
              </span>
            </div>
          ))}

          {/* Support Section */}
          <div className="pt-6 mt-4 border-t border-gray-100 space-y-1">
            <p className="px-5 text-[10px] font-bold text-[#9CA3AF] uppercase tracking-[2px] mb-4">Support</p>
            
            <div onClick={onClose} className="flex items-center gap-4 px-5 py-3 text-[#9CA3AF] hover:bg-gray-50 cursor-pointer rounded-2xl">
              <Headphones size={22} />
              <span className="text-[15px] font-medium">Support</span>
            </div>
            
            <div onClick={onClose} className="flex items-center gap-4 px-5 py-3 text-[#9CA3AF] hover:bg-gray-50 cursor-pointer rounded-2xl">
              <Settings size={22} />
              <span className="text-[15px] font-medium">Setting</span>
            </div>

            <div onClick={onClose} className="flex items-center gap-4 px-5 py-3 text-[#9CA3AF] hover:text-red-500 cursor-pointer rounded-2xl mt-4 group">
              <LogOut size={22} className="group-hover:translate-x-1 transition-transform" />
              <span className="text-[15px] font-medium">Logout</span>
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
}