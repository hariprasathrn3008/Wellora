import { ArrowLeft, CheckCircle, Clock, Lightbulb, Star, Pill } from "lucide-react";

interface TimeOfDayTipsScreenProps {
  timeOfDay: string;
  onBack: () => void;
}

const TimeOfDayTipsScreen = ({ timeOfDay, onBack }: TimeOfDayTipsScreenProps) => {
  const tipsData: Record<string, any> = {
    morning: {
      title: "Morning Health Tips",
      subtitle: "Start your day with energy and purpose",
      icon: "🌅",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      tips: [
        {
          category: "Hydration",
          tip: "Drink a glass of warm water with lemon to kickstart your metabolism",
          benefit: "Helps with digestion and vitamin C boost"
        },
        {
          category: "Exercise", 
          tip: "Do 10-15 minutes of light stretching or yoga",
          benefit: "Improves flexibility and blood circulation"
        },
        {
          category: "Nutrition",
          tip: "Eat a protein-rich breakfast within 2 hours of waking",
          benefit: "Stabilizes blood sugar and provides sustained energy"
        },
        {
          category: "Mindfulness",
          tip: "Take 5 deep breaths and set 3 intentions for the day",
          benefit: "Reduces stress and improves focus"
        },
        {
          category: "Sunlight",
          tip: "Get 10-15 minutes of natural sunlight exposure",
          benefit: "Regulates circadian rhythm and vitamin D production"
        }
      ],
      quickActions: [
        "Drink water immediately upon waking",
        "Open curtains to let natural light in",
        "Do 5 minutes of gentle movement",
        "Plan your healthy meals for the day"
      ]
    },
    afternoon: {
      title: "Afternoon Health Tips",
      subtitle: "Maintain energy and avoid the afternoon slump",
      icon: "☀️",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      tips: [
        {
          category: "Energy",
          tip: "Take a 10-20 minute power nap if feeling tired",
          benefit: "Boosts alertness and cognitive function"
        },
        {
          category: "Nutrition",
          tip: "Choose a balanced lunch with protein, fiber, and healthy fats",
          benefit: "Prevents energy crashes and maintains focus"
        },
        {
          category: "Movement",
          tip: "Take a 5-10 minute walk, especially after eating",
          benefit: "Aids digestion and combats sedentary effects"
        },
        {
          category: "Hydration",
          tip: "Drink water regularly, aim for 2-3 glasses during afternoon",
          benefit: "Maintains energy levels and prevents dehydration"
        },
        {
          category: "Posture",
          tip: "Check and adjust your sitting posture every hour",
          benefit: "Prevents back pain and improves circulation"
        }
      ],
      quickActions: [
        "Set hourly reminders to drink water",
        "Take stairs instead of elevator",
        "Do desk stretches every 30 minutes",
        "Eat a healthy snack if hungry"
      ]
    },
    evening: {
      title: "Evening Health Tips", 
      subtitle: "Wind down and prepare for quality rest",
      icon: "🌆",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      tips: [
        {
          category: "Digestion",
          tip: "Finish eating at least 2-3 hours before bedtime",
          benefit: "Improves sleep quality and digestion"
        },
        {
          category: "Screen Time",
          tip: "Reduce blue light exposure 1 hour before bed",
          benefit: "Helps natural melatonin production"
        },
        {
          category: "Relaxation",
          tip: "Practice gentle stretching or meditation",
          benefit: "Reduces stress and prepares body for sleep"
        },
        {
          category: "Reflection",
          tip: "Write down 3 things you're grateful for today",
          benefit: "Improves mental well-being and sleep quality"
        },
        {
          category: "Preparation",
          tip: "Prepare for tomorrow: clothes, meals, priorities",
          benefit: "Reduces morning stress and improves efficiency"
        }
      ],
      quickActions: [
        "Dim lights in your living space",
        "Take a warm shower or bath",
        "Read a book instead of scrolling phone",
        "Set out clothes for tomorrow"
      ]
    },
    night: {
      title: "Night Health Tips",
      subtitle: "Optimize your sleep for recovery and restoration",
      icon: "🌙",
      color: "text-blue-600", 
      bgColor: "bg-blue-50",
      tips: [
        {
          category: "Sleep Environment",
          tip: "Keep bedroom cool (60-67°F), dark, and quiet",
          benefit: "Creates optimal conditions for deep sleep"
        },
        {
          category: "Routine",
          tip: "Follow a consistent bedtime routine every night",
          benefit: "Signals your body it's time to wind down"
        },
        {
          category: "Electronics",
          tip: "Put devices away at least 30 minutes before sleep",
          benefit: "Reduces blue light interference with melatonin"
        },
        {
          category: "Comfort",
          tip: "Use comfortable pillows and mattress that support your spine",
          benefit: "Prevents pain and improves sleep quality"
        },
        {
          category: "Timing",
          tip: "Aim for 7-9 hours of sleep and consistent sleep schedule",
          benefit: "Optimizes recovery and cognitive function"
        }
      ],
      quickActions: [
        "Set phone to 'Do Not Disturb' mode",
        "Use blackout curtains or eye mask",
        "Keep a glass of water by bedside",
        "Practice 4-7-8 breathing technique"
      ]
    }
  };

  const data = tipsData[timeOfDay];

  if (!data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-200 via-purple-200 to-violet-300 flex items-center justify-center">
        <div className="text-black text-center bg-white/80 p-8 rounded-lg shadow-lg backdrop-blur-sm">
          <h2 className="text-xl mb-4">Time period not found</h2>
          <button
            onClick={onBack}
            className="bg-gradient-to-r from-violet-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Go Back
          </button>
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
        {/* Header */}
        <header className="flex items-center justify-between p-6">
          <button
            onClick={onBack}
            className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl text-black">{data.title}</h1>
          <div className="w-12"></div>
        </header>

        <div className="flex-1 px-6 py-4 space-y-6">
          {/* Introduction */}
          <div className="bg-white/80 rounded-lg p-6 shadow-lg border border-violet-300 backdrop-blur-sm">
            <div className="text-center">
              <div className="text-4xl mb-3">{data.icon}</div>
              <h2 className="text-xl text-black mb-2">{data.title}</h2>
              <p className="text-black">{data.subtitle}</p>
            </div>
          </div>

          {/* Health Tips */}
          <div className="bg-white/80 rounded-lg p-6 shadow-lg backdrop-blur-sm">
            <h3 className="text-lg text-black mb-4 flex items-center">
              <Lightbulb className="mr-2 text-violet-600" size={20} />
              Health Tips
            </h3>
            <div className="space-y-4">
              {data.tips.map((item: any, index: number) => (
                <div key={index} className="border border-violet-200 rounded-lg p-4 bg-white/60">
                  <div className="flex items-start">
                    <CheckCircle className="text-green-500 mr-3 mt-0.5 flex-shrink-0" size={16} />
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <span className="text-violet-600 bg-violet-100 px-2 py-1 rounded text-sm mr-3">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-black mb-2">{item.tip}</p>
                      <p className="text-black text-sm">💡 {item.benefit}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white/80 rounded-lg p-6 shadow-lg backdrop-blur-sm">
            <h3 className="text-lg text-black mb-4 flex items-center">
              <Star className="mr-2 text-violet-600" size={20} />
              Quick Actions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {data.quickActions.map((action: string, index: number) => (
                <div
                  key={index}
                  className="bg-violet-100 border border-violet-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer hover:bg-violet-200"
                >
                  <div className="flex items-center">
                    <Clock className="text-violet-600 mr-2 flex-shrink-0" size={16} />
                    <p className="text-black">{action}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-white/80 rounded-lg p-6 shadow-lg backdrop-blur-sm">
            <div className="text-center">
              <h3 className="text-lg text-black mb-2">Ready to get started?</h3>
              <p className="text-black mb-4">Choose one tip to focus on today</p>
              <button className="bg-gradient-to-r from-violet-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Set Reminder
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeOfDayTipsScreen;