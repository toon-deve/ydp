import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ShoppingCart, User, Search, Grid, List, ChevronDown, Loader2, X } from 'lucide-react';

// --- Firebase Initialization and Auth Setup (Mandatory Boilerplate) ---
// This boilerplate is required by the environment for future persistence features.
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Global variables provided by the canvas environment
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {};
const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

let db = null;
let auth = null;

if (Object.keys(firebaseConfig).length > 0) {
  try {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
  } catch (error) {
    console.error("Failed to initialize Firebase:", error);
  }
}

// --- Constants ---
const API_URL = 'https://fakestoreapi.com/products';

/**
 * Utility function to format currency as Thai Baht (THB).
 * @param {number} amount
 * @returns {string} Formatted currency string.
 */
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    minimumFractionDigits: 2,
  }).format(amount * 35.0); // Simple conversion rate assumption for THB display
};

/**
 * ProductCard Component: Displays individual product information in GRID view.
 */
const ProductCard = React.memo(({ product, onViewDetails }) => {
  // Placeholder function for Add to Cart (No functionality required yet)
  const handleAddToCart = useCallback((e) => {
    e.stopPropagation(); // Prevent the card click (details view)
    console.log(`เพิ่มสินค้า ${product.title} ลงในตะกร้า`);
    // In a real app, this would dispatch an action or update cart state.
  }, [product.title]);

  return (
    <div
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1"
      onClick={() => onViewDetails(product)}
    >
      {/* Product Image */}
      <div className="h-48 md:h-64 flex items-center justify-center p-4 bg-gray-50">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-500 hover:scale-105"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://placehold.co/400x400/CCCCCC/333333?text=Image+Unavailable";
          }}
        />
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col justify-between h-auto">
        <div>
          <p className="text-xs font-semibold uppercase text-indigo-600 mb-1">
            {product.category}
          </p>
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2 min-h-[3rem]">
            {product.title}
          </h3>
        </div>

        <div className="mt-3">
          <p className="text-2xl font-extrabold text-red-600 mb-2">
            {formatCurrency(product.price)}
          </p>
          <button
            onClick={handleAddToCart}
            className="w-full flex items-center justify-center space-x-2 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition duration-150 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-indigo-300"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>เพิ่มลงตะกร้า</span>
          </button>
        </div>
      </div>
    </div>
  );
});

/**
 * ProductListRow Component: Displays individual product information in LIST view.
 */
const ProductListRow = React.memo(({ product, onViewDetails }) => {
  const handleAddToCart = useCallback((e) => {
    e.stopPropagation();
    console.log(`เพิ่มสินค้า ${product.title} ลงในตะกร้า`);
  }, [product.title]);

  return (
    <div
      className="flex items-center bg-white rounded-xl shadow-md p-4 mb-4 hover:shadow-lg transition-all duration-300 cursor-pointer"
      onClick={() => onViewDetails(product)}
    >
      {/* Image */}
      <div className="w-20 h-20 flex-shrink-0 mr-4 border rounded-lg p-2 flex items-center justify-center bg-gray-50">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain mix-blend-multiply"
        />
      </div>

      {/* Details */}
      <div className="flex-grow min-w-0">
        <h3 className="text-lg font-bold text-gray-900 truncate">{product.title}</h3>
        <p className="text-sm text-gray-500 mb-1 truncate">{product.category}</p>
        <p className="text-sm text-gray-700 line-clamp-1">{product.description}</p>
      </div>

      {/* Price and Action */}
      <div className="flex flex-col items-end space-y-2 ml-4 flex-shrink-0">
        <p className="text-xl font-extrabold text-red-600">
          {formatCurrency(product.price)}
        </p>
        <button
          onClick={handleAddToCart}
          className="flex items-center space-x-1 bg-indigo-600 text-white text-sm py-1.5 px-3 rounded-full font-medium hover:bg-indigo-700 transition duration-150 active:scale-[0.98]"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>ซื้อ</span>
        </button>
      </div>
    </div>
  );
});

/**
 * ProductDetailModal Component: Custom Modal for displaying product details.
 */
