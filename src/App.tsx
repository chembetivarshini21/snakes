/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Zap } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-bg-dark text-white flex flex-col border-[8px] border-[#111] overflow-hidden">
      {/* Header Section */}
      <header className="pt-10 px-16 pb-5 flex justify-between items-end">
        <div>
          <h1 className="text-[84px] font-black uppercase leading-[0.85] tracking-[-4px] text-neon-green drop-shadow-[0_0_20px_rgba(57,255,20,0.4)]">
            Neon<br />Snake
          </h1>
        </div>
        <div className="text-right">
          <div className="text-[12px] uppercase tracking-[4px] text-[#666] mb-[-5px]">Current Run</div>
          <div className="text-[72px] font-extrabold font-mono text-neon-blue">
            {score.toLocaleString('en-US', { minimumIntegerDigits: 5, useGrouping: true })}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 grid grid-cols-[280px_1fr_280px] gap-5 px-10 items-center">
        {/* Left Sidebar: Playlist */}
        <aside className="h-[440px] bg-white/5 border border-white/5 rounded-[20px] p-6">
          <span className="text-[10px] font-bold uppercase tracking-[2px] text-neon-pink mb-5 block">Live Playlist</span>
          <div className="space-y-4">
            <div className="pb-3 border-b border-white/5">
              <span className="text-sm font-semibold block text-neon-green">Cyberpunk Pulse</span>
              <span className="text-xs text-[#666]">AI Gen: Synth-X</span>
            </div>
            <div className="pb-3 border-b border-white/5">
              <span className="text-sm font-semibold block">Midnight Drive</span>
              <span className="text-xs text-[#666]">AI Gen: RetroWave</span>
            </div>
            <div className="pb-3 border-b border-white/5">
              <span className="text-sm font-semibold block">Neon Rain</span>
              <span className="text-xs text-[#666]">AI Gen: Lofi-Bot</span>
            </div>
          </div>
        </aside>

        {/* Game Viewport */}
        <div className="flex justify-center">
          <SnakeGame onScoreChange={setScore} />
        </div>

        {/* Right Sidebar: Stats */}
        <aside className="h-[440px] bg-white/5 border border-white/5 rounded-[20px] p-6">
          <span className="text-[10px] font-bold uppercase tracking-[2px] text-neon-pink mb-5 block">Stats & Level</span>
          <div className="mb-6">
            <div className="text-xs text-[#666] mb-2 uppercase tracking-wider">Game Difficulty</div>
            <div className="text-sm font-semibold text-neon-pink uppercase tracking-widest">HYPER DRIVE</div>
          </div>
          <div>
            <div className="text-xs text-[#666] mb-2 uppercase tracking-wider">Multiplier</div>
            <div className="text-[24px] font-bold text-white">x4.5</div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">System Online</span>
            </div>
            <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Latency: 14ms</div>
          </div>
        </aside>
      </main>

      {/* Player Bar Footer */}
      <footer className="h-[120px] px-16 flex items-center justify-between bg-[#0f0f0f]/80 border-t border-white/10">
        <MusicPlayer />
      </footer>
    </div>
  );
}
