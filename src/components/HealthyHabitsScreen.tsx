import { ArrowLeft, Apple, Brain, Utensils, Heart, Moon, Dumbbell, Pill } from "lucide-react";

interface HealthyHabitsScreenProps {
  onBack: () => void;
  onSelectHabit: (habit: string) => void;
}

const HealthyHabitsScreen = ({ onBack, onSelectHabit }: HealthyHabitsScreenProps) => {
  const habits = [
    {
      id: "healthy-food",
      icon: Apple,
      label: "Healthy Food",
      description: "Nutrition tips & recipes",
      color: "bg-green-100 text-green-600",
      tips: [
        "Eat 5 servings of fruits and vegetables daily",
        "Choose whole grains over refined grains",
        "Include lean proteins in every meal",
        "Stay hydrated with 8-10 glasses of water"
      ]
    },
    {
      id: "mental-health",
      icon: Brain,
      label: "Mental Health Support",
      description: "Mindfulness & stress relief",
      color: "bg-purple-100 text-purple-600",
      tips: [
        "Practice 10 minutes of meditation daily",
        "Keep a gratitude journal",
        "Take regular breaks from screens",
        "Connect with friends and family"
      ]
    },
    {
      id: "meal-planning",
      icon: Utensils,
      label: "Meal Planning",
      description: "Plan your healthy meals",
      color: "bg-orange-100 text-orange-600",
      tips: [
        "Plan meals for the week ahead",
        "Prep ingredients on weekends",
        "Keep healthy snacks available",
        "Balance macronutrients in each meal"
      ]
    },
    {
      id: "exercise",
      icon: Dumbbell,
      label: "Exercise Routine",
      description: "Stay active & fit",
      color: "bg-red-100 text-red-600",
      tips: [
        "Aim for 150 minutes of exercise weekly",
        "Mix cardio and strength training",
        "Take the stairs instead of elevators",
        "Find activities you enjoy"
      ]
    },
    {
      id: "sleep-health",
      icon: Moon,
      label: "Sleep Health",
      description: "Better sleep habits",
      color: "bg-blue-100 text-blue-600",
      tips: [
        "Maintain a consistent sleep schedule",
        "Create a relaxing bedtime routine",
        "Keep bedroom cool and dark",
        "Avoid screens 1 hour before bed"
      ]
    },
    {
      id: "heart-health",
      icon: Heart,
      label: "Heart Health",
      description: "Cardiovascular wellness",
      color: "bg-pink-100 text-pink-600",
      tips: [
        "Monitor blood pressure regularly",
        "Limit sodium intake",
        "Include omega-3 rich foods",
        "Manage stress effectively"
      ]
    }
  ];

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
          <h1 className="text-xl text-black">Healthy Habits</h1>
          <div className="w-12"></div>
        </header>

        {/* Habits Grid */}
        <div className="flex-1 px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {habits.map((habit) => {
              const IconComponent = habit.icon;
              return (
                <div
                  key={habit.id}
                  onClick={() => onSelectHabit(habit.id)}
                  className="bg-white/80 rounded-lg p-6 shadow-lg cursor-pointer hover:shadow-xl transition-all transform hover:scale-105 backdrop-blur-sm border border-violet-200 hover:border-violet-300"
                >
                  <div className="flex items-center mb-4">
                    <div className="bg-violet-100 text-violet-600 p-3 rounded-full mr-4">
                      <IconComponent size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg text-black">
                        {habit.label}
                      </h3>
                      <p className="text-black">
                        {habit.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-black mb-2">Quick Tips:</h4>
                    {habit.tips.slice(0, 2).map((tip, index) => (
                      <div key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-violet-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <p className="text-black">{tip}</p>
                      </div>
                    ))}
                    <p className="text-violet-600 mt-3 hover:text-violet-700">
                      Click to see more tips →
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthyHabitsScreen;