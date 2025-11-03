import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { useCart } from './CartContext';

export default function Products() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const { addToCart } = useCart();
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [addedToCart, setAddedToCart] = useState(null);

  // ✅ Currency handling
  const [currency, setCurrency] = useState('$');
  const [exchangeRate, setExchangeRate] = useState(1);

  useEffect(() => {
    const fetchCurrency = async () => {
      try {
        const res = await fetch('https://ipapi.co/json/');
        const data = await res.json();

        if (data && data.country_code) {
          if (data.country_code === 'NG') {
            setCurrency('₦');
            setExchangeRate(1600); // approximate rate NGN per USD
          } else if (data.country_code === 'US') {
            setCurrency('$');
            setExchangeRate(1);
          } else if (
            ['DE', 'FR', 'IT', 'ES', 'NL', 'PT', 'FI', 'BE', 'IE', 'GR', 'AT'].includes(data.country_code)
          ) {
            setCurrency('€');
            setExchangeRate(0.9); // approximate rate EUR per USD
          } else {
            setCurrency('$');
            setExchangeRate(1);
          }
        }
      } catch (error) {
        console.error('Currency fetch failed:', error);
      }
    };

    fetchCurrency();
  }, []);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  const products = [
    {
      id: 1,
      name: 'iPhone 17 Pro Max',
      brand: 'iPhone',
      category: 'iPhone',
      price: 1199,
      image: '/image/igor-omilaev-3EYu6B86yWk-unsplash.jpg',
      rating: 4.8,
      reviews: 234,
      inStock: true
    },
    {
      id: 2,
      name: 'iPhone 15',
      brand: 'iPhone',
      category: 'iPhone',
      price: 799,
      image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400',
      rating: 4.7,
      reviews: 189,
      inStock: true
    },
    {
      id: 3,
      name: 'Samsung Galaxy S24 Ultra',
      brand: 'Samsung',
      category: 'Samsung',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400',
      rating: 4.9,
      reviews: 312,
      inStock: true
    },
    {
      id: 4,
      name: 'Samsung Galaxy S24',
      brand: 'Samsung',
      category: 'Samsung',
      price: 899,
      image: '/image/dhruv-vishwakarma-ytfSiu03uYM-unsplash.jpg',
      rating: 4.6,
      reviews: 156,
      inStock: true
    },
    {
      id: 5,
      name: 'MacBook Pro 16"',
      brand: 'Laptop',
      category: 'Laptop',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
      rating: 4.9,
      reviews: 198,
      inStock: true
    },
    {
      id: 6,
      name: 'Dell XPS 15',
      brand: 'Laptop',
      category: 'Laptop',
      price: 1799,
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400',
      rating: 4.7,
      reviews: 145,
      inStock: true
    },
    {
      id: 7,
      name: 'iPhone 14 Pro',
      brand: 'iPhone',
      category: 'iPhone',
      price: 999,
      image: 'https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=400',
      rating: 4.8,
      reviews: 421,
      inStock: true
    },
    {
      id: 8,
      name: 'Samsung Galaxy Z Fold 5',
      brand: 'Samsung',
      category: 'Samsung',
      price: 1799,
      image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400',
      rating: 4.6,
      reviews: 87,
      inStock: true
    },
    {
      id: 9,
      name: 'iPad Pro 12.9"',
      brand: 'Tablet',
      category: 'Tablet',
      price: 1099,
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
      rating: 4.8,
      reviews: 267,
      inStock: true
    },
    {
      id: 10,
      name: 'Samsung Galaxy Tab S9',
      brand: 'Tablet',
      category: 'Tablet',
      price: 799,
      image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400',
      rating: 4.6,
      reviews: 134,
      inStock: true
    }
  ];

  const categories = ['All', 'iPhone', 'Samsung', 'Tablet', 'Laptop'];
  const priceRanges = [
    { label: 'All', min: 0, max: Infinity },
    { label: 'Under $800', min: 0, max: 800 },
    { label: '$800 - $1000', min: 800, max: 1000 },
    { label: '$1000 - $1500', min: 1000, max: 1500 },
    { label: 'Over $1500', min: 1500, max: Infinity }
  ];

  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
    const priceRangeObj = priceRanges.find(range => range.label === priceRange);
    const priceMatch = product.price >= priceRangeObj.min && product.price <= priceRangeObj.max;
    
    const searchMatch = !localSearch || 
      product.name.toLowerCase().includes(localSearch.toLowerCase()) ||
      product.brand.toLowerCase().includes(localSearch.toLowerCase());
    
    return categoryMatch && priceMatch && searchMatch;
  });

  const handleAddToCart = (product) => {
    addToCart({
id: product.id,
  name: product.name,
  // ✅ store converted price directly
  price: product.price * exchangeRate,
  image: product.image,
  brand: product.brand,
  currency: currency
    });
    
    setAddedToCart(product.id);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  const getBrandColor = (category) => {
    switch(category) {
      case 'iPhone':
        return 'text-blue-600';
      case 'Samsung':
        return 'text-purple-600';
      case 'Tablet':
        return 'text-green-600';
      case 'Laptop':
        return 'text-gray-700';
      default:
        return 'text-gray-600';
    }
  };

  const getBrandBgColor = (category) => {
    switch(category) {
      case 'iPhone':
        return 'bg-blue-600 hover:bg-blue-700';
      case 'Samsung':
        return 'bg-purple-600 hover:bg-purple-700';
      case 'Tablet':
        return 'bg-green-600 hover:bg-green-700';
      case 'Laptop':
        return 'bg-gray-700 hover:bg-gray-800';
      default:
        return 'bg-blue-600 hover:bg-blue-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {addedToCart && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-bounce">
          ✓ Added to cart!
        </div>
      )}

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Our Products</h1>
          <p className="text-blue-100">Discover the latest smartphones at unbeatable prices</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold text-lg mb-4">Category</h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category
                        ? 'bg-blue-600 text-blue-500'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold text-lg mb-4">Price Range</h3>
              <div className="space-y-2">
                {priceRanges.map(range => (
                  <button
                    key={range.label}
                    onClick={() => setPriceRange(range.label)}
                    className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      priceRange === range.label
                        ? 'bg-blue-600 text-blue-500'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <main className="flex-1">
            <div className="mb-6">
              {searchQuery && (
                <p className="text-lg mb-2">
                  Search results for: <span className="font-semibold text-blue-600">"{searchQuery}"</span>
                </p>
              )}
              <p className="text-gray-600">
                Showing {filteredProducts.length} products
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden group"
                >
                  <div className="relative overflow-hidden bg-gray-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold">
                          Out of Stock
                        </span>
                      </div>
                    )}
                    <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow hover:bg-red-50 transition-colors">
                      <Heart size={20} className="text-gray-600 hover:text-red-600" />
                    </button>
                  </div>

                  <div className="p-4">
                    <p className={`text-sm mb-1 font-medium ${getBrandColor(product.category)}`}>
                      {product.brand}
                    </p>
                    <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                    
                    <div className="flex items-center gap-1 mb-3">
                      <Star size={16} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-sm text-gray-500">({product.reviews})</span>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* ✅ Currency-based pricing */}
                      <span className={`text-2xl font-bold ${getBrandColor(product.category)}`}>
                        {currency}{(product.price * exchangeRate).toLocaleString()}
                      </span>
                      <button
                        disabled={!product.inStock}
                        onClick={() => handleAddToCart(product)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                          product.inStock
                            ? getBrandBgColor(product.category) + ' text-black'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        <ShoppingCart size={18} />
                        {addedToCart === product.id ? '✓' : 'Add'}
                      </button>
                    </div>

                    <button className={`w-full text-center mt-3 text-sm font-medium ${getBrandColor(product.category)} hover:opacity-80`}>
                      View Details →
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found matching your filters.</p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setPriceRange('All');
                    setLocalSearch('');
                  }}
                  className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Footer remains unchanged */}
      <footer className="bg-gray-900 text-gray-300">
        {/* (footer content unchanged) */}
      </footer>
    </div>
  );
}
