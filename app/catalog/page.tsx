'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import GameSelector from '../components/GameSelector';
import ProductCard from '../components/ProductCard';
import ProductDetailModal from '../components/ProductDetailModal';
import CartModal from '../components/CartModal';
import SellAccountModal from '../components/SellAccountModal';
import Footer from '../components/Footer';
import { mockProducts, Product } from '../data/mockProducts';

function CatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Get initial search query from URL params
  const initialSearch = searchParams.get('search') || '';

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedGame, setSelectedGame] = useState<'ALL' | 'PUBG' | 'VALORANT' | 'LOL'>('ALL');
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart & Modal States
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSellOpen, setIsSellOpen] = useState(false);

  // Sync search state when URL param changes
  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '');
  }, [searchParams]);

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

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (searchQuery.trim()) {
      params.set('search', searchQuery.trim());
    } else {
      params.delete('search');
    }
    router.replace(`/catalog?${params.toString()}`);
  };

  // Filter products based on active filters
  const filteredProducts = products.filter((prod) => {
    // Game filter
    const matchesGame = selectedGame === 'ALL' || prod.game === selectedGame;

    // Search query filter (checks title, description, skins, features, rank)
    const query = searchQuery.toLowerCase().trim();
    if (!query) return matchesGame;

    const matchesQuery = 
      prod.title.toLowerCase().includes(query) ||
      prod.description.toLowerCase().includes(query) ||
      prod.rank.toLowerCase().includes(query) ||
      prod.skins.some(skin => skin.toLowerCase().includes(query)) ||
      prod.features.some(feature => feature.toLowerCase().includes(query));

    return matchesGame && matchesQuery;
  });

  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* Navbar */}
      <Navbar 
        cartCount={cartItems.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSell={() => setIsSellOpen(true)}
      />

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10 flex-1 w-full">
        
        {/* Breadcrumb / Page Title */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
            <Link href="/" className="hover:text-white transition">หน้าแรก</Link>
            <span>/</span>
            <span className="text-zinc-300">รหัสเกมทั้งหมด</span>
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-black text-white uppercase tracking-wider">
              🛒 รหัสเกมที่วางจำหน่ายทั้งหมด ({filteredProducts.length})
            </h1>
            <div className="h-1.5 w-16 bg-gradient-to-r from-brand-violet to-brand-pink rounded-full" />
          </div>
        </div>

        {/* Detailed Filter controls - Search bar inside Catalog */}
        <div className="rounded-2xl border border-white/5 bg-zinc-900/30 p-5 md:p-6 space-y-4 shadow-xl">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center rounded-xl border border-white/5 bg-zinc-950 p-1.5 focus-within:border-brand-violet/50 focus-within:ring-2 focus-within:ring-brand-violet/10 transition">
            <div className="flex pl-3 text-zinc-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="พิมพ์ชื่อปืน สกินย่อย หรือแรงก์ที่กำลังตามหา..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent px-4 py-2 text-white placeholder-zinc-600 outline-none text-xs sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  router.replace('/catalog');
                }}
                className="text-zinc-500 hover:text-white mr-2 text-xs p-1"
              >
                ล้างคำค้น
              </button>
            )}
            <button
              type="submit"
              className="flex items-center justify-center rounded-lg bg-brand-violet px-5 py-2 text-xs font-bold text-white transition hover:brightness-110 active:scale-95 cursor-pointer"
            >
              ค้นหา
            </button>
          </form>

          {/* Game category tabs */}
          <GameSelector 
            selectedGame={selectedGame}
            setSelectedGame={setSelectedGame}
          />
        </div>

        {/* Catalog Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-white/5 bg-zinc-950/40 p-16 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-zinc-900 border border-white/5 text-zinc-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-zinc-300">ไม่พบคลังรหัสที่ระบุ</h3>
            <p className="text-xs text-zinc-500 max-w-xs mx-auto leading-relaxed">
              ขออภัยครับ ค้นหาไม่พบผลลัพธ์ ลองล้างตัวกรองหรือใช้คีย์เวิร์ดกว้างๆ เช่น &quot;Vandal&quot; หรือ &quot;Glacier&quot;
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id}
                product={product}
                onViewDetails={setSelectedProduct}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}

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

function CatalogPlaceholder() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
      <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-brand-violet border-r-2 border-brand-pink" />
      <span className="mt-4 text-xs font-semibold text-zinc-400">กำลังโหลดรายการรหัสเกมทั้งหมด...</span>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<CatalogPlaceholder />}>
      <CatalogContent />
    </Suspense>
  );
}
