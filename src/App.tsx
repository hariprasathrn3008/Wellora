import { useState, useRef } from "react";
import { User, Search, Heart, Pill, MapPin, MoreHorizontal, Calendar, Activity, Settings, Mic, MicOff, Radar, Bot } from "lucide-react";
import NotificationBar from "./components/NotificationBar";
import LocationScreen from "./components/LocationScreen";
import MoreOptionsScreen from "./components/MoreOptionsScreen";
import HealthyQuizScreen from "./components/HealthyQuizScreen";
import HealthyHabitsScreen from "./components/HealthyHabitsScreen";
import HabitDetailScreen from "./components/HabitDetailScreen";
import DailyHealthTipsScreen from "./components/DailyHealthTipsScreen";
import TimeOfDayTipsScreen from "./components/TimeOfDayTipsScreen";
import SettingsScreen from "./components/SettingsScreen";
import LanguageSelectionScreen from "./components/LanguageSelectionScreen";
import LocalDiseaseRadarScreen from "./components/LocalDiseaseRadarScreen";
import SymptomsCheckerScreen from "./components/SymptomsCheckerScreen";
import NutritionGuideScreen from "./components/NutritionGuideScreen";
import HealthEducationScreen from "./components/HealthEducationScreen";
import WellnessTrackerScreen from "./components/WellnessTrackerScreen";
import AIAssistant from "./components/AIAssistant";
import SearchResults from "./components/SearchResults";
import { translations } from "./components/translations";


type Screen = 'main' | 'location' | 'more-options' | 'healthy-quiz' | 'healthy-habits' | 'habit-detail' | 'daily-health-tips' | 'time-of-day-tips' | 'settings' | 'language-selection' | 'local-disease-radar' | 'symptoms-checker' | 'nutrition-guide' | 'health-education' | 'wellness-tracker';

