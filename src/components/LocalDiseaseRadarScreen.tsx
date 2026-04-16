import { useState } from "react";
import { ArrowLeft, MapPin, AlertTriangle, TrendingUp, Shield, Search, Pill } from "lucide-react";

interface LocalDiseaseRadarScreenProps {
  onBack: () => void;
}

interface DiseaseInfo {
  name: string;
  severity: 'low' | 'medium' | 'high';
  cases: number;
  trend: 'increasing' | 'stable' | 'decreasing';
  description: string;
  prevention: string[];
  symptoms: string[];
}

const LocalDiseaseRadarScreen = ({ onBack }: LocalDiseaseRadarScreenProps) => {
  const [selectedCity, setSelectedCity] = useState("");
  const [showDiseaseInfo, setShowDiseaseInfo] = useState(false);

  const cities = [
    "Chennai", "Mumbai", "Delhi", "Bangalore", "Hyderabad", 
    "Kolkata", "Pune", "Ahmedabad", "Kochi", "Coimbatore"
  ];

  const diseaseData: Record<string, DiseaseInfo[]> = {
    "Chennai": [
      {
        name: "Dengue Fever",
        severity: "high",
        cases: 234,
        trend: "increasing",
        description: "Mosquito-borne viral infection causing high fever and joint pain",
        prevention: [
          "Eliminate stagnant water around homes",
          "Use mosquito nets and repellents",
          "Wear long-sleeved clothing",
          "Keep surroundings clean"
        ],
        symptoms: ["High fever", "Severe headache", "Joint pain", "Skin rash", "Nausea"]
      },
      {
        name: "Typhoid",
        severity: "medium",
        cases: 89,
        trend: "stable", 
        description: "Bacterial infection spread through contaminated food and water",
        prevention: [
          "Drink only boiled or bottled water",
          "Eat freshly cooked hot food",
          "Avoid street food",
          "Maintain hand hygiene"
        ],
        symptoms: ["Prolonged fever", "Headache", "Weakness", "Stomach pain", "Loss of appetite"]
      },
      {
        name: "Chikungunya",
        severity: "medium",
        cases: 156,
        trend: "decreasing",
        description: "Viral disease transmitted by mosquitoes causing joint pain",
        prevention: [
          "Remove standing water",
          "Use mosquito control measures",
          "Wear protective clothing",
          "Use bed nets"
        ],
        symptoms: ["Sudden fever", "Severe joint pain", "Headache", "Muscle pain", "Rash"]
      }
    ],
    "Mumbai": [
      {
        name: "Malaria",
        severity: "high",
        cases: 312,
        trend: "increasing",
        description: "Mosquito-borne disease causing fever and chills",
        prevention: [
          "Use insecticide-treated nets",
          "Apply mosquito repellent",
          "Eliminate breeding sites",
          "Take prophylactic medication if advised"
        ],
        symptoms: ["High fever with chills", "Sweating", "Headache", "Nausea", "Fatigue"]
      },
      {
        name: "Gastroenteritis",
        severity: "medium",
        cases: 178,
        trend: "stable",
        description: "Stomach and intestinal infection causing diarrhea",
        prevention: [
          "Drink clean water",
          "Eat properly cooked food",
          "Wash hands frequently",
          "Avoid raw vegetables from street vendors"
        ],
        symptoms: ["Diarrhea", "Vomiting", "Stomach cramps", "Fever", "Dehydration"]
      }
    ],
    "Delhi": [
      {
        name: "Air Pollution Related Respiratory Issues",
        severity: "high",
        cases: 445,
        trend: "increasing",
        description: "Respiratory problems due to poor air quality",
        prevention: [
          "Use air purifiers indoors",
          "Wear N95 masks outdoors",
          "Avoid outdoor activities during high pollution",
          "Keep windows closed during smoggy days"
        ],
        symptoms: ["Persistent cough", "Breathing difficulty", "Throat irritation", "Eye irritation", "Fatigue"]
      },
      {
        name: "Seasonal Flu",
        severity: "medium",
        cases: 267,
        trend: "stable",
        description: "Viral infection affecting respiratory system",
        prevention: [
          "Get annual flu vaccination",
          "Wash hands regularly",
          "Avoid crowded places when possible",
          "Maintain good hygiene"
        ],
        symptoms: ["Fever", "Body ache", "Cough", "Sore throat", "Runny nose"]
      }
    ]
  };

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    setShowDiseaseInfo(true);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-orange-600 bg-orange-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="text-red-500" size={16} />;
      case 'decreasing': return <TrendingUp className="text-green-500 rotate-180" size={16} />;
      case 'stable': return <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative bg-gradient-to-br from-violet-200 via-purple-200 to-violet-300 overflow-hidden">
      {/* Light violet overlay for better readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-100/30 via-purple-100/20 to-violet-200/30"></div>
      
      {/* Medical Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-6 left-6" style={{ animation: 'medical-float 12s ease-in-out infinite' }}>
          <div className="w-5 h-5 text-violet-400 opacity-50">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M14 2h-4v5H5v4h5v9h4v-9h5V7h-5V2z"/>
            </svg>
          </div>
        </div>
        <div className="absolute bottom-16 left-12" style={{ animation: 'pill-dance 8s ease-in-out infinite' }}>
          <Pill className="text-violet-400 opacity-60" size={18} />
        </div>
        <div className="absolute bottom-8 right-8" style={{ animation: 'heartbeat-line 6s ease-in-out infinite' }}>
          <div className="w-8 h-4 text-violet-500 opacity-50">
            <svg viewBox="0 0 32 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M0 8h4l2-6 4 12 4-12 2 6h4"/>
            </svg>
          </div>
        </div>
        <div className="absolute top-1/4 right-1/4 animate-pulse">
          <div className="w-3 h-3 bg-violet-400 rounded-full opacity-50"></div>
        </div>
      </div>
      
      <style>{`
        @keyframes medical-float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(80px, 40px) scale(1.1); }
          50% { transform: translate(160px, 80px) scale(0.9); }
          75% { transform: translate(240px, 120px) scale(1.1); }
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
      `}</style>
      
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
          <h1 className="text-xl text-black font-bold">Disease Radar</h1>
          <div className="w-12"></div>
        </header>

        <div className="flex-1 px-6 py-4">
          {!showDiseaseInfo ? (
            <>
              {/* City Selection */}
              <div className="bg-white/90 rounded-lg p-6 mb-6 shadow-lg border border-violet-300">
                <h2 className="text-lg font-medium text-black mb-4 flex items-center">
                  <MapPin className="mr-2 text-violet-600" size={20} />
                  Select Your City
                </h2>
                
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-violet-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search for your city..."
                    className="w-full pl-10 pr-4 py-3 border border-violet-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 text-black bg-white"
                  />
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {cities.map((city) => (
                    <button
                      key={city}
                      onClick={() => handleCitySelect(city)}
                      className="p-3 border border-violet-200 rounded-lg hover:bg-violet-50 hover:border-violet-300 transition-colors text-center text-black"
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Information Card */}
              <div className="bg-white/90 rounded-lg p-6 shadow-lg border border-violet-300">
                <div className="text-center">
                  <AlertTriangle className="mx-auto mb-4 text-violet-500" size={48} />
                  <h3 className="text-lg font-medium text-black mb-2">Stay Informed</h3>
                  <p className="text-black">
                    Select your city to get real-time information about diseases spreading in your area and learn how to protect yourself.
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Selected City Header */}
              <div className="bg-white/90 rounded-lg p-6 mb-6 shadow-lg border border-violet-300">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-medium text-black">Disease Alert: {selectedCity}</h2>
                    <p className="text-black">Current health situation in your area</p>
                  </div>
                  <button
                    onClick={() => setShowDiseaseInfo(false)}
                    className="text-violet-600 hover:text-violet-700"
                  >
                    Change City
                  </button>
                </div>
              </div>

              {/* Disease Information */}
              <div className="space-y-6">
                {diseaseData[selectedCity]?.map((disease, index) => (
                  <div key={index} className="bg-white/90 rounded-lg p-6 shadow-lg border border-violet-300">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-medium text-black">{disease.name}</h3>
                        <p className="text-black mt-1">{disease.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-sm font-medium ${getSeverityColor(disease.severity)}`}>
                          {disease.severity.charAt(0).toUpperCase() + disease.severity.slice(1)}
                        </span>
                        {getTrendIcon(disease.trend)}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Prevention */}
                      <div>
                        <h4 className="font-medium text-black mb-3 flex items-center">
                          <Shield className="mr-2 text-violet-600" size={16} />
                          Prevention
                        </h4>
                        <ul className="space-y-2">
                          {disease.prevention.map((tip, tipIndex) => (
                            <li key={tipIndex} className="flex items-start">
                              <div className="w-2 h-2 bg-violet-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              <span className="text-black">{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Symptoms */}
                      <div>
                        <h4 className="font-medium text-black mb-3 flex items-center">
                          <AlertTriangle className="mr-2 text-orange-600" size={16} />
                          Symptoms to Watch
                        </h4>
                        <ul className="space-y-2">
                          {disease.symptoms.map((symptom, symptomIndex) => (
                            <li key={symptomIndex} className="flex items-start">
                              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              <span className="text-black">{symptom}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-4 p-3 bg-violet-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-black">Reported Cases (Last 30 days)</span>
                        <span className="font-medium text-black">{disease.cases} cases</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Emergency Contact */}
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 mt-6">
                <h3 className="text-lg font-medium text-red-800 mb-2">Emergency Contact</h3>
                <p className="text-red-700 mb-3">If you experience severe symptoms, contact:</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                    Call 108 (Emergency)
                  </button>
                  <button className="bg-white text-red-600 border border-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors">
                    Find Nearest Hospital
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LocalDiseaseRadarScreen;