import { useState, useEffect } from "react";
import { Search, X, ExternalLink, Clock, MapPin, Phone } from "lucide-react";
import { translations } from "./translations";

interface SearchResultsProps {
  query: string;
  language: string;
  onClose: () => void;
}

interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'tip' | 'service' | 'doctor' | 'hospital' | 'pharmacy';
  location?: string;
  phone?: string;
  rating?: number;
  icon: string;
}

const SearchResults = ({ query, language, onClose }: SearchResultsProps) => {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const t = translations[language] || translations.english;

  useEffect(() => {
    if (query.trim()) {
      setIsLoading(true);
      // Simulate search delay
      setTimeout(() => {
        const searchResults = getSearchResults(query.toLowerCase());
        setResults(searchResults);
        setIsLoading(false);
      }, 1500);
    }
  }, [query]);

  const getSearchResults = (query: string): SearchResult[] => {
    // Health Dictionary with comprehensive information
    const healthDictionary: SearchResult[] = [
      // Medical Terms & Conditions (A-Z)
      {
        id: 'hypertension',
        title: 'Hypertension (High Blood Pressure)',
        description: 'A condition where blood pressure in arteries is persistently elevated. Normal: <120/80, Pre-hypertension: 120-139/80-89, Stage 1: 140-159/90-99, Stage 2: ≥160/≥100. Causes: genetics, diet, lifestyle. Prevention: exercise, low sodium diet, stress management.',
        type: 'tip',
        icon: '❤️'
      },
      {
        id: 'diabetes',
        title: 'Diabetes Mellitus',
        description: 'A group of metabolic disorders characterized by high blood sugar. Type 1: immune system destroys insulin-producing cells. Type 2: body resists insulin or doesn\'t produce enough. Symptoms: frequent urination, excessive thirst, fatigue, blurred vision.',
        type: 'tip',
        icon: '🩸'
      },
      {
        id: 'asthma',
        title: 'Asthma',
        description: 'A respiratory condition where airways narrow, swell, and produce extra mucus. Symptoms: shortness of breath, wheezing, cough, chest tightness. Triggers: allergens, cold air, exercise, stress. Treatment: inhalers, avoiding triggers.',
        type: 'tip',
        icon: '🫁'
      },
      {
        id: 'migraine',
        title: 'Migraine Headache',
        description: 'A neurological condition causing severe headaches often with nausea, vomiting, light/sound sensitivity. Triggers: stress, hormones, certain foods, sleep changes. Treatment: rest, hydration, medication, avoiding triggers.',
        type: 'tip',
        icon: '🧠'
      },
      {
        id: 'cholesterol',
        title: 'Cholesterol',
        description: 'Waxy substance in blood. LDL (bad): <100 mg/dL optimal, HDL (good): >40 mg/dL men, >50 mg/dL women. Total: <200 mg/dL desirable. High levels increase heart disease risk. Manage with diet, exercise, medication if needed.',
        type: 'tip',
        icon: '💓'
      },
      {
        id: 'bmi',
        title: 'Body Mass Index (BMI)',
        description: 'Weight-to-height ratio. Formula: weight(kg) ÷ height(m)². Categories: Underweight <18.5, Normal 18.5-24.9, Overweight 25-29.9, Obese ≥30. Not perfect but useful screening tool for weight-related health risks.',
        type: 'tip',
        icon: '⚖️'
      },
      {
        id: 'depression',
        title: 'Depression',
        description: 'Mental health disorder causing persistent sadness, loss of interest, fatigue, concentration problems, sleep changes. Common and treatable. Symptoms last 2+ weeks. Treatment: therapy, medication, lifestyle changes, social support.',
        type: 'tip',
        icon: '🧠'
      },
      {
        id: 'anxiety',
        title: 'Anxiety Disorders',
        description: 'Excessive worry, fear, nervousness affecting daily life. Types: generalized anxiety, panic disorder, phobias, social anxiety. Symptoms: restlessness, rapid heartbeat, sweating, muscle tension. Treatment: therapy, medication, relaxation techniques.',
        type: 'tip',
        icon: '😰'
      },
      {
        id: 'anemia',
        title: 'Anemia',
        description: 'Condition with insufficient healthy red blood cells to carry oxygen. Symptoms: fatigue, weakness, pale skin, shortness of breath, cold hands/feet. Common causes: iron deficiency, chronic disease, vitamin deficiencies.',
        type: 'tip',
        icon: '🩸'
      },
      {
        id: 'osteoporosis',
        title: 'Osteoporosis',
        description: 'Bone disease where bones become weak and brittle. Risk factors: age, gender (women), hormones, diet, lifestyle. Prevention: calcium, vitamin D, exercise, avoiding smoking/excess alcohol. Silent disease until fractures occur.',
        type: 'tip',
        icon: '🦴'
      },
      
      // Vitamins & Nutrients
      {
        id: 'vitamin-d',
        title: 'Vitamin D',
        description: 'Essential for bone health, immune function. Sources: sunlight (15-20 min daily), fatty fish, fortified foods. Deficiency common in winter, elderly, dark skin in northern climates. RDA: 600-800 IU adults.',
        type: 'tip',
        icon: '☀️'
      },
      {
        id: 'vitamin-b12',
        title: 'Vitamin B12',
        description: 'Critical for nerve function, red blood cell formation, DNA synthesis. Found in animal products. Vegetarians/vegans at risk. Deficiency: fatigue, weakness, nerve problems, memory issues. RDA: 2.4 mcg adults.',
        type: 'tip',
        icon: '💊'
      },
      {
        id: 'iron',
        title: 'Iron',
        description: 'Essential mineral for oxygen transport, energy production. Sources: red meat, poultry, fish, beans, spinach. Iron deficiency common in women, children, vegetarians. Symptoms: fatigue, weakness, pale skin, brittle nails.',
        type: 'tip',
        icon: '🔗'
      },
      {
        id: 'calcium',
        title: 'Calcium',
        description: 'Vital for bone and teeth health, muscle function, nerve signaling. Sources: dairy, leafy greens, fortified foods. RDA: 1000-1200mg adults. Best absorbed with vitamin D and magnesium.',
        type: 'tip',
        icon: '🥛'
      },
      {
        id: 'omega-3',
        title: 'Omega-3 Fatty Acids',
        description: 'Essential fats supporting heart health, brain function, reducing inflammation. Sources: fatty fish (salmon, sardines), walnuts, flaxseeds, chia seeds. EPA/DHA most beneficial forms.',
        type: 'tip',
        icon: '🐟'
      },
      
      // Medical Procedures & Tests
      {
        id: 'ecg',
        title: 'Electrocardiogram (ECG/EKG)',
        description: 'Test recording heart\'s electrical activity. Detects heart rhythm abnormalities, heart attacks, heart damage. Quick, painless procedure with electrodes on chest, arms, legs. Results show heart rate, rhythm patterns.',
        type: 'service',
        icon: '📈'
      },
      {
        id: 'mri',
        title: 'Magnetic Resonance Imaging (MRI)',
        description: 'Imaging test using magnetic fields and radio waves to create detailed body images. No radiation. Excellent for soft tissues, brain, spinal cord. May require contrast dye. Loud noises during scan.',
        type: 'service',
        icon: '🔍'
      },
      {
        id: 'ct-scan',
        title: 'CT Scan (Computed Tomography)',
        description: 'X-ray imaging creating cross-sectional body images. Fast, detailed views of bones, organs, blood vessels. Uses radiation. May require contrast material. Useful for emergencies, detecting tumors, internal injuries.',
        type: 'service',
        icon: '📷'
      },
      {
        id: 'blood-test',
        title: 'Complete Blood Count (CBC)',
        description: 'Common blood test measuring various blood components: red/white blood cells, platelets, hemoglobin, hematocrit. Screens for anemia, infections, leukemia, immune system disorders.',
        type: 'service',
        icon: '🩸'
      },
      {
        id: 'colonoscopy',
        title: 'Colonoscopy',
        description: 'Procedure examining colon/rectum interior using flexible tube with camera. Screens for colorectal cancer, removes polyps. Recommended starting age 45-50. Requires bowel preparation. Sedation typically used.',
        type: 'service',
        icon: '🔬'
      },
      
      // Medications & Treatments
      {
        id: 'antibiotics',
        title: 'Antibiotics',
        description: 'Medicines fighting bacterial infections. Don\'t work against viruses. Important: take full course as prescribed, don\'t share, don\'t save leftover pills. Overuse leads to antibiotic resistance.',
        type: 'tip',
        icon: '💊'
      },
      {
        id: 'vaccines',
        title: 'Vaccines/Immunizations',
        description: 'Preparations stimulating immune system to develop immunity to diseases. Safe, effective disease prevention. Common: flu, COVID-19, MMR, polio, hepatitis. Follow recommended schedules for children and adults.',
        type: 'service',
        icon: '💉'
      },
      {
        id: 'physical-therapy',
        title: 'Physical Therapy',
        description: 'Treatment using exercises, stretches, manual techniques to restore movement and function. Treats injuries, chronic conditions, post-surgery recovery. Improves strength, flexibility, balance, pain management.',
        type: 'service',
        icon: '🏃‍♂️'
      },
      
      // Health Metrics & Vital Signs
      {
        id: 'heart-rate',
        title: 'Heart Rate/Pulse',
        description: 'Number of heartbeats per minute. Resting: 60-100 bpm normal, athletes may be lower. Factors affecting: fitness, age, emotions, medications, caffeine. Measure at wrist or neck.',
        type: 'tip',
        icon: '💓'
      },
      {
        id: 'blood-pressure',
        title: 'Blood Pressure',
        description: 'Force of blood against artery walls. Measured as systolic/diastolic (top/bottom numbers). Normal: <120/80, High: ≥130/80. Check regularly, especially if family history or risk factors.',
        type: 'tip',
        icon: '🩺'
      },
      {
        id: 'temperature',
        title: 'Body Temperature',
        description: 'Normal: 97-99°F (36.1-37.2°C) orally. Fever: ≥100.4°F (38°C). Low-grade: 100.4-102°F, High: >103°F requires medical attention. Methods: oral, rectal, ear, forehead, armpit.',
        type: 'tip',
        icon: '🌡️'
      },
      
      // Health & Wellness Tips
      {
        id: 'hydration',
        title: 'Proper Hydration',
        description: 'Adults need 8-10 glasses (64-80 oz) water daily. More during exercise, hot weather, illness. Signs of good hydration: pale yellow urine, moist mouth, elastic skin. Dehydration: dark urine, fatigue, dizziness.',
        type: 'tip',
        icon: '💧'
      },
      {
        id: 'sleep-hygiene',
        title: 'Sleep Hygiene',
        description: 'Practices promoting good sleep: consistent bedtime/wake time, cool dark room, avoid screens before bed, limit caffeine, regular exercise (not before bed), relaxing bedtime routine.',
        type: 'tip',
        icon: '😴'
      },
      {
        id: 'nutrition-basics',
        title: 'Balanced Nutrition',
        description: 'Healthy eating: 50% plate vegetables/fruits, 25% lean protein, 25% whole grains. Limit processed foods, added sugars, excess sodium. Eat variety of colors, practice portion control.',
        type: 'tip',
        icon: '🥗'
      },
      {
        id: 'exercise-guidelines',
        title: 'Exercise Guidelines',
        description: 'Adults: 150 min moderate aerobic activity or 75 min vigorous weekly, plus 2+ days strength training. Start slowly, progress gradually. Include flexibility and balance exercises.',
        type: 'tip',
        icon: '🏋️‍♂️'
      },
      {
        id: 'stress-management',
        title: 'Stress Management',
        description: 'Healthy coping strategies: deep breathing, meditation, regular exercise, adequate sleep, social support, time management, hobbies, professional help when needed.',
        type: 'tip',
        icon: '🧘‍♀️'
      }
    ];

    // Filter results based on query - more comprehensive matching
    return healthDictionary.filter(result => 
      result.title.toLowerCase().includes(query) ||
      result.description.toLowerCase().includes(query) ||
      result.id.toLowerCase().includes(query) ||
      // Additional keyword matching for better search
      (query.includes('heart') && (result.id.includes('heart') || result.title.toLowerCase().includes('cardio') || result.id.includes('blood-pressure'))) ||
      (query.includes('blood') && (result.id.includes('blood') || result.id.includes('anemia') || result.id.includes('pressure'))) ||
      (query.includes('pain') && (result.id.includes('migraine') || result.title.toLowerCase().includes('pain'))) ||
      (query.includes('diet') && (result.id.includes('nutrition') || result.id.includes('vitamin') || result.id.includes('calcium'))) ||
      (query.includes('weight') && (result.id.includes('bmi') || result.id.includes('nutrition'))) ||
      (query.includes('mental') && (result.id.includes('depression') || result.id.includes('anxiety') || result.id.includes('stress')))
    ).slice(0, 12); // Increased to show more results
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'tip': return 'bg-blue-100 text-blue-800';
      case 'service': return 'bg-green-100 text-green-800';
      case 'doctor': return 'bg-purple-100 text-purple-800';
      case 'hospital': return 'bg-red-100 text-red-800';
      case 'pharmacy': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}>
        ★
      </span>
    ));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl h-full max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center">
            <Search className="mr-3 text-blue-600" size={24} />
            <div>
              <h2 className="text-xl font-medium text-gray-800">
                {t.searchingFor}: "{query}"
              </h2>
              <p className="text-gray-600">{results.length} results found</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Searching for the best results...</p>
            </div>
          </div>
        )}

        {/* Results */}
        {!isLoading && (
          <div className="flex-1 overflow-y-auto p-6">
            {results.length === 0 ? (
              <div className="text-center py-12">
                <Search className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-medium text-gray-800 mb-2">{t.noResultsFound}</h3>
                <p className="text-gray-600">Try searching with different keywords</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.map((result) => (
                  <div
                    key={result.id}
                    className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">{result.icon}</span>
                        <div>
                          <h3 className="font-medium text-gray-800 mb-1">{result.title}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(result.type)}`}>
                            {result.type.charAt(0).toUpperCase() + result.type.slice(1)}
                          </span>
                        </div>
                      </div>
                      <ExternalLink className="text-gray-400" size={16} />
                    </div>
                    
                    <p className="text-gray-600 mb-4">{result.description}</p>
                    
                    {result.location && (
                      <div className="flex items-center text-gray-500 mb-2">
                        <MapPin size={14} className="mr-2" />
                        <span className="text-sm">{result.location}</span>
                      </div>
                    )}
                    
                    {result.phone && (
                      <div className="flex items-center text-gray-500 mb-2">
                        <Phone size={14} className="mr-2" />
                        <span className="text-sm">{result.phone}</span>
                      </div>
                    )}
                    
                    {result.rating && (
                      <div className="flex items-center">
                        <div className="flex mr-2">
                          {renderStars(result.rating)}
                        </div>
                        <span className="text-sm text-gray-600">{result.rating}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;