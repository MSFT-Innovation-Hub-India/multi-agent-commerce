import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Sparkles, 
  Send, 
  Users, 
  CreditCard, 
  User,
  Smartphone,
  Lightbulb,
  Home,
  Store,
  ArrowRight
} from 'lucide-react';
import './HomeScreen.css';

const HomeScreen = ({ onStartClick, activeTab, setActiveTab }) => {
  const moneyTransferOptions = [
    { icon: Send, label: 'To Mobile' },
    { icon: Users, label: 'To Contact' },
    { icon: CreditCard, label: 'To Bank' },
    { icon: User, label: 'To Self' },
  ];

  const billOptions = [
    { icon: Smartphone, label: 'Mobile Recharge', sublabel: 'Prepaid & Postpaid' },
    { icon: Lightbulb, label: 'Electricity', sublabel: 'Pay your bills' },
  ];

  const navItems = [
    { icon: Home, label: 'Home', id: 'home' },
    { icon: CreditCard, label: 'Cards', id: 'cards' },
    { icon: Store, label: 'Store', id: 'store' },
    { icon: User, label: 'Profile', id: 'profile' },
  ];

  return (
    <motion.div 
      className="home-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header Section - Purple Gradient */}
      <div className="header-section">
        <div className="header-top">
          <h1 className="logo">PhonePe</h1>
          <motion.button 
            className="ai-icon-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Sparkles size={24} />
          </motion.button>
        </div>

        {/* Search Bar */}
        <motion.div 
          className="search-bar"
          whileTap={{ scale: 0.98 }}
        >
          <Search size={18} className="search-icon" />
          <span className="search-placeholder">Search for apps & services</span>
        </motion.div>

        {/* Shop with AI Card */}
        <motion.div 
          className="ai-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="ai-card-content">
            <h3>Shop with Delegate</h3>
            <p>Let PhonePe AI shop and place orders for you</p>
            <motion.button 
              className="start-btn"
              onClick={onStartClick}
              whileHover={{ scale: 1.05, boxShadow: '0 8px 25px rgba(255,255,255,0.3)' }}
              whileTap={{ scale: 0.95 }}
            >
              Start <ArrowRight size={16} />
            </motion.button>
          </div>
          <div className="ai-card-icon">
            <Sparkles size={32} />
          </div>
        </motion.div>
      </div>

      {/* Main Content - White Background */}
      <div className="main-content">
        {/* Money Transfers Section */}
        <section className="section">
          <h2 className="section-title">Money Transfers</h2>
          <div className="transfer-options">
            {moneyTransferOptions.map((option, index) => (
              <motion.div 
                key={index}
                className="transfer-option"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <div className="option-icon">
                  <option.icon size={22} />
                </div>
                <span className="option-label">{option.label}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Recharge & Bills Section */}
        <section className="section">
          <h2 className="section-title">Recharge & Bills</h2>
          <div className="bill-options">
            {billOptions.map((option, index) => (
              <motion.div 
                key={index}
                className="bill-option"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + 0.1 * index }}
              >
                <div className="bill-icon">
                  <option.icon size={24} />
                </div>
                <div className="bill-text">
                  <span className="bill-label">{option.label}</span>
                  <span className="bill-sublabel">{option.sublabel}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        {navItems.map((item) => (
          <motion.button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
            whileTap={{ scale: 0.9 }}
          >
            <item.icon size={24} />
            <span>{item.label}</span>
          </motion.button>
        ))}
      </nav>
    </motion.div>
  );
};

export default HomeScreen;
