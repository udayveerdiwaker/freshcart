import React, { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { CategoryChips } from './components/CategoryChips';
import { BannerCarousel } from './components/BannerCarousel';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { AndroidSetupModal } from './components/AndroidSetupModal';
import { BottomNav } from './components/BottomNav';
import { ExploreView } from './components/ExploreView';
import { DealsView } from './components/DealsView';
import { OrdersView } from './components/OrdersView';
import { ProfileView } from './components/ProfileView';
import { AdminView } from './components/AdminView';

import { PRODUCTS, CATEGORIES, ADDRESSES } from './data/mockData';
import { Product, Category, CartItem, Order, NavTab, UserAddress } from './types';
import { ArrowRight, Wifi } from 'lucide-react';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedOrderTracking, setSelectedOrderTracking] = useState<Order | null>(null);
  const [isAndroidGuideOpen, setIsAndroidGuideOpen] = useState(false);
  const [isFramedView, setIsFramedView] = useState(false);

  // Admin Mode Toggle State (Default false for normal users)
  const [isAdminMode, setIsAdminMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('freshcart_admin_mode') === 'true';
    } catch {
      return false;
    }
  });

  const handleEnableAdmin = () => {
    setIsAdminMode(true);
    try {
      localStorage.setItem('freshcart_admin_mode', 'true');
    } catch (e) {
      console.error(e);
    }
  };

  const handleDisableAdmin = () => {
    setIsAdminMode(false);
    try {
      localStorage.setItem('freshcart_admin_mode', 'false');
    } catch (e) {
      console.error(e);
    }
    if (activeTab === 'admin') {
      setActiveTab('home');
    }
  };

  const handleToggleAdminMode = () => {
    if (isAdminMode) {
      handleDisableAdmin();
    } else {
      handleEnableAdmin();
    }
  };

  // Dynamic Products & Categories & Orders state with localStorage persistence
  const [productsList, setProductsList] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('freshcart_products');
      return saved ? JSON.parse(saved) : PRODUCTS;
    } catch {
      return PRODUCTS;
    }
  });

  const [categoriesList, setCategoriesList] = useState<Category[]>(() => {
    try {
      const saved = localStorage.getItem('freshcart_categories');
      return saved ? JSON.parse(saved) : CATEGORIES;
    } catch {
      return CATEGORIES;
    }
  });

  const [activeOrders, setActiveOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('freshcart_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Persist state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('freshcart_products', JSON.stringify(productsList));
    } catch (e) {
      console.error(e);
    }
  }, [productsList]);

  useEffect(() => {
    try {
      localStorage.setItem('freshcart_categories', JSON.stringify(categoriesList));
    } catch (e) {
      console.error(e);
    }
  }, [categoriesList]);

  useEffect(() => {
    try {
      localStorage.setItem('freshcart_orders', JSON.stringify(activeOrders));
    } catch (e) {
      console.error(e);
    }
  }, [activeOrders]);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeChipFilter, setActiveChipFilter] = useState<string>('all');
  const [currentAddress, setCurrentAddress] = useState<UserAddress>(ADDRESSES[0]);

  // Cart operations
  const cartQuantities = cartItems.reduce<Record<string, number>>((acc, item) => {
    acc[item.product.id] = item.quantity;
    return acc;
  }, {});

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartPrice = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleClearCart = () => setCartItems([]);

  const handlePlaceOrder = (newOrder: Order) => {
    setActiveOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    setSelectedOrderTracking(newOrder);
  };

  const handleReorder = (items: CartItem[]) => {
    setCartItems(items);
    setIsCartOpen(true);
  };

  // ADMIN OPERATIONS
  const handleAddProduct = (newProdData: Omit<Product, 'id'>) => {
    const newId = `prod-${Date.now()}`;
    const newProd: Product = { ...newProdData, id: newId };
    setProductsList((prev) => [newProd, ...prev]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProductsList((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  const handleDeleteProduct = (productId: string) => {
    setProductsList((prev) => prev.filter((p) => p.id !== productId));
    setCartItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const handleAddCategory = (newCat: Category) => {
    setCategoriesList((prev) => [...prev, newCat]);
  };

  const handleDeleteCategory = (categoryId: string) => {
    setCategoriesList((prev) => prev.filter((c) => c.id !== categoryId));
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setActiveOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const handleResetData = () => {
    setProductsList(PRODUCTS);
    setCategoriesList(CATEGORIES);
    setActiveOrders([]);
    localStorage.removeItem('freshcart_products');
    localStorage.removeItem('freshcart_categories');
    localStorage.removeItem('freshcart_orders');
  };

  // Filter products
  const filteredProducts = productsList.filter((p) => {
    // Search filter
    if (
      searchQuery &&
      !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !p.category.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !p.description.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    // Category filter
    if (activeCategory !== 'all' && p.category !== activeCategory) {
      return false;
    }

    // Chip filter
    if (activeChipFilter === 'deals' && (!p.isDeal && !p.discountPercent)) return false;
    if (activeChipFilter === 'organic' && !p.isOrganic) return false;
    if (activeChipFilter === 'local' && !p.isLocal) return false;
    if (activeChipFilter === 'gluten-free' && !p.tags.includes('gluten-free')) return false;
    if (activeChipFilter === 'vegan' && !p.tags.includes('vegan')) return false;

    return true;
  });

  return (
    <div className="min-h-screen bg-[#eceef0] text-[#191c1e] flex flex-col items-center justify-start font-sans antialiased">
      {/* Splash Screen */}
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      {/* Main Container Wrapper */}
      <div
        className={`w-full transition-all duration-300 ${
          isFramedView
            ? 'max-w-sm sm:max-w-md my-0 sm:my-6 rounded-none sm:rounded-[40px] shadow-2xl border-0 sm:border-8 sm:border-gray-900 overflow-hidden bg-white'
            : 'max-w-3xl bg-white min-h-screen shadow-md'
        }`}
      >
        {/* Frame Top Status Bar (Only visible when framed view is on) */}
        {isFramedView && (
          <div className="bg-[#006e2f] text-white px-6 py-1.5 flex items-center justify-between text-[11px] font-bold select-none border-b border-white/10">
            <span>9:41</span>
            <div className="w-16 h-3 bg-black/30 rounded-full mx-auto" />
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3.5 h-3.5 text-emerald-200" />
              <span>5G</span>
              <div className="w-5 h-2.5 bg-white rounded-xs border border-emerald-300" />
            </div>
          </div>
        )}

        {/* Application Header */}
        <Header
          currentAddress={currentAddress}
          onSelectAddressClick={() => {
            const nextAddr = ADDRESSES.find((a) => a.id !== currentAddress.id) || ADDRESSES[0];
            setCurrentAddress(nextAddr);
          }}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenFilter={() => setActiveChipFilter(activeChipFilter === 'deals' ? 'all' : 'deals')}
          onOpenAndroidGuide={() => setIsAndroidGuideOpen(true)}
          isFramedView={isFramedView}
          onToggleFramedView={() => setIsFramedView(!isFramedView)}
          onReplaySplash={() => setShowSplash(true)}
          isAdminMode={isAdminMode}
          onToggleAdminMode={handleToggleAdminMode}
        />

        {/* Dynamic Main Body Content based on Active Tab */}
        <main className="pb-24 min-h-[70vh]">
          {activeTab === 'home' && (
            <div>
              {/* Category Filter Chips */}
              <CategoryChips
                activeFilter={activeChipFilter}
                onSelectFilter={(filter) => {
                  setActiveChipFilter(filter);
                  setActiveCategory('all');
                }}
              />

              {/* Promo Banner Carousel */}
              <BannerCarousel
                onClaimDeal={(query) => {
                  setSearchQuery(query);
                  setActiveChipFilter('deals');
                }}
              />

              {/* Category Quick Selector */}
              <div className="px-4 py-2">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                    Browse Categories
                  </h3>
                  {activeCategory !== 'all' && (
                    <button
                      onClick={() => setActiveCategory('all')}
                      className="text-[11px] text-[#006e2f] font-bold hover:underline cursor-pointer"
                    >
                      Show All
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  <button
                    onClick={() => setActiveCategory('all')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      activeCategory === 'all'
                        ? 'bg-[#006e2f] text-white shadow-xs'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    All ({productsList.length})
                  </button>

                  {categoriesList.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                        activeCategory === cat.id
                          ? 'bg-[#006e2f] text-white shadow-xs'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <span>{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Grid */}
              <div className="px-4 py-2">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-1.5">
                    <span>Fresh Organic Harvest</span>
                    <span className="text-xs font-bold text-[#006e2f] bg-green-50 px-2 py-0.5 rounded-full">
                      {filteredProducts.length} items
                    </span>
                  </h3>
                </div>

                {filteredProducts.length === 0 ? (
                  <div className="py-12 text-center bg-gray-50 rounded-2xl border border-gray-100 p-6">
                    <p className="text-sm font-bold text-gray-700">No produce matched your search</p>
                    <p className="text-xs text-gray-400 mt-1">Try resetting filters or searching for "avocado", "milk", or "bread".</p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCategory('all');
                        setActiveChipFilter('all');
                      }}
                      className="mt-3 px-4 py-2 bg-[#006e2f] text-white rounded-xl text-xs font-bold cursor-pointer"
                    >
                      Reset All Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        quantity={cartQuantities[product.id] || 0}
                        onAddToCart={handleAddToCart}
                        onUpdateQuantity={handleUpdateQuantity}
                        onOpenDetail={setSelectedProduct}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'explore' && (
            <ExploreView
              categories={categoriesList}
              onSelectCategory={(catId) => {
                setActiveCategory(catId);
                setActiveTab('home');
              }}
            />
          )}

          {activeTab === 'deals' && (
            <DealsView
              products={productsList}
              cartQuantities={cartQuantities}
              onAddToCart={handleAddToCart}
              onUpdateQuantity={handleUpdateQuantity}
              onOpenDetail={setSelectedProduct}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersView
              orders={activeOrders}
              onOpenOrderTracking={setSelectedOrderTracking}
              onReorder={handleReorder}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              currentAddress={currentAddress}
              onOpenAndroidGuide={() => setIsAndroidGuideOpen(true)}
              onReplaySplash={() => setShowSplash(true)}
              onOpenAdmin={() => {
                handleEnableAdmin();
                setActiveTab('admin');
              }}
              isAdminMode={isAdminMode}
              onToggleAdminMode={handleToggleAdminMode}
              onEnableAdmin={handleEnableAdmin}
              onDisableAdmin={handleDisableAdmin}
            />
          )}

          {activeTab === 'admin' && isAdminMode && (
            <AdminView
              products={productsList}
              categories={categoriesList}
              orders={activeOrders}
              onAddProduct={handleAddProduct}
              onUpdateProduct={handleUpdateProduct}
              onDeleteProduct={handleDeleteProduct}
              onAddCategory={handleAddCategory}
              onDeleteCategory={handleDeleteCategory}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onResetData={handleResetData}
              onViewStorefront={() => setActiveTab('home')}
            />
          )}

          {activeTab === 'admin' && !isAdminMode && (
            <ProfileView
              currentAddress={currentAddress}
              onOpenAndroidGuide={() => setIsAndroidGuideOpen(true)}
              onReplaySplash={() => setShowSplash(true)}
              onOpenAdmin={() => {
                handleEnableAdmin();
                setActiveTab('admin');
              }}
              isAdminMode={isAdminMode}
              onToggleAdminMode={handleToggleAdminMode}
              onEnableAdmin={handleEnableAdmin}
              onDisableAdmin={handleDisableAdmin}
            />
          )}
        </main>

        {/* Floating Quick Cart Bar (Appears when cart has items) */}
        {totalCartCount > 0 && activeTab !== 'admin' && (
          <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-full max-w-sm sm:max-w-md px-4 z-20 animate-fade-in-up">
            <div
              onClick={() => setIsCartOpen(true)}
              className="bg-[#006e2f] text-white p-3.5 rounded-2xl shadow-2xl flex items-center justify-between cursor-pointer hover:bg-[#005321] transition-all transform active:scale-98"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white text-[#006e2f] font-bold text-xs flex items-center justify-center">
                  {totalCartCount}
                </div>
                <div>
                  <span className="text-xs font-bold block leading-tight">
                    View Fresh Basket
                  </span>
                  <span className="text-[10px] text-emerald-200 font-medium">
                    Tap to review items & checkout
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 font-bold text-sm">
                <span>${totalCartPrice.toFixed(2)}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        )}

        {/* Bottom Navigation */}
        <BottomNav
          activeTab={activeTab}
          onTabChange={setActiveTab}
          cartCount={totalCartCount}
          onOpenCart={() => setIsCartOpen(true)}
          activeOrdersCount={activeOrders.length}
          isAdminMode={isAdminMode}
        />
      </div>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        quantity={selectedProduct ? cartQuantities[selectedProduct.id] || 0 : 0}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onUpdateQuantity={handleUpdateQuantity}
      />

      {/* Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
        currentAddress={currentAddress}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Order Live Tracking Modal */}
      <OrderTrackingModal
        order={selectedOrderTracking}
        onClose={() => setSelectedOrderTracking(null)}
      />

      {/* Android Setup & Export Guide Modal */}
      <AndroidSetupModal
        isOpen={isAndroidGuideOpen}
        onClose={() => setIsAndroidGuideOpen(false)}
        appUrl={window.location.href}
      />
    </div>
  );
}
