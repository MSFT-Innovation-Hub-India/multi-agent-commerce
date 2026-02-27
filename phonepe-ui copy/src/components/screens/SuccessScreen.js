import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import './SuccessScreen.css';

const SuccessScreen = ({ onStartShopping }) => {
  return (
    <motion.div 
      className="success-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="success-content">
        {/* Checkmark Icon */}
        <motion.div 
          className="success-icon-wrapper"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            type: 'spring', 
            damping: 15, 
            stiffness: 200,
            delay: 0.2 
          }}
        >
          <div className="success-icon-circle">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', damping: 12 }}
            >
              <CheckCircle size={48} strokeWidth={2} />
            </motion.div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1 
          className="success-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Shopping Delegate is ready
        </motion.h1>

        {/* Description */}
        <motion.p 
          className="success-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          Your PhonePe account has been verified using existing KYC.
        </motion.p>

        <motion.p 
          className="success-notice"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          Payments will always require your approval via PhonePe UPI.
        </motion.p>

        {/* CTA Button */}
        <motion.button 
          className="start-shopping-btn"
          onClick={onStartShopping}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.02, boxShadow: '0 8px 25px rgba(95, 37, 159, 0.4)' }}
          whileTap={{ scale: 0.98 }}
        >
          Meet Your Delegate
        </motion.button>
      </div>
    </motion.div>
  );
};

export default SuccessScreen;