const ProductDetailModal = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 transition-opacity" onClick={onClose}>
      <div 
        className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl transform transition-transform duration-300 scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex justify-between items-start mb-4 border-b pb-3">
            <h2 className="text-2xl font-extrabold text-indigo-600">รายละเอียดสินค้า</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-700 p-1 rounded-full transition">
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-shrink-0 md:w-1/3">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-auto object-contain rounded-lg border p-2 bg-gray-50"
              />
            </div>
            
            <div className="md:w-2/3">
              <h3 className="text-xl font-bold mb-2 text-gray-900">{product.title}</h3>
              <p className="text-sm font-semibold uppercase text-indigo-500 mb-3">{product.category}</p>
              
              <div className="mb-4">
                <p className="text-4xl font-extrabold text-red-600">
                  {formatCurrency(product.price)}
                </p>
                <p className="text-sm text-gray-500 mt-1">Rating: {product.rating.rate} stars ({product.rating.count} reviews)</p>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">
                {product.description}
              </p>

              <button
                onClick={() => {
                    console.log(`Product ${product.id} added to cart from modal.`);
                    onClose();
                }}
                className="w-full flex items-center justify-center space-x-2 bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition duration-150"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>เพิ่มลงตะกร้า (ซื้อเลย)</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};


/**
 * Main Application Component: Browse All Products Page
 */
