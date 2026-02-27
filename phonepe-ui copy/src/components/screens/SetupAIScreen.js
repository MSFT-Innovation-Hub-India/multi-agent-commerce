import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle, Shield } from 'lucide-react';
import './SetupAIScreen.css';

const SetupAIScreen = ({ onClose, onContinue }) => {
  const [selectedOption, setSelectedOption] = useState('kyc');

  const securityFeatures = [
    { text: 'No UPI PIN is stored' },
    { text: 'You stay in control of payments' },
    { text: 'You can disable AI shopping anytime' },
  ];

  return (
    <motion.div 
      className="setup-screen"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
    >
      {/* Header */}
      <div className="setup-header">
        <div className="setup-title-section">
          <h1 className="setup-title">Set up shopping Delegate (one time)</h1>
          <p className="setup-subtitle">
            Authenticate once so PhonePe AI can search, compare, and place orders for you.
          </p>
        </div>
        <motion.button 
          className="close-btn"
          onClick={onClose}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <X size={24} />
        </motion.button>
      </div>

      {/* Content */}
      <div className="setup-content">
        {/* Verification Options */}
        <div className="verification-options">
          <motion.div 
            className={`verification-option ${selectedOption === 'mobile' ? 'selected' : ''}`}
            onClick={() => setSelectedOption('mobile')}
            whileTap={{ scale: 0.98 }}
          >
            <div className={`radio-circle ${selectedOption === 'mobile' ? 'selected' : ''}`}>
              {selectedOption === 'mobile' && <div className="radio-dot" />}
            </div>
            <span className="option-text disabled">Verify your mobile number</span>
          </motion.div>

          <motion.div 
            className={`verification-option ${selectedOption === 'kyc' ? 'selected' : ''}`}
            onClick={() => setSelectedOption('kyc')}
            whileTap={{ scale: 0.98 }}
          >
            <div className={`radio-circle ${selectedOption === 'kyc' ? 'selected' : ''}`}>
              {selectedOption === 'kyc' && <div className="radio-dot" />}
            </div>
            <span className="option-text">Verify KYC using PhonePe APP</span>
          </motion.div>
        </div>

        {/* Payment Notice */}
        <motion.div 
          className="payment-notice"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Shield size={20} className="shield-icon" />
          <p>
            Payments will always require<br />
            your approval via PhonePe UPI.
          </p>
        </motion.div>

        {/* Security Features */}
        <div className="security-features">
          {securityFeatures.map((feature, index) => (
            <motion.div 
              key={index}
              className="security-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <CheckCircle size={20} className="check-icon" />
              <span>{feature.text}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="setup-actions">
        <motion.button 
          className="continue-btn"
          onClick={onContinue}
          whileHover={{ scale: 1.02, boxShadow: '0 8px 25px rgba(95, 37, 159, 0.4)' }}
          whileTap={{ scale: 0.98 }}
        >
          Continue
        </motion.button>
        <span className="one-time-text">One-time setup</span>
      </div>
    </motion.div>
  );
};

export default SetupAIScreen;
