'use client';

import React from 'react';
import { Product } from '../data/mockProducts';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductDetailModal({ product, onClose, onAddToCart }: ProductDetailModalProps) {
  if (!product) return null;

  const { title, game, price, originalPrice, rank, rankClass, level, skinsCount, skins, features, image, ownerName, verified, changeName, region, description, emailLinked } = product;

  const discountPercent = Math.round(((originalPrice - price) / originalPrice) * 100);

  const getGameColor = (gameName: string) => {
    switch (gameName) {
      case 'PUBG': return 'text-brand-yellow border-brand-yellow/20 bg-brand-yellow/10';
      case 'VALORANT': return 'text-brand-pink border-brand-pink/20 bg-brand-pink/10';
      case 'LOL': return 'text-brand-violet border-brand-violet/20 bg-brand-violet/10';
      default: return 'text-zinc-400 border-zinc-500/20 bg-zinc-500/10';
    }
  };

  const getThemeGlow = (gameName: string) => {
    switch (gameName) {
      case 'PUBG': return 'shadow-[0_0_50px_rgba(249,228,0,0.12)] border-brand-yellow/20';
      case 'VALORANT': return 'shadow-[0_0_50px_rgba(245,0,79,0.12)] border-brand-pink/20';
      case 'LOL': return 'shadow-[0_0_50px_rgba(124,0,254,0.12)] border-brand-violet/20';
      default: return 'border-white/10';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      {/* Backdrop click closer */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      {/* Modal Card */}
      <div 
        className={`relative w-full max-w-4xl rounded-3xl border bg-zinc-950 text-white overflow-hidden shadow-2xl transition-all duration-300 z-10 max-h-[90vh] flex flex-col ${getThemeGlow(game)}`}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 border border-white/10 text-zinc-400 hover:text-white transition hover:bg-zinc-900 cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal Scrollable Area */}
        <div className="overflow-y-auto flex-1 custom-scrollbar">
          {/* Cover Header */}
          <div className="relative h-60 w-full md:h-72">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={image} 
              alt={title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6">
              <span className={`rounded-lg border px-3 py-1 text-xs font-black tracking-wider uppercase ${getGameColor(game)}`}>
                {game}
              </span>
              <h2 className="mt-3 text-xl font-black md:text-3xl leading-snug drop-shadow-md text-white">
                {title}
              </h2>
            </div>
          </div>

          {/* Details Body */}
          <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Left Column (Specs & Desc) */}
            <div className="md:col-span-2 space-y-6">
              
              {/* Stats highlights */}
              <div className="grid grid-cols-3 gap-4 rounded-2xl bg-zinc-900/50 border border-white/5 p-4 text-center">
                <div>
                  <span className="block text-xs text-zinc-500 font-semibold uppercase tracking-wider">Rank</span>
                  <span className={`inline-block mt-1 rounded-md bg-gradient-to-r px-2 py-0.5 text-xs font-bold ${rankClass}`}>
                    {rank}
                  </span>
                </div>
                <div className="border-x border-white/5">
                  <span className="block text-xs text-zinc-500 font-semibold uppercase tracking-wider">Level</span>
                  <span className="block mt-1 text-base font-black text-white">{level}</span>
                </div>
                <div>
                  <span className="block text-xs text-zinc-500 font-semibold uppercase tracking-wider">จำนวนสกิน</span>
                  <span className="block mt-1 text-base font-black text-white">{skinsCount}</span>
                </div>
              </div>

              {/* Specifications details */}
              <div className="space-y-4">
                <h3 className="text-base font-bold text-zinc-300 uppercase tracking-wider">ข้อมูลทั่วไป</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-center justify-between rounded-xl bg-zinc-900/30 px-4 py-3 border border-white/5">
                    <span className="text-sm text-zinc-400">ภูมิภาค (Region)</span>
                    <span className="text-sm font-semibold text-white">{region}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-zinc-900/30 px-4 py-3 border border-white/5">
                    <span className="text-sm text-zinc-400">สิทธิ์เปลี่ยนชื่อ (Name Change)</span>
                    <span className={`text-sm font-semibold ${changeName ? 'text-brand-yellow' : 'text-zinc-400'}`}>
                      {changeName ? 'เปลี่ยนได้ทันที' : 'ติดคูลดาวน์'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-zinc-900/30 px-4 py-3 border border-white/5">
                    <span className="text-sm text-zinc-400">การเชื่อมต่อเมล (Email Link)</span>
                    <span className={`text-sm font-semibold ${!emailLinked ? 'text-brand-yellow' : 'text-brand-pink'}`}>
                      {!emailLinked ? 'สะอาด (เปลี่ยนเมลได้)' : 'ผูกเมลไว้'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-zinc-900/30 px-4 py-3 border border-white/5">
                    <span className="text-sm text-zinc-400">คนลงขาย (Seller)</span>
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-semibold text-white">{ownerName}</span>
                      {verified && (
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" className="text-brand-yellow" viewBox="0 0 24 24">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-zinc-300 uppercase tracking-wider">รายละเอียดบัญชี</h3>
                <p className="text-sm text-zinc-400 leading-relaxed bg-zinc-900/20 border border-white/5 rounded-2xl p-4">
                  {description}
                </p>
              </div>

              {/* Featured items/features */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-zinc-300 uppercase tracking-wider">จุดเด่นที่น่าสนใจ</h3>
                <div className="flex flex-wrap gap-2">
                  {features.map((feature, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1.5 rounded-xl bg-brand-yellow/10 border border-brand-yellow/20 px-3.5 py-1.5 text-xs font-semibold text-brand-yellow">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column (Skins & Price Box) */}
            <div className="space-y-6">
              {/* Skins Gallery List */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-zinc-300 uppercase tracking-wider">สกินปืน/ตัวละครเด่น ({skins.length})</h3>
                <div className="max-h-60 overflow-y-auto space-y-2 pr-1 border border-white/5 rounded-2xl p-3 bg-zinc-900/30 custom-scrollbar">
                  {skins.map((skin, idx) => (
                    <div key={idx} className="flex items-center gap-2 rounded-xl bg-white/5 p-2.5 text-xs text-zinc-200 border border-white/5 hover:border-brand-violet/30 transition">
                      <span className="flex h-5 w-5 items-center justify-center rounded bg-brand-violet/20 text-[10px] font-bold text-brand-violet">
                        {idx + 1}
                      </span>
                      <span className="font-semibold truncate">{skin}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Purchase Box */}
              <div className="rounded-2xl border border-white/10 bg-zinc-900/80 p-5 shadow-lg space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-sm text-zinc-400">
                    <span>ราคาประเมิน</span>
                    <span className="line-through">฿{originalPrice.toLocaleString('th-TH')}</span>
                    <span className="rounded bg-brand-pink/15 px-1.5 py-0.5 text-[10px] font-black text-brand-pink">
                      -{discountPercent}% OFF
                    </span>
                  </div>
                  <div className="text-3xl font-black text-white mt-1">
                    ฿{price.toLocaleString('th-TH')}
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => {
                      onAddToCart(product);
                      onClose();
                    }}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-brand-violet px-4 py-3 text-sm font-bold text-white shadow-lg shadow-brand-violet/25 transition hover:brightness-110 active:scale-98 cursor-pointer"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    หยิบใส่ตะกร้า
                  </button>
                  <div className="text-center text-[10px] text-zinc-500">
                    * จัดส่งข้อมูลการเข้าสู่ระบบแบบออโต้ทันทีหลังจ่ายเงินสำเร็จ
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
