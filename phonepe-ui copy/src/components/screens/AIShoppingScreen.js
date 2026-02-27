import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Sparkles, Send, ChevronDown, ChevronLeft, ChevronRight, RotateCcw, Play, Mic, Store, Star, Clock, TrendingUp, CheckCircle, Zap, ShoppingBag, Package, MapPin, Home, X, HelpCircle, Mail, Users, Calendar, Music, Gamepad2, Gift, Eye } from 'lucide-react';
import './AIShoppingScreen.css';

const AIShoppingScreen = ({ 
  onBack, 
  onSendQuery, 
  onGoToCart, 
  onGoToUPIPin,
  onNotificationUpdate,
  messages = [],
  setMessages,
  conversationStep = 0,
  setConversationStep,
  paymentComplete = false,
  setPaymentComplete,
  paymentAmount = 25000
}) => {
  const [inputValue, setInputValue] = useState('');
  const [suggestionsExpanded, setSuggestionsExpanded] = useState(false);
  const [currentPromo, setCurrentPromo] = useState(0);
  const [currentTypingMessage, setCurrentTypingMessage] = useState('');
  const [isAgentTyping, setIsAgentTyping] = useState(false);
  const [showLoadingDots, setShowLoadingDots] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [currentAgentStep, setCurrentAgentStep] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [showCartCard, setShowCartCard] = useState(false);
  const [showItemsModal, setShowItemsModal] = useState(false);
  const [showWhyModal, setShowWhyModal] = useState(false);
  const [showReorderModal, setShowReorderModal] = useState(false);
  const [showPackagesModal, setShowPackagesModal] = useState(false);
  const [showDecorationsCard, setShowDecorationsCard] = useState(false);
  const [showInvitationCard, setShowInvitationCard] = useState(false);
  const [showContactsExpanded, setShowContactsExpanded] = useState(false);
  const [invitationsSent, setInvitationsSent] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(0);
  const [expandedServices, setExpandedServices] = useState(null);
  const [showBookingDetails, setShowBookingDetails] = useState(false);
  const [selectedDecor, setSelectedDecor] = useState(0);
  const [selectedCake, setSelectedCake] = useState(0);
  const [imagePreview, setImagePreview] = useState({ show: false, images: [], title: '', currentIndex: 0 });
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  
  // Image data for venues, cakes, and decorations
  const venueImages = {
    'Little Stars Party Hall': ['/pictures/Designer (8).png'],
    'Rainbow Kids Arena': ['/pictures/Designer (9).png'],
    'Sunshine Banquet': ['/pictures/Designer (10).png']
  };
  
  const cakeImages = {
    '2-Tier Peppa Cake': ['/pictures/Designer (11).png'],
    '3-Tier Peppa Cake': ['/pictures/Designer (12).png'],
    'Peppa Family Cake': ['/pictures/Designer (13).png']
  };
  
  const decorImages = {
    'Basic': ['/pictures/Designer (14).png'],
    'Premium': ['/pictures/Designer (15).png'],
    'Luxury': ['/pictures/Designer (16).png']
  };

  const openImagePreview = (images, title) => {
    setImagePreview({ show: true, images, title, currentIndex: 0 });
  };

  const closeImagePreview = () => {
    setImagePreview({ show: false, images: [], title: '', currentIndex: 0 });
  };

  const [items, setItems] = useState([
    { id: 1, name: 'Venue Booking - Little Stars Party Hall', quantity: 1, unit: 'event', price: 25000 },
    { id: 2, name: 'Peppa Pig Theme Decoration', quantity: 1, unit: 'package', price: 12000 },
    { id: 3, name: 'Catering (50 guests)', quantity: 1, unit: 'package', price: 25000 },
    { id: 4, name: 'Peppa Pig Cake (5kg)', quantity: 1, unit: 'piece', price: 4999 },
    { id: 5, name: 'DJ & Music Setup', quantity: 1, unit: 'package', price: 8000 },
    { id: 6, name: 'Return Gifts (Peppa Pig Set)', quantity: 50, unit: 'pieces', price: 100 },
  ]);

  // Decoration options for Peppa Pig theme
  const decorationOptions = [
    {
      id: 1,
      name: 'Peppa Balloon Arch',
      image: 'https://i.imgur.com/8KqYx0j.png',
      emoji: '🎈',
      description: 'Giant balloon arch with Peppa & George'
    },
    {
      id: 2,
      name: 'Muddy Puddles Setup',
      image: 'https://i.imgur.com/vZ8K5Xn.png',
      emoji: '💧',
      description: 'Interactive muddy puddles play area'
    },
    {
      id: 3,
      name: 'Peppa House Backdrop',
      image: 'https://i.imgur.com/QK8mN2L.png',
      emoji: '🏠',
      description: '8ft Peppa Pig house photo backdrop'
    }
  ];

  // Cake options for Peppa Pig theme
  const cakeOptions = [
    {
      id: 1,
      name: '3-Tier Peppa Cake',
      image: 'https://i.imgur.com/7YqZ3Kp.png',
      emoji: '🎂',
      description: 'Peppa & George fondant toppers, 5kg'
    },
    {
      id: 2,
      name: 'Muddy Puddles Cake',
      image: 'https://i.imgur.com/LmN8X2q.png',
      emoji: '🍰',
      description: 'Chocolate mud cake with Peppa, 4kg'
    },
    {
      id: 3,
      name: 'Peppa Family Cake',
      image: 'https://i.imgur.com/Rp5K9Mn.png',
      emoji: '🧁',
      description: 'Full family design with cupcakes, 6kg'
    }
  ];

  const chatContentRef = useRef(null);
  const typingRef = useRef(null);
  const greetingInitiated = useRef(false);
  const paymentFlowInitiated = useRef(false);

  // Agent steps for multi-agent loading animation
  const agentSteps = [
    { agent: 'Intent Agent', task: 'Understanding party for 50 guests, Peppa Pig theme...', icon: '🎯' },
    { agent: 'Venue Agent', task: 'Finding venues that can host 50 guests...', icon: '🏠' },
    { agent: 'Decoration Agent', task: 'Searching Peppa Pig decoration packages...', icon: '🎨' },
    { agent: 'Catering Agent', task: 'Getting quotes for 50-guest catering...', icon: '🍽️' },
    { agent: 'Cake & Music Agent', task: 'Finding Peppa Pig cakes & DJ services...', icon: '🎂' },
    { agent: 'Ranking Engine', task: 'Ranking best packages for you...', icon: '⭐' },
  ];

  // Order data for success card
  const orderIdRef = useRef('#PHO' + Math.floor(10000000 + Math.random() * 90000000));
  const orderData = {
    orderId: orderIdRef.current,
    deliveryTime: 'Jan 20, 2026 • 4:00 PM',
    address: 'Little Stars Party Hall, Koramangala',
    seller: 'PhonePe Party Planners'
  };

  // Previous orders for reorder modal
  const previousOrders = [
    {
      id: 1,
      date: 'Dec 15, 2025',
      items: ['Birthday Party - Arjun', 'Superhero Theme'],
      total: 35000,
      seller: 'Party Planners Co',
      itemCount: 6
    },
    {
      id: 2,
      date: 'Aug 20, 2025',
      items: ['Anniversary Dinner', 'Romantic Setup'],
      total: 15000,
      seller: 'Event Masters',
      itemCount: 4
    }
  ];

  // Cart data for birthday package
  const cartData = {
    seller: 'Maya\'s Peppa Pig Birthday Package',
    rating: 4.9,
    reviews: 342,
    deliveryTime: 'Jan 20, 2026 • 4:00 PM',
    trustScore: 98,
    items: [
      { name: 'Venue - Little Stars Party Hall (4 hrs)', price: 15000 },
      { name: 'Premium Peppa Pig Decorations', price: 15000 },
      { name: 'Family Feast Catering (50 guests)', price: 32500 },
      { name: '3-Tier Peppa Pig Cake (3.5kg)', price: 4500 },
      { name: 'Magic Show (45 mins)', price: 5000 },
      { name: 'DJ & Music (2 hrs)', price: 4000 },
      { name: 'Photography (3 hrs)', price: 8000 }
    ],
    total: 79999,
    advance: 25000,
    balance: 54999,
    originalTotal: 92000,
    savings: 12001
  };

  // Alternative packages - Best Match is optimal for requirements, others offer tradeoffs
  const alternativePackages = [
    {
      id: 1,
      name: 'Maya\'s Peppa Pig Package',
      rating: 4.9,
      reviews: 342,
      trustScore: 98,
      total: 79999,
      advance: 25000,
      balance: 54999,
      originalTotal: 92000,
      savings: 12001,
      services: 7,
      venue: 'Little Stars Party Hall',
      isBestMatch: true,
      note: 'Best value for Peppa Pig theme',
      appointments: [
        { icon: '📍', name: 'Venue Visit', date: 'Jan 18, 4 PM' },
        { icon: '🍽️', name: 'Food Tasting', date: 'Jan 18, 6 PM' },
        { icon: '📸', name: 'Photo Consult', date: 'Jan 19, 3 PM' }
      ],
      servicesList: [
        { icon: '🏠', name: 'Venue - Little Stars (4 hrs)' },
        { icon: '🎈', name: 'Premium Peppa Decorations' },
        { icon: '🎂', name: '3-Tier Peppa Cake' },
        { icon: '🍕', name: 'Family Feast (50 guests)' },
        { icon: '🎩', name: 'Magic Show' },
        { icon: '🎵', name: 'DJ & Music' },
        { icon: '📸', name: 'Photography' }
      ]
    },
    {
      id: 2,
      name: 'Basic Peppa Package',
      rating: 4.5,
      reviews: 156,
      trustScore: 91,
      total: 49999,
      advance: 15000,
      balance: 34999,
      originalTotal: 60000,
      savings: 10001,
      services: 4,
      venue: 'Rainbow Kids Arena',
      note: 'Budget-friendly, fewer services',
      servicesList: [
        { icon: '🏠', name: 'Venue (3 hours)' },
        { icon: '🎈', name: 'Basic Decorations' },
        { icon: '🎂', name: '2-Tier Cake' },
        { icon: '🍕', name: 'Kids Delight Menu' }
      ]
    },
    {
      id: 3,
      name: 'Premium Peppa Celebration',
      rating: 4.8,
      reviews: 89,
      trustScore: 96,
      total: 112999,
      advance: 35000,
      balance: 77999,
      originalTotal: 130000,
      savings: 17001,
      services: 9,
      venue: 'Grand Celebration Hall',
      note: 'Premium with extra entertainment',
      servicesList: [
        { icon: '🏠', name: 'Premium Venue (5 hours)' },
        { icon: '🎈', name: 'Luxury Decorations' },
        { icon: '🎂', name: '4-Tier Designer Cake' },
        { icon: '🍕', name: 'Premium Spread (50 guests)' },
        { icon: '🎩', name: 'Magic Show' },
        { icon: '🎵', name: 'DJ & Live Music' },
        { icon: '📸', name: 'Photo + Videography' },
        { icon: '🐷', name: 'Peppa Mascot' },
        { icon: '🎁', name: 'Return Gifts (25 kids)' }
      ]
    }
  ];

  // Conversation flow for birthday planning - PA style (agent handles everything)
  const conversationFlow = [
    {
      user: "Plan Maya's 5th birthday for January 20th - Peppa Pig theme, 50 guests. Handle venue, decorations, cake, catering & music.",
      agent: "I'd love to help plan Maya's 5th birthday party! 🎉🐷\n\nLet me find the best venues for 50 guests near you...",
      showLoading: true,
      loadingDuration: 3500,
      loadingMessage: "Searching venues for 50 guests...",
      loadingNotification: { id: 'venue-search', message: '🔍 Searching venues near you...' },
      completeNotification: { id: 'venue-search', message: '✅ Found 3 venues for 50 guests!' },
      followUp: "I found 3 great venues that can host 50 guests!",
      showVenueOptions: true
    },
    {
      user: "Yes, I'd like to visit Little Stars Party Hall",
      agent: "Great choice! Little Stars is very popular for kids' parties! 🏠\n\nAvailable slots for venue visit:\n• Tomorrow (Jan 18) - 10:00 AM\n• Tomorrow (Jan 18) - 4:00 PM\n• Day after (Jan 19) - 11:00 AM\n\nWhich time works for you?",
      showLoading: false
    },
    {
      user: "Book for tomorrow 4 PM",
      agent: "✅ Venue Visit Booked!\n📍 Little Stars Party Hall, Koramangala\n📅 Jan 18, 2026 at 4:00 PM\n\nThe venue manager Priya will show you around!",
      notification: { id: 'venue-booked', message: '📍 Venue visit booked: Jan 18, 4 PM' },
      showLoading: true,
      loadingDuration: 3000,
      loadingMessage: "Finding catering options...",
      loadingNotification: { id: 'catering-search', message: '🔍 Searching caterers for 50 guests...' },
      completeNotification: { id: 'catering-search', message: '✅ Found catering options for 50 guests!' },
      followUp: "Now for food! I found great caterers for 50 guests:\n\n🍕 Kids Delight Menu - ₹450/person\nPizzas, Pasta, Nuggets, Fries, Ice Cream\n\n🍛 Family Feast - ₹650/person\nPaneer Tikka, Biryani, Pasta, Mocktails, Desserts\n\n🌟 Premium Spread - ₹850/person\nLive Counters, BBQ, Multi-cuisine Buffet\n\nWould you like to schedule a food tasting? It's complimentary!"
    },
    {
      user: "Yes, let's do a food tasting for the Family Feast option",
      agent: "Perfect choice! Family Feast has something for everyone 🍽️\n\nAvailable tasting slots:\n• Jan 18 - 12:00 PM\n• Jan 18 - 6:00 PM (after venue visit!)\n• Jan 19 - 1:00 PM\n\nI'd suggest Jan 18 at 6 PM - venue visit at 4 PM, then tasting at 6 PM!",
      showLoading: false
    },
    {
      user: "Yes, book 6 PM tasting on Jan 18",
      agent: "✅ Food Tasting Booked!\n🍽️ Family Feast Menu\n📍 Annapurna Caterers, Koramangala\n📅 Jan 18, 2026 at 6:00 PM\n\nNow, tell me about your guests 👥",
      notification: { id: 'tasting-booked', message: '🍽️ Food tasting booked: Jan 18, 6 PM' },
      showLoading: false,
      followUpDelay: 1500,
      followUp: "Out of 50 guests, what's the split?\n\n👨‍👩‍👧 Adults: ___\n👧 Kids: ___\n\nThis helps me plan kids' activities and return gifts!"
    },
    {
      user: "About 25 adults and 25 kids",
      agent: "Got it! 25 adults + 25 kids = 50 guests ✅\n\nI'll make sure we have:\n• Kids' corner with activities\n• Separate food stations\n• Return gifts for 25 kids\n\nNow for decorations & cake! 🎨🎂",
      showLoading: true,
      loadingDuration: 3500,
      loadingMessage: "Finding Peppa Pig decorations & cakes...",
      loadingNotification: { id: 'decor-search', message: '🔍 Searching Peppa Pig decorations...' },
      completeNotification: { id: 'decor-search', message: '✅ Found Peppa Pig decor & cake options!' },
      followUp: "Found amazing Peppa Pig options!",
      showDecorCakeOptions: true
    },
    {
      user: "Go with Premium decoration and 3-tier cake",
      agent: "Excellent choices! 🎉\n\n✅ Premium Peppa Decoration - ₹15,000\n✅ 3-Tier Peppa Cake - ₹4,500\n\nNow let's add entertainment for 25 kids! 🎪",
      showLoading: true,
      loadingDuration: 2500,
      loadingMessage: "Finding entertainment options...",
      loadingNotification: { id: 'entertainment-search', message: '✅ Decor & cake selected! Searching entertainment...' },
      completeNotification: { id: 'entertainment-search', message: '✅ Found 6 entertainment options!' },
      followUp: "Entertainment options for 25 kids:\n\n🎩 Magic Show (45 mins) - ₹5,000\n🎮 Games & Activities (1 hr) - ₹3,000\n🎵 DJ & Music (2 hrs) - ₹4,000\n✨ Tattoo Artist (1 hr) - ₹2,000\n🐷 Peppa Mascot (1 hr) - ₹6,000\n📸 Photography (3 hrs) - ₹8,000\n\nWhat would you like to include?"
    },
    {
      user: "Add magic show, DJ, and photography",
      agent: "Great picks! Kids will love the magic show! 🎩✨\n\n✅ Magic Show - ₹5,000\n✅ DJ & Music - ₹4,000\n✅ Photography - ₹8,000\n\nWant a quick call with the photographer to discuss shots?",
      notification: { id: 'entertainment', message: '✅ Added: Magic Show, DJ, Photography' },
      showLoading: false
    },
    {
      user: "Yes, book the photography consultation",
      agent: "✅ Photography Call Booked!\n📸 Lens Masters Photography\n📞 Jan 19, 3:00 PM\n\nLet me prepare your complete package...",
      showLoading: true,
      loadingDuration: 4000,
      loadingMessage: "Preparing your party package...",
      loadingNotification: { id: 'package-prep', message: '📞 Photo call booked! Preparing package...' },
      completeNotification: { id: 'package-prep', message: '🎁 Complete party package ready!' },
      showFullPackage: true,
      followUp: "Here's Maya's complete Peppa Pig Birthday Package! 🐷🎉\n\n3 appointments scheduled:\n📍 Venue Visit - Jan 18, 4 PM\n🍽️ Food Tasting - Jan 18, 6 PM\n📸 Photo Call - Jan 19, 3 PM\n\nAfter your visits, pay ₹25,000 advance to confirm.\n\nDoes everything look good?"
    },
    {
      user: "Everything looks great!",
      agent: "Wonderful! 🎊\n\nI've noted your appointments:\n1️⃣ Venue visit - Jan 18, 4 PM\n2️⃣ Food tasting - Jan 18, 6 PM\n3️⃣ Photo call - Jan 19, 3 PM\n\nAll vendors are tentatively blocked for Jan 20.\n\nI'll remind you before each appointment. Enjoy your visits! 😊",
      notification: { id: 'appointments-set', message: '📅 3 appointments scheduled! I\'ll remind you' },
      showLoading: false
    },
    {
      user: "Thanks!",
      agent: "You're welcome! Have a great day! 🌟\n\nI'll send you reminders before your appointments tomorrow.",
      calendarNotification: { 
        id: 'calendar-reminder', 
        title: '📅 Calendar',
        message: '🗓️ Tomorrow: 2 appointments\n• Venue Visit - 4:00 PM\n• Food Tasting - 6:00 PM',
        isCalendar: true
      },
      changeDateTime: { time: '18:00', date: 'Saturday, January 18' },
      showLoading: false
    },
    {
      user: "Got it!",
      agent: "⏰ Reminder!\n\nHi! It's Jan 19th now. Hope your venue visit and food tasting went well yesterday!\n\nYou have one more appointment today:\n📸 Photo Call - 3:00 PM\n\nAfter that, let me know how everything went!",
      notification: { id: 'reminder', message: '⏰ Reminder: Photo call today at 3 PM!' },
      changeDateTime: { time: '15:30', date: 'Sunday, January 19' },
      showLoading: false
    },
    {
      user: "All visits done! Everything was great",
      agent: "That's amazing to hear! 🎉\n\nSo glad you liked:\n✅ Little Stars Party Hall - venue\n✅ Family Feast - food tasting\n✅ Lens Masters - photography\n\nAll vendors are ready for Maya's party on Jan 20!",
      showAdvanceBreakdown: true,
      notification: { id: 'visits-complete', message: '✅ All visits completed! Ready for payment' },
      showLoading: false
    },
    {
      user: "Yes, let's proceed with the advance",
      agent: "Taking you to payment... 💳",
      goToPayment: true,
      notification: { id: 'payment', message: '💳 Processing advance payment of ₹25,000...', needsApproval: true }
    }
  ];

  // Favorite contacts for invitations
  const favoriteContacts = [
    { id: 1, name: 'Priya Sharma', relation: 'Family' },
    { id: 2, name: 'Rahul Verma', relation: 'Family' },
    { id: 3, name: 'Ananya Gupta', relation: 'Friend' },
    { id: 4, name: 'Vikram Singh', relation: 'Family' },
    { id: 5, name: 'Neha Patel', relation: 'Friend' },
    { id: 6, name: 'Arjun Kumar', relation: 'Colleague' },
  ];

  const promoCards = [
    {
      id: 'bigbasket',
      logo: { big: 'big', basket: 'basket' },
      title: 'Christmas',
      subtitle: 'Grab Upto',
      discount: '50%',
      category: 'On Vegetables',
      badge: 'BIG\nSALE'
    },
    {
      id: 'swiggy',
      logo: 'Swiggy',
      title: 'New Year Special',
      discount: '40%',
      category: 'On First Order'
    },
    {
      id: 'amazon',
      logo: 'amazon',
      title: 'Fresh Deals',
      discount: '30%',
      category: 'Grocery & More'
    }
  ];

  // Type out a message character by character
  const typeMessage = (message, onComplete) => {
    let charIndex = 0;
    setCurrentTypingMessage('');
    setIsAgentTyping(true);
    
    typingRef.current = setInterval(() => {
      if (charIndex < message.length) {
        setCurrentTypingMessage(message.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typingRef.current);
        setIsAgentTyping(false);
        setCurrentTypingMessage('');
        if (onComplete) onComplete();
      }
    }, 25);
  };

  // Auto-slide carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPromo((prev) => (prev + 1) % promoCards.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [promoCards.length]);

  // Initial greeting after 1.5 seconds with typing effect - ONLY if no messages yet
  useEffect(() => {
    // Skip if we already have messages
    if (messages.length > 0) {
      return;
    }
    
    // Skip if greeting already initiated
    if (greetingInitiated.current) {
      return;
    }
    
    greetingInitiated.current = true;
    
    const greeting = "Hey Ronak! 👋 I'd love to help you today. What can I assist you with?";
    
    const timer = setTimeout(() => {
      let charIndex = 0;
      setCurrentTypingMessage('');
      setIsAgentTyping(true);
      
      const typingInterval = setInterval(() => {
        if (charIndex < greeting.length) {
          setCurrentTypingMessage(greeting.slice(0, charIndex + 1));
          charIndex++;
        } else {
          clearInterval(typingInterval);
          setIsAgentTyping(false);
          setCurrentTypingMessage('');
          if (setMessages) {
            setMessages([{ type: 'agent', text: greeting }]);
          }
        }
      }, 25);
      
      typingRef.current = typingInterval;
    }, 1500);
    
    // Don't clear timeout in cleanup - let it finish
    return () => {};
  }, []);

  // Handle payment completion - show booking confirmation then invitation card
  useEffect(() => {
    if (paymentComplete && !paymentFlowInitiated.current) {
      paymentFlowInitiated.current = true;
      
      // Update Notification: Payment approved
      if (onNotificationUpdate) {
        onNotificationUpdate({
          id: 'payment',
          title: 'PhonePe Delegate',
          message: '✅ Payment approved!',
          time: 'now'
        });
      }
      
      // Start the booking confirmation flow
      setTimeout(() => {
        setShowLoadingDots(true);
        
        setTimeout(() => {
          setShowLoadingDots(false);
          
          // Type "Booking Confirmed!" message
          const successMsg = "Booking Confirmed! 🎉";
          typeMessage(successMsg, () => {
            setMessages(prev => [...prev, { type: 'agent', text: successMsg }]);
            
            // Add order card after success message
            setTimeout(() => {
              setMessages(prev => [...prev, { type: 'order' }]);
              
              // Notification: Party booked
              if (onNotificationUpdate) {
                onNotificationUpdate({
                  id: 'booked',
                  title: 'PhonePe Delegate',
                  message: '🎊 Party booked! All vendors notified for Jan 20, 2026',
                  time: 'now'
                });
              }
              
              // Now show invitation message
              setTimeout(() => {
                setShowLoadingDots(true);
                
                setTimeout(() => {
                  setShowLoadingDots(false);
                  
                  const inviteMsg = "Now let's send invitations! 📨\n\nI found 47 contacts in your favorites. Here's the invitation preview:";
                  typeMessage(inviteMsg, () => {
                    setMessages(prev => [...prev, { type: 'agent', text: inviteMsg }]);
                    
                    // Show invitation card with contacts
                    setTimeout(() => {
                      setMessages(prev => [...prev, { type: 'invitation' }]);
                    }, 600);
                  });
                }, 1200);
              }, 1000);
            }, 800);
          });
        }, 1500);
      }, 500);
    }
  }, [paymentComplete]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (chatContentRef.current) {
      chatContentRef.current.scrollTop = chatContentRef.current.scrollHeight;
    }
  }, [messages, currentTypingMessage, liveTranscript, showLoadingDots, showCartCard]);

  // Helper function to format agent messages with highlighted suggestions
  const formatAgentMessage = (text) => {
    if (!text) return null;
    
    // Patterns to detect suggestions/recommendations
    const suggestionPatterns = [
      /I'd suggest ([^.!]+[.!])/gi,
      /I suggest ([^.!]+[.!])/gi,
      /I recommend ([^.!]+[.!])/gi,
      /My recommendation:? ([^.!]+[.!])/gi,
    ];
    
    let formattedText = text;
    let hasSuggestion = false;
    
    // Check if text contains a suggestion
    suggestionPatterns.forEach(pattern => {
      if (pattern.test(text)) {
        hasSuggestion = true;
      }
    });
    
    // Split message into lines and identify suggestion lines
    const lines = text.split('\n');
    
    return (
      <>
        {lines.map((line, idx) => {
          // Check if this line contains a suggestion phrase
          const isSuggestionLine = /I'd suggest|I suggest|I recommend|My recommendation/i.test(line);
          
          if (isSuggestionLine) {
            return (
              <React.Fragment key={idx}>
                <span className="agent-suggestion-highlight">
                  💡 {line}
                </span>
                {idx < lines.length - 1 && '\n'}
              </React.Fragment>
            );
          }
          
          return (
            <React.Fragment key={idx}>
              {line}
              {idx < lines.length - 1 && '\n'}
            </React.Fragment>
          );
        })}
      </>
    );
  };

  const suggestedActions = [
    "Plan Maya's 5th birthday for January 20th - Peppa Pig theme, 50 guests. Handle venue, decorations, cake, catering & music.",
    'Book a venue for an event near me',
    'Find caterers for 50 guests',
    'Order a custom birthday cake',
  ];

  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion);
    setSuggestionsExpanded(false);
  };

  // Update quantity for an item
  const updateQuantity = (itemId, delta) => {
    setItems(items.map(item => {
      if (item.id === itemId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  // Calculate current total
  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const processConversation = (userMessage) => {
    // Add user message immediately
    setMessages(prev => [...prev, { type: 'user', text: userMessage }]);
    
    const currentStep = conversationFlow[conversationStep];
    
    if (currentStep) {
      // Small delay then start typing agent response
      setTimeout(() => {
        typeMessage(currentStep.agent, () => {
          setMessages(prev => [...prev, { type: 'agent', text: currentStep.agent }]);
          
          // Check if this step requires loading
          if (currentStep.showLoading) {
            setShowLoadingDots(true);
            setCurrentAgentStep(0);
            if (currentStep.loadingMessage) {
              setLoadingMessage(currentStep.loadingMessage);
            }
            
            // Send immediate notification first (e.g., "Venue visit booked")
            if (currentStep.notification && onNotificationUpdate) {
              onNotificationUpdate({
                id: currentStep.notification.id,
                title: 'PhonePe Delegate',
                message: currentStep.notification.message,
                time: 'now',
                needsApproval: currentStep.notification.needsApproval || false
              });
            }
            
            // Send loading notification when search starts (after a brief delay)
            setTimeout(() => {
              if (currentStep.loadingNotification && onNotificationUpdate) {
                onNotificationUpdate({
                  id: currentStep.loadingNotification.id,
                  title: 'PhonePe Delegate',
                  message: currentStep.loadingNotification.message,
                  time: 'now',
                  needsApproval: false
                });
              }
            }, 500);
            
            // Simple loading animation without cycling through agents
            setTimeout(() => {
              setShowLoadingDots(false);
              setCurrentAgentStep(0);
              setLoadingMessage('');
              
              // Send completion notification when search ends
              if (currentStep.completeNotification && onNotificationUpdate) {
                onNotificationUpdate({
                  id: currentStep.completeNotification.id,
                  title: 'PhonePe Delegate',
                  message: currentStep.completeNotification.message,
                  time: 'now',
                  needsApproval: false
                });
              }
              
              // Show full package card if needed
              if (currentStep.showFullPackage) {
                setShowCartCard(true);
                setShowDecorationsCard(true);
                setShowInvitationCard(true);
                setMessages(prev => [...prev, { type: 'fullPackage' }]);
                
                // Then show followUp message after package
                setTimeout(() => {
                  typeMessage(currentStep.followUp, () => {
                    setMessages(prev => [...prev, { type: 'agent', text: currentStep.followUp }]);
                    setConversationStep(prev => prev + 1);
                  });
                }, 1000);
              } else if (currentStep.showVenueOptions) {
                // Show venue options with preview buttons
                typeMessage(currentStep.followUp, () => {
                  setMessages(prev => [...prev, { type: 'agent', text: currentStep.followUp }]);
                  setMessages(prev => [...prev, { type: 'venueOptions' }]);
                  setConversationStep(prev => prev + 1);
                });
              } else if (currentStep.showDecorCakeOptions) {
                // Show decoration and cake options with preview buttons
                typeMessage(currentStep.followUp, () => {
                  setMessages(prev => [...prev, { type: 'agent', text: currentStep.followUp }]);
                  setMessages(prev => [...prev, { type: 'decorCakeOptions' }]);
                  setConversationStep(prev => prev + 1);
                });
              } else if (currentStep.followUp) {
                // Just show followUp message
                typeMessage(currentStep.followUp, () => {
                  setMessages(prev => [...prev, { type: 'agent', text: currentStep.followUp }]);
                  setConversationStep(prev => prev + 1);
                });
              }
            }, currentStep.loadingDuration || 3000);
          } else if (currentStep.goToPayment) {
            // Send payment notification
            if (currentStep.notification && onNotificationUpdate) {
              onNotificationUpdate({
                id: currentStep.notification.id,
                title: 'PhonePe Delegate',
                message: currentStep.notification.message,
                time: 'now',
                needsApproval: currentStep.notification.needsApproval || false
              });
            }
            
            // Show payment options modal instead of going directly to UPI
            setTimeout(() => {
              setShowPaymentOptions(true);
            }, 1000);
          } else if (currentStep.showAdvanceBreakdown) {
            // Send notification if defined
            if (currentStep.notification && onNotificationUpdate) {
              onNotificationUpdate({
                id: currentStep.notification.id,
                title: 'PhonePe Delegate',
                message: currentStep.notification.message,
                time: 'now',
                needsApproval: false
              });
            }
            
            // Show advance payment breakdown card after a short delay
            setTimeout(() => {
              setMessages(prev => [...prev, { type: 'advanceBreakdown' }]);
              setConversationStep(prev => prev + 1);
            }, 800);
          } else if (currentStep.followUp) {
            // Send notification if defined
            if (currentStep.notification && onNotificationUpdate) {
              onNotificationUpdate({
                id: currentStep.notification.id,
                title: 'PhonePe Delegate',
                message: currentStep.notification.message,
                time: 'now',
                needsApproval: currentStep.notification.needsApproval || false
              });
            }
            
            // Has a follow-up message without loading
            const delay = currentStep.followUpDelay || 1500;
            setTimeout(() => {
              typeMessage(currentStep.followUp, () => {
                setMessages(prev => [...prev, { type: 'agent', text: currentStep.followUp }]);
                setConversationStep(prev => prev + 1);
              });
            }, delay);
          } else {
            // Send notification if defined
            if (currentStep.notification && onNotificationUpdate) {
              onNotificationUpdate({
                id: currentStep.notification.id,
                title: 'PhonePe Delegate',
                message: currentStep.notification.message,
                time: 'now',
                needsApproval: currentStep.notification.needsApproval || false,
                changeDateTime: currentStep.changeDateTime || null
              });
            }
            
            // Send calendar notification if defined
            if (currentStep.calendarNotification && onNotificationUpdate) {
              onNotificationUpdate({
                id: currentStep.calendarNotification.id,
                title: currentStep.calendarNotification.title || '📅 Calendar',
                message: currentStep.calendarNotification.message,
                time: 'now',
                isCalendar: true,
                changeDateTime: currentStep.changeDateTime || null
              });
            }
            
            // Handle date/time change for reminder step
            if (currentStep.changeDateTime && onNotificationUpdate) {
              onNotificationUpdate({
                id: 'datetime-change',
                title: 'PhonePe Delegate',
                message: '',
                time: 'now',
                changeDateTime: currentStep.changeDateTime
              });
            }
            setConversationStep(prev => prev + 1);
          }
        });
      }, 600);
    }
  };

  const handleSend = () => {
    if (inputValue.trim()) {
      processConversation(inputValue);
      setInputValue('');
    }
  };

  // Voice recognition - inline in chat, auto-sends
  const handleMicClick = () => {
    if (isListening) {
      // Already listening, stop it
      setIsListening(false);
      if (liveTranscript.trim()) {
        processConversation(liveTranscript);
      }
      setLiveTranscript('');
    } else {
      // Start listening
      setIsListening(true);
      setLiveTranscript('');
      
      // Get expected message from conversation flow
      const currentStep = conversationFlow[conversationStep];
      const expectedMessage = currentStep?.user || "Yes sure, but I want to order headphones as well";
      
      // Simulate real-time transcription
      const words = expectedMessage.split(' ');
      let wordIndex = 0;
      
      const transcribeInterval = setInterval(() => {
        if (wordIndex < words.length) {
          setLiveTranscript(prev => prev + (prev ? ' ' : '') + words[wordIndex]);
          wordIndex++;
        } else {
          clearInterval(transcribeInterval);
          // Auto-send after a brief pause (simulating voice detection end)
          setTimeout(() => {
            setIsListening(false);
            processConversation(expectedMessage);
            setLiveTranscript('');
          }, 800);
        }
      }, 180);
    }
  };

  return (
    <motion.div 
      className="ai-shopping-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="ai-header">
        <motion.button 
          className="back-btn"
          onClick={onBack}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft size={24} />
        </motion.button>
        
        <div className="header-center">
          <div className="header-avatar">
            <span>P</span>
          </div>
          <span className="header-title">PhonePe</span>
        </div>

        <motion.button 
          className="profile-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="profile-emoji">👤</span>
        </motion.button>
      </div>

      {/* Chat Content */}
      <div className="chat-content" ref={chatContentRef}>
        {/* AI Header Section - Hide when user starts interacting */}
        <motion.div 
          className="ai-intro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="ai-sparkle-icon">
            <Sparkles size={28} />
          </div>
          <h2>Your Shopping Delegate</h2>
          {messages.length === 0 && !isListening && !inputValue && (
            <motion.p
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Tell me what you want to buy and I'll help you find the best options based on your preferences.
            </motion.p>
          )}
        </motion.div>

        {/* Conversation Messages */}
        {messages.map((msg, index) => (
          msg.type === 'cart' ? (
            // Inline Cart Card as part of messages
            <motion.div 
              key={`cart-${index}`}
              className="inline-cart-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Best Match Badge */}
              <div className="cart-best-badge">
                <CheckCircle size={12} />
                <span>Best Match</span>
              </div>

              {/* Seller Info */}
              <div className="cart-seller-section">
                <div className="cart-seller-avatar">
                  <Store size={20} />
                </div>
                <div className="cart-seller-info">
                  <div className="cart-seller-name-row">
                    <span className="cart-seller-name">{cartData.seller}</span>
                    <motion.button 
                      className="why-seller-btn"
                      onClick={() => setShowWhyModal(true)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <HelpCircle size={14} />
                    </motion.button>
                  </div>
                  <div className="cart-seller-rating">
                    <Star size={11} className="star-icon" />
                    <span>{cartData.rating}</span>
                    <span className="reviews">({cartData.reviews} reviews)</span>
                  </div>
                </div>
                <div className="cart-trust-score">
                  <TrendingUp size={12} />
                  <span>{cartData.trustScore}%</span>
                </div>
              </div>

              {/* Amount Section */}
              <div className="cart-amount-section">
                <div className="cart-amount-row">
                  <span className="cart-amount-label">Total Amount</span>
                  <div className="cart-amount-values">
                    <span className="cart-original-amount">₹{cartData.originalTotal.toLocaleString()}</span>
                    <span className="cart-final-amount">₹{cartData.total.toLocaleString()}</span>
                  </div>
                </div>
                <div className="cart-savings-badge">
                  <Zap size={11} />
                  <span>You save ₹{cartData.savings.toLocaleString()}</span>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="cart-delivery-section">
                <div className="cart-delivery-item">
                  <Clock size={16} />
                  <div className="cart-delivery-text">
                    <span className="cart-delivery-label">Event Date</span>
                    <span className="cart-delivery-value">{cartData.deliveryTime}</span>
                  </div>
                </div>
                <motion.button 
                  className="cart-items-count clickable"
                  onClick={() => setShowItemsModal(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ShoppingBag size={13} />
                  <span>{items.length} services</span>
                </motion.button>
              </div>

              {/* Compare Packages Button */}
              <motion.button 
                className="compare-packages-btn"
                onClick={() => setShowPackagesModal(true)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="compare-btn-text">Compare 3 Packages</span>
                <ChevronRight size={16} />
              </motion.button>
            </motion.div>
          ) : msg.type === 'order' ? (
            // Invoice Card
            <motion.div 
              key={`order-${index}`}
              className="invoice-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Invoice Header */}
              <div className="invoice-header">
                <div className="invoice-success-badge">
                  <CheckCircle size={20} />
                  <span>Payment Successful</span>
                </div>
                <div className="invoice-logo">
                  <span className="invoice-brand">PhonePe</span>
                  <span className="invoice-type">INVOICE</span>
                </div>
              </div>

              {/* Invoice Info */}
              <div className="invoice-info-section">
                <div className="invoice-info-row">
                  <span className="invoice-label">Invoice No.</span>
                  <span className="invoice-value">INV-2026-{orderData?.orderId?.slice(-6) || '000000'}</span>
                </div>
                <div className="invoice-info-row">
                  <span className="invoice-label">Booking ID</span>
                  <span className="invoice-value">{orderData?.orderId || 'N/A'}</span>
                </div>
                <div className="invoice-info-row">
                  <span className="invoice-label">Date</span>
                  <span className="invoice-value">January 28, 2026</span>
                </div>
                <div className="invoice-info-row">
                  <span className="invoice-label">Event Date</span>
                  <span className="invoice-value">{orderData.deliveryTime}</span>
                </div>
              </div>

              {/* Event Details */}
              <div className="invoice-event-section">
                <div className="invoice-section-title">
                  <span className="event-emoji">🎂</span>
                  <span>Maya's 5th Birthday - Peppa Pig Theme</span>
                </div>
                <div className="event-venue">
                  <MapPin size={12} />
                  <span>{orderData.address}</span>
                </div>
              </div>

              {/* Vendor Breakdown */}
              <div className="invoice-vendors-section">
                <div className="invoice-section-header">Vendor Details</div>
                
                <div className="invoice-vendor-item">
                  <div className="vendor-left">
                    <span className="vendor-emoji">🏠</span>
                    <div className="vendor-info">
                      <span className="vendor-name">Little Stars Party Hall</span>
                      <span className="vendor-desc">Venue (4 hrs) • Koramangala</span>
                    </div>
                  </div>
                  <div className="vendor-right">
                    <span className="vendor-total">₹20,000</span>
                    <div className="vendor-split">
                      <span className="paid">Paid: ₹10,000</span>
                      <span className="pending">Due: ₹10,000</span>
                    </div>
                  </div>
                </div>

                <div className="invoice-vendor-item">
                  <div className="vendor-left">
                    <span className="vendor-emoji">🍽️</span>
                    <div className="vendor-info">
                      <span className="vendor-name">Family Feast Caterers</span>
                      <span className="vendor-desc">Catering for 50 guests</span>
                    </div>
                  </div>
                  <div className="vendor-right">
                    <span className="vendor-total">₹25,000</span>
                    <div className="vendor-split">
                      <span className="paid">Paid: ₹8,000</span>
                      <span className="pending">Due: ₹17,000</span>
                    </div>
                  </div>
                </div>

                <div className="invoice-vendor-item">
                  <div className="vendor-left">
                    <span className="vendor-emoji">📸</span>
                    <div className="vendor-info">
                      <span className="vendor-name">Lens Masters</span>
                      <span className="vendor-desc">Photography & Videography</span>
                    </div>
                  </div>
                  <div className="vendor-right">
                    <span className="vendor-total">₹12,000</span>
                    <div className="vendor-split">
                      <span className="paid">Paid: ₹4,000</span>
                      <span className="pending">Due: ₹8,000</span>
                    </div>
                  </div>
                </div>

                <div className="invoice-vendor-item">
                  <div className="vendor-left">
                    <span className="vendor-emoji">🎈</span>
                    <div className="vendor-info">
                      <span className="vendor-name">Party Decorators</span>
                      <span className="vendor-desc">Premium Peppa Theme + 3-Tier Cake</span>
                    </div>
                  </div>
                  <div className="vendor-right">
                    <span className="vendor-total">₹19,500</span>
                    <div className="vendor-split">
                      <span className="paid">Paid: ₹3,000</span>
                      <span className="pending">Due: ₹16,500</span>
                    </div>
                  </div>
                </div>

                <div className="invoice-vendor-item">
                  <div className="vendor-left">
                    <span className="vendor-emoji">🎪</span>
                    <div className="vendor-info">
                      <span className="vendor-name">Fun Events Co.</span>
                      <span className="vendor-desc">Magic Show, Games & Return Gifts</span>
                    </div>
                  </div>
                  <div className="vendor-right">
                    <span className="vendor-total">₹3,499</span>
                    <div className="vendor-split">
                      <span className="paid">Paid: ₹0</span>
                      <span className="pending">Due: ₹3,499</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Invoice Summary */}
              <div className="invoice-summary">
                <div className="summary-row">
                  <span>Package Total</span>
                  <span>₹79,999</span>
                </div>
                <div className="summary-row paid-row">
                  <span>✓ Advance Paid</span>
                  <span className="paid-amount">₹25,000</span>
                </div>
                <div className="summary-row balance-row">
                  <span>Balance Due (Event Day)</span>
                  <span className="balance-amount">₹54,999</span>
                </div>
              </div>

              {/* Invoice Footer */}
              <div className="invoice-footer">
                <div className="invoice-note">
                  <span className="note-icon">📧</span>
                  <span>Invoice sent to ronak@email.com</span>
                </div>
                <div className="invoice-actions">
                  <motion.button
                    className="invoice-btn download"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    📥 Download
                  </motion.button>
                  <motion.button
                    className="invoice-btn share"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    📤 Share
                  </motion.button>
                </div>
              </div>

              {/* Coordinator Status */}
              <div className="invoice-coordinator">
                <div className="coordinator-avatar">
                  <Home size={16} />
                </div>
                <div className="coordinator-info">
                  <span className="coordinator-name">{orderData.seller}</span>
                  <span className="coordinator-status">Coordinating with all vendors...</span>
                </div>
                <span className="status-dot"></span>
              </div>
            </motion.div>
          ) : msg.type === 'decorations' ? (
            // Decoration and Cake Selection Card
            <motion.div 
              key={`decorations-${index}`}
              className="decorations-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Decorations Section */}
              <div className="decor-section">
                <h4>🎨 Choose Decoration Style</h4>
                <div className="decor-options">
                  {decorationOptions.map((decor, idx) => (
                    <motion.div 
                      key={decor.id}
                      className={`decor-option ${selectedDecor === idx ? 'selected' : ''}`}
                      onClick={() => setSelectedDecor(idx)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="decor-emoji">{decor.emoji}</div>
                      <div className="decor-info">
                        <span className="decor-name">{decor.name}</span>
                        <span className="decor-desc">{decor.description}</span>
                      </div>
                      {selectedDecor === idx && <CheckCircle size={16} className="decor-check" />}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Cakes Section */}
              <div className="decor-section">
                <h4>🎂 Choose Your Cake</h4>
                <div className="decor-options">
                  {cakeOptions.map((cake, idx) => (
                    <motion.div 
                      key={cake.id}
                      className={`decor-option ${selectedCake === idx ? 'selected' : ''}`}
                      onClick={() => setSelectedCake(idx)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="decor-emoji">{cake.emoji}</div>
                      <div className="decor-info">
                        <span className="decor-name">{cake.name}</span>
                        <span className="decor-desc">{cake.description}</span>
                      </div>
                      {selectedCake === idx && <CheckCircle size={16} className="decor-check" />}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : msg.type === 'invitation' ? (
            // Invitation Card with contacts - Fun Party Style
            <motion.div 
              key={`invitation-${index}`}
              className="invitation-card party-style"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Confetti Decorations */}
              <div className="party-decorations">
                <span className="confetti c1">🎈</span>
                <span className="confetti c2">✨</span>
                <span className="confetti c3">🎉</span>
                <span className="confetti c4">🎊</span>
                <span className="confetti c5">⭐</span>
                <span className="confetti c6">🎀</span>
              </div>
              
              <div className="invitation-preview party-preview">
                <div className="invitation-inner party-inner">
                  {/* Top Banner */}
                  <div className="party-banner">
                    <span className="banner-text">You're Invited!</span>
                  </div>
                  
                  {/* Party Character */}
                  <div className="party-character">
                    <span className="main-emoji">🐷</span>
                    <div className="character-sparkles">
                      <span>✨</span>
                      <span>✨</span>
                    </div>
                  </div>
                  
                  {/* Birthday Message */}
                  <div className="birthday-message">
                    <h3>Maya turns <span className="age-number">5!</span></h3>
                    <p className="party-theme">Peppa Pig Party 🎉</p>
                  </div>
                  
                  {/* Party Details */}
                  <div className="party-details">
                    <div className="party-detail-item">
                      <span className="detail-icon">📅</span>
                      <span className="detail-text">January 20, 2026</span>
                    </div>
                    <div className="party-detail-item">
                      <span className="detail-icon">⏰</span>
                      <span className="detail-text">4:00 PM</span>
                    </div>
                    <div className="party-detail-item">
                      <span className="detail-icon">📍</span>
                      <span className="detail-text">Little Stars Party Hall</span>
                    </div>
                  </div>
                  
                  {/* Fun Footer */}
                  <div className="party-footer">
                    <span className="footer-emoji">🎂</span>
                    <span className="footer-text">Fun, Games & Cake!</span>
                    <span className="footer-emoji">🎁</span>
                  </div>
                </div>
              </div>
              
              {/* Contacts List */}
              <div className="invitation-contacts-section party-contacts">
                <div className="contacts-header">
                  <span className="contacts-icon">💌</span>
                  <span>Sending to 47 favorites</span>
                </div>
                <div className="contacts-list">
                  {favoriteContacts.slice(0, showContactsExpanded ? 6 : 3).map((contact) => (
                    <div key={contact.id} className="contact-item party-contact">
                      <div className="contact-avatar party-avatar">
                        {contact.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="contact-info">
                        <span className="contact-name">{contact.name}</span>
                        <span className="contact-relation">{contact.relation}</span>
                      </div>
                      <span className="contact-check">✓</span>
                    </div>
                  ))}
                </div>
                <button 
                  className="show-more-contacts party-show-more"
                  onClick={() => setShowContactsExpanded(!showContactsExpanded)}
                >
                  {showContactsExpanded ? 'Show less' : `+44 more`}
                  <ChevronDown size={14} className={showContactsExpanded ? 'rotated' : ''} />
                </button>
              </div>

              {/* Send Button */}
              {!invitationsSent && (
                <motion.button 
                  className="send-invitations-btn party-send-btn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setInvitationsSent(true);
                    
                    // Notification: Sending invitations
                    if (onNotificationUpdate) {
                      onNotificationUpdate({
                        id: 'invites',
                        title: 'PhonePe Delegate',
                        message: '📨 Sending invitations to 47 contacts...',
                        time: 'now'
                      });
                    }
                    
                    // Show sending animation then success
                    setTimeout(() => {
                      setShowLoadingDots(true);
                      
                      setTimeout(() => {
                        setShowLoadingDots(false);
                        
                        // Update same notification to show success
                        if (onNotificationUpdate) {
                          onNotificationUpdate({
                            id: 'invites',
                            title: 'PhonePe Delegate',
                            message: '✅ All 47 invitations sent successfully!',
                            time: 'now'
                          });
                        }
                        
                        const sentMsg = "All 47 invitations sent! 🎉✨\n\nMaya's Peppa Pig birthday party is all set!";
                        typeMessage(sentMsg, () => {
                          setMessages(prev => [...prev, { type: 'agent', text: sentMsg }]);
                          
                          setTimeout(() => {
                            const finalMsg = "May Maya have the most magical 5th birthday ever! 🐷💕🎂";
                            typeMessage(finalMsg, () => {
                              setMessages(prev => [...prev, { type: 'agent', text: finalMsg }]);
                              
                              // Add tracking message after a delay
                              setTimeout(() => {
                                const trackingMsg = "I'll keep track of all responses and notify you about the acceptance rate. 📊";
                                typeMessage(trackingMsg, () => {
                                  setMessages(prev => [...prev, { type: 'agent', text: trackingMsg }]);
                                  
                                  // Delayed notification for RSVP responses (simulating "at night")
                                  setTimeout(() => {
                                    if (onNotificationUpdate) {
                                      onNotificationUpdate({
                                        id: 'rsvp-update',
                                        title: 'PhonePe Delegate',
                                        message: '📊 Party RSVPs: 38 out of 47 accepted! (81%)',
                                        time: '9:45 PM',
                                        isEvening: true
                                      });
                                    }
                                  }, 4000);
                                });
                              }, 1000);
                            });
                          }, 800);
                        });
                      }, 2000);
                    }, 300);
                  }}
                >
                  <span className="btn-icon">🚀</span>
                  <span>Send Invitations</span>
                </motion.button>
              )}
              
              {invitationsSent && (
                <div className="invitations-sent-badge party-sent-badge">
                  <span className="sent-icon">🎊</span>
                  <span>Invitations Sent!</span>
                </div>
              )}
            </motion.div>
          ) : msg.type === 'fullPackage' ? (
            // Full Package Card - PA style (everything in one view)
            <motion.div 
              key={`fullpackage-${index}`}
              className="full-package-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Package Header */}
              <div className="package-header">
                <div className="package-emoji">🐷</div>
                <div className="package-title-info">
                  <h3>Maya's Peppa Pig Party</h3>
                  <p className="package-subtitle">Complete package for 50 guests</p>
                </div>
                <div className="package-best-badge">
                
                </div>
              </div>

              {/* Venue Section */}
              <div className="package-section">
                <div className="section-header">
                  <MapPin size={16} />
                  <span>Venue</span>
                  <span className="section-selected">Selected</span>
                </div>
                <div className="section-content package-item-content">
                  <div 
                    className="package-item-image"
                    onClick={() => openImagePreview('/pictures/Designer (8).png', 'Little Stars Party Hall')}
                  >
                    <img src="/pictures/Designer (8).png" alt="Little Stars Party Hall" />
                    <div className="image-eye-overlay">
                      <Eye size={14} />
                    </div>
                  </div>
                  <div className="package-item-details">
                    <span className="package-item-name">Little Stars Party Hall</span>
                    <span className="package-item-location">📍 Koramangala, Bangalore</span>
                    <div className="package-item-rating">
                      <Star size={11} className="star-filled" />
                      <span>4.9</span>
                      <span className="rating-count">(312)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorations Section */}
              <div className="package-section">
                <div className="section-header">
                  <Sparkles size={16} />
                  <span>Decorations</span>
                  <span className="section-selected">Selected</span>
                </div>
                <div className="section-content package-item-content">
                  <div 
                    className="package-item-image"
                    onClick={() => openImagePreview('/pictures/Designer (15).png', 'Premium Peppa Theme')}
                  >
                    <img src="/pictures/Designer (15).png" alt="Premium Decorations" />
                    <div className="image-eye-overlay">
                      <Eye size={14} />
                    </div>
                  </div>
                  <div className="package-item-details">
                    <span className="package-item-name">Premium Peppa Theme</span>
                    <span className="package-item-desc">Balloon arch, muddy puddles & Peppa cutouts</span>
                    <div className="package-item-rating">
                      <Star size={11} className="star-filled" />
                      <span>4.8</span>
                      <span className="rating-count">(189)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cake Section */}
              <div className="package-section">
                <div className="section-header">
                  <Package size={16} />
                  <span>Cake</span>
                  <span className="section-selected">Selected</span>
                </div>
                <div className="section-content package-item-content">
                  <div 
                    className="package-item-image"
                    onClick={() => openImagePreview('/pictures/Designer (12).png', '3-Tier Peppa Cake')}
                  >
                    <img src="/pictures/Designer (12).png" alt="3-Tier Peppa Cake" />
                    <div className="image-eye-overlay">
                      <Eye size={14} />
                    </div>
                  </div>
                  <div className="package-item-details">
                    <span className="package-item-name">3-Tier Peppa Pig Cake</span>
                    <span className="package-item-desc">Peppa & George themed, serves 50 guests</span>
                    <div className="package-item-rating">
                      <Star size={11} className="star-filled" />
                      <span>4.9</span>
                      <span className="rating-count">(267)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Catering Section */}
              <div className="package-section">
                <div className="section-header">
                  <ShoppingBag size={16} />
                  <span>Catering</span>
                  <span className="section-selected">Selected</span>
                </div>
                <div className="section-content">
                  <div className="catering-items">
                    <span>🍢 Paneer Tikka</span>
                    <span>🍚 Biryani</span>
                    <span>🍝 Pasta</span>
                    <span>🍹 Mocktails</span>
                    <span>🍨 Desserts</span>
                  </div>
                </div>
              </div>

              {/* Entertainment Section */}
              <div className="package-section">
                <div className="section-header">
                  <Music size={16} />
                  <span>Music & Photos</span>
                </div>
                <div className="section-content entertainment-content">
                  <span>🎵 DJ & Music</span>
                  <span>📸 Photography</span>
                  <span>🎥 Videography</span>
                </div>
              </div>

              {/* Fun Events Section */}
              <div className="package-section fun-events-section">
                <div className="section-header">
                  <Gamepad2 size={16} />
                  <span>Fun Events</span>
                  <span className="section-bonus">Bonus!</span>
                </div>
                <div className="section-content fun-events-content">
                  <div className="fun-event-item">
                    <span className="fun-emoji">🎪</span>
                    <span>Magic Show</span>
                  </div>
                  <div className="fun-event-item">
                    <span className="fun-emoji">🎈</span>
                    <span>Balloon Artist</span>
                  </div>
                  <div className="fun-event-item">
                    <span className="fun-emoji">🎯</span>
                    <span>Party Games</span>
                  </div>
                  <div className="fun-event-item">
                    <span className="fun-emoji">🎨</span>
                    <span>Face Painting</span>
                  </div>
                </div>
              </div>

              {/* Return Gifts Section */}
              <div className="package-section return-gifts-section">
                <div className="section-header">
                  <Gift size={16} />
                  <span>Return Gifts</span>
                  <span className="gift-count">50 pcs</span>
                </div>
                <div className="section-content return-gifts-content">
                  <div className="gift-item">
                    <span>🎁</span>
                    <div className="gift-info">
                      <span className="gift-name">Peppa Pig Goodie Bag</span>
                      <span className="gift-desc">Includes stickers, mini toys & chocolates</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pricing Section */}
              <div className="package-pricing">
                <div className="price-row">
                  <span className="price-label">Package Total</span>
                  <div className="price-values">
                    <span className="original-price">₹{cartData.originalTotal.toLocaleString()}</span>
                    <span className="final-price">₹{cartData.total.toLocaleString()}</span>
                  </div>
                </div>
                <div className="savings-tag">
                  <Zap size={12} />
                  <span>You save ₹{cartData.savings.toLocaleString()}!</span>
                </div>
              </div>

              {/* Event Details */}
              <div className="package-event-details">
                <div className="event-detail">
                  <Calendar size={14} />
                  <span>January 20, 2026 • 4:00 PM</span>
                </div>
              </div>

              {/* Compare Option */}
              <motion.button 
                className="compare-packages-btn"
                onClick={() => setShowPackagesModal(true)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="compare-btn-text">Compare 3 Packages</span>
                <ChevronRight size={16} />
              </motion.button>
            </motion.div>
          ) : msg.type === 'venueOptions' ? (
            // Venue Options with Preview Buttons
            <motion.div 
              key={`venues-${index}`}
              className="options-card venue-options-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="venue-item recommended" onClick={() => openImagePreview(venueImages['Little Stars Party Hall'], 'Little Stars Party Hall')}>
                <div className="venue-image-preview">
                  <img src={venueImages['Little Stars Party Hall'][0]} alt="Little Stars" />
                  <span className="venue-badge">⭐ Top Pick</span>
                </div>
                <div className="venue-info">
                  <span className="venue-name">Little Stars Party Hall</span>
                  <span className="venue-location">📍 Koramangala</span>
                  <div className="venue-rating-row">
                    <span className="venue-stars">★★★★★</span>
                    <span className="venue-rating-num">4.8</span>
                    <span className="venue-reviews">(245)</span>
                  </div>
                  <span className="venue-features">AC • Parking • Kitchen</span>
                  <div className="venue-footer">
                    <span className="venue-price">₹15,000</span>
                    <span className="venue-duration">4 hrs</span>
                  </div>
                </div>
              </div>

              <div className="venue-item" onClick={() => openImagePreview(venueImages['Rainbow Kids Arena'], 'Rainbow Kids Arena')}>
                <div className="venue-image-preview">
                  <img src={venueImages['Rainbow Kids Arena'][0]} alt="Rainbow Kids" />
                </div>
                <div className="venue-info">
                  <span className="venue-name">Rainbow Kids Arena</span>
                  <span className="venue-location">📍 HSR Layout</span>
                  <div className="venue-rating-row">
                    <span className="venue-stars">★★★★★</span>
                    <span className="venue-rating-num">4.6</span>
                    <span className="venue-reviews">(189)</span>
                  </div>
                  <span className="venue-features">Play Area • AC</span>
                  <div className="venue-footer">
                    <span className="venue-price">₹12,000</span>
                    <span className="venue-duration">4 hrs</span>
                  </div>
                </div>
              </div>

              <div className="venue-item" onClick={() => openImagePreview(venueImages['Sunshine Banquet'], 'Sunshine Banquet')}>
                <div className="venue-image-preview">
                  <img src={venueImages['Sunshine Banquet'][0]} alt="Sunshine" />
                </div>
                <div className="venue-info">
                  <span className="venue-name">Sunshine Banquet</span>
                  <span className="venue-location">📍 Indiranagar</span>
                  <div className="venue-rating-row">
                    <span className="venue-stars">★★★★★</span>
                    <span className="venue-rating-num">4.9</span>
                    <span className="venue-reviews">(312)</span>
                  </div>
                  <span className="venue-features">Premium • Valet • Kitchen</span>
                  <div className="venue-footer">
                    <span className="venue-price">₹20,000</span>
                    <span className="venue-duration">4 hrs</span>
                  </div>
                </div>
              </div>

              <p className="options-footer">Tap to preview • Would you like to schedule a venue visit?</p>
            </motion.div>
          ) : msg.type === 'decorCakeOptions' ? (
            // Decoration and Cake Options with Preview Buttons
            <motion.div 
              key={`decorcake-${index}`}
              className="options-card decorcake-options-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Decoration Options */}
              <div className="options-section">
                <h4 className="section-title">🎈 Decoration Packages</h4>
                
                <div className="venue-item" onClick={() => openImagePreview(decorImages['Basic'], 'Basic Decoration')}>
                  <div className="venue-image-preview">
                    <img src={decorImages['Basic'][0]} alt="Basic Decor" />
                  </div>
                  <div className="venue-info">
                    <span className="venue-name">Basic Package</span>
                    <div className="venue-rating-row">
                      <span className="venue-stars">★★★★☆</span>
                      <span className="venue-rating-num">4.2</span>
                      <span className="venue-reviews">(89)</span>
                    </div>
                    <span className="venue-features">Balloon arch, Banner, Table setup</span>
                    <div className="venue-footer">
                      <span className="venue-price">₹8,000</span>
                    </div>
                  </div>
                </div>

                <div className="venue-item recommended" onClick={() => openImagePreview(decorImages['Premium'], 'Premium Decoration')}>
                  <div className="venue-image-preview">
                    <img src={decorImages['Premium'][0]} alt="Premium Decor" />
                    <span className="venue-badge">👍 Best</span>
                  </div>
                  <div className="venue-info">
                    <span className="venue-name">Premium Package</span>
                    <div className="venue-rating-row">
                      <span className="venue-stars">★★★★★</span>
                      <span className="venue-rating-num">4.8</span>
                      <span className="venue-reviews">(234)</span>
                    </div>
                    <span className="venue-features">3D Backdrop, Cutouts, Photo booth</span>
                    <div className="venue-footer">
                      <span className="venue-price">₹15,000</span>
                    </div>
                  </div>
                </div>

                <div className="venue-item" onClick={() => openImagePreview(decorImages['Luxury'], 'Luxury Decoration')}>
                  <div className="venue-image-preview">
                    <img src={decorImages['Luxury'][0]} alt="Luxury Decor" />
                  </div>
                  <div className="venue-info">
                    <span className="venue-name">Luxury Package</span>
                    <div className="venue-rating-row">
                      <span className="venue-stars">★★★★★</span>
                      <span className="venue-rating-num">4.9</span>
                      <span className="venue-reviews">(156)</span>
                    </div>
                    <span className="venue-features">Everything + LED signs, Entry gate</span>
                    <div className="venue-footer">
                      <span className="venue-price">₹25,000</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cake Options */}
              <div className="options-section">
                <h4 className="section-title">🎂 Cake Options</h4>
                
                <div className="venue-item" onClick={() => openImagePreview(cakeImages['2-Tier Peppa Cake'], '2-Tier Peppa Cake')}>
                  <div className="venue-image-preview">
                    <img src={cakeImages['2-Tier Peppa Cake'][0]} alt="2-Tier Cake" />
                  </div>
                  <div className="venue-info">
                    <span className="venue-name">2-Tier Peppa Cake</span>
                    <div className="venue-rating-row">
                      <span className="venue-stars">★★★★☆</span>
                      <span className="venue-rating-num">4.3</span>
                      <span className="venue-reviews">(67)</span>
                    </div>
                    <span className="venue-features">2kg • Vanilla/Chocolate</span>
                    <div className="venue-footer">
                      <span className="venue-price">₹2,500</span>
                    </div>
                  </div>
                </div>

                <div className="venue-item recommended" onClick={() => openImagePreview(cakeImages['3-Tier Peppa Cake'], '3-Tier Peppa Cake')}>
                  <div className="venue-image-preview">
                    <img src={cakeImages['3-Tier Peppa Cake'][0]} alt="3-Tier Cake" />
                    <span className="venue-badge">⭐ Popular</span>
                  </div>
                  <div className="venue-info">
                    <span className="venue-name">3-Tier Peppa Cake</span>
                    <div className="venue-rating-row">
                      <span className="venue-stars">★★★★★</span>
                      <span className="venue-rating-num">4.9</span>
                      <span className="venue-reviews">(312)</span>
                    </div>
                    <span className="venue-features">3.5kg • Fondant finish</span>
                    <div className="venue-footer">
                      <span className="venue-price">₹4,500</span>
                    </div>
                  </div>
                </div>

                <div className="venue-item" onClick={() => openImagePreview(cakeImages['Peppa Family Cake'], 'Peppa Family Cake')}>
                  <div className="venue-image-preview">
                    <img src={cakeImages['Peppa Family Cake'][0]} alt="Peppa Family Cake" />
                  </div>
                  <div className="venue-info">
                    <span className="venue-name">Peppa Family Cake</span>
                    <div className="venue-rating-row">
                      <span className="venue-stars">★★★★★</span>
                      <span className="venue-rating-num">4.7</span>
                      <span className="venue-reviews">(198)</span>
                    </div>
                    <span className="venue-features">4kg • Full Peppa family design</span>
                    <div className="venue-footer">
                      <span className="venue-price">₹5,500</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="recommendation-footer">
                <span className="rec-icon">💡</span>
                <span className="rec-text">I recommend <strong>Premium decor</strong> + <strong>3-Tier cake</strong> for best value!</span>
              </div>
            </motion.div>
          ) : msg.type === 'advanceBreakdown' ? (
            // Advance Payment Breakdown Card
            <motion.div 
              key={`advance-${index}`}
              className="advance-breakdown-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="advance-header">
                <div className="advance-icon">💳</div>
                <div className="advance-title-info">
                  <h3>Advance Payment Breakdown</h3>
                  <p className="advance-subtitle">To confirm Maya's Party Booking</p>
                </div>
              </div>

              <div className="advance-vendors">
                <div className="vendor-payment-row">
                  <div className="vendor-icon">🏠</div>
                  <div className="vendor-details">
                    <span className="vendor-name">Little Stars Party Hall</span>
                    <span className="vendor-type">Venue Booking</span>
                  </div>
                  <div className="vendor-amount">₹10,000</div>
                </div>

                <div className="vendor-payment-row">
                  <div className="vendor-icon">🍽️</div>
                  <div className="vendor-details">
                    <span className="vendor-name">Family Feast Caterers</span>
                    <span className="vendor-type">Catering</span>
                  </div>
                  <div className="vendor-amount">₹8,000</div>
                </div>

                <div className="vendor-payment-row">
                  <div className="vendor-icon">📸</div>
                  <div className="vendor-details">
                    <span className="vendor-name">Lens Masters</span>
                    <span className="vendor-type">Photography</span>
                  </div>
                  <div className="vendor-amount">₹4,000</div>
                </div>

                <div className="vendor-payment-row">
                  <div className="vendor-icon">🎈</div>
                  <div className="vendor-details">
                    <span className="vendor-name">Party Decorators</span>
                    <span className="vendor-type">Decorations & Cake</span>
                  </div>
                  <div className="vendor-amount">₹3,000</div>
                </div>
              </div>

              <div className="advance-total-section">
                <div className="advance-total-row">
                  <span>Total Advance</span>
                  <span className="advance-total-amount">₹25,000</span>
                </div>
                <div className="advance-balance-row">
                  <span>Balance Due (Event Day)</span>
                  <span className="advance-balance-amount">₹54,999</span>
                </div>
              </div>

              <div className="advance-footer">
                <CheckCircle size={14} className="advance-check" />
                <span>Secure payment via PhonePe</span>
              </div>

              <motion.button
                className="proceed-payment-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Proceed to Pay ₹25,000</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div 
              key={index}
              className={`message-container ${msg.type === 'user' ? 'user-message-container' : 'ai-message-container'}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              {msg.type === 'agent' && (
                <div className="ai-avatar">
                  <Sparkles size={16} />
                </div>
              )}
              <div className={`${msg.type === 'user' ? 'user-message-bubble' : 'ai-message-bubble'}`}>
                <p style={{ whiteSpace: 'pre-line' }}>
                  {msg.type === 'agent' ? formatAgentMessage(msg.text) : msg.text}
                </p>
              </div>
            </motion.div>
          )
        ))}

        {/* Agent Typing with Character-by-Character Effect */}
        <AnimatePresence>
          {isAgentTyping && currentTypingMessage && (
            <motion.div 
              className="ai-message-container"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="ai-avatar">
                <Sparkles size={16} />
              </div>
              <div className="ai-message-bubble typing-active">
                <p style={{ whiteSpace: 'pre-line' }}>
                  {currentTypingMessage}
                  <span className="typing-cursor">|</span>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Inline Voice Input - Shows as User Message Being Composed */}
        <AnimatePresence>
          {isListening && (
            <motion.div 
              className="user-message-container voice-input-container"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="user-message-bubble voice-bubble">
                <div className="voice-input-content">
                  <div className="voice-indicator-inline">
                    <span className="voice-dot"></span>
                    <span className="voice-dot"></span>
                    <span className="voice-dot"></span>
                  </div>
                  {liveTranscript ? (
                    <p>{liveTranscript}<span className="typing-cursor">|</span></p>
                  ) : (
                    <p className="voice-placeholder">Listening...</p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Multi-Agent Loading Indicator */}
        <AnimatePresence>
          {showLoadingDots && (
            <motion.div 
              className="ai-message-container"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="ai-avatar">
                <Sparkles size={16} />
              </div>
              <div className="ai-message-bubble agent-loading-bubble">
                <div className="agent-loading-content">
                  {loadingMessage && (
                    <div className="loading-message-header">
                      <span className="loading-message-text">{loadingMessage}</span>
                    </div>
                  )}
                  <div className="agent-loading-header">
                    <span className="agent-icon">{agentSteps[currentAgentStep]?.icon}</span>
                    <span className="agent-name">{agentSteps[currentAgentStep]?.agent}</span>
                  </div>
                  <div className="agent-loading-task">
                    {agentSteps[currentAgentStep]?.task}
                    <span className="loading-ellipsis">
                      <span></span>
                      <span></span>
                      <span></span>
                    </span>
                  </div>
                  <div className="agent-progress">
                    <div className="agent-progress-bar">
                      <motion.div 
                        className="agent-progress-fill"
                        initial={{ width: '0%' }}
                        animate={{ width: `${((currentAgentStep + 1) / agentSteps.length) * 100}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                    <span className="agent-progress-text">{currentAgentStep + 1}/{agentSteps.length} agents</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {messages.length > 0 && !isAgentTyping && !isListening && !showLoadingDots && (
          <motion.span 
            className="message-time"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Just now
          </motion.span>
        )}
      </div>

      {/* Quick Action Buttons */}
      <motion.div 
        className="quick-actions"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
      >
        <motion.button 
          className="quick-action-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowReorderModal(true)}
        >
          <RotateCcw size={12} />
          <span>Reorder</span>
        </motion.button>
        <motion.button 
          className="quick-action-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Play size={12} />
          <span>Continue from where you left</span>
        </motion.button>
      </motion.div>

      {/* Suggested Actions - Collapsible (Outside chat, above input) */}
      <motion.div 
        className="suggested-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <motion.button 
          className="suggested-header"
          onClick={() => setSuggestionsExpanded(!suggestionsExpanded)}
          whileTap={{ scale: 0.98 }}
        >
          <span className="suggested-label">Suggested actions</span>
          <motion.div
            animate={{ rotate: suggestionsExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </motion.button>
        
        <AnimatePresence>
          {suggestionsExpanded && (
            <motion.div 
              className="suggestions-list"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {suggestedActions.map((action, index) => (
                <motion.button
                  key={index}
                  className="suggestion-btn"
                  onClick={() => handleSuggestionClick(action)}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02, backgroundColor: '#f0e6f7' }}
                  whileTap={{ scale: 0.98 }}
                >
                  {action}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Input Area */}
      <motion.div 
        className="input-area"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <div className="input-container">
          <motion.button 
            className={`mic-btn ${isListening ? 'listening' : ''}`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleMicClick}
          >
            <Mic size={18} />
          </motion.button>
          <input
            type="text"
            placeholder="e.g. Buy vegetables under ₹5,000 with fast delivery"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <motion.button 
            className="send-btn"
            onClick={handleSend}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={!inputValue.trim()}
          >
            <Send size={16} />
          </motion.button>
        </div>
      </motion.div>

      {/* Items Modal */}
      <AnimatePresence>
        {showItemsModal && (
          <motion.div 
            className="items-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowItemsModal(false)}
          >
            <motion.div 
              className="items-modal"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="items-modal-header">
                <h2>Package Details</h2>
                <motion.button 
                  className="modal-close-btn"
                  onClick={() => setShowItemsModal(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* Items List */}
              <div className="items-list">
                {items.map(item => (
                  <motion.div 
                    key={item.id} 
                    className="item-row"
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div className="item-info">
                      <span className="item-name">{item.name}</span>
                      <span className="item-price">₹{item.price.toLocaleString()}/{item.unit}</span>
                    </div>
                    <div className="quantity-scroll-picker">
                      <motion.button 
                        className="scroll-arrow left"
                        onClick={() => updateQuantity(item.id, -1)}
                        whileTap={{ scale: 0.9 }}
                        disabled={item.quantity <= 1}
                      >
                        <ChevronLeft size={14} />
                      </motion.button>
                      <div className="scroll-numbers">
                        <span className="scroll-num prev">
                          {item.quantity > 1 ? item.quantity - 1 : ''}
                        </span>
                        <span className="scroll-num current">{item.quantity}</span>
                        <span className="scroll-num next">{item.quantity + 1}</span>
                      </div>
                      <motion.button 
                        className="scroll-arrow right"
                        onClick={() => updateQuantity(item.id, 1)}
                        whileTap={{ scale: 0.9 }}
                      >
                        <ChevronRight size={14} />
                      </motion.button>
                    </div>
                    <span className="item-total">₹{(item.price * item.quantity).toLocaleString()}</span>
                  </motion.div>
                ))}
              </div>

              {/* Total Footer */}
              <div className="items-modal-footer">
                <div className="footer-total">
                  <span className="total-label">{items.length} services</span>
                  <div className="total-amount">
                    <span className="total-original">₹{Math.round(calculateTotal() * 1.12).toLocaleString()}</span>
                    <span className="total-final">₹{calculateTotal().toLocaleString()}</span>
                  </div>
                </div>
                <motion.button 
                  className="done-btn"
                  onClick={() => setShowItemsModal(false)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Done
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Why This Seller Modal */}
      <AnimatePresence>
        {showWhyModal && (
          <motion.div 
            className="why-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowWhyModal(false)}
          >
            <motion.div 
              className="why-modal"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="why-modal-header">
                <h3>Why {cartData.seller}?</h3>
                <motion.button 
                  className="modal-close-btn"
                  onClick={() => setShowWhyModal(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="why-modal-content">
                <div className="score-breakdown">
                  <div className="score-item">
                    <span className="score-label">Value for Money</span>
                    <div className="score-bar-container">
                      <motion.div 
                        className="score-bar"
                        initial={{ width: 0 }}
                        animate={{ width: '92%' }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                      />
                    </div>
                    <span className="score-value">92%</span>
                  </div>
                  <div className="score-item">
                    <span className="score-label">Vendor Reliability</span>
                    <div className="score-bar-container">
                      <motion.div 
                        className="score-bar"
                        initial={{ width: 0 }}
                        animate={{ width: '88%' }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                      />
                    </div>
                    <span className="score-value">88%</span>
                  </div>
                  <div className="score-item">
                    <span className="score-label">Customer Reviews</span>
                    <div className="score-bar-container">
                      <motion.div 
                        className="score-bar trust"
                        initial={{ width: 0 }}
                        animate={{ width: '98%' }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                      />
                    </div>
                    <span className="score-value">98%</span>
                  </div>
                </div>

                <p className="why-explanation-text">
                  This package combines the best venue within 3km, top-rated caterers for 25 guests,
                  premium princess theme decorators, and a highly-reviewed bakery for Maya's cake.
                  All vendors have excellent track records for kids' birthday parties!
                </p>
              </div>

              <motion.button 
                className="got-it-btn"
                onClick={() => setShowWhyModal(false)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Got it
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reorder Modal */}
      <AnimatePresence>
        {showReorderModal && (
          <motion.div 
            className="reorder-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowReorderModal(false)}
          >
            <motion.div 
              className="reorder-modal"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="reorder-modal-header">
                <h3>Recent Orders</h3>
                <motion.button 
                  className="modal-close-btn"
                  onClick={() => setShowReorderModal(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="reorder-modal-content">
                {previousOrders.map((order, index) => (
                  <motion.div 
                    key={order.id}
                    className="previous-order-card"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="order-card-left">
                      <div className="order-icon">
                        <ShoppingBag size={18} />
                      </div>
                      <div className="order-details">
                        <div className="order-date-row">
                          <span className="order-date">{order.date}</span>
                          <span className="order-seller">{order.seller}</span>
                        </div>
                        <div className="order-items-preview">
                          {order.items.slice(0, 2).join(', ')}
                          {order.items.length > 2 && ` +${order.items.length - 2} more`}
                        </div>
                        <div className="order-meta">
                          <span className="order-item-count">{order.itemCount} items</span>
                          <span className="order-total">₹{order.total}</span>
                        </div>
                      </div>
                    </div>
                    <motion.button 
                      className="reorder-btn"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setShowReorderModal(false);
                        // Trigger reorder flow - add items to conversation
                        const reorderMessage = `Reorder my ${order.date} order from ${order.seller}`;
                        setInputValue(reorderMessage);
                      }}
                    >
                      <RotateCcw size={14} />
                      <span>Reorder</span>
                    </motion.button>
                  </motion.div>
                ))}
              </div>

              <div className="reorder-modal-footer">
                <p className="reorder-tip">
                  <Sparkles size={14} />
                  <span>Tip: Say "reorder last week's groceries" to quickly reorder</span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Packages Comparison Modal */}
      <AnimatePresence>
        {showPackagesModal && (
          <motion.div 
            className="packages-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPackagesModal(false)}
          >
            <motion.div 
              className="packages-modal"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="packages-modal-header">
                <h3>Choose Your Package</h3>
                <motion.button 
                  className="modal-close-btn"
                  onClick={() => setShowPackagesModal(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="packages-grid">
                {alternativePackages.map((pkg, index) => (
                  <motion.div 
                    key={pkg.id}
                    className={`package-card ${selectedPackage === index ? 'selected' : ''} ${pkg.isBestMatch ? 'best-match' : ''}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08 }}
                    onClick={() => setSelectedPackage(index)}
                  >
                    {pkg.isBestMatch && (
                      <div className="package-best-badge">
                        <CheckCircle size={8} />
                        <span>Best Match</span>
                      </div>
                    )}
                    
                    <div className="package-icon">
                      <Store size={18} />
                    </div>

                    <div className="package-details">
                      <h4 className="package-name">{pkg.name}</h4>
                      <div className="package-meta-row">
                        <div className="package-rating">
                          <Star size={10} className="star-filled" />
                          <span>{pkg.rating}</span>
                          <span className="package-reviews">({pkg.reviews})</span>
                        </div>
                        <span className="meta-dot">•</span>
                        <div className="package-venue">
                          <MapPin size={9} />
                          <span>{pkg.venue}</span>
                        </div>
                      </div>
                      <motion.button 
                        className="package-services-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedServices(pkg.id);
                        }}
                        whileTap={{ scale: 0.97 }}
                      >
                        <ShoppingBag size={10} />
                        <span>View {pkg.services} services</span>
                      </motion.button>
                    </div>

                    <div className="package-pricing">
                      <span className="package-final">₹{pkg.total.toLocaleString()}</span>
                      <span className="package-original">₹{pkg.originalTotal.toLocaleString()}</span>
                      <div className="package-savings">
                        <Zap size={8} />
                        <span>Save ₹{pkg.savings.toLocaleString()}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <motion.button 
                className="packages-select-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowPackagesModal(false)}
              >
                Continue with {alternativePackages[selectedPackage].name}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Services Popup Modal */}
      <AnimatePresence>
        {expandedServices !== null && (
          <motion.div 
            className="services-popup-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedServices(null)}
          >
            <motion.div 
              className="services-popup"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="services-popup-header">
                <h4>{alternativePackages.find(p => p.id === expandedServices)?.name}</h4>
                <motion.button 
                  className="services-popup-close"
                  onClick={() => setExpandedServices(null)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={18} />
                </motion.button>
              </div>
              <div className="services-popup-list">
                {alternativePackages.find(p => p.id === expandedServices)?.servicesList.map((service, sIdx) => (
                  <div key={sIdx} className="services-popup-item">
                    <span className="popup-service-icon">{service.icon}</span>
                    <span className="popup-service-name">{service.name}</span>
                    <CheckCircle size={14} className="popup-service-check" />
                  </div>
                ))}
              </div>
              <div className="services-popup-footer">
                <span className="popup-total-services">
                  {alternativePackages.find(p => p.id === expandedServices)?.services} services included
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Payment Options Modal */}
      <AnimatePresence>
        {showPaymentOptions && (
          <motion.div 
            className="payment-options-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="payment-options-modal"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              transition={{ type: 'spring', damping: 25 }}
            >
              <div className="payment-options-header">
                <h3>Select Payment Method</h3>
                <motion.button 
                  className="payment-close-btn"
                  onClick={() => setShowPaymentOptions(false)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>
              
              <div className="payment-amount-display">
                <span className="payment-label">Amount to Pay</span>
                <span className="payment-amount">₹{(paymentAmount || 25000).toLocaleString()}</span>
              </div>
              
              <div className="payment-methods">
                <motion.div 
                  className="payment-method-card"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowPaymentOptions(false);
                    if (onGoToUPIPin) onGoToUPIPin();
                  }}
                >
                  <div className="payment-method-icon upi">
                    <span>UPI</span>
                  </div>
                  <div className="payment-method-info">
                    <span className="payment-method-name">UPI</span>
                    <span className="payment-method-desc">Pay using any UPI app</span>
                  </div>
                  <div className="payment-method-arrow">
                    <ChevronRight size={20} />
                  </div>
                </motion.div>

                <motion.div 
                  className="payment-method-card"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="payment-method-icon card">
                    <span>💳</span>
                  </div>
                  <div className="payment-method-info">
                    <span className="payment-method-name">Credit / Debit Card</span>
                    <span className="payment-method-desc">Visa, Mastercard, Rupay</span>
                  </div>
                  <div className="payment-method-arrow">
                    <ChevronRight size={20} />
                  </div>
                </motion.div>

                <motion.div 
                  className="payment-method-card"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="payment-method-icon netbanking">
                    <span>🏦</span>
                  </div>
                  <div className="payment-method-info">
                    <span className="payment-method-name">Net Banking</span>
                    <span className="payment-method-desc">All major banks supported</span>
                  </div>
                  <div className="payment-method-arrow">
                    <ChevronRight size={20} />
                  </div>
                </motion.div>

                <motion.div 
                  className="payment-method-card"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="payment-method-icon wallet">
                    <span>👛</span>
                  </div>
                  <div className="payment-method-info">
                    <span className="payment-method-name">PhonePe Wallet</span>
                    <span className="payment-method-desc">Balance: ₹2,450</span>
                  </div>
                  <div className="payment-method-arrow">
                    <ChevronRight size={20} />
                  </div>
                </motion.div>
              </div>
              
              <div className="payment-secure-note">
                <CheckCircle size={14} />
                <span>100% Secure Payment</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Preview Modal - Inside Phone */}
      <AnimatePresence>
        {imagePreview.show && (
          <motion.div 
            className="phone-image-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeImagePreview}
          >
            <motion.div 
              className="phone-image-modal"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="phone-image-header">
                <span className="phone-image-title">{imagePreview.title}</span>
                <motion.button 
                  className="phone-image-close"
                  onClick={closeImagePreview}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={18} />
                </motion.button>
              </div>
              <div className="phone-image-content">
                <img 
                  src={imagePreview.images[imagePreview.currentIndex]} 
                  alt={imagePreview.title}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AIShoppingScreen;
