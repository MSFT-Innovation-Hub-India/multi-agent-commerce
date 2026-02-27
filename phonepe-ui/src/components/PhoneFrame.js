import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PhonePeApp from './PhonePeApp';
import './PhoneFrame.css';

const PhoneFrame = () => {
  const [isScreenOn, setIsScreenOn] = useState(true);
  const [showNotification, setShowNotification] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    // Update time
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const mins = now.getMinutes().toString().padStart(2, '0');
      setCurrentTime(`${hours}:${mins}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handlePowerButton = () => {
    if (isScreenOn) {
      // Turn off screen
      setIsScreenOn(false);
      setShowNotification(false);
      
      // Show notification after 3 seconds
      setTimeout(() => {
        setShowNotification(true);
      }, 3000);
    } else {
      // Turn on screen
      setIsScreenOn(true);
      setShowNotification(false);
    }
  };

  return (
    <div className="phone-container">
      <div className="phone-frame">
        {/* Dynamic Island / Notch */}
        <div className="dynamic-island"></div>
        
        {/* Phone Screen Content */}
        <div className="phone-screen">
          <AnimatePresence>
            {isScreenOn ? (
              <motion.div
                key="screen-on"
                className="screen-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <PhonePeApp />
              </motion.div>
            ) : (
              <motion.div
                key="screen-off"
                className="lock-screen"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Lock Screen */}
                <div className="lock-screen-content">
                  <span className="lock-time">{currentTime}</span>
                  <span className="lock-date">Monday, January 12</span>
                  
                  {/* Notification */}
                  <AnimatePresence>
                    {showNotification && (
                      <motion.div
                        className="notification-card"
                        initial={{ opacity: 0, y: -50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.9 }}
                        transition={{ type: 'spring', damping: 20 }}
                      >
                        <div className="notification-header">
                          <div className="notification-app">
                            <div className="notification-app-icon">
                              <span>P</span>
                            </div>
                            <span className="notification-app-name">PhonePe Delegate</span>
                          </div>
                          <span className="notification-time">now</span>
                        </div>
                        <div className="notification-body">
                          <span className="notification-title">🎉 Order Delivered!</span>
                          <span className="notification-message">
                            Your Instamart order is here!
Bread, oats — and your AirPods Max 🎶
Share PIN 1235 to collect · Music time starts now.
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                
                <div className="lock-hint">
                  Press power button to unlock
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        {/* Home Indicator */}
        <div className="home-indicator"></div>
      </div>

      {/* Power Button - Outside Frame */}
      <motion.button
        className="power-button"
        onClick={handlePowerButton}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title={isScreenOn ? 'Lock Screen' : 'Unlock Screen'}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2v6M12 18v4M4.93 4.93l4.24 4.24M14.83 14.83l4.24 4.24M2 12h6M16 12h6M4.93 19.07l4.24-4.24M14.83 9.17l4.24-4.24" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      </motion.button>
    </div>
  );
};

export default PhoneFrame;
