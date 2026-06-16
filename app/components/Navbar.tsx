'use client';

import React from 'react';
import Link from 'next/link';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSell: () => void;
}

export default function Navbar({ cartCount, onOpenCart, onOpenSell }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-white/5 bg-black/60 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-violet to-brand-pink text-white font-black text-xl shadow-lg shadow-brand-violet/25">
              V
              <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-brand-violet to-brand-pink opacity-0 blur transition duration-300 hover:opacity-100 -z-10"></div>
            </div>
            <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-xl font-black tracking-wider text-transparent uppercase sm:block hidden">
              VALKYRIE<span className="text-brand-violet">STORE</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link 
              href="/"
              className="text-sm font-medium text-zinc-400 transition hover:text-white"
            >
              หน้าแรก
            </Link>
            <Link 
              href="/catalog"
              className="text-sm font-medium text-zinc-400 transition hover:text-white"
            >
              เลือกซื้อรหัสเกมทั้งหมด
            </Link>
            <button 
              onClick={onOpenSell}
              className="text-sm font-medium text-zinc-400 transition hover:text-white cursor-pointer"
            >
              ลงขายรหัส
            </button>
            <div className="h-4 w-px bg-white/10" />
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-yellow opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-yellow"></span>
              </span>
              <span className="text-xs text-zinc-400">ระบบออโต้ 24 ชม.</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <button
              onClick={onOpenSell}
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 hover:border-brand-violet/40 active:scale-95 cursor-pointer hover:shadow-[0_0_15px_rgba(124,0,254,0.15)]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              ลงขายรหัสของคุณ
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 border border-white/5 text-zinc-300 transition hover:bg-zinc-800 hover:text-white active:scale-95 cursor-pointer"
              aria-label="Shopping Cart"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-pink text-[10px] font-black text-white ring-2 ring-black animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
