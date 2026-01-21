import React, { useState, useEffect } from "react";
import {
  FaShoppingBag,
  FaTshirt,
  FaShoePrints,
  FaShoppingCart,
  FaTimes,
  FaCreditCard,
  FaCheckCircle,
  FaWhatsapp,
  FaStar,
  FaFire,
  FaTag
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const ProductStore = () => {
  const products = {
    shirt: [
      {
        id: 1,
        name: "Classic White T-Shirt",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
        description: "Premium cotton white t-shirt with a comfortable fit."
      },
      {
        id: 2,
        name: "Blue Denim Shirt",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
        description: "Stylish denim shirt for casual and smart outfits."
      },
      {
        id: 3,
        name: "Black Polo Shirt",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf",
        description: "Breathable polo shirt suitable for outings."
      }
    ],
    bag: [
      {
        id: 4,
        name: "Leather Backpack",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
        description: "Premium leather backpack perfect for work and travel."
      },
      {
        id: 5,
        name: "Canvas Tote Bag",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7",
        description: "Eco-friendly tote bag for daily use."
      },
      {
        id: 6,
        name: "Travel Duffel Bag",
        price: 69.99,
        image: "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7",
        description: "Spacious duffel bag for trips and gym."
      }
    ],
    shoes: [
      {
        id: 7,
        name: "Running Sneakers",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
        description: "Lightweight sneakers with cushioned sole."
      },
      {
        id: 8,
        name: "Leather Loafers",
        price: 99.99,
        image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509",
        description: "Elegant loafers for office and formal wear."
      },
      {
        id: 9,
        name: "Canvas Sneakers",
        price: 54.99,
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86",
        description: "Casual sneakers for everyday fashion."
      }
    ]
  };

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [purchased, setPurchased] = useState(false);
  
  // Payment form state
  const [paymentInfo, setPaymentInfo] = useState({
    name: "",
    email: ""
  });
  const [formErrors, setFormErrors] = useState({});

  // Load Paystack script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((p) => p.id === product.id);
      if (exist) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setShowCart(true);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const validateForm = () => {
    const errors = {};
    
    if (!paymentInfo.name.trim()) {
      errors.name = "Name is required";
    }
    
    if (!paymentInfo.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(paymentInfo.email)) {
      errors.email = "Email is invalid";
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const initiatePaystackPayment = () => {
    if (validateForm()) {
      const handler = window.PaystackPop.setup({
        key: 'pk_test_1212c8f6e14ba6d2e7c432249015a6104a0041d1', 
        email: paymentInfo.email,
        amount: total * 100 * 1650,
        currency: 'NGN',
        ref: 'PS_' + Math.floor((Math.random() * 1000000000) + 1),
        metadata: {
          custom_fields: [
            {
              display_name: "Customer Name",
              variable_name: "customer_name",
              value: paymentInfo.name
            },
            {
              display_name: "Cart Items",
              variable_name: "cart_items",
              value: cart.map(item => `${item.name} (x${item.qty})`).join(', ')
            }
          ]
        },
        callback: function(response) {
          console.log('Payment successful! Reference: ' + response.reference);
          setCart([]);
          setShowCart(false);
          setPurchased(true);
          setPaymentInfo({
            name: "",
            email: ""
          });
          setFormErrors({});
          setTimeout(() => setPurchased(false), 5000);
        },
        onClose: function() {
          console.log('Payment window closed');
        }
      });
      handler.openIframe();
    }
  };

  const handleInputChange = (field, value) => {
    setPaymentInfo(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-24 md:bottom-8 right-4 md:right-8 z-50 group">
        <a
          href="https://wa.me/2347076408137"
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center"
        >
          <span className="absolute inline-flex h-16 w-16 rounded-full bg-green-400 opacity-75 animate-ping"></span>
          <span className="absolute inline-flex h-16 w-16 rounded-full bg-green-400 opacity-75 animate-pulse"></span>
          
          <div className="relative flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300">
            <FaWhatsapp className="text-white text-3xl" />
          </div>
          
          <span className="absolute right-20 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            Contact Us
            <span className="absolute top-1/2 -right-1 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900"></span>
          </span>
        </a>
      </div>

      {/* Sidebar */}
      <div className="hidden md:block w-64 bg-gray-900 text-white p-6">
        <h2 className="text-2xl font-bold mb-8">Kaycee Store</h2>

        <button
          onClick={() => { setSelectedCategory("shirt"); setSelectedProduct(null); }}
          className="flex items-center gap-3 w-full p-3 rounded hover:bg-gray-800 mb-3"
        >
          <FaTshirt /> Shirts
        </button>

        <button
          onClick={() => { setSelectedCategory("bag"); setSelectedProduct(null); }}
          className="flex items-center gap-3 w-full p-3 rounded hover:bg-gray-800 mb-3"
        >
          <FaShoppingBag /> Bags
        </button>

        <button
          onClick={() => { setSelectedCategory("shoes"); setSelectedProduct(null); }}
          className="flex items-center gap-3 w-full p-3 rounded hover:bg-gray-800"
        >
          <FaShoePrints /> Shoes
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-gray-900 text-white flex justify-around p-4 z-40">
        <button
          onClick={() => { setSelectedCategory("shirt"); setSelectedProduct(null); }}
          className="flex flex-col items-center gap-1"
        >
          <FaTshirt size={20} />
          <span className="text-xs">Shirts</span>
        </button>
        <button
          onClick={() => { setSelectedCategory("bag"); setSelectedProduct(null); }}
          className="flex flex-col items-center gap-1"
        >
          <FaShoppingBag size={20} />
          <span className="text-xs">Bags</span>
        </button>
        <button
          onClick={() => { setSelectedCategory("shoes"); setSelectedProduct(null); }}
          className="flex flex-col items-center gap-1"
        >
          <FaShoePrints size={20} />
          <span className="text-xs">Shoes</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-6 pb-20 md:pb-6">
        {/* Welcome Banner - Only shown when no category is selected */}
        {!selectedCategory && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white p-6 md:p-8 rounded-2xl mb-6 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-24 -mb-24"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <FaFire className="text-yellow-300 animate-pulse" size={24} />
                <span className="text-sm font-semibold bg-yellow-300 text-blue-900 px-3 py-1 rounded-full">
                  Hot Deals
                </span>
              </div>
              <h2 className="text-2xl md:text-4xl font-bold mb-2">Welcome to Kaycee Store</h2>
              <p className="text-blue-100 text-sm md:text-base">Discover amazing products at great prices. Shop shirts, bags, and shoes!</p>
            </div>
          </motion.div>
        )}

        {/* Stats/Features Section - Only shown when no category is selected */}
        {!selectedCategory && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center"
            >
              <FaShoppingBag className="text-blue-600 mx-auto mb-2" size={28} />
              <p className="font-bold text-lg">9+</p>
              <p className="text-xs text-gray-600">Products</p>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center"
            >
              <FaStar className="text-yellow-500 mx-auto mb-2" size={28} />
              <p className="font-bold text-lg">4.9</p>
              <p className="text-xs text-gray-600">Rating</p>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center"
            >
              <FaCheckCircle className="text-green-600 mx-auto mb-2" size={28} />
              <p className="font-bold text-lg">Fast</p>
              <p className="text-xs text-gray-600">Shipping</p>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-center"
            >
              <FaTag className="text-purple-600 mx-auto mb-2" size={28} />
              <p className="font-bold text-lg">Sale</p>
              <p className="text-xs text-gray-600">Best Deals</p>
            </motion.div>
          </div>
        )}
        
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl md:text-2xl font-bold capitalize">
            {selectedCategory || "Select a category"}
          </h1>

          <button onClick={() => setShowCart(true)} className="relative">
            <FaShoppingCart size={22} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                {cart.length}
              </span>
            )}
          </button>
        </div>

        {purchased && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 rounded-lg mb-6 flex items-center gap-3 shadow-lg"
          >
            <FaCheckCircle size={24} />
            <div>
              <p className="font-bold">Purchase Successful!</p>
              <p className="text-sm">Your order has been placed successfully.</p>
            </div>
          </motion.div>
        )}

        {selectedCategory && !selectedProduct && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {products[selectedCategory].map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedProduct(product)}
                className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all cursor-pointer overflow-hidden border border-gray-100 group"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    className="h-40 md:h-48 w-full object-cover group-hover:scale-110 transition-transform duration-300" 
                    alt={product.name} 
                  />
                  <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                    NEW
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-sm md:text-base mb-1">{product.name}</h3>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400" size={12} />
                    ))}
                    <span className="text-xs text-gray-500 ml-1">(4.9)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-blue-600 font-bold text-lg">${product.price}</p>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                      className="bg-blue-600 text-white px-3 py-1 rounded-lg text-xs hover:bg-blue-700 transition"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {selectedProduct && (
          <motion.div className="bg-white p-4 md:p-6 rounded shadow max-w-4xl">
            <button onClick={() => setSelectedProduct(null)} className="mb-4 text-blue-600">
              ← Back
            </button>
            <img src={selectedProduct.image} className="h-60 md:h-80 w-full object-cover rounded mb-4" alt={selectedProduct.name} />
            <h2 className="text-xl md:text-2xl font-bold">{selectedProduct.name}</h2>
            <p className="text-lg md:text-xl text-blue-600 mb-4">${selectedProduct.price}</p>
            <p className="mb-6 text-sm md:text-base">{selectedProduct.description}</p>
            <button
              onClick={() => addToCart(selectedProduct)}
              className="bg-blue-600 text-white w-full py-3 rounded hover:bg-blue-700 transition"
            >
              Add to Cart
            </button>
          </motion.div>
        )}
      </div>

      {/* CART + CHECKOUT */}
      <AnimatePresence>
        {showCart && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed top-0 right-0 w-full md:w-[480px] h-full bg-gradient-to-br from-gray-50 to-white shadow-2xl z-50 overflow-y-auto"
          >
            <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 p-4 md:p-6 flex items-center justify-between z-10">
              <h2 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Shopping Cart
              </h2>
              <button 
                onClick={() => {
                  setShowCart(false);
                  setFormErrors({});
                }} 
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <FaTimes size={20} className="text-gray-600" />
              </button>
            </div>

            <div className="p-4 md:p-6">
              {cart.length === 0 ? (
                <div className="text-center py-12"> 
                  <FaShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500 text-lg">Your cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="space-y-3 md:space-y-4 mb-6">
                    {cart.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex gap-3 md:gap-4 bg-white p-3 md:p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition"
                      >
                        <img 
                          src={item.image} 
                          className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-lg"
                          alt={item.name}
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 mb-1 text-sm md:text-base">{item.name}</h3>
                          <p className="text-xs md:text-sm text-gray-500">Quantity: {item.qty}</p>
                          <p className="text-blue-600 font-bold mt-1 md:mt-2">
                            ${(item.price * item.qty).toFixed(2)}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 md:p-6 rounded-xl border border-blue-100 mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600 text-sm md:text-base">Subtotal</span>
                      <span className="font-semibold">${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600 text-sm md:text-base">Shipping</span>
                      <span className="font-semibold text-green-600">Free</span>
                    </div>
                    <div className="border-t border-blue-200 my-3"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-base md:text-lg font-bold text-gray-800">Total</span>
                      <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        ${total.toFixed(2)}
                      </span>
                    </div>
                    <div className="mt-2 text-sm text-gray-600">
                      ≈ ₦{(total * 1650).toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                    </div>
                  </div>

                  {/* Payment Information Form */}
                  <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100 space-y-4 md:space-y-5 mb-6">
                    <h3 className="font-bold text-lg text-gray-800 mb-4">Payment Information</h3>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={paymentInfo.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className={`w-full p-3 rounded-lg border-2 ${
                          formErrors.name ? "border-red-500" : "border-gray-200"
                        } focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition`}
                        placeholder="John Doe"
                      />
                      {formErrors.name && (
                        <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={paymentInfo.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className={`w-full p-3 rounded-lg border-2 ${
                          formErrors.email ? "border-red-500" : "border-gray-200"
                        } focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition`}
                        placeholder="john@example.com"
                      />
                      {formErrors.email && (
                        <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>
                      )}
                    </div>

                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                      <div className="flex items-center gap-2 text-green-700 mb-2">
                        <FaCheckCircle />
                        <span className="font-semibold text-sm">Secure Payment with Paystack</span>
                      </div>
                      <p className="text-xs text-gray-600">
                        Your card details will be securely processed by Paystack. We accept cards, bank transfers, and USSD.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={initiatePaystackPayment}
                    className="w-full py-3 md:py-4 rounded-xl font-bold text-base md:text-lg text-white bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg hover:shadow-xl transition transform hover:scale-[1.02] flex items-center justify-center gap-2"
                  >
                    <FaCreditCard /> Pay ₦{(total * 1650).toLocaleString('en-NG', { minimumFractionDigits: 2 })} with Paystack
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-2 text-xs md:text-sm text-gray-500">
                    <span className="text-green-600">🔒</span>
                    <span>Powered by Paystack - Secure & Trusted</span>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductStore;