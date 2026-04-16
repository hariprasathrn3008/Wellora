import { ArrowLeft, Check } from "lucide-react";

interface LanguageSelectionScreenProps {
  onBack: () => void;
  onSelectLanguage: (language: string) => void;
  currentLanguage: string;
}

const LanguageSelectionScreen = ({ onBack, onSelectLanguage, currentLanguage }: LanguageSelectionScreenProps) => {
  const languages = [
    {
      code: "english",
      name: "English",
      nativeName: "English",
      flag: "🇺🇸"
    },
    {
      code: "tamil",
      name: "Tamil",
      nativeName: "தமிழ்",
      flag: "🇮🇳"
    },
    {
      code: "malayalam",
      name: "Malayalam", 
      nativeName: "മലയാളം",
      flag: "🇮🇳"
    },
    {
      code: "kannada",
      name: "Kannada",
      nativeName: "ಕನ್ನಡ",
      flag: "🇮🇳"
    },
    {
      code: "hindi",
      name: "Hindi",
      nativeName: "हिन्दी",
      flag: "🇮🇳"
    }
  ];

  const handleLanguageSelect = (languageCode: string) => {
    onSelectLanguage(languageCode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-200 via-purple-200 to-violet-300 flex flex-col animate-fade-in">
      {/* Header */}
      <header className="flex items-center justify-between p-6">
        <button
          onClick={onBack}
          className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 shadow-lg"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl text-black font-bold">Select Language</h1>
        <div className="w-12"></div>
      </header>

      {/* Language Options */}
      <div className="flex-1 px-6 py-4">
        <div className="space-y-4 max-w-md mx-auto">
          {languages.map((language) => (
            <div
              key={language.code}
              onClick={() => handleLanguageSelect(language.code)}
              className={`bg-white/80 rounded-xl p-4 shadow-xl cursor-pointer hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 backdrop-blur-sm ${
                currentLanguage === language.code ? 'border-violet-500 bg-violet-50/80' : 'border-transparent hover:border-violet-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-2xl mr-4">{language.flag}</span>
                  <div>
                    <h3 className="text-lg font-bold text-black">
                      {language.name}
                    </h3>
                    <p className="text-gray-700 font-medium">
                      {language.nativeName}
                    </p>
                  </div>
                </div>
                {currentLanguage === language.code && (
                  <Check className="text-violet-600" size={24} />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Language Note */}
        <div className="bg-white/80 rounded-xl p-6 shadow-xl mt-8 max-w-md mx-auto backdrop-blur-sm border border-violet-200">
          <div className="text-center">
            <h3 className="text-lg font-bold text-black mb-2">Note</h3>
            <p className="text-gray-700 font-medium">
              Changing the language will update all app content and voice recognition to your selected language.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelectionScreen;