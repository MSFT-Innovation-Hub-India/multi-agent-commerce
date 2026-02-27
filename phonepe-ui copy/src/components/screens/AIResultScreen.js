import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  Store, 
  Star,
  Shield,
  Edit3,
  X,
  TrendingUp,
  Zap,
  DollarSign,
  Truck,
  ThumbsUp,
  Plus,
  Minus,
  ShoppingBag,
  Search,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Send,
  Mic
} from 'lucide-react';
import './AIResultScreen.css';

const AIResultScreen = ({ query, onBack, onApprove, onReprocess, onCancel, onGoToUPIPin }) => {
  const [showWhyModal, setShowWhyModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showItemsModal, setShowItemsModal] = useState(false);
  const [altCardIndex, setAltCardIndex] = useState(0);
  const [showAlternatives, setShowAlternatives] = useState(false);
  const [selectedSellerIndex, setSelectedSellerIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Chat state
  const [messages, setMessages] = useState([]);
  const [currentTypingMessage, setCurrentTypingMessage] = useState('');
  const [isAgentTyping, setIsAgentTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [conversationComplete, setConversationComplete] = useState(false);
  const chatContentRef = useRef(null);
  const typingRef = useRef(null);
  
  const [constraints, setConstraints] = useState({
    budget: '5000',
    deliveryPriority: 'fast',
    sellerPreference: 'any'
  });

  // All sellers data with pricing multipliers
  const sellers = [
    {
      id: 0,
      name: 'Swiggy Instamart',
      rating: 4.8,
      reviews: 2453,
      deliveryTime: '13 mins',
      priceMultiplier: 1.0, // Base price
      scores: { price: 92, delivery: 88, trust: 95 },
      badge: 'Best Match',
      reason: 'Lowest price with fastest delivery in your area'
    },
    {
      id: 1,
      name: 'Amazon Fresh',
      rating: 4.6,
      reviews: 3892,
      deliveryTime: '25 mins',
      priceMultiplier: 1.08, // 8% more expensive
      scores: { price: 84, delivery: 72, trust: 94 },
      badge: null,
      reason: 'Higher prices and slower delivery than top match'
    },
    {
      id: 2,
      name: 'BigBasket',
      rating: 4.5,
      reviews: 5621,
      deliveryTime: '35 mins',
      priceMultiplier: 1.12, // 12% more expensive
      scores: { price: 78, delivery: 65, trust: 92 },
      badge: null,
      reason: 'Good selection but higher prices and longer delivery'
    }
  ];

  // Items state with quantities - cart items from conversation
  const [items, setItems] = useState([
    { id: 1, name: 'Whole Wheat Bread', quantity: 1, unit: 'pack', price: 45 },
    { id: 2, name: 'Quaker Oats', quantity: 1, unit: 'kg', price: 320 },
    { id: 3, name: 'Apple AirPods Max', quantity: 1, unit: 'piece', price: 56900 },
  ]);

  // Available vegetables to add
  const availableItems = [
    { id: 101, name: 'Cucumber', unit: 'kg', price: 40 },
    { id: 102, name: 'Radish', unit: 'kg', price: 35 },
    { id: 103, name: 'Beetroot', unit: 'kg', price: 50 },
    { id: 104, name: 'Pumpkin', unit: 'kg', price: 30 },
    { id: 105, name: 'Drumstick', unit: 'bunch', price: 45 },
    { id: 106, name: 'Ridge Gourd', unit: 'kg', price: 55 },
    { id: 107, name: 'Snake Gourd', unit: 'kg', price: 50 },
    { id: 108, name: 'Raw Banana', unit: 'kg', price: 40 },
  ];

  // Calculate totals
  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const calculateOriginalTotal = () => {
    return Math.round(calculateTotal() * 1.12); // 12% markup as original
  };

  // Type out a message character by character
  const typeMessage = (message, onComplete) => {
    let charIndex = 0;
    setCurrentTypingMessage('');
    setIsAgentTyping(true);
    
    typingRef.current = setInterval(() => {
      if (charIndex < message.length) {
        setCurrentTypingMessage(message.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typingRef.current);
        setIsAgentTyping(false);
        setCurrentTypingMessage('');
        if (onComplete) onComplete();
      }
    }, 20);
  };

  // Initial agent message with cart summary
  useEffect(() => {
    const timer = setTimeout(() => {
      const cartMessage = "Done! 🎉 I found the best deal with Swiggy Instamart — fastest delivery in just 13 mins!\n\nYour cart:\n• Bread — ₹45\n• Oats — ₹320\n• Apple AirPods Max — ₹56,900\n\nTotal: ₹57,265\n\nReady to checkout?";
      typeMessage(cartMessage, () => {
        setMessages([{ type: 'agent', text: cartMessage }]);
      });
    }, 500);
    
    return () => {
      clearTimeout(timer);
      if (typingRef.current) clearInterval(typingRef.current);
    };
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    if (chatContentRef.current) {
      chatContentRef.current.scrollTop = chatContentRef.current.scrollHeight;
    }
  }, [messages, currentTypingMessage, liveTranscript]);

  // Handle user confirmation
  const handleUserConfirm = (userMessage) => {
    setMessages(prev => [...prev, { type: 'user', text: userMessage }]);
    
    setTimeout(() => {
      const confirmMessage = "Taking you to payment... 💳";
      typeMessage(confirmMessage, () => {
        setMessages(prev => [...prev, { type: 'agent', text: confirmMessage }]);
        setConversationComplete(true);
        
        // Go to UPI PIN after a brief moment
        setTimeout(() => {
          if (onGoToUPIPin) {
            onGoToUPIPin();
          }
        }, 1200);
      });
    }, 600);
  };

  const handleSend = () => {
    if (inputValue.trim()) {
      handleUserConfirm(inputValue);
      setInputValue('');
    }
  };

  // Voice recognition - inline in chat, auto-sends
  const handleMicClick = () => {
    if (isListening) {
      setIsListening(false);
      if (liveTranscript.trim()) {
        handleUserConfirm(liveTranscript);
      }
      setLiveTranscript('');
    } else {
      setIsListening(true);
      setLiveTranscript('');
      
      const expectedMessage = "Yes, let's do it";
      const words = expectedMessage.split(' ');
      let wordIndex = 0;
      
      const transcribeInterval = setInterval(() => {
        if (wordIndex < words.length) {
          setLiveTranscript(prev => prev + (prev ? ' ' : '') + words[wordIndex]);
          wordIndex++;
        } else {
          clearInterval(transcribeInterval);
          setTimeout(() => {
            setIsListening(false);
            handleUserConfirm(expectedMessage);
            setLiveTranscript('');
          }, 800);
        }
      }, 180);
    }
  };

  const updateQuantity = (id, delta) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const addItem = (newItem) => {
    const existingItem = items.find(item => item.id === newItem.id);
    if (existingItem) {
      updateQuantity(newItem.id, 1);
    } else {
      setItems([...items, { ...newItem, quantity: 1 }]);
    }
    setSearchQuery('');
  };

  const filteredAvailableItems = availableItems.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    !items.find(i => i.id === item.id)
  );

  // Get current selected seller
  const selectedSeller = sellers[selectedSellerIndex];

  // Calculate totals based on selected seller's price multiplier
  const baseTotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const currentTotal = Math.round(baseTotal * selectedSeller.priceMultiplier);
  const originalTotal = Math.round(currentTotal * 1.12); // 12% markup as original
  const savings = originalTotal - currentTotal;

  // Calculate price for each seller
  const getSellerPrice = (seller) => {
    return Math.round(baseTotal * seller.priceMultiplier);
  };

  // Get price difference from best seller
  const getPriceDifference = (seller) => {
    const sellerPrice = getSellerPrice(seller);
    const bestPrice = getSellerPrice(sellers[0]);
    return sellerPrice - bestPrice;
  };

  // Handle seller selection
  const handleSelectSeller = (index) => {
    setSelectedSellerIndex(index);
    setShowAlternatives(false);
  };

  return (
    <motion.div 
      className="ai-result-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Header */}
      <div className="result-header">
        <motion.button 
          className="back-btn"
          onClick={onBack}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft size={24} />
        </motion.button>
        <h1>Best Match Found</h1>
        <div className="header-spacer" />
      </div>

      <div className="result-content">
        {/* Success Badge */}
       

        {/* Query Display */}
        <motion.p 
          className="query-text"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          "{query}"
        </motion.p>

        {/* Main Result Card */}
        <motion.div 
          className="result-card main-seller-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {/* Best Match Badge */}
          {selectedSellerIndex === 0 && (
            <div className="best-match-badge">
              <CheckCircle size={12} />
              <span>Best Match</span>
            </div>
          )}

          {/* Seller Info */}
          <div className="seller-section">
            <div className="seller-avatar">
              <Store size={24} />
            </div>
            <div className="seller-info">
              <div className="seller-name-row">
                <span className="seller-name">{selectedSeller.name}</span>
                <motion.button 
                  className="why-seller-btn"
                  onClick={() => setShowWhyModal(true)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <HelpCircle size={16} />
                </motion.button>
              </div>
              <div className="seller-rating">
                <Star size={12} className="star-icon" />
                <span>{selectedSeller.rating}</span>
                <span className="reviews">({selectedSeller.reviews} reviews)</span>
              </div>
            </div>
            <div className="trust-score">
              <TrendingUp size={14} />
              <span>{selectedSeller.scores.trust}%</span>
            </div>
          </div>

          {/* Divider */}
          <div className="card-divider" />

          {/* Amount Section */}
          <div className="amount-section">
            <div className="amount-row">
              <span className="amount-label">Total Amount</span>
              <div className="amount-value-row">
                <span className="original-amount">₹{originalTotal}</span>
                <span className="final-amount">₹{currentTotal}</span>
              </div>
            </div>
            <div className="savings-badge">
              <Zap size={12} />
              <span>You save ₹{savings}</span>
            </div>
          </div>

          {/* Divider */}
          <div className="card-divider" />

          {/* Delivery Info */}
          <div className="delivery-section">
            <div className="delivery-item">
              <Clock size={18} className="delivery-icon" />
              <div className="delivery-text">
                <span className="delivery-label">Delivery Time</span>
                <span className="delivery-value">{selectedSeller.deliveryTime}</span>
              </div>
            </div>
            <motion.button 
              className="items-count-btn"
              onClick={() => setShowItemsModal(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingBag size={14} />
              <span>{items.length} items</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Show More Sellers */}
        <motion.button 
          className="show-more-btn"
          onClick={() => setShowAlternatives(!showAlternatives)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>{showAlternatives ? 'Show less' : 'Show more options'}</span>
          {showAlternatives ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </motion.button>

        {/* Alternative Sellers Carousel */}
        <AnimatePresence>
          {showAlternatives && (
            <motion.div 
              className="alternative-sellers-carousel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Left Arrow */}
              <motion.button
                className={`carousel-arrow left ${altCardIndex === 0 ? 'disabled' : ''}`}
                onClick={() => setAltCardIndex(Math.max(0, altCardIndex - 1))}
                whileHover={{ scale: altCardIndex === 0 ? 1 : 1.1 }}
                whileTap={{ scale: altCardIndex === 0 ? 1 : 0.9 }}
                disabled={altCardIndex === 0}
              >
                <ChevronLeft size={20} />
              </motion.button>

              {/* Card Container */}
              <div className="carousel-card-container">
                <AnimatePresence mode="wait">
                  {sellers.filter((_, i) => i !== selectedSellerIndex).map((seller, index) => (
                    index === altCardIndex && (
                      <motion.div 
                        key={seller.id}
                        className={`alternative-seller-card ${seller.id === 0 ? 'best-match' : ''}`}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => handleSelectSeller(seller.id)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="alt-seller-header">
                          <div className="alt-seller-avatar">
                            <Store size={18} />
                          </div>
                          <div className="alt-seller-info">
                            <div className="alt-seller-name-row">
                              <span className="alt-seller-name">{seller.name}</span>
                              {seller.id === 0 && (
                                <span className="alt-best-badge">Best Match</span>
                              )}
                            </div>
                            <div className="alt-seller-rating">
                              <Star size={10} className="star-icon" />
                              <span>{seller.rating}</span>
                              <span className="reviews">({seller.reviews})</span>
                            </div>
                          </div>
                          <div className="alt-trust-score">
                            <TrendingUp size={12} />
                            <span>{seller.scores.trust}%</span>
                          </div>
                        </div>

                        <div className="alt-seller-details">
                          <div className="alt-detail">
                            <span className="alt-detail-label">Price</span>
                            <div className="alt-detail-value">
                              <span className="alt-price">₹{getSellerPrice(seller)}</span>
                              {getPriceDifference(seller) > 0 && (
                                <span className="alt-price-diff">+₹{getPriceDifference(seller)}</span>
                              )}
                            </div>
                          </div>
                          <div className="alt-detail">
                            <span className="alt-detail-label">Delivery</span>
                            <span className="alt-detail-value">{seller.deliveryTime}</span>
                          </div>
                        </div>

                        <div className="alt-seller-reason">
                          <span>{seller.reason}</span>
                        </div>

                        <div className="select-seller-hint">
                          Tap to select this seller
                        </div>
                      </motion.div>
                    )
                  ))}
                </AnimatePresence>
              </div>

              {/* Right Arrow */}
              <motion.button
                className={`carousel-arrow right ${altCardIndex >= sellers.filter((_, i) => i !== selectedSellerIndex).length - 1 ? 'disabled' : ''}`}
                onClick={() => setAltCardIndex(Math.min(sellers.filter((_, i) => i !== selectedSellerIndex).length - 1, altCardIndex + 1))}
                whileHover={{ scale: altCardIndex >= sellers.filter((_, i) => i !== selectedSellerIndex).length - 1 ? 1 : 1.1 }}
                whileTap={{ scale: altCardIndex >= sellers.filter((_, i) => i !== selectedSellerIndex).length - 1 ? 1 : 0.9 }}
                disabled={altCardIndex >= sellers.filter((_, i) => i !== selectedSellerIndex).length - 1}
              >
                <ChevronRight size={20} />
              </motion.button>

              {/* Dots Indicator */}
              <div className="carousel-dots">
                {sellers.filter((_, i) => i !== selectedSellerIndex).map((_, index) => (
                  <button
                    key={index}
                    className={`carousel-dot ${index === altCardIndex ? 'active' : ''}`}
                    onClick={() => setAltCardIndex(index)}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Chat Interface at Bottom */}
      <div className="cart-chat-section">
        {/* Chat Messages */}
        <div className="cart-chat-messages" ref={chatContentRef}>
          {/* Agent Typing with Character-by-Character Effect */}
          <AnimatePresence>
            {isAgentTyping && currentTypingMessage && (
              <motion.div 
                className="cart-message-container agent"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="cart-ai-avatar">
                  <Sparkles size={14} />
                </div>
                <div className="cart-message-bubble agent-bubble">
                  <p style={{ whiteSpace: 'pre-line' }}>
                    {currentTypingMessage}
                    <span className="cart-typing-cursor">|</span>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Rendered Messages */}
          {messages.map((msg, index) => (
            <motion.div 
              key={index}
              className={`cart-message-container ${msg.type}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {msg.type === 'agent' && (
                <div className="cart-ai-avatar">
                  <Sparkles size={14} />
                </div>
              )}
              <div className={`cart-message-bubble ${msg.type}-bubble`}>
                <p style={{ whiteSpace: 'pre-line' }}>{msg.text}</p>
              </div>
            </motion.div>
          ))}

          {/* Inline Voice Input */}
          <AnimatePresence>
            {isListening && (
              <motion.div 
                className="cart-message-container user voice-input"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="cart-message-bubble user-bubble voice-bubble">
                  <div className="voice-input-content">
                    <div className="voice-indicator-inline">
                      <span className="voice-dot"></span>
                      <span className="voice-dot"></span>
                      <span className="voice-dot"></span>
                    </div>
                    {liveTranscript ? (
                      <p>{liveTranscript}<span className="cart-typing-cursor">|</span></p>
                    ) : (
                      <p className="voice-placeholder">Listening...</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Input Area */}
        <div className="cart-input-area">
          <div className="cart-input-container">
            <motion.button 
              className={`cart-mic-btn ${isListening ? 'listening' : ''}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleMicClick}
            >
              <Mic size={18} />
            </motion.button>
            <input
              type="text"
              placeholder="Say 'Yes, let's do it' to checkout..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <motion.button 
              className="cart-send-btn"
              onClick={handleSend}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={!inputValue.trim()}
            >
              <Send size={16} />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Edit Constraints Modal */}
      <AnimatePresence>
        {showEditModal && (
          <motion.div 
            className="edit-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="edit-modal"
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              transition={{ type: 'spring', damping: 25 }}
            >
              <div className="edit-modal-header">
                <h2>Edit Constraints</h2>
                <motion.button 
                  className="modal-close-btn"
                  onClick={() => setShowEditModal(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="edit-modal-content">
                {/* Budget */}
                <div className="constraint-group">
                  <label className="constraint-label">
                    <DollarSign size={16} />
                    <span>Maximum Budget</span>
                  </label>
                  <div className="budget-input-wrapper">
                    <span className="currency-symbol">₹</span>
                    <input
                      type="number"
                      value={constraints.budget}
                      onChange={(e) => setConstraints({...constraints, budget: e.target.value})}
                      className="budget-input"
                    />
                  </div>
                </div>

                {/* Delivery Priority */}
                <div className="constraint-group">
                  <label className="constraint-label">
                    <Truck size={16} />
                    <span>Delivery Priority</span>
                  </label>
                  <div className="radio-options">
                    {[
                      { value: 'fast', label: 'Fastest delivery', sublabel: 'May cost more' },
                      { value: 'balanced', label: 'Balanced', sublabel: 'Good speed & price' },
                      { value: 'cheap', label: 'Cheapest option', sublabel: 'Slower delivery OK' }
                    ].map((option) => (
                      <motion.button
                        key={option.value}
                        className={`radio-option ${constraints.deliveryPriority === option.value ? 'selected' : ''}`}
                        onClick={() => setConstraints({...constraints, deliveryPriority: option.value})}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="radio-circle">
                          {constraints.deliveryPriority === option.value && <div className="radio-dot" />}
                        </div>
                        <div className="radio-text">
                          <span className="radio-label">{option.label}</span>
                          <span className="radio-sublabel">{option.sublabel}</span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Seller Preference */}
                <div className="constraint-group">
                  <label className="constraint-label">
                    <ThumbsUp size={16} />
                    <span>Seller Preference</span>
                  </label>
                  <div className="chip-options">
                    {[
                      { value: 'any', label: 'Any seller' },
                      { value: 'top-rated', label: 'Top rated only' },
                      { value: 'verified', label: 'Verified only' }
                    ].map((option) => (
                      <motion.button
                        key={option.value}
                        className={`chip-option ${constraints.sellerPreference === option.value ? 'selected' : ''}`}
                        onClick={() => setConstraints({...constraints, sellerPreference: option.value})}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {option.label}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="edit-modal-footer">
                <motion.button 
                  className="apply-btn"
                  onClick={() => {
                    setShowEditModal(false);
                    if (onReprocess) {
                      const newQuery = `${query} (Budget: ₹${constraints.budget}, Delivery: ${constraints.deliveryPriority}, Seller: ${constraints.sellerPreference})`;
                      onReprocess(newQuery);
                    }
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <CheckCircle size={18} />
                  <span>Apply & Search Again</span>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Items Modal */}
      <AnimatePresence>
        {showItemsModal && (
          <motion.div 
            className="items-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowItemsModal(false)}
          >
            <motion.div 
              className="items-modal"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="items-modal-header">
                <h2>Your Items</h2>
                <motion.button 
                  className="modal-close-btn"
                  onClick={() => setShowItemsModal(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* Search/Add Items */}
              <div className="add-item-section">
                <div className="search-input-wrapper">
                  <Search size={18} />
                  <input
                    type="text"
                    placeholder="Search to add more items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="item-search-input"
                  />
                </div>
                
                {searchQuery && filteredAvailableItems.length > 0 && (
                  <div className="search-results">
                    {filteredAvailableItems.map(item => (
                      <motion.button
                        key={item.id}
                        className="search-result-item"
                        onClick={() => addItem(item)}
                        whileHover={{ backgroundColor: '#f8f4fc' }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="result-name">{item.name}</span>
                        <span className="result-price">₹{item.price}/{item.unit}</span>
                        <Plus size={18} className="add-icon" />
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>

              {/* Items List */}
              <div className="items-list">
                {items.map(item => (
                  <motion.div 
                    key={item.id} 
                    className="item-row"
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <div className="item-info">
                      <span className="item-name">{item.name}</span>
                      <span className="item-price">₹{item.price}/{item.unit}</span>
                    </div>
                    <div className="quantity-scroll-picker">
                      <motion.button 
                        className="scroll-arrow left"
                        onClick={() => updateQuantity(item.id, -1)}
                        whileTap={{ scale: 0.9 }}
                        disabled={item.quantity <= 1}
                      >
                        <ChevronLeft size={14} />
                      </motion.button>
                      <div className="scroll-numbers">
                        <span className="scroll-num prev">
                          {item.quantity > 1 ? item.quantity - 1 : ''}
                        </span>
                        <span className="scroll-num current">{item.quantity}</span>
                        <span className="scroll-num next">{item.quantity + 1}</span>
                      </div>
                      <motion.button 
                        className="scroll-arrow right"
                        onClick={() => updateQuantity(item.id, 1)}
                        whileTap={{ scale: 0.9 }}
                      >
                        <ChevronRight size={14} />
                      </motion.button>
                    </div>
                    <span className="item-total">₹{item.price * item.quantity}</span>
                  </motion.div>
                ))}
              </div>

              {/* Total Footer */}
              <div className="items-modal-footer">
                <div className="footer-total">
                  <span className="total-label">{items.length} items</span>
                  <div className="total-amount">
                    <span className="total-original">₹{originalTotal}</span>
                    <span className="total-final">₹{currentTotal}</span>
                  </div>
                </div>
                <motion.button 
                  className="done-btn"
                  onClick={() => setShowItemsModal(false)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Done
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Why This Seller Modal */}
      <AnimatePresence>
        {showWhyModal && (
          <motion.div 
            className="why-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowWhyModal(false)}
          >
            <motion.div 
              className="why-modal"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="why-modal-header">
                <h3>Why {selectedSeller.name}?</h3>
                <motion.button 
                  className="modal-close-btn"
                  onClick={() => setShowWhyModal(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="why-modal-content">
                <div className="score-breakdown">
                  <div className="score-item">
                    <span className="score-label">Price Fit</span>
                    <div className="score-bar-container">
                      <motion.div 
                        className="score-bar"
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedSeller.scores.price}%` }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                      />
                    </div>
                    <span className="score-value">{selectedSeller.scores.price}%</span>
                  </div>
                  <div className="score-item">
                    <span className="score-label">Delivery Speed</span>
                    <div className="score-bar-container">
                      <motion.div 
                        className="score-bar"
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedSeller.scores.delivery}%` }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                      />
                    </div>
                    <span className="score-value">{selectedSeller.scores.delivery}%</span>
                  </div>
                  <div className="score-item">
                    <span className="score-label">Seller Trust</span>
                    <div className="score-bar-container">
                      <motion.div 
                        className="score-bar trust"
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedSeller.scores.trust}%` }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                      />
                    </div>
                    <span className="score-value">{selectedSeller.scores.trust}%</span>
                  </div>
                </div>

                <p className="why-explanation-text">
                  {selectedSellerIndex === 0 ? (
                    <>This seller offers the best combination of competitive pricing within your ₹5,000 budget, 
                    fast {selectedSeller.deliveryTime} delivery, and excellent customer ratings. Compared to other sellers, 
                    {selectedSeller.name} scored highest on your priority: fast delivery.</>
                  ) : (
                    <>{selectedSeller.reason}. This seller has a {selectedSeller.rating} rating from {selectedSeller.reviews} reviews 
                    and offers {selectedSeller.deliveryTime} delivery.</>
                  )}
                </p>
              </div>

              <motion.button 
                className="got-it-btn"
                onClick={() => setShowWhyModal(false)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Got it
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AIResultScreen;
