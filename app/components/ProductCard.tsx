'use client';

import React from 'react';
import { Product } from '../data/mockProducts';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onViewDetails, onAddToCart }: ProductCardProps) {
  const { title, game, price, originalPrice, rank, rankClass, level, skinsCount, features, image, verified, sold } = product;

  // Calculate discount percentage
  const discountPercent = Math.round(((originalPrice - price) / originalPrice) * 100);

  const getGameBadgeColor = (gameName: string) => {
    switch (gameName) {
      case 'PUBG': return 'bg-brand-yellow/10 text-brand-yellow border-brand-yellow/20';
      case 'VALORANT': return 'bg-brand-pink/10 text-brand-pink border-brand-pink/20';
      case 'LOL': return 'bg-brand-violet/10 text-brand-violet border-brand-violet/20';
      default: return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';
    }
  };

  const formatPrice = (amount: number) => {
    return amount.toLocaleString('th-TH');
  };

  return (
    <div 
      onClick={() => !sold && onViewDetails(product)}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/40 transition-all duration-300 backdrop-blur-sm ${
        sold 
          ? 'opacity-65 cursor-not-allowed' 
          : 'hover:-translate-y-1.5 hover:border-brand-violet/20 hover:bg-zinc-900/60 hover:shadow-[0_12px_24px_-10px_rgba(124,0,254,0.15)] cursor-pointer'
      }`}
    >
      {/* Product Image Cover */}
      <div className="relative h-44 w-full overflow-hidden">
        {/* Banner image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={image} 
          alt={`${game} cover`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />

        {/* Game Tag */}
        <span className={`absolute top-3 left-3 rounded-lg border px-2.5 py-0.5 text-xs font-black tracking-wider uppercase ${getGameBadgeColor(game)}`}>
          {game}
        </span>

        {/* Verified Badge */}
        {verified && (
          <span className="absolute top-3 right-3 flex items-center gap-1 rounded-lg border border-brand-yellow/20 bg-brand-yellow/10 px-2.5 py-0.5 text-xs font-bold text-brand-yellow backdrop-blur-md">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            ร้านแนะนำ
          </span>
        )}

        {/* Rank Badge overlay on bottom left of image */}
        <div className="absolute bottom-3 left-3">
          <span className={`inline-flex items-center rounded-lg bg-gradient-to-r px-2.5 py-1 text-xs font-bold shadow-md ${rankClass}`}>
            Rank: {rank}
          </span>
        </div>
      </div>

      {/* Account Info */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="line-clamp-2 text-sm font-semibold text-white transition group-hover:text-brand-violet min-h-[40px]">
          {title}
        </h3>

        {/* Mini Stats Bar */}
        <div className="mt-4 grid grid-cols-2 gap-2 border-y border-white/5 py-2.5 text-xs">
          <div className="flex flex-col">
            <span className="text-zinc-500 font-medium">Level</span>
            <span className="font-bold text-zinc-200 mt-0.5">{level}</span>
          </div>
          <div className="flex flex-col border-l border-white/5 pl-3">
            <span className="text-zinc-500 font-medium">สกินทั้งหมด</span>
            <span className="font-bold text-zinc-200 mt-0.5">{skinsCount} สกิน</span>
          </div>
        </div>

        {/* Feature Highlights */}
        <ul className="mt-4 space-y-1.5 flex-1">
          {features.slice(0, 2).map((feature, idx) => (
            <li key={idx} className="flex items-center gap-1.5 text-xs text-zinc-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span className="truncate">{feature}</span>
            </li>
          ))}
        </ul>

        {/* Price Tag & CTA */}
        <div className="mt-5 pt-4 border-t border-white/5 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-500 line-through">฿{formatPrice(originalPrice)}</span>
              <span className="rounded bg-brand-pink/15 px-1.5 py-0.5 text-[10px] font-bold text-brand-pink">
                -{discountPercent}%
              </span>
            </div>
            <div className="text-2xl font-black text-white mt-0.5">
              ฿{formatPrice(price)}
            </div>
          </div>

          {sold ? (
            <button
              disabled
              className="rounded-xl bg-zinc-800 border border-zinc-700/50 px-4 py-2.5 text-sm font-bold text-zinc-500 cursor-not-allowed"
            >
              ขายแล้ว
            </button>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="flex items-center justify-center rounded-xl bg-brand-violet/10 border border-brand-violet/20 text-brand-violet p-2.5 transition hover:bg-brand-violet hover:text-white active:scale-95 cursor-pointer"
              title="ใส่ตะกร้า"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Sold Tag Overlay */}
      {sold && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-[2px]">
          <div className="rotate-[-12deg] border-4 border-brand-pink px-6 py-2 text-2xl font-black uppercase text-brand-pink rounded-xl tracking-widest shadow-lg shadow-black/50 bg-black/90">
            SOLD OUT
          </div>
        </div>
      )}
    </div>
  );
}
