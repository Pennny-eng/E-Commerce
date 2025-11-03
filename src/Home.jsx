import { useState } from "react";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, } from 'lucide-react';
import { Link } from "react-router-dom";
const featured = [
    { id: 1, img: "/image/onur-binay-OKjJZNTl004-unsplash.jpg", name: "iPhone" },
    { id: 2, img: "/image/maxim-hopman-Hin-rzhOdWs-unsplash (1).jpg", name: "Mac" },
    { id: 3, img: "/image/erick-cerritos-i5UV2HpITYA-unsplash.jpg", name: "Window" },
    { id: 4, img: "/image/francois-hoang-15LQr2QttqU-unsplash.jpg", name: "iPad" },
    { id: 5, img: "/image/zana-latif-5uJMG9fUAO0-unsplash.jpg", name: "Samsung" },
  ];
  const iphones = [
    {
      name: "iPhone 16 Pro Max",
      image: "/image/sayan-majhi-uVb2BMH0PIY-unsplash.jpg",
      price: "₦1,499,000",
      colors: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"],
      tag: "New"
    },
    {
      name: "iPhone 16 Pro",
      image: "/image/amanz-cJ__vN6h7v4-unsplash.jpg",
      price: "₦1,299,000",
      colors: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"],
      tag: "New"
    },
    {
      name: "iPhone 16",
      image: "/image/amanz-FkEfFVrbM3o-unsplash.jpg",
      price: "₦999,000",
      colors: ["Black", "White", "Pink", "Teal", "Ultramarine"],
      tag: "New"
    },
    {
      name: "iPhone 15 Pro Max",
      image: "/image/rohan-krishnan-Zlh4k-DJYI8-unsplash.jpg",
      price: "₦1,199,000",
      colors: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"],
      tag: null
    },
    {
      name: "iPhone 15",
      image: "/image/rahul-mishra-wHTh9uA2QCE-unsplash.jpg",
      price: "₦849,000",
      colors: ["Black", "Blue", "Green", "Yellow", "Pink"],
      tag: null
    },
    {
      name: "iPhone 14",
      image: "/image/thai-nguyen-M32wJj7Q3UA-unsplash.jpg",
      price: "₦699,000",
      colors: ["Midnight", "Starlight", "Blue", "Purple", "Red"],
      tag: null
    },
    {
      name: "iPhone 13",
      image: "/image/shreyas-chaudhari-bS54zKd-4zQ-unsplash.jpg",
      price: "₦599,000",
      colors: ["Pink", "Blue", "Midnight", "Starlight", "Red"],
      tag: null
    },
    {
      name: "iPhone 12",
      image: "/image/thai-nguyen-H2T6ZHnRpc0-unsplash.jpg",
      price: "₦499,000",
      colors: ["Black", "White", "Red", "Blue", "Green"],
      tag: null
    },
    {
      name: "iPhone 11",
      image: "/image/arun-kuttiyani-4mE-TK7_TSM-unsplash.jpg",
      price: "₦399,000",
      colors: ["Black", "White", "Red", "Yellow", "Green", "Purple"],
      tag: null
    }
  ];
  const samsungPhones = [
    {
      name: "Galaxy S24 Ultra",
      image: "/image/zana-latif-aVsbUg8UPvg-unsplash.jpg",
      price: "₦1,399,000",
      colors: ["Titanium Black", "Titanium Gray", "Titanium Violet", "Titanium Yellow"],
      tag: "New"
    },
    {
      name: "Galaxy S24+",
      image: "/image/dhruv-vishwakarma-ytfSiu03uYM-unsplash.jpg",
      price: "₦1,099,000",
      colors: ["Onyx Black", "Marble Gray", "Cobalt Violet", "Amber Yellow"],
      tag: "New"
    },
    {
      name: "Galaxy S24",
      image: "/image/nguyen-trung-97dVdTl6P_Q-unsplash.jpg",
      price: "₦899,000",
      colors: ["Onyx Black", "Marble Gray", "Cobalt Violet", "Amber Yellow"],
      tag: "New"
    },
   
    {
      name: "Galaxy Z Flip 5",
      image: "/image/pasqualino-capobianco-jJAFznI3MG0-unsplash.jpg",
      price: "₦999,000",
      colors: ["Mint", "Graphite", "Cream", "Lavender"],
      tag: "Foldable"
    },
    {
      name: "Galaxy S23 Ultra",
      image: "/image/thai-nguyen-HKwbLKMLQ1g-unsplash.jpg",
      price: "₦1,199,000",
      colors: ["Phantom Black", "Green", "Cream", "Lavender"],
      tag: null
    },
    {
      name: "Galaxy S23",
      image: "/image/onur-binay-ZRAZhDk5zaE-unsplash.jpg",
      price: "₦749,000",
      colors: ["Phantom Black", "Cream", "Green", "Lavender"],
      tag: null
    },
    {
      name: "Galaxy A54",
      image: "/image/nguyen-trung-97dVdTl6P_Q-unsplash (1).jpg",
      price: "₦449,000",
      colors: ["Awesome Graphite", "Awesome Violet", "Awesome Lime"],
      tag: null
    }
  ];

