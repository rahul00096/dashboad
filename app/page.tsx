'use client';
import { useState } from "react"; // 1. State import karein
import Sidebar from "./src/components/Sidebar";
import Header from "./src/components/Header";
import StatsCard from "./src/components/StatsCard";
import UserEngagement from "./src/components/UserEngagement";
import TopKeywords from "./src/components/TopKeywords";
import { UserType, Platform, Region } from "./src/components/BottomCharts";

export default function Dashboard() {
  // 2. Sidebar control ke liye state banayein
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F8F9FA] overflow-hidden">
      
      {/* 3. Sidebar ko props pass karein (Mobile par ye default hide rahega) */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* 4. Header ko prop pass karein taaki hamburger se sidebar khul sake */}
        <Header onOpenSidebar={() => setSidebarOpen(true)} />
        
        <main className="flex-1 overflow-y-auto px-4 md:px-10 py-6 custom-scrollbar">
          <div className="space-y-8 md:space-y-10 mt-4">
            
            {/* Row 1: Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-7">
              <StatsCard title="Total Accounts" value="528 M" isMain />
              <StatsCard title="New Accounts" value="3690" change="+14.2%" isUp />
              <StatsCard title="Active Accounts" value="10580" change="+8.2%" isUp />
              <StatsCard title="Delete Accounts" value="206" change="-1.1%" isUp={false} />
            </div>

            {/* Row 2: Engagement & Keywords */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <div className="flex flex-col">
                <h2 className="text-[20px] font-bold text-[#1E1B4B] mb-5">User Engagement</h2>
                <UserEngagement />
              </div>
              <div className="flex flex-col">
                <h2 className="text-[20px] font-bold text-[#1E1B4B] mb-5">Top Keywords</h2>
                <TopKeywords />
              </div>
            </div>

            {/* Row 3: Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10">
               <div className="flex flex-col">
                  <h2 className="text-[20px] font-bold text-[#1E1B4B] mb-5">User Type</h2>
                  <UserType />
               </div>
               <div className="flex flex-col">
                  <h2 className="text-[20px] font-bold text-[#1E1B4B] mb-5">Platform</h2>
                  <Platform />
               </div>
               <div className="flex flex-col">
                  <h2 className="text-[20px] font-bold text-[#1E1B4B] mb-5">Region</h2>
                  <Region />
               </div>
            </div>
            
          </div>
        </main>
      </div>
    </div>
  );
}