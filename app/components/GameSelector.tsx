'use client';

import React from 'react';

interface GameSelectorProps {
  selectedGame: 'ALL' | 'PUBG' | 'VALORANT' | 'LOL';
  setSelectedGame: (game: 'ALL' | 'PUBG' | 'VALORANT' | 'LOL') => void;
}

const gameStats = {
  PUBG: {
    playersCount: '2.5M+',
    accountsSold: '1,240+',
    rating: '4.8/5.0',
    activeListings: 142,
    color: '#F9E400', // Neon Yellow
    bgGlow: 'rgba(249, 228, 0, 0.12)'
  },
  VALORANT: {
    playersCount: '4.0M+',
    accountsSold: '2,850+',
    rating: '4.9/5.0',
    activeListings: 298,
    color: '#F5004F', // Hot Pink / Red
    bgGlow: 'rgba(245, 0, 79, 0.12)'
  },
  LOL: {
    playersCount: '8.0M+',
    accountsSold: '5,120+',
    rating: '4.9/5.0',
    activeListings: 412,
    color: '#7C00FE', // Violet
    bgGlow: 'rgba(124, 0, 254, 0.12)'
  }
};

export default function GameSelector({ selectedGame, setSelectedGame }: GameSelectorProps) {
  const games: ('ALL' | 'PUBG' | 'VALORANT' | 'LOL')[] = ['ALL', 'PUBG', 'VALORANT', 'LOL'];

  const getGameLabel = (game: string) => {
    switch (game) {
      case 'ALL': return 'ทุกเกม';
      case 'PUBG': return 'PUBG BATTLEGROUNDS';
      case 'VALORANT': return 'VALORANT';
      case 'LOL': return 'LEAGUE OF LEGENDS';
      default: return game;
    }
  };

  const getGameBadge = (game: string) => {
    switch (game) {
      case 'PUBG':
        return (
          <span className="rounded bg-brand-yellow/10 px-2 py-0.5 text-[10px] font-black tracking-wider text-brand-yellow border border-brand-yellow/20 uppercase">
            FPS / Survival
          </span>
        );
      case 'VALORANT':
        return (
          <span className="rounded bg-brand-pink/10 px-2 py-0.5 text-[10px] font-black tracking-wider text-brand-pink border border-brand-pink/20 uppercase">
            Tactical Shooter
          </span>
        );
      case 'LOL':
        return (
          <span className="rounded bg-brand-violet/10 px-2 py-0.5 text-[10px] font-black tracking-wider text-brand-violet border border-brand-violet/20 uppercase">
            MOBA / RPG
          </span>
        );
      default:
        return null;
    }
  };

  const getGameColor = (game: string) => {
    switch (game) {
      case 'PUBG': return 'hover:border-brand-yellow/30 hover:bg-brand-yellow/5 text-brand-yellow';
      case 'VALORANT': return 'hover:border-brand-pink/30 hover:bg-brand-pink/5 text-brand-pink';
      case 'LOL': return 'hover:border-brand-violet/30 hover:bg-brand-violet/5 text-brand-violet';
      default: return 'hover:border-brand-violet/30 hover:bg-brand-violet/5 text-brand-violet';
    }
  };

  const getActiveStyles = (game: string) => {
    if (selectedGame !== game) return 'border-white/5 bg-zinc-900/40 text-zinc-400 hover:text-white';
    
    switch (game) {
      case 'PUBG':
        return 'border-brand-yellow bg-brand-yellow/10 text-brand-yellow shadow-[0_0_20px_rgba(249,228,0,0.2)]';
      case 'VALORANT':
        return 'border-brand-pink bg-brand-pink/10 text-brand-pink shadow-[0_0_20px_rgba(245,0,79,0.2)]';
      case 'LOL':
        return 'border-brand-violet bg-brand-violet/10 text-brand-violet shadow-[0_0_20px_rgba(124,0,254,0.2)]';
      default:
        return 'border-brand-violet bg-brand-violet/10 text-brand-violet shadow-[0_0_20px_rgba(124,0,254,0.2)]';
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Category Tabs */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {games.map((game) => (
          <button
            key={game}
            onClick={() => setSelectedGame(game)}
            className={`flex flex-col items-center justify-center rounded-2xl border p-4 text-center transition-all duration-300 active:scale-95 cursor-pointer ${getActiveStyles(game)} ${getGameColor(game)}`}
          >
            <span className="text-sm font-black tracking-wide sm:text-base uppercase">
              {getGameLabel(game)}
            </span>
            <div className="mt-1.5">{getGameBadge(game)}</div>
          </button>
        ))}
      </div>

      {/* Game statistics - Displays only when a specific game is selected */}
      {selectedGame !== 'ALL' && (
        <div 
          className="rounded-2xl border p-6 transition-all duration-500 animate-fade-in"
          style={{ 
            backgroundColor: 'rgba(23, 23, 23, 0.4)',
            boxShadow: `0 4px 30px rgba(0, 0, 0, 0.4), inset 0 0 20px ${gameStats[selectedGame].bgGlow}`,
            borderColor: `${gameStats[selectedGame].color}20`
          }}
        >
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">จำนวนผู้เล่นทั่วโลก</p>
              <p className="mt-1 text-xl font-bold text-white sm:text-2xl">{gameStats[selectedGame].playersCount}</p>
            </div>
            <div className="border-l border-white/5 pl-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">ประวัติการขายสำเร็จ</p>
              <p className="mt-1 text-xl font-bold text-white sm:text-2xl">{gameStats[selectedGame].accountsSold} ชิ้น</p>
            </div>
            <div className="border-l border-white/5 pl-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">ความพึงพอใจ</p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="text-xl font-bold text-white sm:text-2xl">{gameStats[selectedGame].rating}</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="text-brand-yellow" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                </svg>
              </div>
            </div>
            <div className="border-l border-white/5 pl-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">รายการขายพร้อมเสิร์ฟ</p>
              <p className="mt-1 text-xl font-bold text-white sm:text-2xl">{gameStats[selectedGame].activeListings} บัญชี</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export { gameStats };
