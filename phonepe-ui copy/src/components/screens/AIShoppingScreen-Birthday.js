import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Send, Mic, CheckCircle, Clock, MapPin, X, 
  Calendar, Users, Star, ChevronRight, Phone, Navigation,
  Utensils, Camera, Music, Gamepad2, Gift, Palette, 
  CreditCard, Check, AlertCircle, Eye, Package
} from 'lucide-react';
import './AIShoppingScreen-Birthday.css';

const AIShoppingScreenBirthday = ({ onBack, onNotificationUpdate }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [selectedCake, setSelectedCake] = useState(null);
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [selectedEvents, setSelectedEvents] = useState([]);
  const [guestSplit, setGuestSplit] = useState({ adults: 25, kids: 25 });
  const [appointments, setAppointments] = useState({
    venueVisit: null,
    menuTasting: null,
    photoConsult: null
  });
  const [visitCompleted, setVisitCompleted] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);
  const [showVenueDetails, setShowVenueDetails] = useState(null);
  const [showBookingSummary, setShowBookingSummary] = useState(false);
  const messagesEndRef = useRef(null);

  // Venue options with placeholder images
  const venues = [
    {
      id: 1,
      name: "Little Stars Party Hall",
      image: "/images/venues/little-stars.jpg",
      rating: 4.8,
      reviews: 245,
      capacity: "50-80 guests",
      price: 15000,
      priceUnit: "4 hrs",
      location: "Koramangala, 2.5 km",
      amenities: ["AC", "Parking", "Kitchen", "Stage"],
      available: ["Jan 20 - 10 AM", "Jan 20 - 4 PM", "Jan 21 - 11 AM"]
    },
    {
      id: 2,
      name: "Rainbow Kids Arena",
      image: "/images/venues/rainbow-arena.jpg",
      rating: 4.6,
      reviews: 189,
      capacity: "40-60 guests",
      price: 12000,
      priceUnit: "4 hrs",
      location: "HSR Layout, 4 km",
      amenities: ["AC", "Play Area", "Kitchen"],
      available: ["Jan 20 - 11 AM", "Jan 20 - 5 PM"]
    },
    {
      id: 3,
      name: "Sunshine Banquet",
      image: "/images/venues/sunshine-banquet.jpg",
      rating: 4.9,
      reviews: 312,
      capacity: "60-100 guests",
      price: 20000,
      priceUnit: "4 hrs",
      location: "Indiranagar, 3 km",
      amenities: ["AC", "Valet Parking", "Kitchen", "Stage", "Green Room"],
      available: ["Jan 20 - 2 PM", "Jan 21 - 10 AM", "Jan 21 - 4 PM"]
    }
  ];

  // Menu packages
  const menuPackages = [
    {
      id: 1,
      name: "Kids Delight",
      image: "/images/menu/kids-menu.jpg",
      description: "Kid-friendly menu with favorites",
      items: ["Mini Pizzas", "Pasta", "Nuggets", "Fries", "Fruit Punch", "Ice Cream"],
      pricePerHead: 450,
      recommended: true
    },
    {
      id: 2,
      name: "Family Feast",
      image: "/images/menu/family-feast.jpg",
      description: "Mixed menu for all ages",
      items: ["Paneer Tikka", "Veg Biryani", "Pasta", "Nuggets", "Mocktails", "Dessert Platter"],
      pricePerHead: 650,
      recommended: false
    },
    {
      id: 3,
      name: "Premium Spread",
      image: "/images/menu/premium-spread.jpg",
      description: "Elaborate multi-cuisine buffet",
      items: ["Live Chaat Counter", "Main Course (6 items)", "Live Pasta", "BBQ Corner", "Dessert Bar"],
      pricePerHead: 850,
      recommended: false
    }
  ];

  // Cake options
  const cakeOptions = [
    {
      id: 1,
      name: "Peppa Pig 2-Tier",
      image: "/images/cakes/peppa-2tier.jpg",
      weight: "2 kg",
      price: 2500,
      description: "Fondant cake with Peppa & George figurines"
    },
    {
      id: 2,
      name: "Peppa Pig 3-Tier",
      image: "/images/cakes/peppa-3tier.jpg",
      weight: "3.5 kg",
      price: 4500,
      description: "Premium fondant with full Peppa family & muddy puddles",
      recommended: true
    },
    {
      id: 3,
      name: "Peppa Photo Cake",
      image: "/images/cakes/peppa-photo.jpg",
      weight: "2 kg",
      price: 1800,
      description: "Photo print cake with Peppa Pig design"
    }
  ];

  // Theme decorations
  const themeOptions = [
    {
      id: 1,
      name: "Basic Peppa Theme",
      image: "/images/decor/peppa-basic.jpg",
      price: 8000,
      includes: ["Balloon Arch", "Birthday Banner", "Table Centerpieces", "Photo Booth Props"]
    },
    {
      id: 2,
      name: "Premium Peppa Theme",
      image: "/images/decor/peppa-premium.jpg",
      price: 15000,
      includes: ["Grand Balloon Arch", "3D Backdrop", "Character Cutouts", "Themed Table Setup", "Entry Gate", "Photo Booth"],
      recommended: true
    },
    {
      id: 3,
      name: "Luxury Peppa Theme",
      image: "/images/decor/peppa-luxury.jpg",
      price: 25000,
      includes: ["Everything in Premium", "LED Neon Signs", "Flower Arrangements", "Customized Props", "Muddy Puddles Setup"]
    }
  ];

  // Entertainment options
  const eventOptions = [
    { id: 1, name: "Magic Show", icon: "🎩", price: 5000, duration: "45 mins" },
    { id: 2, name: "Games & Activities", icon: "🎮", price: 3000, duration: "1 hr" },
    { id: 3, name: "DJ & Music", icon: "🎵", price: 4000, duration: "2 hrs" },
    { id: 4, name: "Tattoo Artist", icon: "✨", price: 2000, duration: "1 hr" },
    { id: 5, name: "Cartoon Character", icon: "🐷", price: 6000, duration: "1 hr" },
    { id: 6, name: "Puppet Show", icon: "🎭", price: 4000, duration: "30 mins" }
  ];

  // Return gift options
  const returnGiftOptions = [
    { id: 1, name: "Basic Gift Bag", price: 150, items: ["Chocolates", "Stickers", "Small Toy"] },
    { id: 2, name: "Premium Gift Box", price: 300, items: ["Peppa Pig Toy", "Coloring Set", "Chocolates", "Bubbles"] },
    { id: 3, name: "Luxury Hamper", price: 500, items: ["Peppa Plush", "Activity Kit", "Snack Box", "Personalized Tag"] }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initial message
  useEffect(() => {
    const timer = setTimeout(() => {
      addAgentMessage(
        "Hi! I'm your PhonePe Party Planner 🎉 I'll help you plan Maya's 5th birthday party step by step.\n\nLet's start with finding the perfect venue!",
        'text'
      );
      setTimeout(() => {
        addAgentMessage(null, 'venues');
      }, 1000);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const addAgentMessage = (content, type = 'text') => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now(),
        sender: 'agent',
        content,
        type,
        timestamp: new Date()
      }]);
    }, 800);
  };

  const addUserMessage = (content) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      sender: 'user',
      content,
      type: 'text',
      timestamp: new Date()
    }]);
  };

  const handleVenueSelect = (venue) => {
    setSelectedVenue(venue);
    addUserMessage(`I like ${venue.name}`);
    
    setTimeout(() => {
      addAgentMessage(
        `Great choice! ${venue.name} is perfect for 50 guests. ⭐${venue.rating}\n\nWould you like to schedule a venue visit before booking?`,
        'text'
      );
      setTimeout(() => {
        addAgentMessage(null, 'venueVisitPrompt');
      }, 800);
    }, 500);
  };

  const handleScheduleVenueVisit = (slot) => {
    setAppointments(prev => ({ ...prev, venueVisit: slot }));
    addUserMessage(`Book visit for ${slot}`);
    
    // Send notification
    if (onNotificationUpdate) {
      onNotificationUpdate({
        id: 'venue-visit',
        title: 'Venue Visit Scheduled',
        message: `${selectedVenue.name} - ${slot}`,
        type: 'appointment'
      });
    }
    
    setTimeout(() => {
      addAgentMessage(
        `✅ Venue visit booked!\n📍 ${selectedVenue.name}\n📅 ${slot}\n\nI'll send you directions on the day. Now let's look at menu options!`,
        'text'
      );
      setTimeout(() => {
        addAgentMessage(null, 'menus');
        setCurrentStep(1);
      }, 1000);
    }, 500);
  };

  const handleMenuSelect = (menu) => {
    setSelectedMenu(menu);
    addUserMessage(`I'll go with ${menu.name} package`);
    
    setTimeout(() => {
      addAgentMessage(
        `${menu.name} is a great choice! ₹${menu.pricePerHead}/person\n\nWould you like to schedule a food tasting session? It's complimentary!`,
        'text'
      );
      setTimeout(() => {
        addAgentMessage(null, 'tastingPrompt');
      }, 800);
    }, 500);
  };

  const handleScheduleTasting = (slot) => {
    setAppointments(prev => ({ ...prev, menuTasting: slot }));
    addUserMessage(`Book tasting for ${slot}`);
    
    if (onNotificationUpdate) {
      onNotificationUpdate({
        id: 'menu-tasting',
        title: 'Food Tasting Scheduled',
        message: `Menu tasting - ${slot}`,
        type: 'appointment'
      });
    }
    
    setTimeout(() => {
      addAgentMessage(
        `✅ Tasting scheduled for ${slot}!\n\nNow, let's plan the guest arrangement. How many adults vs kids are expected?`,
        'text'
      );
      setTimeout(() => {
        addAgentMessage(null, 'guestSplit');
        setCurrentStep(2);
      }, 1000);
    }, 500);
  };

  const handleGuestSplitConfirm = () => {
    addUserMessage(`${guestSplit.adults} adults and ${guestSplit.kids} kids`);
    
    setTimeout(() => {
      addAgentMessage(
        `Got it! ${guestSplit.adults} adults + ${guestSplit.kids} kids = ${guestSplit.adults + guestSplit.kids} guests\n\nNow let's pick the perfect birthday cake! 🎂`,
        'text'
      );
      setTimeout(() => {
        addAgentMessage(null, 'cakes');
        setCurrentStep(3);
      }, 1000);
    }, 500);
  };

  const handleCakeSelect = (cake) => {
    setSelectedCake(cake);
    addUserMessage(`I want the ${cake.name}`);
    
    setTimeout(() => {
      addAgentMessage(
        `Lovely choice! The ${cake.name} will be perfect for Maya! 🎂\n\nNow let's set up the Peppa Pig decorations! 🎈`,
        'text'
      );
      setTimeout(() => {
        addAgentMessage(null, 'themes');
        setCurrentStep(4);
      }, 1000);
    }, 500);
  };

  const handleThemeSelect = (theme) => {
    setSelectedTheme(theme);
    addUserMessage(`Go with ${theme.name}`);
    
    setTimeout(() => {
      addAgentMessage(
        `${theme.name} will make the party magical! ✨\n\nWhat entertainment would you like for the kids?`,
        'text'
      );
      setTimeout(() => {
        addAgentMessage(null, 'events');
        setCurrentStep(5);
      }, 1000);
    }, 500);
  };

  const handleEventToggle = (event) => {
    setSelectedEvents(prev => {
      const exists = prev.find(e => e.id === event.id);
      if (exists) {
        return prev.filter(e => e.id !== event.id);
      }
      return [...prev, event];
    });
  };

  const handleEventsConfirm = () => {
    const eventNames = selectedEvents.map(e => e.name).join(', ');
    addUserMessage(`Add: ${eventNames}`);
    
    setTimeout(() => {
      addAgentMessage(
        `Perfect! I've added ${selectedEvents.length} entertainment options.\n\nLet me also suggest return gifts for the little guests! 🎁`,
        'text'
      );
      setTimeout(() => {
        addAgentMessage(null, 'returnGifts');
        setCurrentStep(6);
      }, 1000);
    }, 500);
  };

  const handleReturnGiftSelect = (gift) => {
    addUserMessage(`${gift.name} for ${guestSplit.kids} kids`);
    
    setTimeout(() => {
      // Calculate total
      const total = calculateTotal(gift);
      
      addAgentMessage(
        `Great! Here's your complete party summary before we proceed. 📋`,
        'text'
      );
      setTimeout(() => {
        addAgentMessage(null, 'summary');
        setCurrentStep(7);
      }, 1000);
    }, 500);
  };

  const calculateTotal = (returnGift = null) => {
    let total = 0;
    if (selectedVenue) total += selectedVenue.price;
    if (selectedMenu) total += selectedMenu.pricePerHead * (guestSplit.adults + guestSplit.kids);
    if (selectedCake) total += selectedCake.price;
    if (selectedTheme) total += selectedTheme.price;
    selectedEvents.forEach(e => total += e.price);
    if (returnGift) total += returnGift.price * guestSplit.kids;
    return total;
  };

  const handleProceedAfterVisit = () => {
    setVisitCompleted(true);
    addUserMessage("Visits done! Everything looks great.");
    
    setTimeout(() => {
      addAgentMessage(
        `Wonderful! I'm glad you liked everything! 🎉\n\nShall I confirm the booking? You can pay an advance of ₹25,000 now and the rest on the event day.`,
        'text'
      );
      setTimeout(() => {
        addAgentMessage(null, 'paymentPrompt');
      }, 800);
    }, 500);
  };

  const handlePayAdvance = () => {
    addUserMessage("Yes, proceed with ₹25,000 advance");
    setShowPayment(true);
  };

  const handlePaymentComplete = () => {
    setShowPayment(false);
    setPaymentDone(true);
    
    if (onNotificationUpdate) {
      onNotificationUpdate({
        id: 'payment-success',
        title: 'Advance Paid Successfully!',
        message: '₹25,000 paid for Maya\'s birthday party',
        type: 'success'
      });
    }
    
    addAgentMessage(
      `🎉 Booking Confirmed!\n\nAdvance of ₹25,000 paid successfully. All vendors have been notified.\n\nI'll coordinate everything and send you updates!`,
      'text'
    );
    setTimeout(() => {
      addAgentMessage(null, 'bookingConfirmed');
    }, 1000);
  };

  const renderMessage = (message) => {
    switch (message.type) {
      case 'venues':
        return renderVenueCards();
      case 'venueVisitPrompt':
        return renderVenueVisitSlots();
      case 'menus':
        return renderMenuCards();
      case 'tastingPrompt':
        return renderTastingSlots();
      case 'guestSplit':
        return renderGuestSplitForm();
      case 'cakes':
        return renderCakeCards();
      case 'themes':
        return renderThemeCards();
      case 'events':
        return renderEventOptions();
      case 'returnGifts':
        return renderReturnGiftOptions();
      case 'summary':
        return renderSummary();
      case 'paymentPrompt':
        return renderPaymentPrompt();
      case 'bookingConfirmed':
        return renderBookingConfirmed();
      default:
        return (
          <div className={`message ${message.sender}`}>
            <div className="message-bubble">
              {message.content}
            </div>
          </div>
        );
    }
  };

  const renderVenueCards = () => (
    <div className="venue-cards-container">
      <div className="step-indicator">
        <span className="step-badge">Step 1 of 7</span>
        <span className="step-title">Select Venue</span>
      </div>
      <div className="venue-cards-scroll">
        {venues.map(venue => (
          <motion.div
            key={venue.id}
            className={`venue-card ${selectedVenue?.id === venue.id ? 'selected' : ''}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => !selectedVenue && handleVenueSelect(venue)}
          >
            <div className="venue-image">
              <img src={venue.image} alt={venue.name} />
              <div className="venue-rating">
                <Star size={12} fill="#FFD700" stroke="#FFD700" />
                <span>{venue.rating}</span>
              </div>
            </div>
            <div className="venue-info">
              <h4>{venue.name}</h4>
              <p className="venue-location">
                <MapPin size={12} />
                {venue.location}
              </p>
              <div className="venue-details">
                <span className="venue-capacity">
                  <Users size={12} />
                  {venue.capacity}
                </span>
                <span className="venue-price">
                  ₹{venue.price.toLocaleString()}/{venue.priceUnit}
                </span>
              </div>
              <div className="venue-amenities">
                {venue.amenities.slice(0, 3).map((a, i) => (
                  <span key={i} className="amenity-tag">{a}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderVenueVisitSlots = () => (
    <div className="message agent">
      <div className="slots-container">
        <p className="slots-title">📅 Available slots for venue visit:</p>
        <div className="slots-grid">
          {selectedVenue?.available.map((slot, i) => (
            <motion.button
              key={i}
              className="slot-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleScheduleVenueVisit(slot)}
            >
              <Calendar size={14} />
              {slot}
            </motion.button>
          ))}
        </div>
        <button className="skip-btn" onClick={() => {
          addUserMessage("Skip venue visit, I trust the reviews");
          setTimeout(() => {
            addAgentMessage("Alright! Let's proceed to menu selection.", 'text');
            setTimeout(() => addAgentMessage(null, 'menus'), 800);
            setCurrentStep(1);
          }, 500);
        }}>
          Skip, I trust the reviews →
        </button>
      </div>
    </div>
  );

  const renderMenuCards = () => (
    <div className="menu-cards-container">
      <div className="step-indicator">
        <span className="step-badge">Step 2 of 7</span>
        <span className="step-title">Choose Menu</span>
      </div>
      <div className="menu-cards-scroll">
        {menuPackages.map(menu => (
          <motion.div
            key={menu.id}
            className={`menu-card ${selectedMenu?.id === menu.id ? 'selected' : ''} ${menu.recommended ? 'recommended' : ''}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => !selectedMenu && handleMenuSelect(menu)}
          >
            {menu.recommended && <span className="recommended-badge">Recommended</span>}
            <div className="menu-image">
              <img src={menu.image} alt={menu.name} />
            </div>
            <div className="menu-info">
              <h4>{menu.name}</h4>
              <p className="menu-desc">{menu.description}</p>
              <div className="menu-items">
                {menu.items.slice(0, 4).map((item, i) => (
                  <span key={i} className="menu-item-tag">{item}</span>
                ))}
                {menu.items.length > 4 && <span className="menu-more">+{menu.items.length - 4} more</span>}
              </div>
              <div className="menu-price">
                ₹{menu.pricePerHead}/person
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderTastingSlots = () => (
    <div className="message agent">
      <div className="slots-container">
        <p className="slots-title">🍽️ Book a free tasting session:</p>
        <div className="slots-grid">
          {["Jan 18 - 12 PM", "Jan 18 - 4 PM", "Jan 19 - 1 PM"].map((slot, i) => (
            <motion.button
              key={i}
              className="slot-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleScheduleTasting(slot)}
            >
              <Utensils size={14} />
              {slot}
            </motion.button>
          ))}
        </div>
        <button className="skip-btn" onClick={() => {
          addUserMessage("Skip tasting");
          setTimeout(() => {
            addAgentMessage("No problem! Let's plan guest arrangements.", 'text');
            setTimeout(() => addAgentMessage(null, 'guestSplit'), 800);
            setCurrentStep(2);
          }, 500);
        }}>
          Skip tasting →
        </button>
      </div>
    </div>
  );

  const renderGuestSplitForm = () => (
    <div className="message agent">
      <div className="guest-split-container">
        <div className="step-indicator">
          <span className="step-badge">Step 3 of 7</span>
          <span className="step-title">Guest Details</span>
        </div>
        <p className="split-title">👥 How many adults and kids?</p>
        <div className="split-controls">
          <div className="split-row">
            <span>Adults</span>
            <div className="counter">
              <button onClick={() => setGuestSplit(p => ({...p, adults: Math.max(0, p.adults - 5)}))}>-</button>
              <span>{guestSplit.adults}</span>
              <button onClick={() => setGuestSplit(p => ({...p, adults: p.adults + 5}))}>+</button>
            </div>
          </div>
          <div className="split-row">
            <span>Kids</span>
            <div className="counter">
              <button onClick={() => setGuestSplit(p => ({...p, kids: Math.max(0, p.kids - 5)}))}>-</button>
              <span>{guestSplit.kids}</span>
              <button onClick={() => setGuestSplit(p => ({...p, kids: p.kids + 5}))}>+</button>
            </div>
          </div>
          <div className="split-total">
            Total: {guestSplit.adults + guestSplit.kids} guests
          </div>
          <motion.button
            className="confirm-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGuestSplitConfirm}
          >
            Confirm
          </motion.button>
        </div>
      </div>
    </div>
  );

  const renderCakeCards = () => (
    <div className="cake-cards-container">
      <div className="step-indicator">
        <span className="step-badge">Step 4 of 7</span>
        <span className="step-title">Choose Cake</span>
      </div>
      <div className="cake-cards-scroll">
        {cakeOptions.map(cake => (
          <motion.div
            key={cake.id}
            className={`cake-card ${selectedCake?.id === cake.id ? 'selected' : ''} ${cake.recommended ? 'recommended' : ''}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => !selectedCake && handleCakeSelect(cake)}
          >
            {cake.recommended && <span className="recommended-badge">Popular</span>}
            <div className="cake-image">
              <img src={cake.image} alt={cake.name} />
            </div>
            <div className="cake-info">
              <h4>{cake.name}</h4>
              <p className="cake-desc">{cake.description}</p>
              <div className="cake-meta">
                <span>{cake.weight}</span>
                <span className="cake-price">₹{cake.price.toLocaleString()}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderThemeCards = () => (
    <div className="theme-cards-container">
      <div className="step-indicator">
        <span className="step-badge">Step 5 of 7</span>
        <span className="step-title">Choose Theme Decor</span>
      </div>
      <div className="theme-cards-scroll">
        {themeOptions.map(theme => (
          <motion.div
            key={theme.id}
            className={`theme-card ${selectedTheme?.id === theme.id ? 'selected' : ''} ${theme.recommended ? 'recommended' : ''}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => !selectedTheme && handleThemeSelect(theme)}
          >
            {theme.recommended && <span className="recommended-badge">Best Value</span>}
            <div className="theme-image">
              <img src={theme.image} alt={theme.name} />
            </div>
            <div className="theme-info">
              <h4>{theme.name}</h4>
              <div className="theme-includes">
                {theme.includes.slice(0, 3).map((item, i) => (
                  <span key={i}>✓ {item}</span>
                ))}
                {theme.includes.length > 3 && <span>+{theme.includes.length - 3} more</span>}
              </div>
              <div className="theme-price">₹{theme.price.toLocaleString()}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderEventOptions = () => (
    <div className="events-container">
      <div className="step-indicator">
        <span className="step-badge">Step 6 of 7</span>
        <span className="step-title">Add Entertainment</span>
      </div>
      <p className="events-title">🎪 Select activities (multiple allowed):</p>
      <div className="events-grid">
        {eventOptions.map(event => (
          <motion.div
            key={event.id}
            className={`event-option ${selectedEvents.find(e => e.id === event.id) ? 'selected' : ''}`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleEventToggle(event)}
          >
            <span className="event-icon">{event.icon}</span>
            <span className="event-name">{event.name}</span>
            <span className="event-duration">{event.duration}</span>
            <span className="event-price">₹{event.price.toLocaleString()}</span>
            {selectedEvents.find(e => e.id === event.id) && (
              <div className="event-check"><Check size={14} /></div>
            )}
          </motion.div>
        ))}
      </div>
      {selectedEvents.length > 0 && (
        <motion.button
          className="confirm-btn"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleEventsConfirm}
        >
          Add {selectedEvents.length} activities (₹{selectedEvents.reduce((s, e) => s + e.price, 0).toLocaleString()})
        </motion.button>
      )}
    </div>
  );

  const renderReturnGiftOptions = () => (
    <div className="return-gifts-container">
      <div className="step-indicator">
        <span className="step-badge">Step 7 of 7</span>
        <span className="step-title">Return Gifts</span>
      </div>
      <p className="gifts-title">🎁 Return gifts for {guestSplit.kids} kids:</p>
      <div className="gifts-grid">
        {returnGiftOptions.map(gift => (
          <motion.div
            key={gift.id}
            className="gift-option"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleReturnGiftSelect(gift)}
          >
            <h4>{gift.name}</h4>
            <div className="gift-items">
              {gift.items.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>
            <div className="gift-pricing">
              <span className="per-piece">₹{gift.price}/kid</span>
              <span className="total">= ₹{(gift.price * guestSplit.kids).toLocaleString()}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderSummary = () => {
    const returnGift = returnGiftOptions[1]; // Default to premium
    const total = calculateTotal(returnGift);
    
    return (
      <div className="summary-container">
        <div className="summary-header">
          <h3>🎂 Maya's 5th Birthday Party</h3>
          <p>Peppa Pig Theme • {guestSplit.adults + guestSplit.kids} guests</p>
        </div>
        
        <div className="summary-section">
          <div className="summary-item">
            <span className="summary-icon">📍</span>
            <div className="summary-details">
              <span className="summary-label">Venue</span>
              <span className="summary-value">{selectedVenue?.name}</span>
            </div>
            <span className="summary-price">₹{selectedVenue?.price.toLocaleString()}</span>
          </div>
          
          <div className="summary-item">
            <span className="summary-icon">🍽️</span>
            <div className="summary-details">
              <span className="summary-label">Catering ({selectedMenu?.name})</span>
              <span className="summary-value">{guestSplit.adults + guestSplit.kids} × ₹{selectedMenu?.pricePerHead}</span>
            </div>
            <span className="summary-price">₹{(selectedMenu?.pricePerHead * (guestSplit.adults + guestSplit.kids)).toLocaleString()}</span>
          </div>
          
          <div className="summary-item">
            <span className="summary-icon">🎂</span>
            <div className="summary-details">
              <span className="summary-label">Cake</span>
              <span className="summary-value">{selectedCake?.name}</span>
            </div>
            <span className="summary-price">₹{selectedCake?.price.toLocaleString()}</span>
          </div>
          
          <div className="summary-item">
            <span className="summary-icon">🎈</span>
            <div className="summary-details">
              <span className="summary-label">Decorations</span>
              <span className="summary-value">{selectedTheme?.name}</span>
            </div>
            <span className="summary-price">₹{selectedTheme?.price.toLocaleString()}</span>
          </div>
          
          <div className="summary-item">
            <span className="summary-icon">🎪</span>
            <div className="summary-details">
              <span className="summary-label">Entertainment</span>
              <span className="summary-value">{selectedEvents.map(e => e.name).join(', ')}</span>
            </div>
            <span className="summary-price">₹{selectedEvents.reduce((s, e) => s + e.price, 0).toLocaleString()}</span>
          </div>
          
          <div className="summary-item">
            <span className="summary-icon">🎁</span>
            <div className="summary-details">
              <span className="summary-label">Return Gifts</span>
              <span className="summary-value">{returnGift.name} × {guestSplit.kids}</span>
            </div>
            <span className="summary-price">₹{(returnGift.price * guestSplit.kids).toLocaleString()}</span>
          </div>
        </div>
        
        <div className="summary-total">
          <span>Total</span>
          <span>₹{total.toLocaleString()}</span>
        </div>
        
        <div className="appointments-reminder">
          <AlertCircle size={16} />
          <div>
            <strong>Before booking:</strong>
            <p>Complete your venue visit and food tasting to finalize.</p>
          </div>
        </div>
        
        <motion.button
          className="proceed-btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            addUserMessage("I've completed the visits, everything looks great!");
            handleProceedAfterVisit();
          }}
        >
          I've completed my visits ✓
        </motion.button>
      </div>
    );
  };

  const renderPaymentPrompt = () => (
    <div className="message agent">
      <div className="payment-prompt">
        <div className="payment-breakdown">
          <div className="payment-row">
            <span>Total Amount</span>
            <span>₹{calculateTotal(returnGiftOptions[1]).toLocaleString()}</span>
          </div>
          <div className="payment-row advance">
            <span>Advance (Pay Now)</span>
            <span>₹25,000</span>
          </div>
          <div className="payment-row balance">
            <span>Balance (On Event Day)</span>
            <span>₹{(calculateTotal(returnGiftOptions[1]) - 25000).toLocaleString()}</span>
          </div>
        </div>
        <motion.button
          className="pay-btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handlePayAdvance}
        >
          <CreditCard size={18} />
          Pay ₹25,000 Advance
        </motion.button>
      </div>
    </div>
  );

  const renderBookingConfirmed = () => (
    <div className="booking-confirmed">
      <div className="confirmed-header">
        <div className="confirmed-icon">
          <CheckCircle size={32} />
        </div>
        <h3>Party Booked! 🎉</h3>
        <p>Booking ID: #PHO{Date.now().toString().slice(-8)}</p>
      </div>
      
      <div className="confirmed-details">
        <div className="detail-row">
          <Calendar size={16} />
          <span>Jan 20, 2026 • 4:00 PM</span>
        </div>
        <div className="detail-row">
          <MapPin size={16} />
          <span>{selectedVenue?.name}</span>
        </div>
        <div className="detail-row">
          <Users size={16} />
          <span>{guestSplit.adults + guestSplit.kids} guests</span>
        </div>
      </div>
      
      <div className="payment-status">
        <div className="status-row">
          <span>Advance Paid</span>
          <span className="paid">₹25,000 ✓</span>
        </div>
        <div className="status-row">
          <span>Balance Due</span>
          <span>₹{(calculateTotal(returnGiftOptions[1]) - 25000).toLocaleString()}</span>
        </div>
      </div>
      
      <div className="next-steps">
        <h4>Next Steps</h4>
        <div className="step-item">
          <span className="step-num">1</span>
          <span>Vendors will be notified and will confirm</span>
        </div>
        <div className="step-item">
          <span className="step-num">2</span>
          <span>I'll send you a detailed timeline 3 days before</span>
        </div>
        <div className="step-item">
          <span className="step-num">3</span>
          <span>Pay balance on event day</span>
        </div>
      </div>
    </div>
  );

  // UPI Pin Modal
  const renderPaymentModal = () => (
    <AnimatePresence>
      {showPayment && (
        <motion.div
          className="payment-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowPayment(false)}
        >
          <motion.div
            className="payment-modal"
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 50 }}
            onClick={e => e.stopPropagation()}
          >
            <div className="payment-modal-header">
              <h3>Enter UPI PIN</h3>
              <button onClick={() => setShowPayment(false)}><X size={20} /></button>
            </div>
            <div className="payment-modal-body">
              <p className="payment-to">Paying to: PhonePe Party Planners</p>
              <p className="payment-amount">₹25,000</p>
              <div className="pin-input">
                <input type="password" maxLength="6" placeholder="••••••" />
              </div>
              <motion.button
                className="confirm-payment-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePaymentComplete}
              >
                Confirm Payment
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="ai-shopping-birthday">
      {/* Header */}
      <div className="shopping-header">
        <motion.button
          className="back-btn"
          onClick={onBack}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft size={22} />
        </motion.button>
        <div className="header-content">
          <div className="agent-avatar">🎂</div>
          <div className="header-text">
            <h2>Party Planner</h2>
            <span className="status-text">Planning Maya's 5th Birthday</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${(currentStep / 7) * 100}%` }} />
      </div>

      {/* Messages */}
      <div className="messages-container">
        {messages.map(message => (
          <div key={message.id}>
            {renderMessage(message)}
          </div>
        ))}
        
        {isTyping && (
          <div className="message agent">
            <div className="typing-indicator">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="input-area">
        <div className="input-container">
          <button className="mic-btn">
            <Mic size={18} />
          </button>
          <input
            type="text"
            placeholder="Type a message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && inputValue.trim()) {
                addUserMessage(inputValue);
                setInputValue('');
              }
            }}
          />
          <button className="send-btn" onClick={() => {
            if (inputValue.trim()) {
              addUserMessage(inputValue);
              setInputValue('');
            }
          }}>
            <Send size={18} />
          </button>
        </div>
      </div>

      {renderPaymentModal()}
    </div>
  );
};

export default AIShoppingScreenBirthday;