function Home() {
    return (
        <div>
         <section 
  className="text-white py-16 px-6 text-center bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: "url('/image/onur-binay-_RpPMkqTTTg-unsplash.jpg')" }}
>
  <h1 className="text-4xl font-extrabold mb-4 drop-shadow-2xl">Welcome to Penny Gadget</h1>
  <p className="text-lg mb-6 drop-shadow-lg">Find the latest smartphones and accessories at the best prices.</p>
  <Link to="/products">
  <button className="bg-white text-blue-600 font-semibold px-6 py-2 rounded-full shadow hover:bg-gray-100 transition">
    Shop Now
  </button></Link>
</section>
      <section className="p-6">
        <h2 className="text-2xl font-bold text-center mb-6">Featured Products</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {featured.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md p-2 hover:scale-105 transition-transform"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-40 object-cover rounded-md"
              />
              <p className="text-center mt-2 font-medium text-gray-700">
                {item.name}
              </p>
            </div>
            
          ))}

        </div>
                   <div className="m-4 p-2 flex items-center justify-center hover:scale-105"> <Link to="/Products/"><button className="bg-white text-blue-600 font-semibold px-6 py-2 rounded-full shadow hover:bg-gray-100 transition">
          View all products
        </button></Link>
        </div>
      </section>
      
 <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('/image/igor-omilaev-3EYu6B86yWk-unsplash.jpg')",
          backgroundPosition: 'center center'
        }}
      >
        {/* Gradient Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70"></div>
      </div>

      {/* Content Container */}
      <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="mb-6 animate-fade-in">
          <span className="inline-block bg-white/10 backdrop-blur-md text-white text-sm px-4 py-2 rounded-full border border-white/20">
            ✨ New Arrival
          </span>
        </div>

        {/* Main Content */}
        <div className="text-center max-w-4xl">
          {/* Title */}
          <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 tracking-tight">
            iPhone 17 Pro Max
          </h1>
          
          {/* Subtitle */}
          <p className="text-white/90 text-lg sm:text-xl lg:text-2xl mb-8 font-light">
            The most powerful iPhone ever. Experience titanium design.
          </p>

          {/* Price Tag */}
          <div className="mb-8">
            <span className="text-white text-3xl sm:text-4xl font-bold">
              From ₦1,299,000
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <button className="bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Shop Now
            </button>
            <button className="bg-transparent text-orange-500 px-8 py-4 rounded-full font-semibold text-lg border-2 border-white hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105">
              Learn More
            </button>
          </div>

          {/* Feature Pills - Now inside main content on mobile */}
          <div className="grid grid-cols-2 sm:hidden gap-2 mt-8">
            <div className="bg-white/10 backdrop-blur-md text-white text-xs px-3 py-2 rounded-full border border-white/20 text-center">
              📱 A18 Pro Chip
            </div>
            <div className="bg-white/10 backdrop-blur-md text-white text-xs px-3 py-2 rounded-full border border-white/20 text-center">
              📷 48MP Camera
            </div>
            <div className="bg-white/10 backdrop-blur-md text-white text-xs px-3 py-2 rounded-full border border-white/20 text-center">
              🔋 All-Day Battery
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg 
            className="w-6 h-6 text-white" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>

      {/* Optional: Feature Pills at Bottom - Hidden on mobile, shown on larger screens */}
      <div className="absolute bottom-20 left-0 right-0 px-4 hidden sm:block">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-4">
          <div className="bg-white/10 backdrop-blur-md text-white text-sm px-4 py-2 rounded-full border border-white/20">
            📱 A18 Pro Chip
          </div>
          <div className="bg-white/10 backdrop-blur-md text-white text-sm px-4 py-2 rounded-full border border-white/20">
            📷 48MP Camera
          </div>
          <div className="bg-white/10 backdrop-blur-md text-white text-sm px-4 py-2 rounded-full border border-white/20">
            🔋 All-Day Battery
          </div>
        </div>
      </div>
    </section>
    
