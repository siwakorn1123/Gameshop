'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Hero({ searchQuery, setSearchQuery }: HeroProps) {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/catalog?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/catalog');
    }
  };

  return (
    <div className="relative overflow-hidden bg-black py-20 lg:py-32">
      {/* Decorative Aura Background */}
      <div className="absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full bg-brand-violet/10 blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-brand-pink/10 blur-[120px] -z-10 animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 -z-20" />

      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Trust Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-violet/30 bg-brand-violet/10 px-4 py-1.5 text-xs font-semibold text-brand-violet backdrop-blur-sm shadow-[0_0_15px_rgba(124,0,254,0.15)] animate-fade-in">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 24 24" className="text-brand-yellow">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
          </svg>
          ร้านค้าอันดับ #1 ได้รับความไว้วางใจสูงสุด
        </div>

        {/* Hero Title */}
        <h1 className="mt-8 bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl uppercase">
          ซื้อ-ขายรหัสเกมออนไลน์ <br />
          <span className="bg-gradient-to-r from-brand-violet via-brand-pink to-brand-orange bg-clip-text text-transparent drop-shadow-[0_2px_15px_rgba(124,0,254,0.3)]">
            สะดวกรวดเร็ว ปลอดภัย 100%
          </span>
        </h1>

        {/* Hero Description */}
        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400 leading-relaxed">
          รวมรหัสเกมยอดนิยม <strong className="text-white font-semibold">VALORANT, PUBG, League of Legends</strong> ไอดีสะอาด
          ข้อมูลครบถ้วน เปลี่ยนเมลและชื่อได้ทันที มีการรับประกันหลังการขาย 24 ชั่วโมง
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-xl">
          <div className="relative flex items-center rounded-2xl border border-white/10 bg-zinc-900/60 p-2 backdrop-blur-md transition-all focus-within:border-brand-violet/50 focus-within:ring-2 focus-within:ring-brand-violet/20 shadow-xl shadow-black/40">
            <div className="flex pl-3 text-zinc-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="ค้นหารหัส เช่น 'Champions Vandal', 'Glacier', 'Rank Radiant'..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent px-4 py-2 text-white placeholder-zinc-500 outline-none text-sm sm:text-base"
            />
            <button
              type="submit"
              className="flex items-center justify-center rounded-xl bg-gradient-to-r from-brand-violet to-brand-pink px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-violet/25 transition hover:brightness-110 active:scale-95 cursor-pointer"
            >
              ค้นหา
            </button>
          </div>
        </form>

        {/* Stat badges */}
        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-4 border-t border-white/5 pt-12">
          <div className="flex flex-col items-center">
            <span className="text-3xl font-extrabold text-white sm:text-4xl">9,820+</span>
            <span className="mt-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">จำหน่ายแล้ว</span>
          </div>
          <div className="flex flex-col items-center border-x border-white/5">
            <span className="text-3xl font-extrabold text-brand-pink sm:text-4xl">4.9/5.0</span>
            <span className="mt-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">รีวิวจากลูกค้า</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-extrabold text-brand-yellow sm:text-4xl">24/7</span>
            <span className="mt-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">ซัพพอร์ตดูแล</span>
          </div>
        </div>
      </div>
    </div>
  );
}
