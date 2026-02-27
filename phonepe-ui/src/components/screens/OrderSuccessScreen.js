import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Package, MapPin, Clock, ChevronRight } from 'lucide-react';
import './OrderSuccessScreen.css';

const OrderSuccessScreen = ({ amount, onTrackOrder, onBackToHome }) => {
  return (
    <motion.div 
      className="order-success-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Success Animation */}
      <div className="success-content">
        <motion.div 
          className="success-icon-container"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ 
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.2
          }}
        >
          <div className="success-circle">
            <CheckCircle size={48} strokeWidth={2} />
          </div>
          <motion.div 
            className="success-ripple"
            initial={{ scale: 0.8, opacity: 1 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
              repeatDelay: 0.5
            }}
          />
        </motion.div>

        <motion.h1 
          className="success-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Order Placed Successfully!
        </motion.h1>

        <motion.p 
          className="success-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Your payment of ₹{amount?.toLocaleString() || '2,850'} was successful
        </motion.p>

        {/* Order Details Card */}
        <motion.div 
          className="order-details-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="order-header">
            <Package size={20} />
            <div className="order-info">
              <span className="order-label">Order ID</span>
              <span className="order-id">#PHO{Date.now().toString().slice(-8)}</span>
            </div>
          </div>

          <div className="order-divider"></div>

          <div className="delivery-info">
            <div className="delivery-row">
              <Clock size={16} />
              <div className="delivery-detail">
                <span className="detail-label">Estimated Delivery</span>
                <span className="detail-value">13 mins</span>
              </div>
            </div>
            <div className="delivery-row">
              <MapPin size={16} />
              <div className="delivery-detail">
                <span className="detail-label">Delivering to</span>
                <span className="detail-value">Home - Koramangala, Bangalore</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Seller Info */}
        <motion.div 
          className="seller-info-mini"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="seller-icon">
            <Store size={18} />
          </div>
          <span className="seller-name">Swiggy Instamart</span>
          <span className="seller-status">Preparing your order...</span>
        </motion.div>
      </div>

      {/* Bottom Actions */}
      <motion.div 
        className="success-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <motion.button 
          className="track-order-btn"
          onClick={onTrackOrder}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <MapPin size={20} />
          <span>Tracking Your Order</span>
         
        </motion.button>

        <motion.button 
          className="back-home-btn"
          onClick={onBackToHome}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Back to Home
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

// Need to import Store icon
const Store = ({ size }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

export default OrderSuccessScreen;
