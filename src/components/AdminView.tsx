import React, { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  PackageCheck,
  AlertTriangle,
  Search,
  Tag,
  DollarSign,
  Layers,
  ShoppingBag,
  BarChart3,
  Image as ImageIcon,
  Check,
  X,
  RefreshCw,
  Eye,
  Truck,
  Leaf,
  Store,
  Sparkles,
  ArrowUpRight,
  Sliders,
} from 'lucide-react';
import { Product, Category, Order } from '../types';

interface AdminViewProps {
  products: Product[];
  categories: Category[];
  orders: Order[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onAddCategory: (category: Category) => void;
  onDeleteCategory: (categoryId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  onResetData: () => void;
  onViewStorefront: () => void;
}

// Preset product image suggestions for quick image selection
const PRESET_IMAGES = [
  { label: 'Avocado', url: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80' },
  { label: 'Strawberries', url: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80' },
  { label: 'Apples', url: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80' },
  { label: 'Milk', url: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80' },
  { label: 'Eggs', url: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=600&q=80' },
  { label: 'Bread', url: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=600&q=80' },
  { label: 'Spinach', url: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80' },
  { label: 'Juice', url: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80' },
  { label: 'Blueberries', url: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=600&q=80' },
  { label: 'Olive Oil', url: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80' },
  { label: 'Carrots', url: 'https://images.unsplash.com/photo-1447175008436-0841709069d0?auto=format&fit=crop&w=600&q=80' },
  { label: 'Honey', url: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80' },
  { label: 'Oranges', url: 'https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=600&q=80' },
  { label: 'Bananas', url: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80' },
  { label: 'Tomatoes', url: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80' },
  { label: 'Cheese', url: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?auto=format&fit=crop&w=600&q=80' },
];

export const AdminView: React.FC<AdminViewProps> = ({
  products,
  categories,
  orders,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onAddCategory,
  onDeleteCategory,
  onUpdateOrderStatus,
  onResetData,
  onViewStorefront,
}) => {
  const [adminTab, setAdminTab] = useState<'products' | 'categories' | 'orders' | 'analytics'>('products');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');

  // Product Form Modal state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form Fields
  const [formData, setFormData] = useState({
    name: '',
    category: categories[0]?.id || 'fruits',
    price: '',
    originalPrice: '',
    unit: '1 lb',
    image: PRESET_IMAGES[0].url,
    isOrganic: true,
    isLocal: false,
    isDeal: false,
    badge: '',
    discountPercent: '',
    calories: '',
    origin: 'Local Farm',
    description: '',
    tags: 'organic, fresh',
  });

  // Category Modal State
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [catFormData, setCatFormData] = useState({
    name: '',
    id: '',
    iconName: 'Package',
    image: PRESET_IMAGES[0].url,
  });

  // Filtered Products for table
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategoryFilter === 'all' || p.category === selectedCategoryFilter;

    return matchesSearch && matchesCategory;
  });

  // Calculate metrics
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const organicCount = products.filter((p) => p.isOrganic).length;
  const dealsCount = products.filter((p) => p.isDeal || p.discountPercent).length;

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: categories[0]?.id || 'fruits',
      price: '3.99',
      originalPrice: '',
      unit: '1 lb',
      image: PRESET_IMAGES[0].url,
      isOrganic: true,
      isLocal: true,
      isDeal: false,
      badge: 'Farm Harvest',
      discountPercent: '',
      calories: '80',
      origin: 'Valley Green Farm',
      description: 'Freshly harvested top quality organic produce directly from certified local farms.',
      tags: 'organic, local, fresh',
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEditModal = (p: Product) => {
    setEditingProduct(p);
    setFormData({
      name: p.name,
      category: p.category,
      price: p.price.toString(),
      originalPrice: p.originalPrice ? p.originalPrice.toString() : '',
      unit: p.unit,
      image: p.image,
      isOrganic: !!p.isOrganic,
      isLocal: !!p.isLocal,
      isDeal: !!p.isDeal,
      badge: p.badge || '',
      discountPercent: p.discountPercent ? p.discountPercent.toString() : '',
      calories: p.calories ? p.calories.toString() : '',
      origin: p.origin || '',
      description: p.description || '',
      tags: p.tags ? p.tags.join(', ') : '',
    });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price || !formData.category) return;

    const parsedPrice = parseFloat(formData.price) || 0;
    const parsedOriginalPrice = formData.originalPrice ? parseFloat(formData.originalPrice) : undefined;
    const parsedDiscount = formData.discountPercent ? parseInt(formData.discountPercent, 10) : undefined;
    const parsedCalories = formData.calories ? parseInt(formData.calories, 10) : undefined;
    const tagsArray = formData.tags
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);

    if (editingProduct) {
      const updated: Product = {
        ...editingProduct,
        name: formData.name.trim(),
        category: formData.category,
        price: parsedPrice,
        originalPrice: parsedOriginalPrice,
        unit: formData.unit.trim(),
        image: formData.image,
        isOrganic: formData.isOrganic,
        isLocal: formData.isLocal,
        isDeal: formData.isDeal,
        badge: formData.badge.trim() || undefined,
        discountPercent: parsedDiscount,
        calories: parsedCalories,
        origin: formData.origin.trim() || undefined,
        description: formData.description.trim(),
        tags: tagsArray.length ? tagsArray : ['organic'],
      };
      onUpdateProduct(updated);
    } else {
      const newProd: Omit<Product, 'id'> = {
        name: formData.name.trim(),
        category: formData.category,
        price: parsedPrice,
        originalPrice: parsedOriginalPrice,
        unit: formData.unit.trim() || '1 lb',
        image: formData.image || PRESET_IMAGES[0].url,
        rating: 4.8,
        reviewsCount: 12,
        isOrganic: formData.isOrganic,
        isLocal: formData.isLocal,
        isDeal: formData.isDeal,
        badge: formData.badge.trim() || undefined,
        discountPercent: parsedDiscount,
        calories: parsedCalories,
        origin: formData.origin.trim() || 'Local Organic Farm',
        description: formData.description.trim() || 'Fresh organic produce picked daily.',
        tags: tagsArray.length ? tagsArray : ['organic', 'fresh'],
      };
      onAddProduct(newProd);
    }

    setIsProductModalOpen(false);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catFormData.name.trim()) return;

    const id = catFormData.id.trim().toLowerCase().replace(/\s+/g, '-') || catFormData.name.toLowerCase().replace(/\s+/g, '-');
    const newCat: Category = {
      id,
      name: catFormData.name.trim(),
      iconName: catFormData.iconName || 'Package',
      itemCount: 0,
      image: catFormData.image || PRESET_IMAGES[0].url,
    };

    onAddCategory(newCat);
    setIsCategoryModalOpen(false);
    setCatFormData({ name: '', id: '', iconName: 'Package', image: PRESET_IMAGES[0].url });
  };

  return (
    <div className="p-3 sm:p-5 space-y-5 bg-[#f8fafc] min-h-screen">
      {/* Admin Top Banner Header */}
      <div className="bg-gradient-to-r from-gray-900 via-emerald-950 to-[#006e2f] text-white p-4 sm:p-6 rounded-3xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-emerald-500/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-amber-950 text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">
              Store Owner Portal
            </span>
            <span className="text-xs text-emerald-200 font-semibold flex items-center gap-1">
              <Store className="w-3.5 h-3.5" /> FreshCart Store Admin
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black mt-1 tracking-tight">Product & Store Manager</h1>
          <p className="text-xs text-emerald-100/80 mt-1 max-w-md">
            Add new grocery products, edit prices, manage inventory categories, track client orders, and update promotions.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onViewStorefront}
            className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 backdrop-blur-md cursor-pointer active:scale-95 border border-white/20"
          >
            <Eye className="w-4 h-4 text-emerald-300" />
            <span>Customer View</span>
          </button>

          <button
            onClick={handleOpenAddModal}
            className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-amber-950 rounded-xl text-xs font-extrabold shadow-lg hover:shadow-xl transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Add New Product</span>
          </button>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#006e2f] flex items-center justify-center shrink-0">
            <PackageCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-gray-500 uppercase">Total Products</span>
            <p className="text-lg sm:text-xl font-black text-gray-900">{products.length}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-green-50 text-green-700 flex items-center justify-center shrink-0">
            <Leaf className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-gray-500 uppercase">Organic Items</span>
            <p className="text-lg sm:text-xl font-black text-gray-900">{organicCount}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Tag className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-gray-500 uppercase">Active Deals</span>
            <p className="text-lg sm:text-xl font-black text-gray-900">{dealsCount}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-gray-500 uppercase">Client Orders</span>
            <p className="text-lg sm:text-xl font-black text-gray-900">{orders.length}</p>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="bg-white rounded-2xl border border-gray-200/80 p-1.5 flex items-center gap-1 shadow-xs overflow-x-auto no-scrollbar">
        <button
          onClick={() => setAdminTab('products')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            adminTab === 'products'
              ? 'bg-[#006e2f] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <PackageCheck className="w-4 h-4" />
          <span>Products Inventory ({products.length})</span>
        </button>

        <button
          onClick={() => setAdminTab('categories')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            adminTab === 'categories'
              ? 'bg-[#006e2f] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Categories ({categories.length})</span>
        </button>

        <button
          onClick={() => setAdminTab('orders')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer relative ${
            adminTab === 'orders'
              ? 'bg-[#006e2f] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Customer Orders ({orders.length})</span>
          {orders.length > 0 && (
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping absolute top-2 right-2" />
          )}
        </button>

        <button
          onClick={() => setAdminTab('analytics')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            adminTab === 'analytics'
              ? 'bg-[#006e2f] text-white shadow-xs'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Analytics & Reset</span>
        </button>
      </div>

      {/* TAB 1: PRODUCTS INVENTORY */}
      {adminTab === 'products' && (
        <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden space-y-3">
          {/* Controls Bar: Search & Category Filter */}
          <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products by name, tag, category..."
                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto no-scrollbar">
              <span className="text-xs font-bold text-gray-500 whitespace-nowrap">Filter Category:</span>
              <select
                value={selectedCategoryFilter}
                onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                className="bg-gray-50 border border-gray-200 text-xs font-semibold text-gray-800 rounded-xl px-3 py-2 focus:outline-hidden focus:border-[#006e2f] cursor-pointer"
              >
                <option value="all">All Categories ({products.length})</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <button
                onClick={handleOpenAddModal}
                className="px-3 py-2 bg-[#006e2f] text-white rounded-xl text-xs font-bold hover:bg-[#005321] transition-all shrink-0 flex items-center gap-1 cursor-pointer ml-auto sm:ml-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Item</span>
              </button>
            </div>
          </div>

          {/* Products List Table / Grid */}
          <div className="overflow-x-auto">
            {filteredProducts.length === 0 ? (
              <div className="p-12 text-center text-gray-500 space-y-2">
                <PackageCheck className="w-8 h-8 text-gray-300 mx-auto" />
                <p className="text-sm font-bold">No products match your search query</p>
                <p className="text-xs text-gray-400">Try clearing filters or add a new product.</p>
              </div>
            ) : (
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-gray-50/80 text-gray-500 uppercase tracking-wider text-[10px] font-bold border-b border-gray-100">
                    <th className="py-3 px-4">Product Info</th>
                    <th className="py-3 px-3">Category</th>
                    <th className="py-3 px-3">Price & Unit</th>
                    <th className="py-3 px-3">Badges & Attributes</th>
                    <th className="py-3 px-3">Origin Farm</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredProducts.map((product) => {
                    const categoryObj = categories.find((c) => c.id === product.category);

                    return (
                      <tr key={product.id} className="hover:bg-gray-50/60 transition-colors group">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-12 h-12 object-cover rounded-xl border border-gray-200/80 shrink-0 bg-gray-50"
                            />
                            <div>
                              <p className="font-bold text-gray-900 group-hover:text-[#006e2f] transition-colors">
                                {product.name}
                              </p>
                              <div className="flex items-center gap-2 mt-0.5 text-[11px] text-gray-400">
                                <span>⭐ {product.rating} ({product.reviewsCount})</span>
                                {product.calories && <span>• {product.calories} kcal</span>}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <span className="px-2.5 py-1 bg-gray-100 text-gray-700 font-bold rounded-lg text-[11px] inline-block">
                            {categoryObj?.name || product.category}
                          </span>
                        </td>

                        <td className="py-3 px-3">
                          <div>
                            <span className="font-black text-gray-900 text-sm">${product.price.toFixed(2)}</span>
                            {product.originalPrice && (
                              <span className="text-[11px] text-gray-400 line-through ml-1">
                                ${product.originalPrice.toFixed(2)}
                              </span>
                            )}
                            <p className="text-[10px] text-gray-500 font-medium">{product.unit}</p>
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <div className="flex flex-wrap items-center gap-1">
                            {product.isOrganic && (
                              <span className="px-1.5 py-0.5 bg-green-100 text-green-800 text-[9px] font-extrabold rounded-md">
                                Organic
                              </span>
                            )}
                            {product.isLocal && (
                              <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-900 text-[9px] font-extrabold rounded-md">
                                Local
                              </span>
                            )}
                            {product.badge && (
                              <span className="px-1.5 py-0.5 bg-amber-100 text-amber-900 text-[9px] font-extrabold rounded-md">
                                {product.badge}
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <span className="text-[11px] text-gray-600 truncate max-w-[120px] block font-medium">
                            {product.origin || 'Certified Farm'}
                          </span>
                        </td>

                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => handleOpenEditModal(product)}
                              className="p-1.5 text-gray-600 hover:text-[#006e2f] hover:bg-green-50 rounded-lg transition-colors cursor-pointer"
                              title="Edit product details"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete "${product.name}"?`)) {
                                  onDeleteProduct(product.id);
                                }
                              }}
                              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                              title="Delete product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: CATEGORIES MANAGEMENT */}
      {adminTab === 'categories' && (
        <div className="bg-white rounded-2xl border border-gray-200/80 p-4 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-black text-gray-900">Grocery Categories</h2>
              <p className="text-xs text-gray-500">Manage categories displayed in Explore & filter chips.</p>
            </div>

            <button
              onClick={() => setIsCategoryModalOpen(true)}
              className="px-3.5 py-2 bg-[#006e2f] text-white rounded-xl text-xs font-bold hover:bg-[#005321] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Category</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {categories.map((cat) => {
              const countInCat = products.filter((p) => p.category === cat.id).length;

              return (
                <div
                  key={cat.id}
                  className="p-3 bg-gray-50 rounded-2xl border border-gray-200/80 flex items-center gap-3 relative group"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-14 h-14 object-cover rounded-xl border border-gray-200 shrink-0"
                  />
                  <div className="flex-1 overflow-hidden">
                    <h3 className="font-bold text-gray-900 text-sm truncate">{cat.name}</h3>
                    <p className="text-xs text-gray-500">{countInCat} products listed</p>
                    <span className="text-[10px] text-emerald-800 font-mono bg-emerald-50 px-1.5 py-0.2 rounded-md mt-1 inline-block">
                      ID: {cat.id}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      if (confirm(`Remove category "${cat.name}"?`)) {
                        onDeleteCategory(cat.id);
                      }
                    }}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-100 rounded-lg transition-colors cursor-pointer shrink-0"
                    title="Delete Category"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: CUSTOMER ORDERS MANAGEMENT */}
      {adminTab === 'orders' && (
        <div className="bg-white rounded-2xl border border-gray-200/80 p-4 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-black text-gray-900">Live Customer Orders</h2>
              <p className="text-xs text-gray-500">Track and update delivery progress statuses in real-time.</p>
            </div>
            <span className="text-xs bg-emerald-50 text-[#006e2f] px-2.5 py-1 rounded-full font-extrabold">
              {orders.length} Active Orders
            </span>
          </div>

          {orders.length === 0 ? (
            <div className="py-12 text-center text-gray-500 space-y-2 border border-dashed border-gray-200 rounded-2xl p-6">
              <ShoppingBag className="w-8 h-8 text-gray-300 mx-auto" />
              <p className="text-sm font-bold text-gray-700">No active customer orders right now</p>
              <p className="text-xs text-gray-400">
                Place an order in the Customer View storefront to see live tracking updates here!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-4 bg-gray-50 rounded-2xl border border-gray-200/80 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-gray-200/60">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-gray-900 text-sm">Order #{ord.id}</span>
                        <span className="text-[10px] text-gray-500">{ord.createdAt}</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-0.5">📍 {ord.address}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-500">Update Status:</span>
                      <select
                        value={ord.status}
                        onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value as Order['status'])}
                        className="bg-white border border-gray-300 text-xs font-bold text-gray-900 rounded-xl px-2.5 py-1.5 focus:outline-hidden focus:border-[#006e2f] cursor-pointer shadow-xs"
                      >
                        <option value="confirmed">Confirmed</option>
                        <option value="picking">Picking Produce</option>
                        <option value="on_the_way">On The Way 🛵</option>
                        <option value="delivered">Delivered ✅</option>
                      </select>
                    </div>
                  </div>

                  {/* Order items preview */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    {ord.items.map((it, idx) => (
                      <div key={idx} className="bg-white p-2 rounded-xl border border-gray-100 flex items-center gap-2">
                        <img
                          src={it.product.image}
                          alt={it.product.name}
                          className="w-8 h-8 object-cover rounded-lg shrink-0"
                        />
                        <div className="overflow-hidden">
                          <p className="font-bold text-gray-800 truncate text-[11px]">{it.product.name}</p>
                          <span className="text-[10px] text-gray-500 font-semibold">
                            {it.quantity}x • ${(it.product.price * it.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs">
                    <span className="text-gray-500 font-semibold">Total Amount:</span>
                    <span className="text-sm font-black text-[#006e2f]">${ord.total.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: ANALYTICS & RESET */}
      {adminTab === 'analytics' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs space-y-4">
            <h2 className="text-base font-black text-gray-900 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#006e2f]" /> Store Performance Summary
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-emerald-50/60 border border-emerald-200/80 p-4 rounded-2xl">
                <span className="text-xs font-bold text-emerald-800 uppercase block">Total Sales Revenue</span>
                <p className="text-2xl font-black text-emerald-950 mt-1">${totalRevenue.toFixed(2)}</p>
                <p className="text-[11px] text-emerald-700 mt-0.5">Calculated from client checkout orders</p>
              </div>

              <div className="bg-blue-50/60 border border-blue-200/80 p-4 rounded-2xl">
                <span className="text-xs font-bold text-blue-800 uppercase block">Total Catalog Items</span>
                <p className="text-2xl font-black text-blue-950 mt-1">{products.length} Products</p>
                <p className="text-[11px] text-blue-700 mt-0.5">Across {categories.length} store categories</p>
              </div>

              <div className="bg-amber-50/60 border border-amber-200/80 p-4 rounded-2xl">
                <span className="text-xs font-bold text-amber-800 uppercase block">Special Deals & Discounts</span>
                <p className="text-2xl font-black text-amber-950 mt-1">{dealsCount} Promos</p>
                <p className="text-[11px] text-amber-700 mt-0.5">Highlighted on the Deals tab</p>
              </div>
            </div>
          </div>

          {/* Reset Demo Data Action Card */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                <RefreshCw className="w-4 h-4 text-amber-600" />
                <span>Reset Store to Default Demo Catalog</span>
              </h3>
              <p className="text-xs text-gray-500 mt-0.5 max-w-md">
                Revert all modified products, categories, and test orders back to the initial fresh organic grocery dataset.
              </p>
            </div>

            <button
              onClick={() => {
                if (confirm('Reset catalog to initial demo data? Custom products added will be reset.')) {
                  onResetData();
                }
              }}
              className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shrink-0"
            >
              <RefreshCw className="w-4 h-4 text-gray-600" />
              <span>Reset Catalog Data</span>
            </button>
          </div>
        </div>
      )}

      {/* ADD / EDIT PRODUCT MODAL */}
      {isProductModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col my-auto border border-gray-100">
            {/* Modal Header */}
            <div className="bg-[#006e2f] text-white px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <PackageCheck className="w-5 h-5 text-emerald-300" />
                <h3 className="font-extrabold text-base">
                  {editingProduct ? 'Edit Grocery Product' : 'Add New Grocery Product'}
                </h3>
              </div>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="p-1 hover:bg-white/20 rounded-full transition-colors cursor-pointer text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body Form */}
            <form onSubmit={handleSaveProduct} className="p-5 overflow-y-auto space-y-4 flex-1 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Product Name */}
                <div className="sm:col-span-2">
                  <label className="font-bold text-gray-700 block mb-1">Product Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Organic Honeycrisp Apples"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden"
                  />
                </div>

                {/* Category Select */}
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Unit */}
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Selling Unit *</label>
                  <input
                    type="text"
                    required
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    placeholder="e.g., 1 lb, bag of 4, 1 Gallon"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="3.99"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden"
                  />
                </div>

                {/* Original Price */}
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Original / Strikethrough Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.originalPrice}
                    onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                    placeholder="4.99 (Optional for deal items)"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden"
                  />
                </div>

                {/* Image URL & Presets */}
                <div className="sm:col-span-2 space-y-2">
                  <label className="font-bold text-gray-700 block">Product Image URL *</label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      required
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden"
                    />
                    {formData.image && (
                      <img
                        src={formData.image}
                        alt="Preview"
                        className="w-10 h-10 object-cover rounded-xl border border-gray-200 shrink-0 bg-gray-100"
                      />
                    )}
                  </div>

                  {/* Preset quick picker */}
                  <div>
                    <span className="text-[11px] text-gray-500 font-semibold block mb-1">
                      Or Pick a Preset Photo:
                    </span>
                    <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                      {PRESET_IMAGES.map((img, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setFormData({ ...formData, image: img.url })}
                          className={`px-2 py-1 rounded-lg border text-[10px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                            formData.image === img.url
                              ? 'bg-[#006e2f] text-white border-[#006e2f]'
                              : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
                          }`}
                        >
                          {img.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Badges & Attributes Switches */}
                <div className="sm:col-span-2 grid grid-cols-3 gap-2 bg-gray-50 p-3 rounded-2xl border border-gray-200">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isOrganic}
                      onChange={(e) => setFormData({ ...formData, isOrganic: e.target.checked })}
                      className="w-4 h-4 text-[#006e2f] rounded-xs accent-[#006e2f]"
                    />
                    <span className="font-bold text-gray-800">Organic</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isLocal}
                      onChange={(e) => setFormData({ ...formData, isLocal: e.target.checked })}
                      className="w-4 h-4 text-[#006e2f] rounded-xs accent-[#006e2f]"
                    />
                    <span className="font-bold text-gray-800">Local Farm</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isDeal}
                      onChange={(e) => setFormData({ ...formData, isDeal: e.target.checked })}
                      className="w-4 h-4 text-[#006e2f] rounded-xs accent-[#006e2f]"
                    />
                    <span className="font-bold text-gray-800">Special Deal</span>
                  </label>
                </div>

                {/* Badge text & discount */}
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Badge Ribbon Text</label>
                  <input
                    type="text"
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    placeholder="e.g. 25% OFF, Farm Harvest"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Origin / Producer</label>
                  <input
                    type="text"
                    value={formData.origin}
                    onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                    placeholder="e.g., SunValley Organic Farm"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden"
                  />
                </div>

                {/* Calories */}
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Calories (kcal)</label>
                  <input
                    type="number"
                    value={formData.calories}
                    onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                    placeholder="e.g. 160"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden"
                  />
                </div>

                {/* Tags */}
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Search Tags (comma separated)</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    placeholder="organic, vegan, local, deals"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden"
                  />
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="font-bold text-gray-700 block mb-1">Product Description</label>
                  <textarea
                    rows={2}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe taste, nutrition, origin details..."
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden resize-none"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#006e2f] hover:bg-[#005321] text-white rounded-xl font-extrabold shadow-md transition-all cursor-pointer"
                >
                  {editingProduct ? 'Update Product' : 'Add to Catalog'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD CATEGORY MODAL */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="bg-[#006e2f] text-white px-5 py-4 flex items-center justify-between">
              <h3 className="font-extrabold text-base">Add New Store Category</h3>
              <button
                onClick={() => setIsCategoryModalOpen(false)}
                className="p-1 hover:bg-white/20 rounded-full transition-colors cursor-pointer text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="p-5 space-y-3 text-xs">
              <div>
                <label className="font-bold text-gray-700 block mb-1">Category Display Name *</label>
                <input
                  type="text"
                  required
                  value={catFormData.name}
                  onChange={(e) => setCatFormData({ ...catFormData, name: e.target.value })}
                  placeholder="e.g. Organic Snacks, Frozen Goods"
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">Category Image URL *</label>
                <input
                  type="url"
                  required
                  value={catFormData.image}
                  onChange={(e) => setCatFormData({ ...catFormData, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 focus:bg-white focus:border-[#006e2f] focus:outline-hidden"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#006e2f] text-white rounded-xl font-extrabold cursor-pointer"
                >
                  Create Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
