import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Shield, X } from 'lucide-react';
import './UPIPinScreen.css';

const UPIPinScreen = ({ amount, onSuccess, onCancel }) => {
  const [pin, setPin] = useState(['', '', '', '']);
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRefs = [useRef(), useRef(), useRef(), useRef()];

  const handlePinChange = (index, value) => {
    if (value.length > 1) return;
    if (!/^\d*$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs[index + 1].current.focus();
    }

    // Check if all digits entered
    if (value && index === 3) {
      const fullPin = newPin.join('');
      if (fullPin.length === 4) {
        handleSubmit(fullPin);
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const handleSubmit = (fullPin) => {
    setIsProcessing(true);
    // Simulate PIN verification
    setTimeout(() => {
      onSuccess();
    }, 1500);
  };

  return (
    <motion.div 
      className="upi-pin-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="upi-header">
        <motion.button 
          className="close-btn"
          onClick={onCancel}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <X size={24} />
        </motion.button>
        <span className="header-title">Enter UPI PIN</span>
        <div className="header-spacer"></div>
      </div>

      {/* Content */}
      <div className="upi-content">
        {/* PhonePe Logo */}
        <motion.div 
          className="upi-logo"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="logo-circle">
            <span>P</span>
          </div>
        </motion.div>

        {/* Amount */}
        <motion.div 
          className="payment-amount"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="amount-label">Paying</span>
          <span className="seller-name">PhonePe Party Planners</span>
          <span className="amount-value">₹{amount?.toLocaleString() || '79,999'}</span>
        </motion.div>

        {/* PIN Input Section */}
        <motion.div 
          className="pin-section"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="pin-label">
            <Shield size={16} />
            <span>Enter 4-digit UPI PIN</span>
          </div>

          <div className="pin-inputs">
            {pin.map((digit, index) => (
              <input
                key={index}
                ref={inputRefs[index]}
                type="password"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handlePinChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className={`pin-input ${digit ? 'filled' : ''}`}
                disabled={isProcessing}
                autoFocus={index === 0}
              />
            ))}
          </div>

          {isProcessing && (
            <motion.div 
              className="processing-indicator"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="spinner"></div>
              <span>Verifying PIN...</span>
            </motion.div>
          )}
        </motion.div>

        {/* Security Note */}
        <motion.div 
          className="security-note"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Shield size={14} />
          <span>Your UPI PIN is encrypted and secure</span>
        </motion.div>
      </div>

      {/* Numeric Keypad */}
      <div className="numeric-keypad">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map((key, index) => (
          <motion.button
            key={index}
            className={`keypad-btn ${key === '' ? 'empty' : ''} ${key === '⌫' ? 'backspace' : ''}`}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              if (key === '') return;
              if (key === '⌫') {
                const lastFilledIndex = pin.findLastIndex(d => d !== '');
                if (lastFilledIndex >= 0) {
                  const newPin = [...pin];
                  newPin[lastFilledIndex] = '';
                  setPin(newPin);
                  inputRefs[lastFilledIndex].current.focus();
                }
              } else {
                const firstEmptyIndex = pin.findIndex(d => d === '');
                if (firstEmptyIndex >= 0) {
                  handlePinChange(firstEmptyIndex, key.toString());
                }
              }
            }}
            disabled={isProcessing}
          >
            {key}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default UPIPinScreen;
