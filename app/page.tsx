'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartModal from './components/CartModal';
import SellAccountModal from './components/SellAccountModal';
import Footer from './components/Footer';
import { mockProducts, Product } from './data/mockProducts';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Cart & Modal States
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSellOpen, setIsSellOpen] = useState(false);

  // Initialize products and load from localStorage if exists
  useEffect(() => {
    const savedProducts = localStorage.getItem('valkyrie_shop_products');
    if (savedProducts) {
      try {
        setProducts(JSON.parse(savedProducts));
      } catch (e) {
        setProducts(mockProducts);
      }
    } else {
      setProducts(mockProducts);
    }

    const savedCart = localStorage.getItem('valkyrie_shop_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        setCartItems([]);
      }
    }
  }, []);

  // Sync products state to localStorage
  const saveProductsToStorage = (updatedProducts: Product[]) => {
    setProducts(updatedProducts);
    localStorage.setItem('valkyrie_shop_products', JSON.stringify(updatedProducts));
  };

  // Sync cart state to localStorage
  const saveCartToStorage = (updatedCart: Product[]) => {
    setCartItems(updatedCart);
    localStorage.setItem('valkyrie_shop_cart', JSON.stringify(updatedCart));
  };

  // Cart operations
  const handleAddToCart = (product: Product) => {
    if (product.sold) return;
    
    // Check if product is already in cart
    if (cartItems.some((item) => item.id === product.id)) {
      setIsCartOpen(true);
      return;
    }

    const newCart = [...cartItems, product];
    saveCartToStorage(newCart);
    setIsCartOpen(true); // Open cart sidebar as feedback
  };

  const handleRemoveFromCart = (id: string) => {
    const newCart = cartItems.filter((item) => item.id !== id);
    saveCartToStorage(newCart);
  };

  const handleClearCart = () => {
    saveCartToStorage([]);
  };

  // Handle successful purchase
  const handlePurchaseSuccess = (purchasedIds: string[]) => {
    const updatedProducts = products.map((prod) => {
      if (purchasedIds.includes(prod.id)) {
        return { ...prod, sold: true };
      }
      return prod;
    });
    saveProductsToStorage(updatedProducts);
  };

  // Add new self-listed account
  const handleAddListing = (newProduct: Product) => {
    const updatedProducts = [newProduct, ...products];
    saveProductsToStorage(updatedProducts);
  };

  // Extract featured and new arrivals (verified or first 6 products)
  const featuredProducts = products.filter(p => !p.sold).slice(0, 6);

  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* Navbar */}
      <Navbar 
        cartCount={cartItems.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSell={() => setIsSellOpen(true)}
      />

      {/* Hero Section */}
      <Hero 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Recommended & New Arrivals Showcase */}
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-12 flex-1 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-3">
            <h2 className="text-3xl font-black text-white uppercase tracking-wider">
              🔥 รหัสเข้าใหม่และแนะนำ
            </h2>
            <div className="h-1.5 w-16 bg-gradient-to-r from-brand-violet to-brand-pink rounded-full" />
            <p className="text-xs text-zinc-400">
              คัดสรรรหัสเกมคุณภาพเยี่ยม ราคาคุ้มค่า ปลอดภัย ตรวจสอบโดยร้านค้า Valkyrie
            </p>
          </div>
          <Link
            href="/catalog"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-violet to-brand-pink px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-violet/20 hover:brightness-110 active:scale-95 transition cursor-pointer"
          >
            ดูรหัสทั้งหมด ({products.length})
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Product Cards Grid */}
        {featuredProducts.length === 0 ? (
          <div className="rounded-3xl border border-white/5 bg-zinc-950/40 p-16 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-zinc-900 border border-white/5 text-zinc-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-zinc-300">ยังไม่มีสินค้าแนะนำในขณะนี้</h3>
            <p className="text-xs text-zinc-500">
              กรุณาแวะกลับมาดูใหม่ในภายหลัง หรือเข้าไปดูรายการรหัสทั้งหมดที่หน้าแคตตาล็อก
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard 
                key={product.id}
                product={product}
                onViewDetails={setSelectedProduct}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}

        {/* CTA section at bottom of catalog */}
        <div className="rounded-3xl border border-brand-violet/10 bg-gradient-to-br from-brand-violet/5 to-brand-pink/5 p-8 md:p-12 text-center max-w-4xl mx-auto space-y-6 shadow-[inset_0_0_30px_rgba(124,0,254,0.05)] border-dashed">
          <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-wider">
            ต้องการลงขายไอดีเกมของคุณเองหรือไม่?
          </h3>
          <p className="text-xs text-zinc-400 max-w-lg mx-auto leading-relaxed">
            มาร่วมเป็นผู้ขายกับเรา! ฝากขายรหัส PUBG, VALORANT, LOL ได้ง่ายๆ ผ่านระบบอัตโนมัติ ฟรีค่าลงทะเบียน รับประกันความปลอดภัย และไม่มีค่าธรรมเนียมแอบแฝง
          </p>
          <button
            onClick={() => setIsSellOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-black px-6 py-3 text-sm font-black transition hover:bg-zinc-200 active:scale-95 cursor-pointer shadow-xl shadow-black/30"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            เริ่มลงประกาศฝากขายฟรี
          </button>
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Account Detail Modal */}
      <ProductDetailModal 
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Shopping Cart Drawer Modal */}
      <CartModal 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onPurchaseSuccess={handlePurchaseSuccess}
      />

      {/* Sell Account Modal */}
      <SellAccountModal 
        isOpen={isSellOpen}
        onClose={() => setIsSellOpen(false)}
        onAddListing={handleAddListing}
      />
    </div>
  );
}
