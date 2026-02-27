import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Check } from 'lucide-react';
import './VerificationScreen.css';

const VerificationScreen = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [allComplete, setAllComplete] = useState(false);

  const steps = [
    { id: 1, text: 'Checking existing PhonePe KYC' },
    { id: 2, text: 'Validating account eligibility' },
    { id: 3, text: 'Enabling AI shopping' },
  ];

  useEffect(() => {
    // Simulate verification process
    const timers = [];

    // Step 1: Start immediately, complete after 1.5s
    timers.push(setTimeout(() => {
      setCompletedSteps(prev => [...prev, 0]);
      setCurrentStep(1);
    }, 1500));

    // Step 2: Complete after 3s
    timers.push(setTimeout(() => {
      setCompletedSteps(prev => [...prev, 1]);
      setCurrentStep(2);
    }, 3000));

    // Step 3: Complete after 4.5s
    timers.push(setTimeout(() => {
      setCompletedSteps(prev => [...prev, 2]);
      setCurrentStep(3);
      setAllComplete(true);
    }, 4500));

    // Navigate to next screen after 6s
    timers.push(setTimeout(() => {
      if (onComplete) onComplete();
    }, 6000));

    return () => timers.forEach(timer => clearTimeout(timer));
  }, [onComplete]);

  const getStepStatus = (index) => {
    if (completedSteps.includes(index)) return 'completed';
    if (currentStep === index) return 'loading';
    return 'pending';
  };

  return (
    <motion.div 
      className="verification-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="verification-content">
        {/* Title */}
        <motion.h1 
          className="verification-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Setting up your shopping Delegate
        </motion.h1>

        <motion.p 
          className="verification-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          We're securely verifying your PhonePe account.
        </motion.p>

        {/* Main Loader */}
        <motion.div 
          className="main-loader"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="loader-ring">
            <AnimatePresence mode="wait">
              {!allComplete ? (
                <motion.div 
                  key="spinner"
                  className="spinner-circle"
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              ) : (
                <motion.div 
                  key="checkmark"
                  className="complete-circle"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', damping: 15, stiffness: 200 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', damping: 12 }}
                  >
                    <Check size={40} strokeWidth={3} />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <span className="loader-text">
            {allComplete ? 'Verification complete!' : 'Verifying account details'}
          </span>
        </motion.div>

        {/* Steps */}
        <div className="verification-steps">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              className={`verification-step ${getStepStatus(index)}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.15 }}
            >
              <div className="step-indicator">
                {getStepStatus(index) === 'completed' ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                  >
                    <CheckCircle size={22} className="check-icon" />
                  </motion.div>
                ) : getStepStatus(index) === 'loading' ? (
                  <div className="step-spinner" />
                ) : (
                  <div className="step-circle" />
                )}
              </div>
              <span className="step-text">{step.text}</span>
            </motion.div>
          ))}
        </div>

        {/* Notice */}
        <motion.div 
          className="kyc-notice"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <span>No additional KYC is required.</span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default VerificationScreen;
