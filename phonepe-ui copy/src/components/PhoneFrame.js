import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PhonePeApp from './PhonePeApp';
import './PhoneFrame.css';

const PhoneFrame = () => {
  const [currentTime, setCurrentTime] = useState('14:30');
  const [currentDate, setCurrentDate] = useState('Monday, January 13');
  const [notifications, setNotifications] = useState([]);

  const handleNotificationUpdate = (newNotification) => {
    // If notification has isEvening flag, update the time display
    if (newNotification.isEvening) {
      setCurrentTime('21:45');
    }
    
    // If notification has changeDateTime, update time and date
    if (newNotification.changeDateTime) {
      if (newNotification.changeDateTime.time) {
        setCurrentTime(newNotification.changeDateTime.time);
      }
      if (newNotification.changeDateTime.date) {
        setCurrentDate(newNotification.changeDateTime.date);
      }
      // If this is just a datetime change (no message), don't add to notifications
      if (newNotification.id === 'datetime-change' || !newNotification.message) {
        return;
      }
    }
    
    // If notification has an id, update existing or add new
    if (newNotification.id) {
      setNotifications(prev => {
        const existingIndex = prev.findIndex(n => n.id === newNotification.id);
        if (existingIndex >= 0) {
          // Update existing notification
          const updated = [...prev];
          updated[existingIndex] = newNotification;
          return updated;
        } else {
          // Add new notification
          return [...prev, newNotification];
        }
      });
    } else {
      // Auto-generate id for new notification
      setNotifications(prev => [...prev, { ...newNotification, id: Date.now() }]);
    }
  };

  return (
    <div className="dual-phone-container">
      {/* Left Phone - Main App */}
      <div className="phone-wrapper">
        <div className="phone-label">PhonePe Delegate</div>
        <div className="phone-container">
          <div className="phone-frame">
            {/* Dynamic Island / Notch */}
            <div className="dynamic-island"></div>
            
            {/* Phone Screen Content */}
            <div className="phone-screen">
              <motion.div
                className="screen-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <PhonePeApp onNotificationUpdate={handleNotificationUpdate} />
              </motion.div>
            </div>
            
            {/* Home Indicator */}
            <div className="home-indicator"></div>
          </div>
        </div>
      </div>

      {/* Right Phone - Lock Screen with Notification */}
      <div className="phone-wrapper">
        <div className="phone-label">Lock Screen Notification</div>
        <div className="phone-container">
          <div className="phone-frame">
            {/* Dynamic Island / Notch */}
            <div className="dynamic-island"></div>
            
            {/* Phone Screen Content - Lock Screen */}
            <div className="phone-screen">
              <motion.div
                className="lock-screen"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {/* Lock Screen */}
                <div className="lock-screen-content">
                  <span className="lock-time">{currentTime}</span>
                  <span className="lock-date">{currentDate}</span>
                  
                  {/* Stacked Notifications - newest on top */}
                  <div className="notifications-stack">
                    <AnimatePresence>
                      {[...notifications].reverse().map((notification, index) => (
                        <motion.div
                          key={notification.id}
                          className={`notification-card ${notification.needsApproval ? 'needs-approval' : ''} ${notification.isCalendar ? 'calendar-notification' : ''}`}
                          initial={{ opacity: 0, y: -30, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ type: 'spring', damping: 20 }}
                        >
                          <div className="notification-header">
                            <div className="notification-app">
                              <div className={`notification-app-icon ${notification.isCalendar ? 'calendar-icon' : ''}`}>
                                {notification.isCalendar ? (
                                  <span>📅</span>
                                ) : (
                                  <span>P</span>
                                )}
                              </div>
                              <span className="notification-app-name">{notification.title}</span>
                              {notification.needsApproval && (
                                <div className="approval-badge">
                                  <span className="exclamation">!</span>
                                </div>
                              )}
                            </div>
                            <span className="notification-time">{notification.time}</span>
                          </div>
                          <div className="notification-body">
                            <span className="notification-message">
                              {notification.message}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
                
                <div className="lock-bottom">
                  <div className="lock-flashlight">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V3h12v3z"/>
                      <line x1="12" y1="12" x2="12" y2="12"/>
                    </svg>
                  </div>
                  <div className="lock-hint">Swipe up to unlock</div>
                  <div className="lock-camera">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                      <circle cx="12" cy="13" r="4"/>
                    </svg>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Home Indicator */}
            <div className="home-indicator home-indicator-light"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneFrame;
