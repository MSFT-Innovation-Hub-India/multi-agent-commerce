import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Search, 
  BarChart3, 
  ShieldCheck, 
  Zap,
  CheckCircle,
  Package,
  Clock,
  Store,
  TrendingUp
} from 'lucide-react';
import './AIProcessingScreen.css';

const AIProcessingScreen = ({ query, onComplete, onCancel }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [isComplete, setIsComplete] = useState(false);

  const processingSteps = [
    { 
      id: 1, 
      icon: Search, 
      title: 'Understanding your request',
      description: 'Extracting budget, preferences & constraints...'
    },
    { 
      id: 2, 
      icon: Store, 
      title: 'Searching sellers',
      description: 'Finding available sellers near you...'
    },
    { 
      id: 3, 
      icon: BarChart3, 
      title: 'Comparing prices',
      description: 'Analyzing prices across 12 sellers...'
    },
    { 
      id: 4, 
      icon: Clock, 
      title: 'Checking delivery options',
      description: 'Evaluating fastest delivery routes...'
    },
    { 
      id: 5, 
      icon: ShieldCheck, 
      title: 'Verifying seller trust',
      description: 'Checking ratings & reliability scores...'
    },
    { 
      id: 6, 
      icon: TrendingUp, 
      title: 'Calculating best match',
      description: 'Optimizing for your preferences...'
    },
  ];

  useEffect(() => {
    const timers = [];
    
    // Progress through steps
    processingSteps.forEach((_, index) => {
      timers.push(setTimeout(() => {
        setCurrentStep(index);
      }, index * 800));

      timers.push(setTimeout(() => {
        setCompletedSteps(prev => [...prev, index]);
      }, (index + 1) * 800 - 200));
    });

    // Complete after all steps
    timers.push(setTimeout(() => {
      setIsComplete(true);
    }, processingSteps.length * 800 + 300));

    // Navigate to results
    timers.push(setTimeout(() => {
      if (onComplete) onComplete();
    }, processingSteps.length * 800 + 1500));

    return () => timers.forEach(timer => clearTimeout(timer));
  }, [onComplete]);

  const getStepStatus = (index) => {
    if (completedSteps.includes(index)) return 'completed';
    if (currentStep === index) return 'active';
    return 'pending';
  };

  return (
    <motion.div 
      className="ai-processing-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="processing-content">
        {/* Header */}
        <motion.div 
          className="processing-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="ai-brain-icon">
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Sparkles size={32} />
            </motion.div>
          </div>
          <h1>{isComplete ? 'Found the best option!' : 'AI is working...'}</h1>
          <p className="user-query">"{query}"</p>
        </motion.div>

        {/* Progress Ring */}
        <motion.div 
          className="progress-ring-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <svg className="progress-ring" viewBox="0 0 120 120">
            <circle
              className="progress-ring-bg"
              cx="60"
              cy="60"
              r="52"
              fill="none"
              strokeWidth="6"
            />
            <motion.circle
              className="progress-ring-fill"
              cx="60"
              cy="60"
              r="52"
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isComplete ? 1 : (completedSteps.length / processingSteps.length) }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </svg>
          <div className="progress-center">
            <AnimatePresence mode="wait">
              {isComplete ? (
                <motion.div
                  key="complete"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 12 }}
                >
                  <CheckCircle size={40} className="complete-icon" />
                </motion.div>
              ) : (
                <motion.div
                  key="percentage"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="progress-percentage"
                >
                  {Math.round((completedSteps.length / processingSteps.length) * 100)}%
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Current Action */}
        <AnimatePresence mode="wait">
          {!isComplete && processingSteps[currentStep] && (
            <motion.div 
              key={currentStep}
              className="current-action"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="action-icon-wrapper">
                {React.createElement(processingSteps[currentStep].icon, { size: 20 })}
              </div>
              <div className="action-text">
                <span className="action-title">{processingSteps[currentStep].title}</span>
                <span className="action-description">{processingSteps[currentStep].description}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Steps List */}
        <div className="processing-steps">
          {processingSteps.map((step, index) => (
            <motion.div
              key={step.id}
              className={`processing-step ${getStepStatus(index)}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.08 }}
            >
              <div className="step-icon-wrapper">
                {getStepStatus(index) === 'completed' ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                  >
                    <CheckCircle size={16} />
                  </motion.div>
                ) : getStepStatus(index) === 'active' ? (
                  <div className="step-spinner" />
                ) : (
                  <div className="step-dot" />
                )}
              </div>
              <span className="step-title">{step.title}</span>
            </motion.div>
          ))}
        </div>

        {/* Bottom Info */}
        <motion.div 
          className="processing-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="security-badge">
            <ShieldCheck size={14} />
            <span>Secure AI Processing</span>
          </div>
          {!isComplete && (
            <motion.button 
              className="cancel-btn"
              onClick={onCancel}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Cancel
            </motion.button>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AIProcessingScreen;
