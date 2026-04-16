import { ArrowLeft, Sun, CloudSun, Sunset, Moon, Bell, Pill } from "lucide-react";
import { useState } from "react";

interface DailyHealthTipsScreenProps {
  onBack: () => void;
  onSelectTimeOfDay: (timeOfDay: string) => void;
}

const DailyHealthTipsScreen = ({ onBack, onSelectTimeOfDay }: DailyHealthTipsScreenProps) => {
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState('');
  
  const dailyActivities = [
    { id: 'water', label: 'Drink Water', description: 'Stay hydrated throughout the day' },
    { id: 'exercise', label: 'Exercise', description: '30 minutes of physical activity' },
    { id: 'meditation', label: 'Meditation', description: '10 minutes of mindfulness' },
    { id: 'vitamins', label: 'Take Vitamins', description: 'Daily vitamin supplements' },
    { id: 'sleep', label: 'Sleep Schedule', description: 'Maintain regular sleep hours' },
    { id: 'meals', label: 'Healthy Meals', description: 'Balanced nutrition intake' }
  ];

  const timeSlots = [
    {
      id: "morning",
      icon: Sun,
      label: "Morning",
      time: "6:00 AM - 12:00 PM",
      description: "Start your day right",
      color: "bg-yellow-100 text-yellow-600",
      bgColor: "bg-yellow-50"
    },
    {
      id: "afternoon", 
      icon: CloudSun,
      label: "Afternoon",
      time: "12:00 PM - 6:00 PM",
      description: "Maintain your energy",
      color: "bg-orange-100 text-orange-600",
      bgColor: "bg-orange-50"
    },
    {
      id: "evening",
      icon: Sunset, 
      label: "Evening",
      time: "6:00 PM - 10:00 PM",
      description: "Wind down properly",
      color: "bg-purple-100 text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      id: "night",
      icon: Moon,
      label: "Night",
      time: "10:00 PM - 6:00 AM", 
      description: "Rest and recover",
      color: "bg-blue-100 text-blue-600",
      bgColor: "bg-blue-50"
    }
  ];

  const handleSetReminder = (activityId: string) => {
    setSelectedActivity(activityId);
    // Here you would typically integrate with a notification system
    alert(`Reminder set for: ${dailyActivities.find(a => a.id === activityId)?.label}`);
    setShowReminderModal(false);
  };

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
        
        <div className="absolute top-1/4 right-1/4 animate-pulse">
          <div className="w-3 h-3 bg-violet-400 rounded-full opacity-50"></div>
        </div>
        
        <div className="absolute bottom-1/4 left-1/3 animate-ping">
          <div className="w-2 h-2 bg-violet-500 rounded-full opacity-40"></div>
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
          <h1 className="text-xl text-black font-bold">Daily Health Tips</h1>
          <button
            onClick={() => setShowReminderModal(true)}
            className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 shadow-lg"
          >
            <Bell size={24} />
          </button>
        </header>

        {/* Time Slots Grid */}
        <div className="flex-1 px-6 py-4">
          <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
            {timeSlots.map((slot) => {
              const IconComponent = slot.icon;
              return (
                <div
                  key={slot.id}
                  onClick={() => onSelectTimeOfDay(slot.id)}
                  className="bg-white/90 rounded-lg p-6 shadow-lg cursor-pointer hover:shadow-xl transition-all transform hover:scale-105 border border-violet-300"
                >
                  <div className="bg-violet-100 text-violet-600 p-4 rounded-full mb-4 w-fit mx-auto">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="text-lg font-medium text-black text-center mb-2">
                    {slot.label}
                  </h3>
                  <p className="text-black text-center mb-2">
                    {slot.time}
                  </p>
                  <p className="text-black text-center">
                    {slot.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Daily Overview Card */}
          <div className="bg-white/90 rounded-lg p-6 shadow-lg mt-8 max-w-2xl mx-auto border border-violet-300">
            <h2 className="text-xl font-medium text-black mb-4 text-center">
              Today's Health Focus
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="text-center p-4 bg-violet-50 rounded-lg">
                <h3 className="font-medium text-black mb-2">Hydration Goal</h3>
                <p className="text-violet-600">8 glasses of water</p>
              </div>
              <div className="text-center p-4 bg-violet-50 rounded-lg">
                <h3 className="font-medium text-black mb-2">Steps Target</h3>
                <p className="text-violet-600">10,000 steps</p>
              </div>
              <div className="text-center p-4 bg-violet-50 rounded-lg">
                <h3 className="font-medium text-black mb-2">Sleep Goal</h3>
                <p className="text-violet-600">7-9 hours</p>
              </div>
              <div className="text-center p-4 bg-violet-50 rounded-lg">
                <h3 className="font-medium text-black mb-2">Mindfulness</h3>
                <p className="text-violet-600">10 minutes</p>
              </div>
            </div>
          </div>
          
          {/* Set Reminder Button */}
          <div className="mt-6 text-center">
            <button
              onClick={() => setShowReminderModal(true)}
              className="bg-gradient-to-r from-violet-500 to-purple-600 text-white px-8 py-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg font-medium"
            >
              Set Reminder
            </button>
          </div>
        </div>
      </div>
      
      {/* Reminder Modal */}
      {showReminderModal && (
        <div className="fixed inset-0 bg-violet-900 bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-violet-50 to-purple-100 rounded-xl p-6 w-full max-w-md border-2 border-violet-300 shadow-2xl">
            <h2 className="text-2xl text-black mb-6 text-center font-bold">
              Set Daily Activity Reminder
            </h2>
            
            <div className="space-y-3">
              {dailyActivities.map((activity) => (
                <div
                  key={activity.id}
                  onClick={() => handleSetReminder(activity.id)}
                  className="bg-white p-4 rounded-lg cursor-pointer hover:bg-violet-50 transition-all duration-300 transform hover:scale-105 border border-violet-200 shadow-md"
                >
                  <h3 className="font-medium text-black mb-1">{activity.label}</h3>
                  <p className="text-sm text-gray-600">{activity.description}</p>
                </div>
              ))}
            </div>
            
            <div className="flex gap-4 pt-6">
              <button
                onClick={() => setShowReminderModal(false)}
                className="flex-1 px-4 py-2 text-black border border-violet-300 rounded-md hover:bg-violet-100 transition-all duration-300 transform hover:scale-105"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DailyHealthTipsScreen;