const WelloraHealthBot = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('main');
  const [selectedHabit, setSelectedHabit] = useState<string>('');
  const [selectedTimeOfDay, setSelectedTimeOfDay] = useState<string>('');
  const [currentLanguage, setCurrentLanguage] = useState<string>('english');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    email: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setIsProfileOpen(false);
    setFormData({ name: "", address: "", email: "" });
  };

  // Voice Recognition Functions
  const startVoiceRecognition = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.lang = getLanguageCode(currentLanguage);
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        if (searchInputRef.current) {
          searchInputRef.current.value = transcript;
        }
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      alert('Voice recognition not supported in this browser');
    }
  };

  const getLanguageCode = (language: string) => {
    const languageCodes: Record<string, string> = {
      'english': 'en-US',
      'tamil': 'ta-IN',
      'malayalam': 'ml-IN',
      'kannada': 'kn-IN',
      'hindi': 'hi-IN'
    };
    return languageCodes[language] || 'en-US';
  };

  const handleCategoryClick = (category: string) => {
    switch (category) {
      case 'daily-health-tips':
        setCurrentScreen('daily-health-tips');
        break;
      case 'symptoms-checker':
        setCurrentScreen('symptoms-checker');
        break;
      case 'local-disease-radar':
        setCurrentScreen('local-disease-radar');
        break;
      case 'location':
        setCurrentScreen('location');
        break;
      case 'more-options':
        setCurrentScreen('more-options');
        break;
      case 'settings':
        setCurrentScreen('settings');
        break;
      default:
        console.log(`Clicked on ${category}`);
    }
  };

  const handleMoreOptionSelect = (option: string) => {
    switch (option) {
      case 'healthy-quiz':
        setCurrentScreen('healthy-quiz');
        break;
      case 'healthy-habits':
        setCurrentScreen('healthy-habits');
        break;
      case 'nutrition':
        setCurrentScreen('nutrition-guide');
        break;
      case 'health-education':
        setCurrentScreen('health-education');
        break;
      case 'wellness-tracker':
        setCurrentScreen('wellness-tracker');
        break;
      default:
        console.log(`Selected ${option}`);
    }
  };

  const handleHabitSelect = (habitId: string) => {
    setSelectedHabit(habitId);
    setCurrentScreen('habit-detail');
  };

  const handleTimeOfDaySelect = (timeOfDay: string) => {
    setSelectedTimeOfDay(timeOfDay);
    setCurrentScreen('time-of-day-tips');
  };

  const handleLanguageSelect = (language: string) => {
    if (language === 'language-selection') {
      setCurrentScreen('language-selection');
    } else {
      setCurrentLanguage(language);
      setCurrentScreen('settings');
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearchResults(true);
    }
  };

  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(e as any);
    }
  };

  const handleBackToMain = () => {
    setCurrentScreen('main');
    setSelectedHabit('');
    setSelectedTimeOfDay('');
  };

  const handleBackToMoreOptions = () => {
    setCurrentScreen('more-options');
  };

  const handleBackToHealthyHabits = () => {
    setCurrentScreen('healthy-habits');
  };

  const handleBackToDailyHealthTips = () => {
    setCurrentScreen('daily-health-tips');
  };

  const handleBackToSettings = () => {
    setCurrentScreen('settings');
  };

  // Render different screens
  if (currentScreen === 'settings') {
    return <SettingsScreen onBack={handleBackToMain} onSelectLanguage={handleLanguageSelect} currentLanguage={currentLanguage} />;
  }

  if (currentScreen === 'language-selection') {
    return <LanguageSelectionScreen onBack={handleBackToSettings} onSelectLanguage={handleLanguageSelect} currentLanguage={currentLanguage} />;
  }

  if (currentScreen === 'local-disease-radar') {
    return <LocalDiseaseRadarScreen onBack={handleBackToMain} />;
  }

  if (currentScreen === 'symptoms-checker') {
    return <SymptomsCheckerScreen onBack={handleBackToMain} />;
  }

  if (currentScreen === 'daily-health-tips') {
    return <DailyHealthTipsScreen onBack={handleBackToMain} onSelectTimeOfDay={handleTimeOfDaySelect} />;
  }

  if (currentScreen === 'time-of-day-tips') {
    return <TimeOfDayTipsScreen timeOfDay={selectedTimeOfDay} onBack={handleBackToDailyHealthTips} />;
  }

  if (currentScreen === 'location') {
    return <LocationScreen onBack={handleBackToMain} />;
  }

  if (currentScreen === 'more-options') {
    return <MoreOptionsScreen onBack={handleBackToMain} onSelectOption={handleMoreOptionSelect} />;
  }

  if (currentScreen === 'healthy-quiz') {
    return <HealthyQuizScreen onBack={handleBackToMoreOptions} />;
  }

  if (currentScreen === 'healthy-habits') {
    return <HealthyHabitsScreen onBack={handleBackToMoreOptions} onSelectHabit={handleHabitSelect} />;
  }

  if (currentScreen === 'habit-detail') {
    return <HabitDetailScreen habitId={selectedHabit} onBack={handleBackToHealthyHabits} />;
  }

  if (currentScreen === 'nutrition-guide') {
    return <NutritionGuideScreen onBack={handleBackToMoreOptions} />;
  }

  if (currentScreen === 'health-education') {
    return <HealthEducationScreen onBack={handleBackToMoreOptions} />;
  }

  if (currentScreen === 'wellness-tracker') {
    return <WellnessTrackerScreen onBack={handleBackToMoreOptions} />;
  }

  // Get translations for current language
  const t = translations[currentLanguage] || translations.english;

  // Main screen
  return (
    <div className="min-h-screen flex flex-col relative bg-gradient-to-br from-violet-200 via-purple-200 to-violet-300 overflow-hidden"
    >
      {/* Light violet overlay for better readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-100/30 via-purple-100/20 to-violet-200/30"></div>
      
      {/* Medical Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Medical Cross floating */}
        <div className="absolute top-6 left-6" style={{
          animation: 'medical-float 12s ease-in-out infinite'
        }}>
          <div className="w-5 h-5 text-violet-400 opacity-50">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M14 2h-4v5H5v4h5v9h4v-9h5V7h-5V2z"/>
            </svg>
          </div>
        </div>
        
        {/* Stethoscope icon floating */}
        <div className="absolute top-12 right-16" style={{
          animation: 'stethoscope-float 10s ease-in-out infinite'
        }}>
          <div className="w-6 h-6 text-violet-500 opacity-40">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 2a2 2 0 0 0-2 2v6.5a0.5 0.5 0 0 1-1 0V4a3 3 0 0 1 6 0v6.5a0.5 0.5 0 0 1-1 0V4a2 2 0 0 0-2-2Z"/>
              <path d="M19 14a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
              <path d="m9 9-3 3v4l3-3"/>
              <path d="m5 12-2 2v4l2-2"/>
            </svg>
          </div>
        </div>
        
        {/* Pill capsule moving */}
        <div className="absolute bottom-16 left-12" style={{
          animation: 'pill-dance 8s ease-in-out infinite'
        }}>
          <Pill className="text-violet-400 opacity-60" size={18} />
        </div>
        
        {/* Heartbeat line */}
        <div className="absolute bottom-8 right-8" style={{
          animation: 'heartbeat-line 6s ease-in-out infinite'
        }}>
          <div className="w-8 h-4 text-violet-500 opacity-50">
            <svg viewBox="0 0 32 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M0 8h4l2-6 4 12 4-12 2 6h4"/>
            </svg>
          </div>
        </div>
        
        {/* DNA Helix */}
        <div className="absolute top-1/2 left-4" style={{
          animation: 'dna-spin 15s linear infinite'
        }}>
          <div className="w-6 h-6 text-violet-400 opacity-40">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9s3.13 7 7 7 7-3.13 7-7-3.13-7-7-7zm0 12c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
              <circle cx="12" cy="9" r="3"/>
            </svg>
          </div>
        </div>
        
        {/* Medical molecules */}
        <div className="absolute top-1/4 right-1/4 animate-pulse">
          <div className="w-3 h-3 bg-violet-400 rounded-full opacity-50"></div>
        </div>
        
        <div className="absolute bottom-1/4 left-1/3 animate-ping">
          <div className="w-2 h-2 bg-violet-500 rounded-full opacity-40"></div>
        </div>
        
        <div className="absolute top-3/4 right-1/3" style={{
          animation: 'molecule-float 9s ease-in-out infinite'
        }}>
          <div className="w-2 h-2 bg-violet-400 rounded-full opacity-60"></div>
        </div>
      </div>
      
      {/* Medical animations styles */}
      <style>{`
        @keyframes medical-float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(80px, 40px) scale(1.1); }
          50% { transform: translate(160px, 80px) scale(0.9); }
          75% { transform: translate(240px, 120px) scale(1.1); }
        }
        
        @keyframes stethoscope-float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          30% { transform: translate(-60px, 60px) rotate(15deg); }
          60% { transform: translate(-120px, 120px) rotate(-15deg); }
          90% { transform: translate(-180px, 180px) rotate(10deg); }
        }
        
        @keyframes pill-dance {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(100px, -50px) rotate(90deg); }
          50% { transform: translate(200px, -100px) rotate(180deg); }
          75% { transform: translate(300px, -150px) rotate(270deg); }
        }
        
        @keyframes heartbeat-line {
          0%, 100% { transform: scale(1) translateY(0); }
          15% { transform: scale(1.2) translateY(-5px); }
          30% { transform: scale(0.8) translateY(5px); }
          45% { transform: scale(1.1) translateY(-3px); }
          60% { transform: scale(0.9) translateY(2px); }
        }
        
        @keyframes dna-spin {
          0% { transform: rotate(0deg) scale(1); }
          25% { transform: rotate(90deg) scale(1.1); }
          50% { transform: rotate(180deg) scale(0.9); }
          75% { transform: rotate(270deg) scale(1.1); }
          100% { transform: rotate(360deg) scale(1); }
        }
        
        @keyframes molecule-float {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(-40px, -30px); }
          66% { transform: translate(40px, -60px); }
        }
      `}</style>
      
      {/* Content wrapper */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Notification Bar */}
        <NotificationBar />

        {/* Settings Button */}
        <div className="fixed top-6 left-20 z-40">
          <button
            onClick={() => handleCategoryClick('settings')}
            className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110"
            aria-label="Open settings"
          >
            <Settings size={24} />
          </button>
        </div>

        {/* Header with Profile Icon */}
        <header className="fixed top-0 right-0 p-6 z-40">
          <button
            onClick={() => setIsProfileOpen(true)}
            className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110"
            aria-label="Open profile"
          >
            <User size={24} />
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-20">
          {/* Title */}
          <h1 className="text-4xl text-black mb-8 text-center font-semibold tracking-wide drop-shadow-lg">
            {t.title}
          </h1>

          {/* Search Bar with Voice */}
          <div className="w-full max-w-md mb-8">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-violet-600" size={20} />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder={t.searchPlaceholder}
                  value={searchQuery}
                  onChange={handleSearchInputChange}
                  onKeyPress={handleSearchKeyPress}
                  className="w-full pl-12 pr-16 py-4 bg-white/80 text-black border border-violet-300 rounded-full focus:outline-none focus:ring-4 focus:ring-violet-400 focus:border-violet-500 placeholder-gray-600 shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm"
                />
                <button
                  type="button"
                  onClick={startVoiceRecognition}
                  disabled={isListening}
                  className={`absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full transition-all duration-300 ${
                    isListening 
                      ? 'bg-red-500 text-white scale-110' 
                      : 'bg-violet-500 text-white hover:bg-violet-600 hover:scale-110'
                  }`}
                  aria-label="Voice search"
                >
                  {isListening ? <MicOff size={16} /> : <Mic size={16} />}
                </button>
              </div>
            </form>
          </div>

          {/* AI Assistant Circle */}
          <div className="mb-12">
            <div 
              className="flex flex-col items-center cursor-pointer transform hover:scale-110 transition-all duration-300 group"
              onClick={() => setIsAIAssistantOpen(true)}
            >
              <div className="relative bg-gradient-to-r from-violet-600 to-purple-700 p-6 rounded-full mb-3 hover:from-violet-700 hover:to-purple-800 transition-all duration-300 shadow-2xl hover:shadow-violet-500/50">
                <Bot className="text-white animate-pulse group-hover:scale-110 transition-all duration-300" size={32} />
                <div className="absolute -inset-2 bg-gradient-to-r from-violet-400 to-purple-500 rounded-full opacity-30 group-hover:opacity-60 animate-pulse"></div>
              </div>
              <span className="text-black font-medium">{t.aiAssistant}</span>
            </div>
          </div>

          {/* Category Circles */}
          <div className="flex flex-wrap justify-center gap-8 max-w-4xl">
            {/* Daily Health Tips Circle */}
            <div 
              className="flex flex-col items-center transform hover:scale-110 transition-all duration-300 cursor-pointer group"
              onClick={() => handleCategoryClick('daily-health-tips')}
            >
              <div className="relative bg-gradient-to-br from-violet-200 to-violet-300 p-6 rounded-full mb-3 hover:from-violet-300 hover:to-violet-400 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-violet-300/50">
                <Calendar className="text-violet-700 animate-pulse group-hover:scale-110 transition-all duration-300" size={32} />
                <div className="absolute -inset-2 bg-gradient-to-br from-violet-300 to-violet-400 rounded-full opacity-0 group-hover:opacity-40 animate-pulse"></div>
              </div>
              <span className="text-black font-medium">{t.dailyHealthTips}</span>
            </div>

            {/* Symptoms Checker Circle */}
            <div 
              className="flex flex-col items-center transform hover:scale-110 transition-all duration-300 cursor-pointer group"
              onClick={() => handleCategoryClick('symptoms-checker')}
            >
              <div className="relative bg-gradient-to-br from-violet-200 to-violet-300 p-6 rounded-full mb-3 hover:from-violet-300 hover:to-violet-400 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-violet-300/50">
                <Activity className="text-violet-700 animate-pulse group-hover:scale-110 transition-all duration-300" size={32} />
                <div className="absolute -inset-2 bg-gradient-to-br from-violet-300 to-violet-400 rounded-full opacity-0 group-hover:opacity-40 animate-pulse"></div>
              </div>
              <span className="text-black font-medium">{t.symptomsChecker}</span>
            </div>

            {/* Disease Radar Circle */}
            <div 
              className="flex flex-col items-center transform hover:scale-110 transition-all duration-300 cursor-pointer group"
              onClick={() => handleCategoryClick('local-disease-radar')}
            >
              <div className="relative bg-gradient-to-br from-violet-200 to-violet-300 p-6 rounded-full mb-3 hover:from-violet-300 hover:to-violet-400 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-violet-300/50">
                <Radar className="text-violet-700 animate-spin group-hover:scale-110 transition-all duration-300" size={32} />
                <div className="absolute -inset-2 bg-gradient-to-br from-violet-300 to-violet-400 rounded-full opacity-0 group-hover:opacity-40 animate-pulse"></div>
              </div>
              <span className="text-black font-medium">{t.localDiseaseRadar}</span>
            </div>

            {/* Location Circle */}
            <div 
              className="flex flex-col items-center transform hover:scale-110 transition-all duration-300 cursor-pointer group"
              onClick={() => handleCategoryClick('location')}
            >
              <div className="relative bg-gradient-to-br from-violet-200 to-violet-300 p-6 rounded-full mb-3 hover:from-violet-300 hover:to-violet-400 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-violet-300/50">
                <MapPin className="text-violet-700 animate-pulse group-hover:scale-110 transition-all duration-300" size={32} />
                <div className="absolute -inset-2 bg-gradient-to-br from-violet-300 to-violet-400 rounded-full opacity-0 group-hover:opacity-40 animate-pulse"></div>
              </div>
              <span className="text-black font-medium">{t.location}</span>
            </div>

            {/* More Circle */}
            <div 
              className="flex flex-col items-center transform hover:scale-110 transition-all duration-300 cursor-pointer group"
              onClick={() => handleCategoryClick('more-options')}
            >
              <div className="relative bg-gradient-to-br from-violet-200 to-violet-300 p-6 rounded-full mb-3 hover:from-violet-300 hover:to-violet-400 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-violet-300/50">
                <MoreHorizontal className="text-violet-700 animate-pulse group-hover:scale-110 transition-all duration-300" size={32} />
                <div className="absolute -inset-2 bg-gradient-to-br from-violet-300 to-violet-400 rounded-full opacity-0 group-hover:opacity-40 animate-pulse"></div>
              </div>
              <span className="text-black font-medium">{t.moreOptions}</span>
            </div>
          </div>
        </main>

        {/* Profile Modal */}
        {isProfileOpen && (
          <div className="fixed inset-0 bg-violet-900 bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-fade-in">
            <div className="bg-gradient-to-br from-violet-50 to-purple-100 rounded-xl p-6 w-full max-w-md border-2 border-violet-300 shadow-2xl transform animate-scale-in">
              <h2 className="text-2xl text-black mb-6 text-center font-bold">
                Welcome to WELLORA
              </h2>
              
              {/* Google Sign In Button */}
              <div className="mb-6">
                <button
                  onClick={() => {
                    // Google Sign-In logic would go here
                    console.log("Google Sign-In clicked");
                    alert("Google Sign-In would be implemented here with proper OAuth integration");
                    setIsProfileOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-3 bg-white text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-100 transition-all duration-300 border border-violet-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continue with Google
                </button>
              </div>

              {/* Divider */}
              <div className="flex items-center mb-6">
                <div className="flex-1 h-px bg-violet-300"></div>
                <span className="px-3 text-gray-600 text-sm font-medium">or</span>
                <div className="flex-1 h-px bg-violet-300"></div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-black mb-1 font-medium">
                    {t.fullName}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-violet-300 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 shadow-sm"
                    placeholder={`Enter your ${t.fullName.toLowerCase()}`}
                  />
                </div>

                <div>
                  <label htmlFor="address" className="block text-black mb-1 font-medium">
                    {t.address}
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-violet-300 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 shadow-sm"
                    placeholder={`Enter your ${t.address.toLowerCase()}`}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-black mb-1 font-medium">
                    {t.emailAddress}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-violet-300 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 shadow-sm"
                    placeholder={`Enter your ${t.emailAddress.toLowerCase()}`}
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsProfileOpen(false)}
                    className="flex-1 px-4 py-2 text-black border border-violet-300 rounded-md hover:bg-violet-100 transition-all duration-300 transform hover:scale-105"
                  >
                    {t.cancel}
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-md hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    {t.signUp}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Search Results Modal */}
        {showSearchResults && (
          <SearchResults
            query={searchQuery}
            language={currentLanguage}
            onClose={() => setShowSearchResults(false)}
          />
        )}

        {/* AI Assistant */}
        <AIAssistant
          language={currentLanguage}
          isOpen={isAIAssistantOpen}
          onToggle={() => setIsAIAssistantOpen(!isAIAssistantOpen)}
        />
      </div>
    </div>
  );
};

export default WelloraHealthBot;