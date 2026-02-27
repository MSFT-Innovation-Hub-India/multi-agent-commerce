import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Sparkles, Send, ChevronDown, ChevronLeft, ChevronRight, RotateCcw, Play, Mic, Store, Star, Clock, TrendingUp, CheckCircle, Zap, ShoppingBag, Package, MapPin, Home, X, HelpCircle } from 'lucide-react';
import './AIShoppingScreen.css';

const AIShoppingScreen = ({ 
  onBack, 
  onSendQuery, 
  onGoToCart, 
  onGoToUPIPin,
  messages = [],
  setMessages,
  conversationStep = 0,
  setConversationStep,
  paymentComplete = false,
  setPaymentComplete,
  paymentAmount = 57265
}) => {
  const [inputValue, setInputValue] = useState('');
  const [suggestionsExpanded, setSuggestionsExpanded] = useState(false);
  const [currentPromo, setCurrentPromo] = useState(0);
  const [currentTypingMessage, setCurrentTypingMessage] = useState('');
  const [isAgentTyping, setIsAgentTyping] = useState(false);
  const [showLoadingDots, setShowLoadingDots] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [showCartCard, setShowCartCard] = useState(false);
  const [showItemsModal, setShowItemsModal] = useState(false);
  const [showWhyModal, setShowWhyModal] = useState(false);
  const [showReorderModal, setShowReorderModal] = useState(false);
  const [items, setItems] = useState([
    { id: 1, name: 'Whole Wheat Bread', quantity: 1, unit: 'pack', price: 45 },
    { id: 2, name: 'Quaker Oats', quantity: 1, unit: 'kg', price: 320 },
    { id: 3, name: 'Apple AirPods Max', quantity: 1, unit: 'piece', price: 56900 },
  ]);
  const chatContentRef = useRef(null);
  const typingRef = useRef(null);
  const greetingInitiated = useRef(false);
  const paymentFlowInitiated = useRef(false);

  // Order data for success card
  const orderIdRef = useRef('#PHO' + Math.floor(10000000 + Math.random() * 90000000));
  const orderData = {
    orderId: orderIdRef.current,
    deliveryTime: '13 mins',
    address: 'Home - Koramangala, Bangalore',
    seller: 'Swiggy Instamart'
  };

  // Previous orders for reorder modal
  const previousOrders = [
    {
      id: 1,
      date: 'Jan 5, 2026',
      items: ['Whole Wheat Bread', 'Quaker Oats', 'Milk 1L'],
      total: 485,
      seller: 'Swiggy Instamart',
      itemCount: 3
    },
    {
      id: 2,
      date: 'Dec 28, 2025',
      items: ['Bananas', 'Apples', 'Oranges', 'Grapes'],
      total: 320,
      seller: 'BigBasket',
      itemCount: 4
    },
    {
      id: 3,
      date: 'Dec 20, 2025',
      items: ['Rice 5kg', 'Dal 1kg', 'Cooking Oil'],
      total: 875,
      seller: 'Amazon Fresh',
      itemCount: 3
    }
  ];

  // Cart data
  const cartData = {
    seller: 'Swiggy Instamart',
    rating: 4.8,
    reviews: 2453,
    deliveryTime: '13 mins',
    trustScore: 95,
    items: [
      { name: 'Bread', price: 45 },
      { name: 'Oats', price: 320 },
      { name: 'Apple AirPods Max', price: 56900 }
    ],
    total: 57265,
    originalTotal: 64137,
    savings: 6872
  };

  // Conversation flow with loading states
  const conversationFlow = [
    {
      user: "Yes, add them. But I also want to buy some good headphones.",
      agent: "Got it! I've added bread and oats to your cart. 🛒\n\nNow for headphones — are you looking for something for workouts, work calls, or just everyday listening?"
    },
    {
      user: "Everyday use, mostly music and calls. I use an iPhone.",
      agent: "Perfect! Do you have a budget in mind, or should I find you the absolute best regardless of price?"
    },
    {
      user: "No budget. Just get me the best.",
      agent: "Love it! Give me a moment to find the top picks for you...",
      showLoading: true,
      loadingDuration: 2500,
      followUp: "Here's what I found:\n\n🥇 Apple AirPods Max — ₹59,900\nPremium sound, seamless iPhone integration, spatial audio\n\n🥈 Sony WH-1000XM5 — ₹29,990\nIndustry-leading noise cancellation, 30hr battery\n\nSince you're on iPhone, I'd recommend the AirPods Max — the integration is unmatched for calls, music, and Siri."
    },
    {
      user: "Go with AirPods Max.",
      agent: "Excellent choice! I'll add it to your cart and find the best deal. One moment...",
      showLoading: true,
      loadingDuration: 2000,
      showCart: true,
      followUp: "Done! 🎉 I found the best deal with Swiggy Instamart — fastest delivery in just 13 mins!\n\nReady to checkout?"
    },
    {
      user: "Yes, let's do it",
      agent: "Taking you to payment... 💳",
      goToPayment: true
    }
  ];

  const promoCards = [
    {
      id: 'bigbasket',
      logo: { big: 'big', basket: 'basket' },
      title: 'Christmas',
      subtitle: 'Grab Upto',
      discount: '50%',
      category: 'On Vegetables',
      badge: 'BIG\nSALE'
    },
    {
      id: 'swiggy',
      logo: 'Swiggy',
      title: 'New Year Special',
      discount: '40%',
      category: 'On First Order'
    },
    {
      id: 'amazon',
      logo: 'amazon',
      title: 'Fresh Deals',
      discount: '30%',
      category: 'Grocery & More'
    }
  ];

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
    }, 25);
  };

  // Auto-slide carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPromo((prev) => (prev + 1) % promoCards.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [promoCards.length]);

  // Initial greeting after 1.5 seconds with typing effect - ONLY if no messages yet
  useEffect(() => {
    // Skip if we already have messages
    if (messages.length > 0) {
      return;
    }
    
    // Skip if greeting already initiated
    if (greetingInitiated.current) {
      return;
    }
    
    greetingInitiated.current = true;
    
    const greeting = "Hey Ronak, welcome back! 👋 I noticed it's the 12th and you might want to reorder your out-of-stock items — bread and oats for your delightful and healthy breakfast. Should I add them to your cart?";
    
    const timer = setTimeout(() => {
      let charIndex = 0;
      setCurrentTypingMessage('');
      setIsAgentTyping(true);
      
      const typingInterval = setInterval(() => {
        if (charIndex < greeting.length) {
          setCurrentTypingMessage(greeting.slice(0, charIndex + 1));
          charIndex++;
        } else {
          clearInterval(typingInterval);
          setIsAgentTyping(false);
          setCurrentTypingMessage('');
          if (setMessages) {
            setMessages([{ type: 'agent', text: greeting }]);
          }
        }
      }, 25);
      
      typingRef.current = typingInterval;
    }, 1500);
    
    // Don't clear timeout in cleanup - let it finish
    return () => {};
  }, []);

  // Handle payment completion - show order success in chat
  useEffect(() => {
    if (paymentComplete && !paymentFlowInitiated.current) {
      paymentFlowInitiated.current = true;
      
      // Start the order success flow
      setTimeout(() => {
        setShowLoadingDots(true);
        
        setTimeout(() => {
          setShowLoadingDots(false);
          
          // Type "Order successful!" message
          const successMsg = "Order Successful! 🎉";
          typeMessage(successMsg, () => {
            setMessages(prev => [...prev, { type: 'agent', text: successMsg }]);
            
            // Add order card after success message
            setTimeout(() => {
              setMessages(prev => [...prev, { type: 'order' }]);
              
              // Show loading again
              setTimeout(() => {
                setShowLoadingDots(true);
                
                setTimeout(() => {
                  setShowLoadingDots(false);
                  
                  // Type tracking message
                  const trackingMsg = "I'm tracking your order and once the delivery person is at the gate, I will notify you with the OTP pin. 📍";
                  typeMessage(trackingMsg, () => {
                    setMessages(prev => [...prev, { type: 'agent', text: trackingMsg }]);
                    
                    // Final message
                    setTimeout(() => {
                      const finalMsg = "Have an amazing day ahead! ✨";
                      typeMessage(finalMsg, () => {
                        setMessages(prev => [...prev, { type: 'agent', text: finalMsg }]);
                      });
                    }, 800);
                  });
                }, 1500);
              }, 1000);
            }, 800);
          });
        }, 1500);
      }, 500);
    }
  }, [paymentComplete]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (chatContentRef.current) {
      chatContentRef.current.scrollTop = chatContentRef.current.scrollHeight;
    }
  }, [messages, currentTypingMessage, liveTranscript, showLoadingDots, showCartCard]);

  const suggestedActions = [
    'Buy vegetables under ₹5,000 with fast delivery',
    'Order groceries for this week under ₹3,000',
    'Compare vegetable prices from nearby sellers',
    'Reorder my last grocery purchase',
  ];

  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion);
    setSuggestionsExpanded(false);
  };

  // Update quantity for an item
  const updateQuantity = (itemId, delta) => {
    setItems(items.map(item => {
      if (item.id === itemId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  // Calculate current total
  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const processConversation = (userMessage) => {
    // Add user message immediately
    setMessages(prev => [...prev, { type: 'user', text: userMessage }]);
    
    const currentStep = conversationFlow[conversationStep];
    
    if (currentStep) {
      // Small delay then start typing agent response
      setTimeout(() => {
        typeMessage(currentStep.agent, () => {
          setMessages(prev => [...prev, { type: 'agent', text: currentStep.agent }]);
          
          // Check if this step requires loading
          if (currentStep.showLoading) {
            setShowLoadingDots(true);
            
            setTimeout(() => {
              setShowLoadingDots(false);
              
              // Show cart card if needed FIRST, then followUp message
              if (currentStep.showCart) {
                setShowCartCard(true);
                // Add cart as a special message type
                setMessages(prev => [...prev, { type: 'cart' }]);
                
                // Then show followUp message after cart
                setTimeout(() => {
                  typeMessage(currentStep.followUp, () => {
                    setMessages(prev => [...prev, { type: 'agent', text: currentStep.followUp }]);
                    setConversationStep(prev => prev + 1);
                  });
                }, 1000);
              } else if (currentStep.followUp) {
                // Just show followUp message
                typeMessage(currentStep.followUp, () => {
                  setMessages(prev => [...prev, { type: 'agent', text: currentStep.followUp }]);
                  setConversationStep(prev => prev + 1);
                });
              }
            }, currentStep.loadingDuration || 2000);
          } else if (currentStep.goToPayment) {
            // Go to UPI PIN screen
            setTimeout(() => {
              if (onGoToUPIPin) {
                onGoToUPIPin();
              }
            }, 1200);
          } else {
            setConversationStep(prev => prev + 1);
          }
        });
      }, 600);
    }
  };

  const handleSend = () => {
    if (inputValue.trim()) {
      processConversation(inputValue);
      setInputValue('');
    }
  };

  // Voice recognition - inline in chat, auto-sends
  const handleMicClick = () => {
    if (isListening) {
      // Already listening, stop it
      setIsListening(false);
      if (liveTranscript.trim()) {
        processConversation(liveTranscript);
      }
      setLiveTranscript('');
    } else {
      // Start listening
      setIsListening(true);
      setLiveTranscript('');
      
      // Get expected message from conversation flow
      const currentStep = conversationFlow[conversationStep];
      const expectedMessage = currentStep?.user || "Yes sure, but I want to order headphones as well";
      
      // Simulate real-time transcription
      const words = expectedMessage.split(' ');
      let wordIndex = 0;
      
      const transcribeInterval = setInterval(() => {
        if (wordIndex < words.length) {
          setLiveTranscript(prev => prev + (prev ? ' ' : '') + words[wordIndex]);
          wordIndex++;
        } else {
          clearInterval(transcribeInterval);
          // Auto-send after a brief pause (simulating voice detection end)
          setTimeout(() => {
            setIsListening(false);
            processConversation(expectedMessage);
            setLiveTranscript('');
          }, 800);
        }
      }, 180);
    }
  };

  return (
    <motion.div 
      className="ai-shopping-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="ai-header">
        <motion.button 
          className="back-btn"
          onClick={onBack}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft size={24} />
        </motion.button>
        
        <div className="header-center">
          <div className="header-avatar">
            <span>P</span>
          </div>
          <span className="header-title">PhonePe</span>
        </div>

        <motion.button 
          className="profile-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="profile-emoji">👤</span>
        </motion.button>
      </div>

      {/* Promotional Carousel */}
      <motion.div 
        className="promo-section"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="promo-carousel">
          <AnimatePresence mode="wait">
            {promoCards[currentPromo].id === 'bigbasket' && (
              <motion.div 
                key="bigbasket"
                className="promo-card"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <div className="promo-content bigbasket">
                  <div className="promo-left">
                    <div className="promo-logo">
                      <span className="logo-big">big</span>
                      <span className="logo-basket">basket</span>
                    </div>
                    <div className="promo-text">
                      <div className="promo-title">Christmas</div>
                      <div className="promo-subtitle">Grab Upto</div>
                      <div className="promo-discount">
                        <span className="discount-value">50%</span>
                        <span className="discount-label">Off</span>
                      </div>
                      <div className="promo-category">On Vegetables</div>
                    </div>
                  </div>
                  <div className="promo-right">
                    <div className="promo-badge">BIG<br/>SALE</div>
                    <div className="promo-decoration"></div>
                  </div>
                </div>
              </motion.div>
            )}
            
            {promoCards[currentPromo].id === 'swiggy' && (
              <motion.div 
                key="swiggy"
                className="promo-card"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <div className="promo-content swiggy">
                  <div className="promo-left">
                    <div className="promo-logo-swiggy">
                      <span>Swiggy</span>
                    </div>
                    <div className="promo-text">
                      <div className="promo-title">New Year Special</div>
                      <div className="promo-discount">
                        <span className="discount-value">40%</span>
                        <span className="discount-label">Off</span>
                      </div>
                      <div className="promo-category">On First Order</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            
            {promoCards[currentPromo].id === 'amazon' && (
              <motion.div 
                key="amazon"
                className="promo-card"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <div className="promo-content amazon">
                  <div className="promo-left">
                    <div className="promo-logo-amazon">
                      <span>amazon</span>
                    </div>
                    <div className="promo-text">
                      <div className="promo-title">Fresh Deals</div>
                      <div className="promo-discount">
                        <span className="discount-value">30%</span>
                        <span className="discount-label">Off</span>
                      </div>
                      <div className="promo-category">Grocery & More</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        {/* Carousel Indicators */}
        <div className="promo-indicators">
          {promoCards.map((_, index) => (
            <button
              key={index}
              className={`indicator-dot ${index === currentPromo ? 'active' : ''}`}
              onClick={() => setCurrentPromo(index)}
            />
          ))}
        </div>
      </motion.div>

      {/* Chat Content */}
      <div className="chat-content" ref={chatContentRef}>
        {/* AI Header Section - Hide when user starts interacting */}
        <motion.div 
          className="ai-intro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="ai-sparkle-icon">
            <Sparkles size={28} />
          </div>
          <h2>Your Shopping Delegate</h2>
          {messages.length === 0 && !isListening && !inputValue && (
            <motion.p
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Tell me what you want to buy and I'll help you find the best options based on your preferences.
            </motion.p>
          )}
        </motion.div>

        {/* Conversation Messages */}
        {messages.map((msg, index) => (
          msg.type === 'cart' ? (
            // Inline Cart Card as part of messages
            <motion.div 
              key={`cart-${index}`}
              className="inline-cart-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Best Match Badge */}
              <div className="cart-best-badge">
                <CheckCircle size={12} />
                <span>Best Match</span>
              </div>

              {/* Seller Info */}
              <div className="cart-seller-section">
                <div className="cart-seller-avatar">
                  <Store size={20} />
                </div>
                <div className="cart-seller-info">
                  <div className="cart-seller-name-row">
                    <span className="cart-seller-name">{cartData.seller}</span>
                    <motion.button 
                      className="why-seller-btn"
                      onClick={() => setShowWhyModal(true)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <HelpCircle size={14} />
                    </motion.button>
                  </div>
                  <div className="cart-seller-rating">
                    <Star size={11} className="star-icon" />
                    <span>{cartData.rating}</span>
                    <span className="reviews">({cartData.reviews} reviews)</span>
                  </div>
                </div>
                <div className="cart-trust-score">
                  <TrendingUp size={12} />
                  <span>{cartData.trustScore}%</span>
                </div>
              </div>

              {/* Amount Section */}
              <div className="cart-amount-section">
                <div className="cart-amount-row">
                  <span className="cart-amount-label">Total Amount</span>
                  <div className="cart-amount-values">
                    <span className="cart-original-amount">₹{cartData.originalTotal.toLocaleString()}</span>
                    <span className="cart-final-amount">₹{cartData.total.toLocaleString()}</span>
                  </div>
                </div>
                <div className="cart-savings-badge">
                  <Zap size={11} />
                  <span>You save ₹{cartData.savings.toLocaleString()}</span>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="cart-delivery-section">
                <div className="cart-delivery-item">
                  <Clock size={16} />
                  <div className="cart-delivery-text">
                    <span className="cart-delivery-label">Delivery Time</span>
                    <span className="cart-delivery-value">{cartData.deliveryTime}</span>
                  </div>
                </div>
                <motion.button 
                  className="cart-items-count clickable"
                  onClick={() => setShowItemsModal(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ShoppingBag size={13} />
                  <span>{items.length} items</span>
                </motion.button>
              </div>
            </motion.div>
          ) : msg.type === 'order' ? (
            // Inline Order Success Card
            <motion.div 
              key={`order-${index}`}
              className="inline-order-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Success Header */}
              <div className="order-success-header">
                <div className="order-success-icon">
                  <CheckCircle size={28} />
                </div>
                <h3>Order Placed Successfully!</h3>
                <p>Your payment of ₹{(paymentAmount || cartData.total).toLocaleString()} was successful</p>
              </div>

              {/* Order Details */}
              <div className="order-details-section">
                <div className="order-id-row">
                  <Package size={18} className="order-icon" />
                  <div className="order-id-info">
                    <span className="order-label">ORDER ID</span>
                    <span className="order-value">{orderData.orderId}</span>
                  </div>
                </div>
                
                <div className="order-info-row">
                  <Clock size={16} className="order-icon-small" />
                  <div className="order-info-text">
                    <span className="order-label-small">Estimated Delivery</span>
                    <span className="order-value-small">{orderData.deliveryTime}</span>
                  </div>
                </div>
                
                <div className="order-info-row">
                  <MapPin size={16} className="order-icon-small" />
                  <div className="order-info-text">
                    <span className="order-label-small">Delivering to</span>
                    <span className="order-value-small">{orderData.address}</span>
                  </div>
                </div>
              </div>

              {/* Seller Status */}
              <div className="order-seller-status">
                <div className="seller-icon-wrap">
                  <Home size={18} />
                </div>
                <span className="seller-name">{orderData.seller}</span>
                <span className="seller-status">Preparing your order...</span>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key={index}
              className={`message-container ${msg.type === 'user' ? 'user-message-container' : 'ai-message-container'}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {msg.type === 'agent' && (
                <div className="ai-avatar">
                  <Sparkles size={16} />
                </div>
              )}
              <div className={`${msg.type === 'user' ? 'user-message-bubble' : 'ai-message-bubble'}`}>
                <p style={{ whiteSpace: 'pre-line' }}>{msg.text}</p>
              </div>
            </motion.div>
          )
        ))}

        {/* Agent Typing with Character-by-Character Effect */}
        <AnimatePresence>
          {isAgentTyping && currentTypingMessage && (
            <motion.div 
              className="ai-message-container"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="ai-avatar">
                <Sparkles size={16} />
              </div>
              <div className="ai-message-bubble typing-active">
                <p style={{ whiteSpace: 'pre-line' }}>
                  {currentTypingMessage}
                  <span className="typing-cursor">|</span>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Inline Voice Input - Shows as User Message Being Composed */}
        <AnimatePresence>
          {isListening && (
            <motion.div 
              className="user-message-container voice-input-container"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="user-message-bubble voice-bubble">
                <div className="voice-input-content">
                  <div className="voice-indicator-inline">
                    <span className="voice-dot"></span>
                    <span className="voice-dot"></span>
                    <span className="voice-dot"></span>
                  </div>
                  {liveTranscript ? (
                    <p>{liveTranscript}<span className="typing-cursor">|</span></p>
                  ) : (
                    <p className="voice-placeholder">Listening...</p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading Dots Indicator */}
        <AnimatePresence>
          {showLoadingDots && (
            <motion.div 
              className="ai-message-container"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="ai-avatar">
                <Sparkles size={16} />
              </div>
              <div className="ai-message-bubble loading-bubble">
                <div className="loading-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {messages.length > 0 && !isAgentTyping && !isListening && !showLoadingDots && (
          <motion.span 
            className="message-time"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Just now
          </motion.span>
        )}
      </div>

      {/* Quick Action Buttons */}
      <motion.div 
        className="quick-actions"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
      >
        <motion.button 
          className="quick-action-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowReorderModal(true)}
        >
          <RotateCcw size={12} />
          <span>Reorder</span>
        </motion.button>
        <motion.button 
          className="quick-action-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Play size={12} />
          <span>Continue from where you left</span>
        </motion.button>
      </motion.div>

      {/* Suggested Actions - Collapsible (Outside chat, above input) */}
      <motion.div 
        className="suggested-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <motion.button 
          className="suggested-header"
          onClick={() => setSuggestionsExpanded(!suggestionsExpanded)}
          whileTap={{ scale: 0.98 }}
        >
          <span className="suggested-label">Suggested actions</span>
          <motion.div
            animate={{ rotate: suggestionsExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </motion.button>
        
        <AnimatePresence>
          {suggestionsExpanded && (
            <motion.div 
              className="suggestions-list"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {suggestedActions.map((action, index) => (
                <motion.button
                  key={index}
                  className="suggestion-btn"
                  onClick={() => handleSuggestionClick(action)}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02, backgroundColor: '#f0e6f7' }}
                  whileTap={{ scale: 0.98 }}
                >
                  {action}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Input Area */}
      <motion.div 
        className="input-area"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <div className="input-container">
          <motion.button 
            className={`mic-btn ${isListening ? 'listening' : ''}`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleMicClick}
          >
            <Mic size={18} />
          </motion.button>
          <input
            type="text"
            placeholder="e.g. Buy vegetables under ₹5,000 with fast delivery"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <motion.button 
            className="send-btn"
            onClick={handleSend}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={!inputValue.trim()}
          >
            <Send size={16} />
          </motion.button>
        </div>
      </motion.div>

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

              {/* Items List */}
              <div className="items-list">
                {items.map(item => (
                  <motion.div 
                    key={item.id} 
                    className="item-row"
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div className="item-info">
                      <span className="item-name">{item.name}</span>
                      <span className="item-price">₹{item.price.toLocaleString()}/{item.unit}</span>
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
                    <span className="item-total">₹{(item.price * item.quantity).toLocaleString()}</span>
                  </motion.div>
                ))}
              </div>

              {/* Total Footer */}
              <div className="items-modal-footer">
                <div className="footer-total">
                  <span className="total-label">{items.length} items</span>
                  <div className="total-amount">
                    <span className="total-original">₹{Math.round(calculateTotal() * 1.12).toLocaleString()}</span>
                    <span className="total-final">₹{calculateTotal().toLocaleString()}</span>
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
                <h3>Why {cartData.seller}?</h3>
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
                        animate={{ width: '92%' }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                      />
                    </div>
                    <span className="score-value">92%</span>
                  </div>
                  <div className="score-item">
                    <span className="score-label">Delivery Speed</span>
                    <div className="score-bar-container">
                      <motion.div 
                        className="score-bar"
                        initial={{ width: 0 }}
                        animate={{ width: '88%' }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                      />
                    </div>
                    <span className="score-value">88%</span>
                  </div>
                  <div className="score-item">
                    <span className="score-label">Seller Trust</span>
                    <div className="score-bar-container">
                      <motion.div 
                        className="score-bar trust"
                        initial={{ width: 0 }}
                        animate={{ width: '95%' }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                      />
                    </div>
                    <span className="score-value">95%</span>
                  </div>
                </div>

                <p className="why-explanation-text">
                  This seller offers the best combination of competitive pricing within your budget, 
                  fast 13-min delivery, and excellent customer ratings. Compared to other sellers, 
                  Swiggy Instamart scored highest on your priority: fast delivery.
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

      {/* Reorder Modal */}
      <AnimatePresence>
        {showReorderModal && (
          <motion.div 
            className="reorder-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowReorderModal(false)}
          >
            <motion.div 
              className="reorder-modal"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="reorder-modal-header">
                <h3>Recent Orders</h3>
                <motion.button 
                  className="modal-close-btn"
                  onClick={() => setShowReorderModal(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="reorder-modal-content">
                {previousOrders.map((order, index) => (
                  <motion.div 
                    key={order.id}
                    className="previous-order-card"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="order-card-left">
                      <div className="order-icon">
                        <ShoppingBag size={18} />
                      </div>
                      <div className="order-details">
                        <div className="order-date-row">
                          <span className="order-date">{order.date}</span>
                          <span className="order-seller">{order.seller}</span>
                        </div>
                        <div className="order-items-preview">
                          {order.items.slice(0, 2).join(', ')}
                          {order.items.length > 2 && ` +${order.items.length - 2} more`}
                        </div>
                        <div className="order-meta">
                          <span className="order-item-count">{order.itemCount} items</span>
                          <span className="order-total">₹{order.total}</span>
                        </div>
                      </div>
                    </div>
                    <motion.button 
                      className="reorder-btn"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setShowReorderModal(false);
                        // Trigger reorder flow - add items to conversation
                        const reorderMessage = `Reorder my ${order.date} order from ${order.seller}`;
                        setInputValue(reorderMessage);
                      }}
                    >
                      <RotateCcw size={14} />
                      <span>Reorder</span>
                    </motion.button>
                  </motion.div>
                ))}
              </div>

              <div className="reorder-modal-footer">
                <p className="reorder-tip">
                  <Sparkles size={14} />
                  <span>Tip: Say "reorder last week's groceries" to quickly reorder</span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AIShoppingScreen;
