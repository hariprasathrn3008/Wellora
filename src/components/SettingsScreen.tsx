import { ArrowLeft, Globe, Volume2, Shield, Info } from "lucide-react";
import { useState } from "react";

interface SettingsScreenProps {
  onBack: () => void;
  onSelectLanguage: (language: string) => void;
  currentLanguage: string;
}

const SettingsScreen = ({ onBack, onSelectLanguage, currentLanguage }: SettingsScreenProps) => {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState('female');

  const settingsOptions = [
    {
      id: "language",
      icon: Globe,
      label: "Language",
      description: "Change app language",
      color: "bg-violet-100 text-violet-600"
    },
    {
      id: "voice",
      icon: Volume2,
      label: "Voice Settings",
      description: "Voice recognition options",
      color: "bg-violet-100 text-violet-600"
    },
    {
      id: "privacy",
      icon: Shield,
      label: "Privacy",
      description: "Privacy and security",
      color: "bg-violet-100 text-violet-600"
    },
    {
      id: "about",
      icon: Info,
      label: "About",
      description: "App information",
      color: "bg-violet-100 text-violet-600"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col relative bg-gradient-to-br from-violet-200 via-purple-200 to-violet-300"
    >
      {/* Light violet overlay for better readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-100/30 via-purple-100/20 to-violet-200/30"></div>
      
      {/* Content wrapper */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between p-6">
          <button
            onClick={onBack}
            className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 shadow-lg"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl text-black font-bold">Settings</h1>
          <div className="w-12"></div>
        </header>

        {/* Settings Options */}
        <div className="flex-1 px-6 py-4">
          <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
            {settingsOptions.map((option) => {
              const IconComponent = option.icon;
              return (
                <div
                  key={option.id}
                  onClick={() => {
                    if (option.id === 'language') {
                      onSelectLanguage('language-selection');
                    } else if (option.id === 'voice') {
                      setShowVoiceModal(true);
                    } else if (option.id === 'privacy') {
                      setShowPrivacyModal(true);
                    } else if (option.id === 'about') {
                      setShowAboutModal(true);
                    }
                  }}
                  className="bg-white rounded-lg p-6 shadow-lg cursor-pointer hover:shadow-xl transition-all transform hover:scale-105"
                >
                  <div className={`${option.color} p-4 rounded-full mb-4 w-fit mx-auto`}>
                    <IconComponent size={32} />
                  </div>
                  <h3 className="text-lg font-medium text-gray-800 text-center mb-2">
                    {option.label}
                  </h3>
                  <p className="text-gray-600 text-center">
                    {option.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Current Settings Info */}
          <div className="bg-white rounded-lg p-6 shadow-lg mt-8 max-w-2xl mx-auto">
            <h2 className="text-xl font-medium text-gray-800 mb-4 text-center">
              Current Settings
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium text-gray-800 mb-2">Language</h3>
                <p className="text-violet-600 capitalize">{currentLanguage}</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium text-gray-800 mb-2">Voice Assistant</h3>
                <p className="text-violet-600 capitalize">{selectedVoice} Voice</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Voice Settings Modal */}
      {showVoiceModal && (
        <div className="fixed inset-0 bg-violet-900 bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-violet-50 to-purple-100 rounded-xl p-6 w-full max-w-md border-2 border-violet-300 shadow-2xl">
            <h2 className="text-2xl text-black mb-6 text-center font-bold">
              Voice Settings
            </h2>
            
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-black mb-3">Select Voice Type</h3>
              
              <div className="space-y-3">
                <label className="flex items-center p-3 border border-violet-200 rounded-lg cursor-pointer hover:bg-violet-50">
                  <input
                    type="radio"
                    name="voice"
                    value="female"
                    checked={selectedVoice === 'female'}
                    onChange={(e) => setSelectedVoice(e.target.value)}
                    className="mr-3"
                  />
                  <span className="text-black">Female Voice</span>
                </label>
                
                <label className="flex items-center p-3 border border-violet-200 rounded-lg cursor-pointer hover:bg-violet-50">
                  <input
                    type="radio"
                    name="voice"
                    value="male"
                    checked={selectedVoice === 'male'}
                    onChange={(e) => setSelectedVoice(e.target.value)}
                    className="mr-3"
                  />
                  <span className="text-black">Male Voice</span>
                </label>
              </div>
            </div>
            
            <div className="flex gap-4 pt-6">
              <button
                onClick={() => setShowVoiceModal(false)}
                className="flex-1 px-4 py-2 text-black border border-violet-300 rounded-md hover:bg-violet-100 transition-all duration-300 transform hover:scale-105"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowVoiceModal(false);
                  // Voice settings would be saved here
                }}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-md hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 bg-violet-900 bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-violet-50 to-purple-100 rounded-xl p-6 w-full max-w-lg border-2 border-violet-300 shadow-2xl max-h-[80vh] overflow-y-auto">
            <h2 className="text-2xl text-black mb-6 text-center font-bold">
              Privacy Policy
            </h2>
            
            <div className="space-y-4 text-black">
              <div>
                <h3 className="font-medium mb-2">Data Collection</h3>
                <p className="text-sm">We collect minimal data necessary to provide health guidance. No personal health information is stored permanently.</p>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">Voice Data</h3>
                <p className="text-sm">Voice inputs are processed locally and not transmitted to external servers for privacy protection.</p>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">Location Services</h3>
                <p className="text-sm">Location data is used only to find nearby healthcare facilities and is not stored.</p>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">Third-Party Services</h3>
                <p className="text-sm">We may use third-party services for maps and emergency services with your consent.</p>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">Data Security</h3>
                <p className="text-sm">All data is encrypted and protected using industry-standard security measures.</p>
              </div>
            </div>
            
            <div className="flex gap-4 pt-6">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-md hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* About Modal */}
      {showAboutModal && (
        <div className="fixed inset-0 bg-violet-900 bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-violet-50 to-purple-100 rounded-xl p-6 w-full max-w-lg border-2 border-violet-300 shadow-2xl">
            <h2 className="text-2xl text-black mb-6 text-center font-bold">
              About WELLORA
            </h2>
            
            <div className="space-y-4 text-black text-center">
              <div className="mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full mx-auto flex items-center justify-center mb-4">
                  <span className="text-white text-2xl font-bold">W</span>
                </div>
                <h3 className="text-xl font-bold text-violet-600">WELLORA HEALTH CHATBOT</h3>
              </div>
              
              <div>
                <p className="text-sm mb-4">
                  Your comprehensive AI-powered health companion providing personalized health guidance, symptom checking, disease monitoring, and wellness tracking.
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Version:</span>
                  <span>2.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Developer:</span>
                  <span>WELLORA Team</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Support:</span>
                  <span>24/7 Available</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Languages:</span>
                  <span>5 Supported</span>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-violet-50 rounded-lg">
                <p className="text-xs text-center">
                  ⚠️ This app is for informational purposes only and should not replace professional medical advice.
                </p>
              </div>
            </div>
            
            <div className="flex gap-4 pt-6">
              <button
                onClick={() => setShowAboutModal(false)}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-md hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsScreen;