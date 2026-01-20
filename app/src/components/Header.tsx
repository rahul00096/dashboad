'use client';
import { Search, Bell, ChevronDown, Menu } from "lucide-react";

// Typescript interface for Props (to avoid 'any' error)
interface HeaderProps {
  onOpenSidebar: () => void;
}

export default function Header({ onOpenSidebar }: HeaderProps) {
  return (
    <header className="flex flex-col bg-[#F8F9FA] sticky top-0 z-50">
      {/* --- TOP ROW --- */}
      <div className="h-[70px] lg:h-[100px] px-6 lg:px-10 flex items-center justify-between">
        
        {/* Left Side: Hamburger + Desktop Heading */}
        <div className="flex items-center gap-3">
          {/* Hamburger (Mobile Only) */}
          <button onClick={onOpenSidebar} className="lg:hidden p-1 text-[#1E1B4B]">
            <Menu size={26} />
          </button>
          
          {/* DESKTOP HEADING (Hidden on Mobile) */}
          <h1 className="hidden lg:block text-[28px] font-bold text-[#1E1B4B]">
            Dashboard
          </h1>
        </div>

        {/* Right Side: Search, Bell, Profile */}
        <div className="flex items-center gap-4 lg:gap-6">
          
          {/* MOBILE SEARCH ICON (Only Mobile) */}
          <div className="md:hidden w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
            <Search size={20} className="text-gray-700" />
          </div>

          {/* DESKTOP SEARCH INPUT (Hidden on Mobile) */}
          <div className="relative hidden md:block w-[240px] lg:w-[320px]">
            <input 
              type="text" 
              placeholder="Search here..." 
              className="w-full pl-6 pr-12 py-3 bg-white rounded-full text-[14px] shadow-sm outline-none border-none" 
            />
            <Search className="absolute right-5 top-3.5 text-gray-400" size={18} />
          </div>

          {/* Notification Icon */}
          <div className="w-10 h-10 lg:w-11 lg:h-11 bg-white rounded-full flex items-center justify-center shadow-sm relative">
            <Bell size={20} className="text-gray-700" />
            <span className="absolute top-3 right-3.5 w-2 h-2 bg-[#FF4B4B] rounded-full border-2 border-white"></span>
          </div>

          {/* Profile Section (Hidden on Mobile) */}
          <div className="hidden lg:flex items-center gap-2">
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <p className="text-[16px] font-bold text-[#1E1B4B]">Shophia</p>
              <p className="text-[12px] text-gray-400">Product manager</p>
            </div>
            <ChevronDown size={14} className="text-gray-400" />
          </div>
        </div>
      </div>

      {/* --- MOBILE HEADING --- */}
      <div className="lg:hidden px-6 pb-4">
        <h1 className="text-[24px] font-bold text-[#1E1B4B]">
          Dashboard
        </h1>
      </div>
    </header>
  );
}