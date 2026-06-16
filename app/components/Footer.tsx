'use client';

import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/5 bg-zinc-950 py-12 text-zinc-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Slogan */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-violet to-brand-pink text-white font-black text-sm shadow-md">
                V
              </div>
              <span className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-sm font-black tracking-wider text-transparent uppercase">
                VALKYRIE<span className="text-brand-violet">STORE</span>
              </span>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed">
              แหล่งซื้อขายรหัสเกมที่น่าเชื่อถือที่สุดในประเทศไทย ระบบซื้อขายออโต้ สะดวกรวดเร็ว ตรวจสอบได้ รับประกันความปลอดภัย 100%
            </p>
          </div>

          {/* Supported Games */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-white">เกมที่รองรับ</h4>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <span className="hover:text-zinc-300 transition cursor-default">VALORANT Accounts</span>
              </li>
              <li>
                <span className="hover:text-zinc-300 transition cursor-default">PUBG BATTLEGROUNDS Accounts</span>
              </li>
              <li>
                <span className="hover:text-zinc-300 transition cursor-default">League of Legends Accounts</span>
              </li>
            </ul>
          </div>

          {/* Shop Guidelines */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-white">การบริการ</h4>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <span className="hover:text-zinc-300 transition cursor-default">วิธีการซื้อรหัสผ่านระบบ</span>
              </li>
              <li>
                <span className="hover:text-zinc-300 transition cursor-default">เงื่อนไขการรับประกันสินค้า</span>
              </li>
              <li>
                <span className="hover:text-zinc-300 transition cursor-default">วิธีการฝากลงประกาศขาย</span>
              </li>
            </ul>
          </div>

          {/* Support Contacts */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-white">ติดต่อฝ่ายซัพพอร์ต</h4>
            <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
              <li className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded bg-brand-violet/10 text-brand-violet font-bold">L</span>
                <span>Line Official: @valkyriestore</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded bg-brand-violet/10 text-brand-violet font-bold">D</span>
                <span>Discord: valkyrie_support</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded bg-brand-violet/10 text-brand-violet font-bold">F</span>
                <span>Facebook: Valkyrie Account Shop</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright & guarantees */}
        <div className="mt-12 border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-zinc-600 text-center sm:text-left">
            © 2026 VALKYRIE STORE. All rights reserved. เว็บไซต์นี้จัดทำขึ้นเพื่อการสาธิตและทดสอบระบบการซื้อขายรหัสเกม
          </p>
          
          <div className="flex items-center gap-3 text-[10px] text-zinc-500 font-medium">
            <span>🔒 Secure SSL 256-Bit</span>
            <span className="text-white/10">|</span>
            <span>⚡ Instant Auto Delivery</span>
            <span className="text-white/10">|</span>
            <span>🛡️ 24h Guarantee</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
