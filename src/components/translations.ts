export interface Translation {
  // Main Screen
  title: string;
  searchPlaceholder: string;
  dailyHealthTips: string;
  symptomsChecker: string;
  localDiseaseRadar: string;
  location: string;
  moreOptions: string;
  
  // Profile Modal
  completeProfile: string;
  fullName: string;
  address: string;
  emailAddress: string;
  cancel: string;
  signUp: string;
  
  // Settings
  settings: string;
  language: string;
  voiceSettings: string;
  privacy: string;
  about: string;
  selectLanguage: string;
  currentSettings: string;
  voiceAssistant: string;
  enabled: string;
  
  // Common
  back: string;
  next: string;
  save: string;
  close: string;
  
  // AI Assistant
  aiAssistant: string;
  hello: string;
  howCanIHelp: string;
  typeMessage: string;
  
  // Search Responses
  searchingFor: string;
  hereAreResults: string;
  noResultsFound: string;
}

export const translations: Record<string, Translation> = {
  english: {
    title: "WELLORA HEALTH CHATBOT",
    searchPlaceholder: "Search for health services or speak...",
    dailyHealthTips: "Daily Health Tips",
    symptomsChecker: "Symptoms Checker",
    localDiseaseRadar: "Disease Radar",
    location: "Location",
    moreOptions: "More",
    
    completeProfile: "Complete Your Profile",
    fullName: "Full Name",
    address: "Address",
    emailAddress: "Email Address",
    cancel: "Cancel",
    signUp: "Sign Up",
    
    settings: "Settings",
    language: "Language",
    voiceSettings: "Voice Settings",
    privacy: "Privacy",
    about: "About",
    selectLanguage: "Select Language",
    currentSettings: "Current Settings",
    voiceAssistant: "Voice Assistant",
    enabled: "Enabled",
    
    back: "Back",
    next: "Next",
    save: "Save",
    close: "Close",
    
    aiAssistant: "AI Assistant",
    hello: "Hello! I'm your health assistant.",
    howCanIHelp: "How can I help you today?",
    typeMessage: "Type your message...",
    
    searchingFor: "Searching for",
    hereAreResults: "Here are the results:",
    noResultsFound: "No results found"
  },
  
  tamil: {
    title: "வெல்லோரா ஹெல்த் சாட்போட்",
    searchPlaceholder: "சுகாதார சேவைகளைத் தேடுங்கள் அல்லது பேசுங்கள்...",
    dailyHealthTips: "தினசரி சுகாதார குறிப்புகள்",
    symptomsChecker: "அறிகுறி சரிபார்ப்பு",
    localDiseaseRadar: "நோய் ரேடார்",
    location: "இடம்",
    moreOptions: "மேலும்",
    
    completeProfile: "உங்கள் சுயவிவரத்தை நிறைவு செய்யுங்கள்",
    fullName: "முழு பெயர்",
    address: "முகவரி",
    emailAddress: "மின்னஞ்சல் முகவரி",
    cancel: "ரத்து செய்",
    signUp: "பதிவு செய்",
    
    settings: "அமைப்புகள்",
    language: "மொழி",
    voiceSettings: "குரல் அமைப்புகள்",
    privacy: "தனியுரிமை",
    about: "பற்றி",
    selectLanguage: "மொழி தேர்ந்தெடுக்கவும்",
    currentSettings: "தற்போதைய அமைப்புகள்",
    voiceAssistant: "குரல் உதவியாளர்",
    enabled: "இயக்கப்பட்டது",
    
    back: "திரும்பு",
    next: "அடுத்து",
    save: "சேமி",
    close: "மூடு",
    
    aiAssistant: "AI உதவியாளர்",
    hello: "வணக்கம்! நான் உங்கள் சுகாதார உதவியாளர்.",
    howCanIHelp: "இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?",
    typeMessage: "உங்கள் செய்தியை தட்டச்சு செய்யுங்கள்...",
    
    searchingFor: "தேடுகிறது",
    hereAreResults: "இதோ முடிவுகள்:",
    noResultsFound: "முடிவுகள் எதுவும் கிடைக்கவில்லை"
  },
  
  malayalam: {
    title: "വെല്ലോറ ഹെൽത്ത് ചാറ്റ്ബോട്ട്",
    searchPlaceholder: "ആരോഗ്യ സേവനങ്ങൾ തിരയുക അല്ലെങ്കിൽ സംസാരിക്കുക...",
    dailyHealthTips: "ദൈനംദിന ആരോഗ്യ നുറുങ്ങുകൾ",
    symptomsChecker: "ലക്ഷണ പരിശോധക",
    localDiseaseRadar: "രോഗ റേഡാർ",
    location: "സ്ഥാനം",
    moreOptions: "കൂടുതൽ",
    
    completeProfile: "നിങ്ങളുടെ പ്രൊഫൈൽ പൂർത്തിയാക്കുക",
    fullName: "മുഴുവൻ പേര്",
    address: "വിലാസം",
    emailAddress: "ഇമെയിൽ വ���ലാസം",
    cancel: "റദ്ദാക്കുക",
    signUp: "സൈൻ അപ്പ്",
    
    settings: "ക്രമീകരണങ്ങൾ",
    language: "ഭാഷ",
    voiceSettings: "വോയ്സ് ക്രമീകരണങ്ങൾ",
    privacy: "സ്വകാര്യത",
    about: "കുറിച്ച്",
    selectLanguage: "ഭാഷ തിരഞ്ഞെടുക്കുക",
    currentSettings: "നിലവിലെ ക്രമീകരണങ്ങൾ",
    voiceAssistant: "വോയ്സ് അസിസ്റ്റന്റ്",
    enabled: "പ്രവർത്തനക്ഷമമാക്കി",
    
    back: "തിരികെ",
    next: "അടുത്തത്",
    save: "സേവ്",
    close: "അടയ്ക്കുക",
    
    aiAssistant: "AI അസിസ്റ്റന്റ്",
    hello: "ഹലോ! ഞാൻ നിങ്ങളുടെ ആരോഗ്യ സഹായകനാണ്.",
    howCanIHelp: "ഇന്ന് ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കാം?",
    typeMessage: "നിങ്ങളുടെ സന്ദേശം ടൈപ്പ് ചെയ്യുക...",
    
    searchingFor: "തിരയുന്നു",
    hereAreResults: "ഇവിടെ ഫലങ്ങൾ:",
    noResultsFound: "ഫലങ്ങളൊന്നും കണ്ടെത്തിയില്ല"
  },
  
  kannada: {
    title: "ವೆಲ್ಲೋರ ಹೆಲ್ತ್ ಚಾಟ್‌ಬಾಟ್",
    searchPlaceholder: "ಆರೋಗ್ಯ ಸೇವೆಗಳನ್ನು ಹುಡುಕಿ ಅಥವಾ ಮಾತನಾಡಿ...",
    dailyHealthTips: "ದೈನಂದಿನ ಆರೋಗ್ಯ ಸಲಹೆಗಳು",
    symptomsChecker: "ಲಕ್ಷಣ ಪರಿಶೀಲಕ",
    localDiseaseRadar: "ರೋಗ ರೇಡಾರ್",
    location: "ಸ್ಥಳ",
    moreOptions: "ಹೆಚ್ಚಿನ",
    
    completeProfile: "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿ",
    fullName: "ಪೂರ್ಣ ಹೆಸರು",
    address: "ವಿಳಾಸ",
    emailAddress: "ಇಮೇಲ್ ವಿಳಾಸ",
    cancel: "ರದ್ದುಗೊಳಿಸಿ",
    signUp: "ಸೈನ್ ಅಪ್",
    
    settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    language: "ಭಾಷೆ",
    voiceSettings: "ಧ್ವನಿ ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    privacy: "ಗೌಪ್ಯತೆ",
    about: "ಬಗ್ಗೆ",
    selectLanguage: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
    currentSettings: "ಪ್ರಸ್ತುತ ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    voiceAssistant: "ಧ್ವನಿ ಸಹಾಯಕ",
    enabled: "ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ",
    
    back: "ಹಿಂದೆ",
    next: "ಮುಂದೆ",
    save: "ಉಳಿಸಿ",
    close: "ಮುಚ್ಚಿ",
    
    aiAssistant: "AI ಸಹಾಯಕ",
    hello: "ಹಲೋ! ನಾನು ನಿಮ್ಮ ಆರೋಗ್ಯ ಸಹಾಯಕ.",
    howCanIHelp: "ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
    typeMessage: "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಟೈಪ್ ಮಾಡಿ...",
    
    searchingFor: "ಹುಡುಕುತ್ತಿದೆ",
    hereAreResults: "ಇಲ್ಲಿ ಫಲಿತಾಂಶಗಳು:",
    noResultsFound: "ಯಾವುದೇ ಫಲಿತಾಂಶಗಳು ಕಂಡುಬಂದಿಲ್ಲ"
  },
  
  hindi: {
    title: "वेल्लोरा हेल्थ चैटबॉट",
    searchPlaceholder: "स्वास्थ्य सेवाओं की खोज करें या बोलें...",
    dailyHealthTips: "दैनिक स्वास्थ्य सुझाव",
    symptomsChecker: "लक्षण जांचकर्ता",
    localDiseaseRadar: "रोग रडार",
    location: "स्थान",
    moreOptions: "और",
    
    completeProfile: "अपना प्रोफ़ाइल पूरा करें",
    fullName: "पूरा नाम",
    address: "पता",
    emailAddress: "ईमेल पता",
    cancel: "रद्द करें",
    signUp: "साइन अप",
    
    settings: "सेटिंग्स",
    language: "भाषा",
    voiceSettings: "वॉयस सेटिंग्स",
    privacy: "गोपनीयता",
    about: "के बारे में",
    selectLanguage: "भाषा चुनें",
    currentSettings: "वर्तमान सेटिंग्स",
    voiceAssistant: "वॉयस असिस्टेंट",
    enabled: "सक्षम",
    
    back: "वापस",
    next: "अगला",
    save: "सेव",
    close: "बंद करें",
    
    aiAssistant: "AI असिस्टेंट",
    hello: "नमस्ते! मैं आपका स्वास्थ्य सहायक हूं।",
    howCanIHelp: "आज मैं आपकी कैसे मदद कर सकता हूं?",
    typeMessage: "अपना संदेश टाइप करें...",
    
    searchingFor: "खोज रहा है",
    hereAreResults: "यहाँ परिणाम हैं:",
    noResultsFound: "कोई परिणाम नहीं मिले"
  }
};