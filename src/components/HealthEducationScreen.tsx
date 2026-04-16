import { useState } from "react";
import { ArrowLeft, Heart, Brain, Shield, Activity, Users, BookOpen, AlertTriangle, TrendingUp, Pill } from "lucide-react";

interface EducationTopic {
  id: string;
  title: string;
  icon: any;
  color: string;
  description: string;
  content: {
    overview: string;
    keyPoints: string[];
    preventionTips: string[];
    whenToSeeDoctor: string[];
  };
}

interface HealthEducationScreenProps {
  onBack: () => void;
}

const HealthEducationScreen = ({ onBack }: HealthEducationScreenProps) => {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const educationTopics: EducationTopic[] = [
    {
      id: 'heart-disease',
      title: 'Heart Disease',
      icon: Heart,
      color: 'red',
      description: 'Understanding cardiovascular health and prevention',
      content: {
        overview: 'Heart disease refers to several types of heart conditions, with coronary artery disease being the most common. It occurs when blood flow to the heart is reduced due to narrowed or blocked arteries.',
        keyPoints: [
          'Leading cause of death globally',
          'Often preventable through lifestyle changes',
          'Risk increases with age, especially after 45 for men and 55 for women',
          'Family history plays a significant role',
          'Can be managed effectively with proper treatment'
        ],
        preventionTips: [
          'Maintain a healthy diet low in saturated fats',
          'Exercise regularly (at least 150 minutes per week)',
          'Avoid smoking and limit alcohol consumption',
          'Manage stress through relaxation techniques',
          'Monitor blood pressure and cholesterol levels',
          'Maintain a healthy weight',
          'Get adequate sleep (7-9 hours per night)'
        ],
        whenToSeeDoctor: [
          'Chest pain or pressure',
          'Shortness of breath',
          'Pain in arms, neck, jaw, or back',
          'Irregular heartbeat or palpitations',
          'Swelling in legs, ankles, or feet',
          'Persistent fatigue or weakness'
        ]
      }
    },
    {
      id: 'diabetes',
      title: 'Diabetes Management',
      icon: TrendingUp,
      color: 'blue',
      description: 'Blood sugar control and diabetes prevention',
      content: {
        overview: 'Diabetes is a chronic condition where blood glucose levels are too high. Type 2 diabetes is the most common form and is largely preventable through lifestyle modifications.',
        keyPoints: [
          'Affects over 400 million people worldwide',
          'Type 2 diabetes is largely preventable',
          'Can lead to serious complications if uncontrolled',
          'Requires ongoing management and monitoring',
          'Early detection improves outcomes significantly'
        ],
        preventionTips: [
          'Maintain a healthy weight',
          'Follow a balanced diet with controlled portions',
          'Exercise regularly to improve insulin sensitivity',
          'Limit refined sugars and processed foods',
          'Monitor blood sugar levels if at risk',
          'Stay hydrated with water instead of sugary drinks',
          'Get regular health screenings'
        ],
        whenToSeeDoctor: [
          'Frequent urination, especially at night',
          'Increased thirst and hunger',
          'Unexplained weight loss',
          'Blurred vision',
          'Slow-healing wounds or infections',
          'Tingling in hands or feet'
        ]
      }
    },
    {
      id: 'mental-health',
      title: 'Mental Health',
      icon: Brain,
      color: 'purple',
      description: 'Understanding and maintaining psychological wellbeing',
      content: {
        overview: 'Mental health includes emotional, psychological, and social well-being. It affects how we think, feel, act, handle stress, relate to others, and make healthy choices.',
        keyPoints: [
          'Mental health is as important as physical health',
          'Common conditions include anxiety and depression',
          'Affects people of all ages and backgrounds',
          'Treatment is effective and recovery is possible',
          'Stigma prevents many from seeking help'
        ],
        preventionTips: [
          'Build strong social connections',
          'Practice stress management techniques',
          'Maintain regular exercise routine',
          'Get adequate sleep consistently',
          'Limit alcohol and avoid drugs',
          'Practice mindfulness and meditation',
          'Seek help when needed - it\'s a sign of strength'
        ],
        whenToSeeDoctor: [
          'Persistent sadness or anxiety',
          'Extreme mood changes',
          'Withdrawal from activities and people',
          'Significant changes in eating or sleeping',
          'Thoughts of self-harm or suicide',
          'Difficulty functioning in daily life'
        ]
      }
    },
    {
      id: 'cancer-prevention',
      title: 'Cancer Prevention',
      icon: Shield,
      color: 'green',
      description: 'Reducing cancer risk through lifestyle choices',
      content: {
        overview: 'Cancer prevention involves reducing risk factors and increasing protective factors. While not all cancers can be prevented, many can be avoided through healthy lifestyle choices.',
        keyPoints: [
          'About 40% of cancers are preventable',
          'Early detection significantly improves outcomes',
          'Lifestyle factors play a major role in prevention',
          'Regular screenings can catch cancer early',
          'Some cancers have genetic components'
        ],
        preventionTips: [
          'Don\'t use tobacco in any form',
          'Maintain a healthy weight',
          'Be physically active regularly',
          'Eat a diet rich in fruits and vegetables',
          'Limit alcohol consumption',
          'Protect skin from sun exposure',
          'Get recommended vaccinations (HPV, Hepatitis B)',
          'Follow screening guidelines for your age'
        ],
        whenToSeeDoctor: [
          'Unusual lumps or swelling',
          'Changes in bowel or bladder habits',
          'Persistent cough or hoarseness',
          'Unusual bleeding or discharge',
          'Changes in moles or skin lesions',
          'Persistent fatigue or weight loss'
        ]
      }
    },
    {
      id: 'infectious-diseases',
      title: 'Infectious Diseases',
      icon: AlertTriangle,
      color: 'orange',
      description: 'Prevention and management of infectious conditions',
      content: {
        overview: 'Infectious diseases are caused by bacteria, viruses, fungi, or parasites. Many can be prevented through vaccination, good hygiene, and healthy practices.',
        keyPoints: [
          'Can spread from person to person',
          'Many are preventable through vaccination',
          'Good hygiene is the first line of defense',
          'Some can become serious if untreated',
          'Antibiotic resistance is a growing concern'
        ],
        preventionTips: [
          'Wash hands frequently with soap and water',
          'Stay up to date with vaccinations',
          'Practice safe food handling and preparation',
          'Avoid close contact with sick people',
          'Cover coughs and sneezes',
          'Don\'t share personal items',
          'Practice safe behaviors',
          'Maintain a strong immune system'
        ],
        whenToSeeDoctor: [
          'High fever (over 103°F)',
          'Difficulty breathing',
          'Persistent vomiting or diarrhea',
          'Severe headache with neck stiffness',
          'Unusual rash or skin changes',
          'Symptoms that worsen or don\'t improve'
        ]
      }
    },
    {
      id: 'healthy-aging',
      title: 'Healthy Aging',
      icon: Users,
      color: 'teal',
      description: 'Maintaining health and vitality throughout life',
      content: {
        overview: 'Healthy aging involves maintaining physical, mental, and social well-being as we age. It\'s about adding life to years, not just years to life.',
        keyPoints: [
          'Aging is a natural process',
          'Many age-related changes are preventable',
          'Mental stimulation is as important as physical',
          'Social connections impact health significantly',
          'Regular health screenings become more important'
        ],
        preventionTips: [
          'Stay physically active with regular exercise',
          'Maintain social connections and relationships',
          'Keep the mind active with learning and challenges',
          'Eat a nutritious, balanced diet',
          'Get regular health check-ups and screenings',
          'Manage chronic conditions effectively',
          'Stay up to date with vaccinations',
          'Practice safety measures to prevent falls'
        ],
        whenToSeeDoctor: [
          'Sudden changes in memory or thinking',
          'Unexplained weight loss or gain',
          'Changes in vision or hearing',
          'Difficulty with balance or walking',
          'Persistent pain or discomfort',
          'Changes in mood or behavior'
        ]
      }
    },
    {
      id: 'exercise-fitness',
      title: 'Exercise & Fitness',
      icon: Activity,
      color: 'indigo',
      description: 'Physical activity for optimal health and wellbeing',
      content: {
        overview: 'Regular physical activity is one of the most important things you can do for your health. It benefits every system in your body and can prevent many chronic diseases.',
        keyPoints: [
          'Provides immediate and long-term health benefits',
          'Reduces risk of chronic diseases',
          'Improves mental health and mood',
          'Helps maintain healthy weight',
          'Strengthens bones and muscles'
        ],
        preventionTips: [
          'Aim for 150 minutes of moderate activity per week',
          'Include strength training at least 2 days per week',
          'Start slowly and gradually increase intensity',
          'Choose activities you enjoy',
          'Make it social - exercise with friends',
          'Include balance and flexibility exercises',
          'Listen to your body and rest when needed'
        ],
        whenToSeeDoctor: [
          'Chest pain during or after exercise',
          'Severe shortness of breath',
          'Dizziness or fainting',
          'Joint pain that doesn\'t improve',
          'Before starting if you have chronic conditions',
          'If you\'re over 40 and sedentary'
        ]
      }
    },
    {
      id: 'nutrition-education',
      title: 'Nutrition Education',
      icon: BookOpen,
      color: 'yellow',
      description: 'Understanding nutrition for optimal health',
      content: {
        overview: 'Good nutrition is fundamental to health and well-being. It provides the energy and nutrients your body needs to function properly and helps prevent chronic diseases.',
        keyPoints: [
          'Diet affects every aspect of health',
          'Balance and variety are key',
          'Whole foods are better than processed',
          'Portion control is important',
          'Hydration is essential'
        ],
        preventionTips: [
          'Eat a variety of colorful fruits and vegetables',
          'Choose whole grains over refined',
          'Include lean proteins in your diet',
          'Limit added sugars and sodium',
          'Stay hydrated with water',
          'Practice portion control',
          'Plan and prepare meals ahead',
          'Read nutrition labels'
        ],
        whenToSeeDoctor: [
          'Persistent digestive issues',
          'Unexplained weight changes',
          'Food allergies or intolerances',
          'Eating disorders',
          'Chronic conditions affecting nutrition',
          'Need for specialized dietary guidance'
        ]
      }
    }
  ];

  const selectedEducation = educationTopics.find(topic => topic.id === selectedTopic);

  if (selectedTopic && selectedEducation) {
    const IconComponent = selectedEducation.icon;
    return (
      <div className="min-h-screen flex flex-col relative bg-gradient-to-br from-violet-200 via-purple-200 to-violet-300 overflow-hidden">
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
          <header className="flex items-center justify-between p-6">
            <button
              onClick={() => setSelectedTopic(null)}
              className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 shadow-lg"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl text-black font-medium">{selectedEducation.title}</h1>
            <div className="w-12"></div>
          </header>

          <div className="flex-1 px-6 py-4 overflow-y-auto">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg mb-6">
                <div className={`bg-${selectedEducation.color}-100 p-4 rounded-full w-fit mx-auto mb-4`}>
                  <IconComponent className={`text-${selectedEducation.color}-600`} size={32} />
                </div>
                <p className="text-black text-center leading-relaxed">
                  {selectedEducation.content.overview}
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg mb-6">
                <h3 className="text-lg font-medium text-black mb-4">Key Points to Remember</h3>
                <ul className="space-y-3">
                  {selectedEducation.content.keyPoints.map((point, index) => (
                    <li key={index} className="flex items-start">
                      <div className={`w-2 h-2 bg-${selectedEducation.color}-500 rounded-full mt-2 mr-3 flex-shrink-0`}></div>
                      <span className="text-black">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg mb-6">
                <h3 className="text-lg font-medium text-black mb-4">Prevention & Management Tips</h3>
                <ul className="space-y-3">
                  {selectedEducation.content.preventionTips.map((tip, index) => (
                    <li key={index} className="flex items-start">
                      <div className={`w-2 h-2 bg-${selectedEducation.color}-500 rounded-full mt-2 mr-3 flex-shrink-0`}></div>
                      <span className="text-black">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <h3 className="text-lg font-medium text-black mb-4">When to See a Doctor</h3>
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <ul className="space-y-2">
                    {selectedEducation.content.whenToSeeDoctor.map((symptom, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-red-800">{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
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
        <header className="flex items-center justify-between p-6">
          <button
            onClick={onBack}
            className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 shadow-lg"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl text-black font-medium">Health Education</h1>
          <div className="w-12"></div>
        </header>

        <div className="flex-1 px-6 py-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl text-black mb-2">Health Education Center</h2>
              <p className="text-black">Comprehensive health information and disease prevention strategies</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {educationTopics.map((topic) => {
                const IconComponent = topic.icon;
                return (
                  <div
                    key={topic.id}
                    onClick={() => setSelectedTopic(topic.id)}
                    className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg cursor-pointer hover:shadow-xl transition-all transform hover:scale-105"
                  >
                    <div className={`bg-${topic.color}-100 p-4 rounded-full w-fit mx-auto mb-4`}>
                      <IconComponent className={`text-${topic.color}-600`} size={28} />
                    </div>
                    <h3 className="font-medium text-black text-center mb-3">
                      {topic.title}
                    </h3>
                    <p className="text-sm text-gray-600 text-center leading-relaxed">
                      {topic.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Quick Health Tips Section */}
            <div className="mt-12 bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
              <h3 className="text-xl font-medium text-black mb-6 text-center">Daily Health Tips</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-800 mb-2">Stay Hydrated</h4>
                  <p className="text-sm text-blue-700">Drink 8-10 glasses of water daily to maintain optimal body function.</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium text-green-800 mb-2">Exercise Regularly</h4>
                  <p className="text-sm text-green-700">Aim for 150 minutes of moderate activity per week for better health.</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-medium text-purple-800 mb-2">Eat Nutritiously</h4>
                  <p className="text-sm text-purple-700">Include 5-9 servings of fruits and vegetables in your daily diet.</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <h4 className="font-medium text-orange-800 mb-2">Get Quality Sleep</h4>
                  <p className="text-sm text-orange-700">Adults need 7-9 hours of sleep nightly for optimal health.</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                  <h4 className="font-medium text-red-800 mb-2">Manage Stress</h4>
                  <p className="text-sm text-red-700">Practice relaxation techniques to reduce stress and improve wellbeing.</p>
                </div>
                <div className="bg-teal-50 p-4 rounded-lg">
                  <h4 className="font-medium text-teal-800 mb-2">Regular Checkups</h4>
                  <p className="text-sm text-teal-700">Schedule preventive health screenings as recommended by your doctor.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthEducationScreen;