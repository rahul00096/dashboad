'use client';
import { useState } from "react";
import Sidebar from "./src/components/Sidebar";
import Header from "./src/components/Header";
import StatsCard from "./src/components/StatsCard";
import UserEngagement from "./src/components/UserEngagement";
import TopKeywords from "./src/components/TopKeywords";
import { UserType, Platform, Region } from "./src/components/BottomCharts";

export default function Dashboard() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F8F9FA] overflow-hidden">
      
      {/* Sidebar Component */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Header Component */}
        <Header onOpenSidebar={() => setSidebarOpen(true)} />
        
        <main className="flex-1 overflow-y-auto px-4 md:px-10 py-6 custom-scrollbar">
          <div className="space-y-8 md:space-y-10 mt-4">
            
            {/* Row 1: Stats Cards (Optimized for Mobile Row View) */}
            {/* flex-nowrap ensure karega ki cards niche na girein. overflow-x-auto se mobile par scroll hoga. */}
            <div className="flex flex-row flex-nowrap overflow-x-auto gap-4 pb-4 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-7 scrollbar-hide">
              <StatsCard title="Total Accounts" value="528 M" isMain />
              <StatsCard title="New Accounts" value="3690" change="+14.2%" isUp />
              <StatsCard title="Active Accounts" value="10580" change="+8.2%" isUp />
              <StatsCard title="Delete Accounts" value="206" change="-1.1%" isUp={false} />
            </div>

            {/* Row 2: Engagement & Keywords */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <div className="flex flex-col">
              
                <UserEngagement />
              </div>
              <div className="flex flex-col">
               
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