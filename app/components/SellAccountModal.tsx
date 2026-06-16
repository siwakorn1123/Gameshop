'use client';

import React, { useState } from 'react';
import { Product } from '../data/mockProducts';

interface SellAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddListing: (newProduct: Product) => void;
}

export default function SellAccountModal({ isOpen, onClose, onAddListing }: SellAccountModalProps) {
  const [game, setGame] = useState<'PUBG' | 'VALORANT' | 'LOL'>('VALORANT');
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [rank, setRank] = useState('');
  const [level, setLevel] = useState('');
  const [skinsCount, setSkinsCount] = useState('');
  const [skinsText, setSkinsText] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [region, setRegion] = useState('');
  const [description, setDescription] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !price || !rank || !level || !skinsCount || !ownerName || !region) {
      alert('กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน');
      return;
    }

    setIsSubmitting(true);

    // Simulate inspection of listing
    setTimeout(() => {
      setIsSubmitting(false);

      // Parse comma-separated inputs
      const skins = skinsText ? skinsText.split(',').map(s => s.trim()).filter(Boolean) : ['สกินทั่วไป'];
      const features = featuresText ? featuresText.split(',').map(f => f.trim()).filter(Boolean) : ['รับประกันไอดีสะอาด'];

      // Assign dynamic rank badge styling classes based on game and rank
      let rankClass = 'from-zinc-500 to-zinc-700 text-white';
      const rLower = rank.toLowerCase();
      if (rLower.includes('radiant') || rLower.includes('conqueror') || rLower.includes('challenger')) {
        rankClass = 'from-brand-yellow to-brand-orange text-black font-bold';
      } else if (rLower.includes('ascendant') || rLower.includes('master') || rLower.includes('diamond')) {
        rankClass = 'from-brand-violet to-brand-pink text-white';
      } else if (rLower.includes('emerald') || rLower.includes('platinum')) {
        rankClass = 'from-emerald-400 to-teal-700 text-white';
      } else if (rLower.includes('gold')) {
        rankClass = 'from-brand-yellow to-amber-700 text-white';
      }

      // Map games to default cover images
      let image = '/valorant_cover.png';
      if (game === 'PUBG') image = '/pubg_cover.png';
      if (game === 'LOL') image = '/lol_cover.png';

      const newListing: Product = {
        id: `${game.toLowerCase()}-${Date.now()}`,
        game,
        title,
        price: Number(price),
        originalPrice: originalPrice ? Number(originalPrice) : Math.round(Number(price) * 1.3),
        rank,
        rankClass,
        level: Number(level),
        skinsCount: Number(skinsCount),
        skins,
        features,
        image,
        ownerName,
        verified: false, // New self-listings are not auto-verified by shop
        changeName: true,
        region,
        description: description || `บัญชีเกม ${game} ของคุณ ${ownerName} ประกาศขายในราคาคุ้มค่า มีไอเทมหลากหลายพร้อมลุย`,
        emailLinked: false,
        createdAt: new Date().toISOString()
      };

      onAddListing(newListing);
      alert('ลงขายรหัสสำเร็จ! รหัสของคุณจะแสดงผลบนร้านค้าทันที');
      
      // Reset form fields
      setTitle('');
      setPrice('');
      setOriginalPrice('');
      setRank('');
      setLevel('');
      setSkinsCount('');
      setSkinsText('');
      setFeaturesText('');
      setRegion('');
      setDescription('');
      setOwnerName('');
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      {/* Backdrop closer */}
      <div className="absolute inset-0 cursor-default" onClick={!isSubmitting ? onClose : undefined} />

      {/* Modal card */}
      <div className="relative w-full max-w-2xl rounded-3xl border border-white/5 bg-zinc-950 text-white overflow-hidden shadow-2xl transition-all duration-300 z-10 max-h-[90vh] flex flex-col">
        {/* Close Button */}
        {!isSubmitting && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 border border-white/10 text-zinc-400 hover:text-white transition hover:bg-zinc-900 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}

        {/* Scrollable Container */}
        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 p-6 md:p-8 space-y-6 custom-scrollbar">
          
          {/* Header Title */}
          <div>
            <h2 className="text-2xl font-black tracking-wide uppercase bg-gradient-to-r from-brand-violet to-brand-pink bg-clip-text text-transparent">
              ลงประกาศขายรหัสของคุณ
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              กรอกข้อมูลเพื่อฝากขายรหัสของท่านในร้านค้าของเรา ฟรีค่าธรรมเนียมการลงทะเบียน
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Game selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider" htmlFor="game-select">เกม <span className="text-brand-pink">*</span></label>
              <select
                id="game-select"
                value={game}
                onChange={(e) => setGame(e.target.value as 'PUBG' | 'VALORANT' | 'LOL')}
                className="w-full rounded-xl border border-white/5 bg-zinc-900 px-4 py-3 text-sm text-white outline-none focus:border-brand-violet transition"
              >
                <option value="VALORANT">VALORANT</option>
                <option value="PUBG">PUBG BATTLEGROUNDS</option>
                <option value="LOL">LEAGUE OF LEGENDS</option>
              </select>
            </div>

            {/* Seller Name */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider" htmlFor="seller-name">ชื่อผู้ขาย / นามปากกา <span className="text-brand-pink">*</span></label>
              <input
                id="seller-name"
                type="text"
                placeholder="เช่น ViperMaster"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-zinc-900 px-4 py-3 text-sm text-white outline-none focus:border-brand-violet transition"
                required
              />
            </div>

            {/* Title */}
            <div className="sm:col-span-2 space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider" htmlFor="account-title">หัวข้อประกาศขาย <span className="text-brand-pink">*</span></label>
              <input
                id="account-title"
                type="text"
                placeholder="เช่น VALORANT Rank Diamond III มีสกิน Vandal ลายหายากเลเวลตัน"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-zinc-900 px-4 py-3 text-sm text-white outline-none focus:border-brand-violet transition"
                required
              />
            </div>

            {/* Selling Price */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider" htmlFor="sell-price">ราคาขาย (บาท) <span className="text-brand-pink">*</span></label>
              <input
                id="sell-price"
                type="number"
                placeholder="เช่น 1500"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-zinc-900 px-4 py-3 text-sm text-white outline-none focus:border-brand-violet transition"
                min="1"
                required
              />
            </div>

            {/* Original Price */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider" htmlFor="orig-price">ราคาประเมิน/ราคาเดิม (บาท)</label>
              <input
                id="orig-price"
                type="number"
                placeholder="เช่น 2000 (ใส่เพื่อให้เห็นป้ายลดราคา)"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-zinc-900 px-4 py-3 text-sm text-white outline-none focus:border-brand-violet transition"
                min="1"
              />
            </div>

            {/* Rank */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider" htmlFor="rank-input">แรงก์ปัจจุบัน <span className="text-brand-pink">*</span></label>
              <input
                id="rank-input"
                type="text"
                placeholder="เช่น Diamond I, Ace, Gold 4"
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-zinc-900 px-4 py-3 text-sm text-white outline-none focus:border-brand-violet transition"
                required
              />
            </div>

            {/* Account Level */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider" htmlFor="level-input">เลเวลบัญชี <span className="text-brand-pink">*</span></label>
              <input
                id="level-input"
                type="number"
                placeholder="เช่น 120"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-zinc-900 px-4 py-3 text-sm text-white outline-none focus:border-brand-violet transition"
                min="1"
                required
              />
            </div>

            {/* Skins count */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider" htmlFor="skins-count">จำนวนสกินทั้งหมด <span className="text-brand-pink">*</span></label>
              <input
                id="skins-count"
                type="number"
                placeholder="เช่น 45"
                value={skinsCount}
                onChange={(e) => setSkinsCount(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-zinc-900 px-4 py-3 text-sm text-white outline-none focus:border-brand-violet transition"
                min="0"
                required
              />
            </div>

            {/* Region */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider" htmlFor="region-input">เซิร์ฟเวอร์ / ภูมิภาค <span className="text-brand-pink">*</span></label>
              <input
                id="region-input"
                type="text"
                placeholder="เช่น AP (Asia Pacific), TH, Global"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-zinc-900 px-4 py-3 text-sm text-white outline-none focus:border-brand-violet transition"
                required
              />
            </div>

            {/* Skins text list */}
            <div className="sm:col-span-2 space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider" htmlFor="skins-list">รายชื่อสกินเด่น (คั่นด้วยเครื่องหมายจุลภาค ,)</label>
              <textarea
                id="skins-list"
                placeholder="เช่น Prime Vandal, RGX Vandal, Spectrum Phantom"
                value={skinsText}
                onChange={(e) => setSkinsText(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none focus:border-brand-violet transition h-20 resize-none"
              />
            </div>

            {/* Features text list */}
            <div className="sm:col-span-2 space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider" htmlFor="features-list">จุดเด่นเพิ่มเติม (คั่นด้วยเครื่องหมายจุลภาค ,)</label>
              <textarea
                id="features-list"
                placeholder="เช่น เปลี่ยนเมลได้ทันที, ปลดแชมป์ทุกตัว, มีแผ่นรองหลังขาย"
                value={featuresText}
                onChange={(e) => setFeaturesText(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none focus:border-brand-violet transition h-20 resize-none"
              />
            </div>

            {/* Description */}
            <div className="sm:col-span-2 space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider" htmlFor="desc-input">คำอธิบายเพิ่มเติม</label>
              <textarea
                id="desc-input"
                placeholder="บรรยายรายละเอียดบัญชีเกมของคุณ เช่น ประวัติการแข่งขัน, สกินปืนที่ยังเก็บเลเวลไม่ครบ"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none focus:border-brand-violet transition h-24 resize-none"
              />
            </div>
          </div>

          {/* Action button */}
          <div className="border-t border-white/5 pt-6 flex gap-3 justify-end">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="rounded-xl bg-white/5 border border-white/10 px-6 py-3 text-sm font-bold text-zinc-400 hover:text-white transition disabled:opacity-50 cursor-pointer"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 rounded-xl bg-brand-violet px-8 py-3 text-sm font-bold text-white hover:brightness-110 transition disabled:opacity-75 cursor-pointer shadow-lg shadow-brand-violet/20"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  กำลังลงประกาศ...
                </>
              ) : (
                'ลงประกาศฝากขาย'
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