<section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Shop iPhone
          </h2>
          <p className="text-xl text-gray-600">
            Find the perfect iPhone for you
          </p>
        </div>

        {/* iPhone Grid */}
        <div className="flex flex-col md:flex-row md:overflow-x-auto md:gap-6 gap-8 mb-12 md:pb-4">
          {iphones.map((iphone, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative group md:min-w-[320px] md:flex-shrink-0"
            >
              {/* New Tag */}
              {iphone.tag && (
                <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-semibold z-10">
                  {iphone.tag}
                </div>
              )}

              {/* Product Image */}
              <div className="mb-6 overflow-hidden rounded-xl">
                <img 
                  src={iphone.image} 
                  alt={iphone.name}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Info */}
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {iphone.name}
                </h3>
                <p className="text-xl font-semibold text-gray-700 mb-4">
                  From {iphone.price}
                </p>

                {/* Color Options */}
                <div className="flex justify-center gap-2 mb-6">
                  {iphone.colors.slice(0, 4).map((color, i) => (
                    <div 
                      key={i}
                      className="w-6 h-6 rounded-full border-2 border-gray-300 bg-gradient-to-br from-gray-400 to-gray-600"
                      title={color}
                    ></div>
                  ))}
                  {iphone.colors.length > 4 && (
                    <span className="text-sm text-gray-500 self-center">
                      +{iphone.colors.length - 4}
                    </span>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-3">
                  <button className="w-full bg-blue-600 text-blue py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors">
                    Buy Now
                  </button>
                  <button className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show More Button */}
        <div className="text-center">
          <button className="bg-blue-500 text-blue-500 px-10 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center gap-2">
            Show More iPhone Products
            <svg 
              className="w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('/image/amanz-mzNVfDZMUPA-unsplash.jpg')",
          backgroundPosition: 'center center'
        }}
      >
        {/* Gradient Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/40 via-purple-900/50 to-black/70"></div>
      </div>

      {/* Content Container */}
      <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="mb-6 animate-fade-in">
          <span className="inline-block bg-white/10 backdrop-blur-md text-white text-sm px-4 py-2 rounded-full border border-white/20">
            ✨ Latest Innovation
          </span>
        </div>

        {/* Main Content */}
        <div className="text-center max-w-4xl">
          {/* Title */}
          <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 tracking-tight drop-shadow-2xl">
            Galaxy S25
          </h1>
          
          {/* Subtitle */}
          <p className="text-white/90 text-lg sm:text-xl lg:text-2xl mb-8 font-light drop-shadow-lg">
            Epic in every way. Meet the ultimate Galaxy experience.
          </p>

          {/* Price Tag */}
          <div className="mb-8">
            <span className="text-white text-3xl sm:text-4xl font-bold drop-shadow-xl">
              From ₦1,499,000
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md mx-auto">
            <button className="w-full sm:w-auto bg-purple-600 text-black px-8 py-4 rounded-full font-semibold text-base sm:text-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Shop Now
            </button>
            <button className="w-full sm:w-auto bg-purple-600 text-purple-600 px-8 py-4 rounded-full font-semibold text-base sm:text-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 shadow-xl">
         Learn More
            </button>
          </div>
        </div>
          {/* Optional: Feature Pills at Bottom */}
      <div className="grid grid-cols-2 sm:hidden gap-2 mt-8">
  <div className="bg-white/10 backdrop-blur-md text-white text-xs px-3 py-2 rounded-full border border-white/20 text-center">
    🚀 Snapdragon 8 Gen 4
  </div>
  <div className="bg-white/10 backdrop-blur-md text-white text-xs px-3 py-2 rounded-full border border-white/20 text-center">
    📷 200MP Camera
  </div>
  <div className="bg-white/10 backdrop-blur-md text-white text-xs px-3 py-2 rounded-full border border-white/20 text-center">
    🖊️ S Pen Included
  </div>
  <div className="bg-white/10 backdrop-blur-md text-white text-xs px-3 py-2 rounded-full border border-white/20 text-center">
    🔋 5000mAh Battery
  </div>
</div>
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg 
            className="w-6 h-6 text-white" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>

     
<div className="absolute bottom-20 left-0 right-0 px-4 hidden sm:block">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-4">
          <div className="bg-white/10 backdrop-blur-md text-white text-sm px-4 py-2 rounded-full border border-white/20 text-center">
            🚀 Snapdragon 8 Gen 4
          </div>
          <div className="bg-white/10 backdrop-blur-md text-white text-sm px-4 py-2 rounded-full border border-white/20 text-center">
            📷 200MP Camera
          </div>
          <div className="bg-white/10 backdrop-blur-md text-white text-sm px-4 py-2 rounded-full border border-white/20 text-center">
            🖊️ S Pen Included
          </div>
          <div className="bg-white/10 backdrop-blur-md text-white text-sm px-4 py-2 rounded-full border border-white/20 text-center">
            🔋 5000mAh Battery
          </div>
        </div>
      </div>

    
</section>
   <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Shop Samsung Galaxy
          </h2>
          <p className="text-xl text-gray-600">
            Experience innovation with Samsung's flagship devices
          </p>
        </div>

        {/* Samsung Grid */}
        <div className="flex flex-col md:flex-row md:overflow-x-auto md:gap-6 gap-8 mb-12 md:pb-4">
          {samsungPhones.map((phone, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative group md:min-w-[320px] md:flex-shrink-0"
            >
              {/* Tag */}
              {phone.tag && (
                <div className="absolute top-4 right-4 bg-purple-600 text-white text-xs px-3 py-1 rounded-full font-semibold z-10">
                  {phone.tag}
                </div>
              )}

              {/* Product Image */}
              <div className="mb-6 overflow-hidden rounded-xl">
                <img 
                  src={phone.image} 
                  alt={phone.name}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Info */}
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {phone.name}
                </h3>
                <p className="text-xl font-semibold text-gray-700 mb-4">
                  From {phone.price}
                </p>

                {/* Color Options */}
                <div className="flex justify-center gap-2 mb-6">
                  {phone.colors.slice(0, 4).map((color, i) => (
                    <div 
                      key={i}
                      className="w-6 h-6 rounded-full border-2 border-gray-300 bg-gradient-to-br from-purple-400 to-purple-600"
                      title={color}
                    ></div>
                  ))}
                  {phone.colors.length > 4 && (
                    <span className="text-sm text-gray-500 self-center">
                      +{phone.colors.length - 4}
                    </span>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-3">
                  <button className="w-full bg-purple-600 text-black py-3 rounded-full font-semibold hover:bg-purple-700 transition-colors">
                    Buy Now
                  </button>
                  <button className="w-full border-2 border-purple-600 text-purple-600 py-3 rounded-full font-semibold hover:bg-purple-50 transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show More Button */}
        <div className="text-center">
          <button className="bg-gray-900 text-purple-600 px-10 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center gap-2">
            Show More Samsung Products
            <svg 
              className="w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
      <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">PG</h3>
            <p className="text-sm mb-4">
              Your trusted destination for the latest smartphones and mobile accessories. Quality products at competitive prices.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://www.instagram.com/penny.mizzy/" className="hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://x.com/pennymizzy" className="hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shop</a></li>
              <li><a href="#" className="hover:text-white transition-colors">iPhone</a></li>
              <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Warranty</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin size={16} className="mr-2 mt-1 flex-shrink-0" />
                <span>No 24, Praize Plaza New Ife Road, Ibadan Oyo State</span>
              </li>
              <li className="flex items-center">
                <Phone size={16} className="mr-2 flex-shrink-0" />
                <span>08144663199</span>
              </li>
              <li className="flex items-center">
                <Mail size={16} className="mr-2 flex-shrink-0" />
                <span>pennymizzy123@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-white text-lg font-semibold mb-2">Subscribe to Our Newsletter</h4>
            <p className="text-sm mb-4">Get the latest updates on new products and exclusive deals!</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
              />
              <button className="px-6 py-2 bg-blue-600 text-black rounded-lg hover:bg-blue-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2025 PennyGadget All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
        </div>
    )
}
export default Home;