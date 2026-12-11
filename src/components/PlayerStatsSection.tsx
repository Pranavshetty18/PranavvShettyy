import React from 'react';
import { PLAYER_STATS } from '../data/portfolioData';
import { Shield, Award, Flame, UserCheck } from 'lucide-react';
import { playClickSound, playXpSound } from '../utils/audio';

interface PlayerStatsSectionProps {
  onScoreXp: (amount: number) => void;
}

export const PlayerStatsSection: React.FC<PlayerStatsSectionProps> = ({ onScoreXp }) => {
  return (
    <section id="stats" className="py-16 px-4 max-w-6xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-[#8B5A2B] text-[#FFFF55] px-3 py-1 text-xs font-pixel border-2 border-[#57371a] mb-2 shadow">
          <span>📜</span> PROFILE ARCHIVE
        </div>
        <h2 className="font-pixel text-xl sm:text-3xl text-white tracking-wider drop-shadow-[3px_3px_0px_#000]">
          PLAYER STATS & LOADOUT
        </h2>
        <p className="text-xs sm:text-sm text-[#cbd5e1] font-sans mt-2 max-w-xl">
          Character profile, equipped gear loadout, and server telemetry.
        </p>
      </div>

      {/* Main Minecraft Survival GUI Panel */}
      <div className="mc-panel-dark p-6 sm:p-8 border-4 border-black relative shadow-2xl">
        
        {/* Panel Header Strip */}
        <div className="border-b-2 border-[#333] pb-4 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#333] border-2 border-white flex items-center justify-center font-pixel text-sm text-[#55FF55]">
              ⚔️
            </div>
            <div>
              <h3 className="font-pixel text-sm sm:text-base text-[#FFFF55]">
                PRANAV SHETTY [BACKEND ARCHITECT]
              </h3>
              <p className="text-xs text-[#9ca3af]">
                Class: Core Engineer // Faction: PES University CSE
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-pixel text-[10px] bg-[#111] px-3 py-1.5 border border-[#444]">
            <span className="text-[#55FF55]">STATUS:</span>
            <span className="text-white">ACTIVE QUESTING</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (6 cols): Player Bio Card + Server Telemetry & Vitals */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            {/* Bio Card */}
            <div className="mc-panel p-5 text-black">
              <h4 className="font-pixel text-xs text-[#2b180a] mb-3 flex items-center gap-2">
                <UserCheck size={16} className="text-[#8B5A2B]" /> PLAYER BIOGRAPHY
              </h4>
              <p className="text-xs sm:text-sm font-sans text-[#222] leading-relaxed">
                {PLAYER_STATS.bio}
              </p>
              <div className="mt-4 pt-3 border-t border-[#888] flex items-center justify-between text-[10px] font-pixel text-[#444]">
                <span>CAMPUS: PESU BENGALURU</span>
                <span className="text-[#5D8B3B] font-bold">CLASS OF 2027</span>
              </div>
            </div>

            {/* Vital Statistics Grid */}
            <div className="space-y-3">
              <h4 className="font-pixel text-xs text-[#FFAA00] flex items-center gap-2">
                <Flame size={14} className="text-[#FF5555]" /> SERVER TELEMETRY & VITALS
              </h4>

              <div className="grid grid-cols-3 gap-3">
                <div className="mc-panel-dark p-3 border-2 border-[#444] text-center">
                  <div className="font-pixel text-lg text-[#55FF55]">
                    {PLAYER_STATS.vitalStats.projectsCompleted}
                  </div>
                  <div className="font-pixel text-[8px] text-[#888] mt-1">
                    PROJECTS BUILT
                  </div>
                </div>

                <div className="mc-panel-dark p-3 border-2 border-[#444] text-center">
                  <div className="font-pixel text-lg text-[#55FFFF]">
                    {PLAYER_STATS.vitalStats.codeLines}
                  </div>
                  <div className="font-pixel text-[8px] text-[#888] mt-1">
                    ZYNGA GAMES PLAYED
                  </div>
                </div>

                <div className="mc-panel-dark p-3 border-2 border-[#444] text-center">
                  <div className="font-pixel text-lg text-[#FFAA00]">
                    {PLAYER_STATS.vitalStats.serverUptime}
                  </div>
                  <div className="font-pixel text-[8px] text-[#888] mt-1">
                    TARGET UPTIME
                  </div>
                </div>
              </div>

              {/* National Finalist Banner */}
              <div className="mc-panel-dark p-4 border-2 border-[#555] text-center">
                <div className="font-pixel text-xs text-[#FFFF55] flex items-center justify-center gap-2">
                  <Award size={16} className="text-[#FFAA00]" /> 
                  <span>NATIONAL FINALIST: CANARA BANK CYBER HACKATHON 2025</span>
                </div>
                <div className="text-[11px] text-[#aaa] mt-1.5 font-sans leading-relaxed">
                  Recognized among top developer teams nationwide for real-time fintech anomaly detection backend.
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (6 cols): Equipped Gear Loadout */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            <h4 className="font-pixel text-xs text-[#FFFF55] flex items-center gap-2 mb-1">
              <Shield size={15} className="text-[#55FFFF]" /> EQUIPPED GEAR LOADOUT
            </h4>

            <div className="grid grid-cols-1 gap-2.5">
              {PLAYER_STATS.equippedGear.map((gear, idx) => (
                <div 
                  key={idx}
                  onClick={() => {
                    playClickSound();
                    playXpSound();
                    onScoreXp(5);
                  }}
                  className="mc-slot p-3 flex items-center justify-between group cursor-pointer hover:border-[#55FF55] transition-all"
                >
                  <div className="flex items-center gap-3">
                    {/* Slot Icon representation */}
                    <div className="w-8 h-8 bg-[#2a2a2a] border border-black flex items-center justify-center font-pixel text-sm text-[#FFAA00]">
                      {gear.slot === "Helmet" ? "🪖" : 
                       gear.slot === "Chestplate" ? "🛡️" : 
                       gear.slot === "Leggings" ? "👖" : 
                       gear.slot === "Boots" ? "👢" : 
                       gear.slot === "Main Hand" ? "🗡️" : "🏀"}
                    </div>
                    <div>
                      <div className="font-pixel text-[11px] text-white group-hover:text-[#FFFF55] transition-colors">
                        {gear.item}
                      </div>
                      <div className="text-[10px] text-[#55FF55] font-mono mt-0.5">
                        {gear.perk}
                      </div>
                    </div>
                  </div>
                  <span className="font-pixel text-[8px] px-2 py-0.5 bg-black/60 text-[#55FFFF] border border-[#55FFFF]/40">
                    {gear.tier}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
