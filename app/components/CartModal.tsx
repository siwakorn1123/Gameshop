'use client';

import React, { useState } from 'react';
import { Product } from '../data/mockProducts';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: Product[];
  onRemoveFromCart: (id: string) => void;
  onClearCart: () => void;
  onPurchaseSuccess: (productIds: string[]) => void;
}

type CheckoutStep = 'CART' | 'BILLING' | 'PAYMENT' | 'SUCCESS';

export default function CartModal({ isOpen, onClose, cartItems, onRemoveFromCart, onClearCart, onPurchaseSuccess }: CartModalProps) {
  const [step, setStep] = useState<CheckoutStep>('CART');
  const [email, setEmail] = useState('');
  const [discord, setDiscord] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'PROMPTPAY' | 'TRUEWALLET' | 'CREDIT_CARD'>('PROMPTPAY');
  const [isProcessing, setIsProcessing] = useState(false);
  const [generatedCredentials, setGeneratedCredentials] = useState<{ username: string; pass: string; backupCode: string }[]>([]);

  if (!isOpen) return null;

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  const formatPrice = (amount: number) => {
    return amount.toLocaleString('th-TH');
  };

  const handleNextStep = () => {
    if (step === 'CART') {
      setStep('BILLING');
    } else if (step === 'BILLING') {
      if (!email) {
        alert('กรุณากรอกอีเมลสำหรับรับข้อมูลรหัส');
        return;
      }
      setStep('PAYMENT');
    }
  };

  const handleCheckout = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      
      // Generate mock gaming credentials for purchased accounts
      const creds = cartItems.map(item => ({
        username: `${item.game.toLowerCase()}_user_${Math.floor(1000 + Math.random() * 9000)}`,
        pass: Math.random().toString(36).slice(-8) + 'A1!',
        backupCode: Math.floor(100000 + Math.random() * 900000).toString()
      }));
      setGeneratedCredentials(creds);
      
      onPurchaseSuccess(cartItems.map(item => item.id));
      setStep('SUCCESS');
    }, 2500);
  };

  const resetCartFlow = () => {
    onClearCart();
    setStep('CART');
    setEmail('');
    setDiscord('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm">
      {/* Backdrop closer */}
      <div className="absolute inset-0 cursor-default" onClick={step !== 'SUCCESS' ? onClose : undefined} />

      {/* Cart Content Sidebar */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/5 bg-zinc-950 p-6 text-white shadow-2xl animate-slide-left">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-white/5">
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-brand-violet">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h2 className="text-lg font-black tracking-wider uppercase">
              {step === 'CART' && 'ตะกร้าสินค้า'}
              {step === 'BILLING' && 'ข้อมูลจัดส่ง'}
              {step === 'PAYMENT' && 'ชำระเงิน'}
              {step === 'SUCCESS' && 'สั่งซื้อสำเร็จ!'}
            </h2>
          </div>
          {step !== 'SUCCESS' && (
            <button 
              onClick={onClose} 
              className="text-zinc-500 hover:text-white cursor-pointer transition p-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* STEP 1: CART LIST */}
        {step === 'CART' && (
          <div className="flex flex-1 flex-col overflow-hidden">
            {cartItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center text-center space-y-4">
                <div className="rounded-full bg-zinc-900 border border-white/5 p-4 text-zinc-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div className="text-sm font-semibold text-zinc-400">ยังไม่มีสินค้าในตะกร้า</div>
                <button
                  onClick={onClose}
                  className="rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/10 cursor-pointer"
                >
                  กลับไปเลือกสินค้า
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto py-4 space-y-3 custom-scrollbar">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4 rounded-2xl bg-zinc-900/40 border border-white/5 p-3.5 items-center">
                      {/* Thumbnail */}
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image} alt={item.game} className="h-full w-full object-cover" />
                      </div>
                      
                      {/* Detail */}
                      <div className="flex-1 min-w-0">
                        <span className="inline-block rounded bg-brand-violet/10 border border-brand-violet/20 px-1.5 py-0.5 text-[9px] font-black text-brand-violet uppercase tracking-wide">
                          {item.game}
                        </span>
                        <h4 className="truncate text-sm font-semibold text-white mt-1">{item.title}</h4>
                        <div className="text-sm font-black text-white mt-1">฿{formatPrice(item.price)}</div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => onRemoveFromCart(item.id)}
                        className="text-zinc-500 hover:text-brand-pink cursor-pointer transition p-1"
                        title="ลบออกจากตะกร้า"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>

                {/* Footer Cart Summary */}
                <div className="border-t border-white/5 pt-4 space-y-4">
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-zinc-400">ราคารวมทังหมด ({cartItems.length} ชิ้น)</span>
                    <span className="text-2xl font-black text-white">฿{formatPrice(totalPrice)}</span>
                  </div>
                  <button
                    onClick={handleNextStep}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-brand-violet px-4 py-3 text-sm font-bold text-white shadow-lg shadow-brand-violet/25 transition hover:brightness-110 active:scale-98 cursor-pointer"
                  >
                    ไปขั้นตอนชำระเงิน
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* STEP 2: BILLING FORM */}
        {step === 'BILLING' && (
          <div className="flex flex-1 flex-col justify-between py-4">
            <div className="space-y-6">
              <div className="text-xs text-zinc-400">กรุณากรอกข้อมูลของคุณให้ถูกต้องเพื่อความมั่นใจในการจัดส่งบัญชีและคุ้มครองความปลอดภัย</div>
              
              {/* Form Input Email */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-400" htmlFor="email-input">
                  อีเมลของคุณ <span className="text-brand-pink">*</span>
                </label>
                <input
                  id="email-input"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/5 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none focus:border-brand-violet transition"
                  required
                />
              </div>

              {/* Form Input Discord */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-400" htmlFor="discord-input">
                  Discord Tag (ถ้ามี)
                </label>
                <input
                  id="discord-input"
                  type="text"
                  placeholder="Username#0000 หรือ username"
                  value={discord}
                  onChange={(e) => setDiscord(e.target.value)}
                  className="w-full rounded-xl border border-white/5 bg-zinc-900 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none focus:border-brand-violet transition"
                />
              </div>

              {/* Security info */}
              <div className="rounded-xl bg-brand-violet/5 border border-brand-violet/10 p-4 text-xs text-brand-violet leading-relaxed">
                🛡️ ข้อมูลของคุณจะถูกใช้เฉพาะสำหรับการยืนยันคำสั่งซื้อและการรับประกันหลังการขายเท่านั้น ระบบจะไม่มีการส่งสแปมใดๆ
              </div>
            </div>

            {/* Back / Next buttons */}
            <div className="border-t border-white/5 pt-4 flex gap-3">
              <button
                onClick={() => setStep('CART')}
                className="flex-1 rounded-xl bg-white/5 border border-white/10 py-3 text-sm font-bold text-zinc-400 hover:text-white transition cursor-pointer"
              >
                ย้อนกลับ
              </button>
              <button
                onClick={handleNextStep}
                className="flex-1 rounded-xl bg-brand-violet py-3 text-sm font-bold text-white hover:brightness-110 transition cursor-pointer"
              >
                ดำเนินการต่อ
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: PAYMENT METHOD */}
        {step === 'PAYMENT' && (
          <div className="flex flex-1 flex-col justify-between py-4 overflow-hidden">
            <div className="space-y-6 flex-1 overflow-y-auto pr-1 custom-scrollbar">
              <div className="text-xs text-zinc-400">เลือกช่องทางการชำระเงินที่คุณต้องการ</div>
              
              {/* Selector buttons */}
              <div className="space-y-3">
                <button
                  onClick={() => setPaymentMethod('PROMPTPAY')}
                  className={`w-full flex items-center justify-between rounded-xl border p-4 text-left transition cursor-pointer ${
                    paymentMethod === 'PROMPTPAY' ? 'border-brand-yellow bg-brand-yellow/5 text-brand-yellow' : 'border-white/5 bg-zinc-900/40 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-lg bg-brand-yellow/10 px-2 py-1 text-xs font-black text-brand-yellow">PP</span>
                    <span className="text-sm font-bold">PromptPay (พร้อมเพย์ QR)</span>
                  </div>
                  <span className="text-xs text-zinc-500">ฟรีค่าธรรมเนียม</span>
                </button>

                <button
                  onClick={() => setPaymentMethod('TRUEWALLET')}
                  className={`w-full flex items-center justify-between rounded-xl border p-4 text-left transition cursor-pointer ${
                    paymentMethod === 'TRUEWALLET' ? 'border-brand-orange bg-brand-orange/5 text-brand-orange' : 'border-white/5 bg-zinc-900/40 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-lg bg-brand-orange/10 px-2 py-1 text-xs font-black text-brand-orange">TW</span>
                    <span className="text-sm font-bold">TrueMoney Wallet</span>
                  </div>
                  <span className="text-xs text-zinc-500">ฟรีค่าธรรมเนียม</span>
                </button>

                <button
                  onClick={() => setPaymentMethod('CREDIT_CARD')}
                  className={`w-full flex items-center justify-between rounded-xl border p-4 text-left transition cursor-pointer ${
                    paymentMethod === 'CREDIT_CARD' ? 'border-brand-pink bg-brand-pink/5 text-brand-pink' : 'border-white/5 bg-zinc-900/40 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-lg bg-brand-pink/10 px-2 py-1 text-xs font-black text-brand-pink">CC</span>
                    <span className="text-sm font-bold">บัตรเครดิต / เดบิต</span>
                  </div>
                  <span className="text-xs text-zinc-500">+3.2% ค่าธรรมเนียม</span>
                </button>
              </div>

              {/* Show simulated payment detail based on chosen method */}
              <div className="rounded-2xl border border-white/5 bg-zinc-900/20 p-5 text-center flex flex-col items-center">
                {paymentMethod === 'PROMPTPAY' && (
                  <div className="space-y-4 w-full">
                    <div className="text-xs text-zinc-400">สแกน QR Code เพื่อชำระเงิน</div>
                    {/* Simulated PromptPay QR */}
                    <div className="mx-auto flex h-40 w-40 items-center justify-center bg-white rounded-xl p-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=promptpay-simulated-transfer"
                        alt="Simulated PromptPay QR Code"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="text-sm font-semibold text-zinc-300">
                      ชื่อบัญชี: VALKYRIE STORE CO., LTD
                    </div>
                    <div className="text-xs text-zinc-500">
                      ยอดชำระที่ถูกต้อง: <strong className="text-brand-yellow font-black">฿{formatPrice(totalPrice)}</strong>
                    </div>
                  </div>
                )}

                {paymentMethod === 'TRUEWALLET' && (
                  <div className="space-y-4 w-full text-left">
                    <div className="text-xs text-zinc-400 text-center">โอนผ่าน TrueMoney Wallet</div>
                    <div className="rounded-xl bg-zinc-900 p-4 space-y-2.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-500">เบอร์วอลเล็ตปลายทาง</span>
                        <span className="font-bold text-white">089-123-4567</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-zinc-500">ชื่อผู้รับ</span>
                        <span className="font-bold text-white">น.ส. สมจิตต์ เกียรติทวี</span>
                      </div>
                    </div>
                    <div className="text-xs text-center text-brand-pink font-bold">
                      *กรุณาบันทึกสลิปหลังโอนสำเร็จ และกดปุ่ม ยืนยันการชำระเงิน ด้านล่าง
                    </div>
                  </div>
                )}

                {paymentMethod === 'CREDIT_CARD' && (
                  <div className="space-y-3 w-full text-left">
                    <div className="text-xs text-zinc-400 text-center">กรอกข้อมูลบัตรเพื่อชำระเงินจำลอง</div>
                    <div className="space-y-2">
                      <input
                        type="text"
                        placeholder="หมายเลขบัตร 16 หลัก"
                        className="w-full rounded-lg border border-white/5 bg-zinc-900 px-3 py-2 text-xs text-white outline-none"
                        defaultValue="4123 4567 8901 2345"
                        disabled
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="ด/ป (MM/YY)"
                          className="rounded-lg border border-white/5 bg-zinc-900 px-3 py-2 text-xs text-white outline-none"
                          defaultValue="12/28"
                          disabled
                        />
                        <input
                          type="password"
                          placeholder="CVV"
                          className="rounded-lg border border-white/5 bg-zinc-900 px-3 py-2 text-xs text-white outline-none"
                          defaultValue="123"
                          disabled
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="border-t border-white/5 pt-4 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-400">ยอดสุทธิที่ต้องชำระ:</span>
                <span className="text-lg font-black text-white">
                  ฿{formatPrice(paymentMethod === 'CREDIT_CARD' ? Math.round(totalPrice * 1.032) : totalPrice)}
                </span>
              </div>
              
              <div className="flex gap-3">
                <button
                  disabled={isProcessing}
                  onClick={() => setStep('BILLING')}
                  className="flex-1 rounded-xl bg-white/5 border border-white/10 py-3 text-sm font-bold text-zinc-400 hover:text-white transition disabled:opacity-50 cursor-pointer"
                >
                  ย้อนกลับ
                </button>
                <button
                  onClick={handleCheckout}
                  disabled={isProcessing}
                  className="flex-2 flex items-center justify-center gap-2 rounded-xl bg-brand-pink py-3 text-sm font-bold text-white hover:brightness-110 transition disabled:opacity-75 cursor-pointer shadow-lg shadow-brand-pink/20"
                >
                  {isProcessing ? (
                    <>
                      {/* Spinner */}
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      กำลังยืนยัน...
                    </>
                  ) : (
                    'ยืนยันการชำระเงิน'
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: SUCCESS */}
        {step === 'SUCCESS' && (
          <div className="flex flex-1 flex-col justify-between py-4 overflow-hidden">
            <div className="space-y-6 flex-1 overflow-y-auto pr-1 custom-scrollbar text-center">
              
              {/* Success Badge */}
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-yellow/10 border border-brand-yellow/30 text-brand-yellow shadow-[0_0_20px_rgba(249,228,0,0.25)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <div>
                <h3 className="text-xl font-black text-white">ชำระเงินสำเร็จแล้ว!</h3>
                <p className="text-xs text-zinc-400 mt-1">ใบเสร็จและข้อมูลไอดีส่งไปยังอีเมล <strong className="text-zinc-200">{email}</strong> แล้ว</p>
              </div>

              {/* Display Account Login credentials */}
              <div className="space-y-4 text-left">
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">ข้อมูลรหัสผ่านบัญชีเกม (กรุณาบันทึกเก็บไว้)</div>
                
                {cartItems.map((item, index) => {
                  const creds = generatedCredentials[index] || { username: 'default_user', pass: 'pass123', backupCode: '999999' };
                  return (
                    <div key={item.id} className="rounded-xl border border-white/5 bg-zinc-900/60 p-4 space-y-3">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="text-xs font-black text-brand-violet">{item.game}</span>
                        <span className="text-[10px] text-zinc-500 font-mono">ID: {item.id}</span>
                      </div>
                      
                      <div className="space-y-1.5 font-mono text-xs">
                        <div className="flex justify-between">
                          <span className="text-zinc-500">Username:</span>
                          <span className="text-white font-bold select-all">{creds.username}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-500">Password:</span>
                          <span className="text-brand-yellow font-bold select-all">{creds.pass}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-500">Backup Code:</span>
                          <span className="text-white font-bold select-all">{creds.backupCode}</span>
                        </div>
                      </div>

                      <div className="text-[10px] text-zinc-500 leading-normal">
                        * ระบบได้เปลี่ยนข้อมูลเชื่อมต่อกับอีเมลของคุณ ({email}) เรียบร้อยแล้ว กรุณาเปิดเกมและล็อกอินโดยทันที
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Notice */}
              <div className="rounded-xl bg-brand-yellow/5 border border-brand-yellow/10 p-3.5 text-left text-[11px] text-brand-yellow leading-relaxed">
                ⚠️ หากพบปัญหาในการเข้าใช้งาน กรุณาติดต่อฝ่ายสนับสนุนภายใน 24 ชั่วโมง พร้อมแนบเลขออเดอร์ของคุณ
              </div>

            </div>

            {/* Done button */}
            <div className="border-t border-white/5 pt-4">
              <button
                onClick={resetCartFlow}
                className="w-full rounded-xl bg-brand-violet py-3.5 text-sm font-bold text-white hover:brightness-110 transition cursor-pointer shadow-lg shadow-brand-violet/20"
              >
                เสร็จสิ้น / กลับหน้าหลัก
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