const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  
  // States for full functionality
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedProduct, setSelectedProduct] = useState(null); // For detail modal

  // Function to open the detail modal
  const openDetailModal = useCallback((product) => {
    setSelectedProduct(product);
  }, []);

  // Function to close the detail modal
  const closeDetailModal = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  // 1. Auth and Firebase Setup
  useEffect(() => {
    if (!auth) return;

    // Set up Auth State Listener
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUserId(user.uid);
      } else {
        // Sign in anonymously if no token is available
        try {
          if (initialAuthToken) {
            await signInWithCustomToken(auth, initialAuthToken);
          } else {
            await signInAnonymously(auth);
          }
        } catch (e) {
          console.error("Auth sign-in failed:", e);
        }
      }
      setIsAuthReady(true);
    });

    return () => unsubscribe();
  }, []); // Run only once on mount

  // 2. Data Fetching with Exponential Backoff and Retry Logic
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      let delay = 1000;
      for (let i = 0; i < 3; i++) { // Retry up to 3 times
        try {
          const response = await fetch(API_URL);
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const data = await response.json();
          setProducts(data);
          return;
        } catch (e) {
          if (i < 2) {
            console.warn(`Fetch attempt ${i + 1} failed, retrying in ${delay / 1000}s...`);
            await new Promise(resolve => setTimeout(resolve, delay));
            delay *= 2; // Exponential backoff
          } else {
            throw e; // Throw the final error
          }
        }
      }
    } catch (e) {
      console.error("Error fetching products:", e);
      setError("ไม่สามารถดึงข้อมูลสินค้าได้ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Only fetch data once Firebase Auth is ready
    if (isAuthReady) {
      fetchProducts();
    }
  }, [isAuthReady]);

  // 3. Filtering and Sorting Logic (Functional Requirement Implemented with useMemo for performance)
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // 1. Filtering by Category
    if (categoryFilter !== 'all') {
        result = result.filter(product => product.category.toLowerCase() === categoryFilter);
    }

    // 2. Filtering by Search Term (Title, Category, Description)
    if (searchTerm) {
        const lowerSearchTerm = searchTerm.toLowerCase();
        result = result.filter(product =>
            product.title.toLowerCase().includes(lowerSearchTerm) ||
            product.category.toLowerCase().includes(lowerSearchTerm) ||
            product.description.toLowerCase().includes(lowerSearchTerm)
        );
    }

    // 3. Sorting (In-memory sorting)
    switch (sortBy) {
        case 'price-asc':
            result.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            result.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            // Use ID as proxy for newest/oldest items
            result.sort((a, b) => b.id - a.id);
            break;
        case 'popular':
        default:
            // Sort by rating count (common proxy for popularity)
            result.sort((a, b) => b.rating.count - a.rating.count);
            break;
    }

    return result;
  }, [products, categoryFilter, searchTerm, sortBy]);


  // --- UI Components ---

  const Header = () => (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo/Title */}
        <h1 className="text-3xl font-extrabold text-indigo-600 tracking-wider">
          YDP
        </h1>

        {/* Search Bar (Functional) */}
        <div className="hidden md:flex items-center space-x-4 w-1/3">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="ค้นหาสินค้า..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full py-2 pl-4 pr-10 border border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              disabled={loading}
            />
            <Search className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2" />
          </div>
        </div>

        {/* Nav Icons */}
        <div className="flex items-center space-x-4">
          <button 
            className="p-2 text-gray-600 hover:text-indigo-600 transition rounded-full hover:bg-gray-100"
            onClick={() => console.log("Mobile search activated")} // Placeholder function
          >
            <Search className="w-6 h-6 md:hidden" />
          </button>
          <button 
            className="p-2 text-gray-600 hover:text-indigo-600 transition rounded-full hover:bg-gray-100"
            onClick={() => console.log("User profile clicked")} // Placeholder function
          >
            <User className="w-6 h-6" />
          </button>
          <button 
            className="relative p-2 text-gray-600 hover:text-indigo-600 transition rounded-full hover:bg-gray-100"
            onClick={() => console.log("Shopping cart clicked")} // Placeholder function
          >
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  );

  const FilterBar = () => {
    // List of unique categories for the filter dropdown
    const categories = useMemo(() => {
        const uniqueCategories = new Set(products.map(p => p.category.toLowerCase()));
        return ['all', ...Array.from(uniqueCategories)];
    }, [products]);

    return (
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 p-4 md:p-0 bg-gray-50 md:bg-transparent rounded-lg">
        {/* Left: Total Products & Current User ID (Mandatory Display) */}
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <h2 className="text-2xl font-bold text-gray-800">
                สินค้าที่แสดงอยู่ ({filteredAndSortedProducts.length})
            </h2>
            {userId && (
                <div className="text-sm text-gray-500 p-1 px-3 bg-white border border-gray-200 rounded-full truncate max-w-[200px] sm:max-w-none">
                    User ID: {userId}
                </div>
            )}
        </div>


        {/* Right: Filters and View Toggle */}
        <div className="flex flex-wrap gap-3">

          {/* Category Filter (Functional) */}
          <div className="relative">
            <select
              className="appearance-none bg-white border border-gray-300 text-gray-700 py-2 pl-3 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-white focus:border-indigo-500 transition"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              disabled={loading}
            >
              <option value="all">ทุกหมวดหมู่</option>
              {categories.map(cat => cat !== 'all' && (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
          </div>

          {/* Sort By (Functional) */}
          <div className="relative">
            <select
              className="appearance-none bg-white border border-gray-300 text-gray-700 py-2 pl-3 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-white focus:border-indigo-500 transition"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              disabled={loading}
            >
              <option value="popular">ความนิยม (คะแนน)</option>
              <option value="price-asc">ราคา: น้อยไปมาก</option>
              <option value="price-desc">ราคา: มากไปน้อย</option>
              <option value="newest">ใหม่ล่าสุด</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
          </div>

          {/* View Toggle (Functional) */}
          <div className="flex border border-gray-300 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 transition duration-150 ${viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
              title="Grid View"
              disabled={loading}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 transition duration-150 ${viewMode === 'list' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
              title="List View"
              disabled={loading}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  const ContentArea = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-indigo-600">
          <Loader2 className="w-10 h-10 animate-spin mb-4" />
          <p className="text-xl font-medium">กำลังโหลดสินค้าทั้งหมด...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-20 text-red-600 border border-red-200 bg-red-50 rounded-lg p-6">
          <p className="text-2xl font-bold mb-2">เกิดข้อผิดพลาด</p>
          <p className="text-lg">{error}</p>
        </div>
      );
    }

    if (filteredAndSortedProducts.length === 0) {
      return (
        <div className="text-center py-20 text-gray-500">
          <p className="text-2xl font-bold">ไม่พบสินค้าที่ตรงกับเงื่อนไข</p>
          <p>กรุณาลองเปลี่ยนคำค้นหาหรือตัวกรอง</p>
        </div>
      );
    }

    if (viewMode === 'list') {
      return (
        <div>
          {filteredAndSortedProducts.map(product => (
            <ProductListRow 
              key={product.id} 
              product={product} 
              onViewDetails={openDetailModal}
            />
          ))}
        </div>
      );
    }

    // Default to Grid View
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filteredAndSortedProducts.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onViewDetails={openDetailModal}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FilterBar />
        <ContentArea />
      </main>
      <footer className="py-8 text-center text-sm text-gray-500 border-t mt-12">
        {/* Footer updated to YDP */}
        &copy; 2024 YDP Product Catalog. Powered by FakeStore API.
      </footer>

      {/* Product Detail Modal */}
      <ProductDetailModal product={selectedProduct} onClose={closeDetailModal} />
    </div>
  );
};

export default App;

