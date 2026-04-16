import { useState } from "react";
import { ArrowLeft, Activity, MapPin, Search, AlertCircle, Pill } from "lucide-react";

interface SymptomsCheckerScreenProps {
  onBack: () => void;
}

interface PainType {
  id: string;
  name: string;
  icon: string;
  description: string;
}

interface BodyPart {
  id: string;
  name: string;
  region: string;
}

const SymptomsCheckerScreen = ({ onBack }: SymptomsCheckerScreenProps) => {
  const [step, setStep] = useState<'pain-type' | 'body-location' | 'results'>('pain-type');
  const [selectedPainType, setSelectedPainType] = useState<string>('');
  const [selectedBodyPart, setSelectedBodyPart] = useState<string>('');

  const painTypes: PainType[] = [
    {
      id: "sharp",
      name: "Sharp Pain",
      icon: "⚡",
      description: "Sudden, intense, stabbing pain"
    },
    {
      id: "dull",
      name: "Dull Ache",
      icon: "🔄",
      description: "Continuous, mild to moderate pain"
    },
    {
      id: "throbbing",
      name: "Throbbing Pain",
      icon: "💓",
      description: "Pulsating, rhythmic pain"
    },
    {
      id: "burning",
      name: "Burning Sensation",
      icon: "🔥",
      description: "Hot, stinging, burning feeling"
    },
    {
      id: "cramping",
      name: "Cramping",
      icon: "🌀",
      description: "Squeezing, tight, spastic pain"
    },
    {
      id: "stiffness",
      name: "Stiffness",
      icon: "🔒",
      description: "Difficulty moving, rigid feeling"
    }
  ];

  const bodyParts: BodyPart[] = [
    // Head & Neck
    { id: "head", name: "Head", region: "Head & Neck" },
    { id: "forehead", name: "Forehead", region: "Head & Neck" },
    { id: "temples", name: "Temples", region: "Head & Neck" },
    { id: "neck", name: "Neck", region: "Head & Neck" },
    { id: "throat", name: "Throat", region: "Head & Neck" },
    
    // Upper Body
    { id: "chest", name: "Chest", region: "Upper Body" },
    { id: "shoulder-left", name: "Left Shoulder", region: "Upper Body" },
    { id: "shoulder-right", name: "Right Shoulder", region: "Upper Body" },
    { id: "arm-left", name: "Left Arm", region: "Upper Body" },
    { id: "arm-right", name: "Right Arm", region: "Upper Body" },
    { id: "elbow-left", name: "Left Elbow", region: "Upper Body" },
    { id: "elbow-right", name: "Right Elbow", region: "Upper Body" },
    { id: "wrist-left", name: "Left Wrist", region: "Upper Body" },
    { id: "wrist-right", name: "Right Wrist", region: "Upper Body" },
    
    // Torso
    { id: "upper-back", name: "Upper Back", region: "Torso" },
    { id: "lower-back", name: "Lower Back", region: "Torso" },
    { id: "abdomen", name: "Abdomen", region: "Torso" },
    { id: "stomach", name: "Stomach", region: "Torso" },
    { id: "ribs", name: "Ribs", region: "Torso" },
    
    // Lower Body
    { id: "hip-left", name: "Left Hip", region: "Lower Body" },
    { id: "hip-right", name: "Right Hip", region: "Lower Body" },
    { id: "thigh-left", name: "Left Thigh", region: "Lower Body" },
    { id: "thigh-right", name: "Right Thigh", region: "Lower Body" },
    { id: "knee-left", name: "Left Knee", region: "Lower Body" },
    { id: "knee-right", name: "Right Knee", region: "Lower Body" },
    { id: "calf-left", name: "Left Calf", region: "Lower Body" },
    { id: "calf-right", name: "Right Calf", region: "Lower Body" },
    { id: "ankle-left", name: "Left Ankle", region: "Lower Body" },
    { id: "ankle-right", name: "Right Ankle", region: "Lower Body" },
    { id: "foot-left", name: "Left Foot", region: "Lower Body" },
    { id: "foot-right", name: "Right Foot", region: "Lower Body" }
  ];

  const handlePainTypeSelect = (painTypeId: string) => {
    setSelectedPainType(painTypeId);
    setStep('body-location');
  };

  const handleBodyPartSelect = (bodyPartId: string) => {
    setSelectedBodyPart(bodyPartId);
    setStep('results');
  };

  const getResults = () => {
    const painType = painTypes.find(p => p.id === selectedPainType);
    const bodyPart = bodyParts.find(b => b.id === selectedBodyPart);
    
    // Mock analysis based on pain type and location
    const analysisResults = {
      possibleCauses: [],
      recommendations: [],
      urgency: 'low'
    };

    // Generate results based on combination
    if (selectedPainType === 'sharp' && selectedBodyPart.includes('chest')) {
      analysisResults.possibleCauses = ['Muscle strain', 'Costochondritis', 'Heart-related issues'];
      analysisResults.recommendations = ['Rest', 'Apply ice', 'Seek immediate medical attention if severe'];
      analysisResults.urgency = 'high';
    } else if (selectedPainType === 'dull' && selectedBodyPart.includes('head')) {
      analysisResults.possibleCauses = ['Tension headache', 'Dehydration', 'Eye strain'];
      analysisResults.recommendations = ['Rest in dark room', 'Stay hydrated', 'Take breaks from screens'];
      analysisResults.urgency = 'low';
    } else if (selectedBodyPart.includes('back')) {
      analysisResults.possibleCauses = ['Muscle strain', 'Poor posture', 'Herniated disc'];
      analysisResults.recommendations = ['Apply heat/cold', 'Gentle stretching', 'Improve posture'];
      analysisResults.urgency = 'medium';
    } else {
      analysisResults.possibleCauses = ['Muscle strain', 'Overuse injury', 'Inflammation'];
      analysisResults.recommendations = ['Rest the area', 'Apply ice if swollen', 'Gentle movement'];
      analysisResults.urgency = 'low';
    }

    return { painType, bodyPart, analysis: analysisResults };
  };

  const groupedBodyParts = bodyParts.reduce((groups, part) => {
    if (!groups[part.region]) {
      groups[part.region] = [];
    }
    groups[part.region].push(part);
    return groups;
  }, {} as Record<string, BodyPart[]>);

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-orange-600 bg-orange-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (step === 'results') {
    const results = getResults();
    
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
              onClick={() => setStep('pain-type')}
              className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 shadow-lg"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl text-black font-bold">Analysis Results</h1>
            <div className="w-12"></div>
          </header>

          <div className="flex-1 px-6 py-4 space-y-6">
            {/* Summary */}
            <div className="bg-white/90 rounded-lg p-6 shadow-lg border border-violet-300">
              <h2 className="text-xl font-medium text-black mb-4">Your Symptoms</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-violet-50 rounded-lg">
                  <h3 className="font-medium text-black mb-1">Pain Type</h3>
                  <div className="flex items-center">
                    <span className="text-2xl mr-2">{results.painType?.icon}</span>
                    <span className="text-violet-600">{results.painType?.name}</span>
                  </div>
                </div>
                <div className="p-4 bg-violet-50 rounded-lg">
                  <h3 className="font-medium text-black mb-1">Location</h3>
                  <div className="flex items-center">
                    <MapPin className="mr-2 text-violet-600" size={16} />
                    <span className="text-violet-600">{results.bodyPart?.name}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Urgency Level */}
            <div className="bg-white/90 rounded-lg p-6 shadow-lg border border-violet-300">
              <h3 className="text-lg font-medium text-black mb-3">Urgency Level</h3>
              <div className={`inline-block px-4 py-2 rounded-full font-medium ${getUrgencyColor(results.analysis.urgency)}`}>
                {results.analysis.urgency.charAt(0).toUpperCase() + results.analysis.urgency.slice(1)} Priority
              </div>
            </div>

            {/* Possible Causes */}
            <div className="bg-white/90 rounded-lg p-6 shadow-lg border border-violet-300">
              <h3 className="text-lg font-medium text-black mb-4 flex items-center">
                <Search className="mr-2 text-violet-600" size={20} />
                Possible Causes
              </h3>
              <div className="space-y-3">
                {results.analysis.possibleCauses.map((cause, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-violet-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-black">{cause}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-white/90 rounded-lg p-6 shadow-lg border border-violet-300">
              <h3 className="text-lg font-medium text-black mb-4 flex items-center">
                <Activity className="mr-2 text-violet-600" size={20} />
                Recommendations
              </h3>
              <div className="space-y-3">
                {results.analysis.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-violet-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-black">{rec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Medical Disclaimer */}
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
              <div className="flex items-start">
                <AlertCircle className="text-orange-600 mr-3 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <h3 className="font-medium text-orange-800 mb-2">Medical Disclaimer</h3>
                  <p className="text-orange-700">
                    This is not a medical diagnosis. If symptoms persist or worsen, please consult a healthcare professional immediately.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                onClick={() => {
                  setStep('pain-type');
                  setSelectedPainType('');
                  setSelectedBodyPart('');
                }}
                className="bg-gradient-to-r from-violet-500 to-purple-600 text-white py-3 rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Start New Assessment
              </button>
              <button className="border border-violet-500 text-violet-600 py-3 rounded-lg hover:bg-violet-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Find Nearby Doctor
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
            onClick={step === 'pain-type' ? onBack : () => setStep('pain-type')}
            className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 shadow-lg"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl text-black font-bold">
            {step === 'pain-type' ? 'Type of Pain' : 'Body Location'}
          </h1>
          <div className="w-12"></div>
        </header>

        <div className="flex-1 px-6 py-4">
          {step === 'pain-type' ? (
            <>
              {/* Pain Type Selection */}
              <div className="bg-white/90 rounded-lg p-6 mb-6 shadow-lg border border-violet-300">
                <h2 className="text-lg font-medium text-black mb-4">
                  What type of pain are you experiencing?
                </h2>
                <p className="text-black mb-4">
                  Select the description that best matches your pain sensation.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {painTypes.map((painType) => (
                  <div
                    key={painType.id}
                    onClick={() => handlePainTypeSelect(painType.id)}
                    className="bg-white/90 rounded-lg p-6 shadow-lg cursor-pointer hover:shadow-xl transition-all transform hover:scale-105 border border-violet-300"
                  >
                    <div className="text-center">
                      <div className="text-4xl mb-3">{painType.icon}</div>
                      <h3 className="text-lg font-medium text-black mb-2">
                        {painType.name}
                      </h3>
                      <p className="text-black text-sm">
                        {painType.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              {/* Body Location Selection */}
              <div className="bg-white/90 rounded-lg p-6 mb-6 shadow-lg border border-violet-300">
                <h2 className="text-lg font-medium text-black mb-4">
                  Where exactly do you feel the pain?
                </h2>
                <p className="text-black mb-4">
                  Select the specific body part where you're experiencing {painTypes.find(p => p.id === selectedPainType)?.name.toLowerCase()}.
                </p>
              </div>

              <div className="space-y-6">
                {Object.entries(groupedBodyParts).map(([region, parts]) => (
                  <div key={region} className="bg-white/90 rounded-lg p-6 shadow-lg border border-violet-300">
                    <h3 className="text-lg font-medium text-black mb-4">{region}</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {parts.map((bodyPart) => (
                        <button
                          key={bodyPart.id}
                          onClick={() => handleBodyPartSelect(bodyPart.id)}
                          className="p-3 border border-violet-200 rounded-lg hover:bg-violet-50 hover:border-violet-300 transition-colors text-center text-black"
                        >
                          {bodyPart.name}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SymptomsCheckerScreen;