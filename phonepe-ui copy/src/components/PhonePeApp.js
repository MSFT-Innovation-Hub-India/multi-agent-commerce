import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import HomeScreen from './screens/HomeScreen';
import SetupAIScreen from './screens/SetupAIScreen';
import VerificationScreen from './screens/VerificationScreen';
import SuccessScreen from './screens/SuccessScreen';
import AIShoppingScreen from './screens/AIShoppingScreen';
import AIShoppingScreenBirthday from './screens/AIShoppingScreen-Birthday';
import WelcomeScreen from './screens/WelcomeScreen';
import AIProcessingScreen from './screens/AIProcessingScreen';
import AIResultScreen from './screens/AIResultScreen';
import UPIPinScreen from './screens/UPIPinScreen';
import OrderSuccessScreen from './screens/OrderSuccessScreen';
import './PhonePeApp.css';

const PhonePeApp = ({ onNotificationUpdate }) => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [activeTab, setActiveTab] = useState('cards');
  const [currentQuery, setCurrentQuery] = useState('');
  const [paymentAmount, setPaymentAmount] = useState(25000);
  
  // Lifted state for AIShoppingScreen to persist across navigation
  const [shoppingMessages, setShoppingMessages] = useState([]);
  const [shoppingConversationStep, setShoppingConversationStep] = useState(0);
  const [paymentComplete, setPaymentComplete] = useState(false);

  const handleStartClick = () => {
    setCurrentScreen('setup');
  };

  const handleBack = () => {
    setCurrentScreen('home');
  };

  const handleContinue = () => {
    setCurrentScreen('verification');
  };

  const handleVerificationComplete = () => {
    setCurrentScreen('success');
  };

  const handleStartShopping = () => {
    setCurrentScreen('welcome');
  };

  const handleWelcomeComplete = () => {
    setCurrentScreen('aishopping');
  };

  const handleBackFromAI = () => {
    setCurrentScreen('home');
  };

  const handleSendQuery = (query) => {
    setCurrentQuery(query);
    setCurrentScreen('aiprocessing');
  };

  const handleGoToCart = () => {
    // Go directly to AIResultScreen (cart) without processing screen
    setCurrentScreen('airesult');
  };

  const handleProcessingComplete = () => {
    setCurrentScreen('airesult');
  };

  const handleCancelProcessing = () => {
    setCurrentScreen('aishopping');
  };

  const handleApprovePayment = () => {
    // Go to UPI PIN screen
    setCurrentScreen('upipin');
  };

  const handleGoToUPIPin = () => {
    // Go directly to UPI PIN from result screen chat
    setCurrentScreen('upipin');
  };

  const handlePinSuccess = () => {
    // Payment successful, go back to AI shopping with success state
    setPaymentComplete(true);
    setCurrentScreen('aishopping');
  };

  const handlePinCancel = () => {
    // Go back to result screen
    setCurrentScreen('airesult');
  };

  const handleTrackOrder = () => {
    // For now, just go to home
    console.log('Tracking order...');
    setCurrentScreen('home');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
  };

  const handleEditConstraints = () => {
    setCurrentScreen('aishopping');
  };

  const handleReprocess = (constraints) => {
    console.log('Reprocessing with constraints:', constraints);
    // Go back to processing screen with updated constraints
    setCurrentScreen('aiprocessing');
  };

  const handleCancelOrder = () => {
    setCurrentScreen('aishopping');
  };

  return (
    <div className="phonepe-app">
      <AnimatePresence mode="wait">
        {currentScreen === 'home' && (
          <HomeScreen 
            key="home"
            onStartClick={handleStartClick}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        )}
        {currentScreen === 'setup' && (
          <SetupAIScreen 
            key="setup"
            onClose={handleBack}
            onContinue={handleContinue}
          />
        )}
        {currentScreen === 'verification' && (
          <VerificationScreen 
            key="verification"
            onComplete={handleVerificationComplete}
          />
        )}
        {currentScreen === 'success' && (
          <SuccessScreen 
            key="success"
            onStartShopping={handleStartShopping}
          />
        )}
        {currentScreen === 'welcome' && (
          <WelcomeScreen 
            key="welcome"
            onBack={handleBackFromAI}
            onComplete={handleWelcomeComplete}
          />
        )}
        {currentScreen === 'aishopping' && (
          <AIShoppingScreen 
            key="aishopping"
            onBack={handleBackFromAI}
            onSendQuery={handleSendQuery}
            onGoToCart={handleGoToCart}
            onGoToUPIPin={handleGoToUPIPin}
            onNotificationUpdate={onNotificationUpdate}
            messages={shoppingMessages}
            setMessages={setShoppingMessages}
            conversationStep={shoppingConversationStep}
            setConversationStep={setShoppingConversationStep}
            paymentComplete={paymentComplete}
            setPaymentComplete={setPaymentComplete}
            paymentAmount={paymentAmount}
          />
        )}
        {currentScreen === 'aishoppingbirthday' && (
          <AIShoppingScreenBirthday 
            key="aishoppingbirthday"
            onBack={handleBackFromAI}
            onNotificationUpdate={onNotificationUpdate}
          />
        )}
        {currentScreen === 'aiprocessing' && (
          <AIProcessingScreen 
            key="aiprocessing"
            query={currentQuery}
            onComplete={handleProcessingComplete}
            onCancel={handleCancelProcessing}
          />
        )}
        {currentScreen === 'airesult' && (
          <AIResultScreen 
            key="airesult"
            query={currentQuery}
            onBack={handleCancelOrder}
            onApprove={handleApprovePayment}
            onEdit={handleEditConstraints}
            onCancel={handleCancelOrder}
            onReprocess={handleReprocess}
            onGoToUPIPin={handleGoToUPIPin}
          />
        )}
        {currentScreen === 'upipin' && (
          <UPIPinScreen 
            key="upipin"
            amount={paymentAmount}
            onSuccess={handlePinSuccess}
            onCancel={handlePinCancel}
          />
        )}
        {currentScreen === 'ordersuccess' && (
          <OrderSuccessScreen 
            key="ordersuccess"
            amount={paymentAmount}
            onTrackOrder={handleTrackOrder}
            onBackToHome={handleBackToHome}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default PhonePeApp;
