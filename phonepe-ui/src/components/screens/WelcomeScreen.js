import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Sparkles, Send, ChevronDown, RotateCcw, Play, Mic } from 'lucide-react';
import './AIShoppingScreen.css';

const WelcomeScreen = ({ onBack, onComplete }) => {
  const [currentPromo, setCurrentPromo] = useState(0);
  const [currentTypingMessage, setCurrentTypingMessage] = useState('');
  const [isAgentTyping, setIsAgentTyping] = useState(false);
  const [messageShown, setMessageShown] = useState(false);
  const [typingComplete, setTypingComplete] = useState(false);
  const chatContentRef = useRef(null);
  const typingRef = useRef(null);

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

  const welcomeMessage = "Hello Ronak! 👋 Welcome to your personal Shopping Delegate. I'm here to make your shopping experience effortless — just tell me what you need, and I'll find the best deals, compare prices, and handle everything for you. Let's get started!";

  // Auto-slide carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPromo((prev) => (prev + 1) % promoCards.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [promoCards.length]);

  // Start typing animation after component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      let charIndex = 0;
      setCurrentTypingMessage('');
      setIsAgentTyping(true);
      
      typingRef.current = setInterval(() => {
        if (charIndex < welcomeMessage.length) {
          setCurrentTypingMessage(welcomeMessage.slice(0, charIndex + 1));
          charIndex++;
        } else {
          clearInterval(typingRef.current);
          setIsAgentTyping(false);
          setMessageShown(true);
          setTypingComplete(true);
        }
      }, 25);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  // Auto-navigate after typing is complete + 2 seconds
  useEffect(() => {
    if (typingComplete) {
      const timer = setTimeout(() => {
        onComplete();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [typingComplete, onComplete]);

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
        {/* AI Header Section */}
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
          {!messageShown && !isAgentTyping && (
            <motion.p
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Tell me what you want to buy and I'll help you find the best options based on your preferences.
            </motion.p>
          )}
        </motion.div>

        {/* Welcome Message - Typing or shown */}
        {(isAgentTyping || messageShown) && (
          <motion.div 
            className="ai-message-container"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="ai-avatar">
              <Sparkles size={14} />
            </div>
            <div className="message-content">
              <div className="ai-message">
                {isAgentTyping ? currentTypingMessage : welcomeMessage}
                {isAgentTyping && <span className="typing-cursor">|</span>}
              </div>
              <span className="message-time">Just now</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Quick Actions */}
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

      {/* Suggested Actions - Collapsible */}
      <motion.div 
        className="suggested-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <motion.button 
          className="suggested-header"
          whileTap={{ scale: 0.98 }}
        >
          <span>Suggested actions</span>
          <ChevronDown size={18} />
        </motion.button>
      </motion.div>

      {/* Input Area */}
      <motion.div 
        className="chat-input-area"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="input-container">
          <motion.button 
            className="mic-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Mic size={18} />
          </motion.button>
          <input 
            type="text"
            placeholder="e.g. Buy vegetables under ₹5,000"
            disabled
          />
          <motion.button 
            className="send-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Send size={18} />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default WelcomeScreen;
