import { useState, useEffect } from "react";
import { Bell, X, Heart, Droplets, Pill, Activity, Brain, Sun, Calendar, Shield, Zap, Utensils, Moon, ArrowLeft } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon: any;
  type: 'health' | 'reminder' | 'tip' | 'achievement' | 'alert';
  details?: string;
}

const NotificationBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "Hydration Reminder",
      message: "You've had 6 glasses of water today. Great progress! Keep it up!",
      time: "30 minutes ago",
      read: false,
      icon: Droplets,
      type: 'reminder',
      details: "Staying hydrated is crucial for your health. Water helps regulate body temperature, transport nutrients, and remove waste. Your goal is 8-10 glasses per day. You're doing great with 6 glasses already!"
    },
    {
      id: "2", 
      title: "Exercise Achievement",
      message: "Congratulations! You've completed 5 workouts this week!",
      time: "1 hour ago",
      read: false,
      icon: Activity,
      type: 'achievement',
      details: "Amazing progress! You've exceeded the recommended 150 minutes of moderate exercise per week. Regular physical activity reduces the risk of heart disease, diabetes, and improves mental health. Keep up the excellent work!"
    },
    {
      id: "3",
      title: "Daily Health Tip",
      message: "Walking for 30 minutes daily can reduce your risk of heart disease by 35%",
      time: "2 hours ago",
      read: false,
      icon: Heart,
      type: 'tip',
      details: "Regular walking is one of the simplest yet most effective forms of exercise. It strengthens your heart, improves circulation, helps with weight management, and boosts mental health. Try to walk at a brisk pace where you can still hold a conversation."
    },
    {
      id: "4",
      title: "Medication Time",
      message: "Time to take your evening vitamins and supplements",
      time: "3 hours ago",
      read: false,
      icon: Pill,
      type: 'reminder',
      details: "Taking vitamins and supplements at the same time each day helps maintain consistent levels in your body. Evening is often ideal for certain supplements like magnesium and vitamin D. Don't forget to take them with food for better absorption."
    },
    {
      id: "5",
      title: "Mental Health Check",
      message: "How are you feeling today? Don't forget to practice mindfulness",
      time: "4 hours ago",
      read: false,
      icon: Brain,
      type: 'health',
      details: "Mental health is just as important as physical health. Regular mindfulness practice can reduce stress, improve focus, and boost emotional well-being. Try spending 5-10 minutes in meditation or deep breathing exercises."
    },
    {
      id: "6",
      title: "Sleep Reminder",
      message: "It's getting late. Consider winding down for better sleep quality",
      time: "6 hours ago",
      read: true,
      icon: Moon,
      type: 'reminder',
      details: "Quality sleep is essential for recovery, immune function, and mental health. Adults need 7-9 hours of sleep per night. Create a bedtime routine by avoiding screens 1 hour before bed and keeping your room cool and dark."
    },
    {
      id: "7",
      title: "Health Alert",
      message: "High air pollution levels detected in your area. Consider staying indoors",
      time: "8 hours ago",
      read: true,
      icon: Bell,
      type: 'alert',
      details: "Air pollution can affect respiratory and cardiovascular health. When pollution levels are high, consider indoor activities, use air purifiers, wear masks when going outside, and avoid outdoor exercise during peak pollution hours."
    },
    {
      id: "8",
      title: "Weekly Summary",
      message: "Your health score this week: 85/100. You're doing great!",
      time: "1 day ago",
      read: true,
      icon: Activity,
      type: 'achievement',
      details: "Your health score includes exercise frequency, nutrition quality, sleep patterns, and stress management. An 85/100 is excellent! Areas for improvement: increase vegetable intake and add 10 more minutes of daily movement."
    },
    {
      id: "9",
      title: "Nutrition Tip",
      message: "Include colorful vegetables in your meals for maximum nutrients",
      time: "1 day ago",
      read: true,
      icon: Utensils,
      type: 'tip',
      details: "Different colored vegetables provide different nutrients. Red vegetables contain lycopene, orange ones have beta-carotene, green vegetables are rich in folate and iron, and purple vegetables contain anthocyanins. Aim for a rainbow on your plate!"
    },
    {
      id: "10",
      title: "Doctor Appointment",
      message: "Reminder: Annual check-up scheduled for next week",
      time: "2 days ago",
      read: true,
      icon: Calendar,
      type: 'reminder',
      details: "Regular health check-ups help detect potential health issues early. Your annual exam will include vital signs, blood tests, and preventive screenings. Prepare questions about your health concerns and bring a list of current medications."
    },
    {
      id: "11",
      title: "Stress Management",
      message: "Try the 4-7-8 breathing technique to reduce stress levels",
      time: "2 days ago",
      read: true,
      icon: Brain,
      type: 'tip',
      details: "The 4-7-8 breathing technique: Inhale for 4 counts, hold for 7 counts, exhale for 8 counts. This activates your parasympathetic nervous system, reducing stress and promoting relaxation. Practice this 3-4 times when feeling stressed."
    },
    {
      id: "12",
      title: "Posture Alert",
      message: "You've been sitting for 2 hours. Time to stretch and move!",
      time: "3 days ago",
      read: true,
      icon: Activity,
      type: 'alert',
      details: "Prolonged sitting can cause muscle stiffness, poor circulation, and back pain. Take a 2-minute break every hour to stand, stretch, or walk. Simple desk stretches include neck rolls, shoulder shrugs, and seated spinal twists."
    },
    {
      id: "13",
      title: "Vitamin D Boost",
      message: "Sunny day ahead! Perfect time for natural vitamin D",
      time: "3 days ago",
      read: true,
      icon: Sun,
      type: 'tip',
      details: "Vitamin D is essential for bone health, immune function, and mood regulation. Just 15-20 minutes of sunlight exposure can help your body produce adequate vitamin D. Best times are mid-morning or late afternoon when UV rays are less intense."
    },
    {
      id: "14",
      title: "Heart Rate Milestone",
      message: "Your resting heart rate has improved by 5 BPM this month!",
      time: "4 days ago",
      read: true,
      icon: Heart,
      type: 'achievement',
      details: "A lower resting heart rate typically indicates better cardiovascular fitness. The improvement of 5 BPM shows your heart is becoming more efficient. Continue your current exercise routine and maintain healthy lifestyle habits."
    },
    {
      id: "15",
      title: "Energy Boost Tip",
      message: "Green tea contains L-theanine which provides calm, focused energy",
      time: "5 days ago",
      read: true,
      icon: Zap,
      type: 'tip',
      details: "Unlike coffee, green tea provides sustained energy without jitters. L-theanine works with caffeine to improve focus and attention. Green tea also contains antioxidants that support overall health. Try replacing one cup of coffee with green tea."
    }
  ]);

  // Add new notifications periodically (simulate real-time updates)
  useEffect(() => {
    const interval = setInterval(() => {
      const healthTips = [
        {
          title: "Movement Break",
          message: "Take a 5-minute break to stretch and move around",
          icon: Activity,
          type: 'reminder' as const,
          details: "Regular movement breaks improve circulation, reduce muscle tension, and boost energy levels. Try simple stretches like neck rolls, shoulder shrugs, or a quick walk around your space."
        },
        {
          title: "Posture Check",
          message: "Remember to maintain good posture while working",
          icon: Shield,
          type: 'tip' as const,
          details: "Good posture reduces strain on your spine and muscles. Keep your screen at eye level, feet flat on the floor, and shoulders relaxed. Take breaks to reset your posture throughout the day."
        },
        {
          title: "Breathing Exercise",
          message: "Deep breathing can help reduce stress levels",
          icon: Brain,
          type: 'health' as const,
          details: "Deep breathing activates your body's relaxation response. Try the box breathing technique: inhale for 4 counts, hold for 4, exhale for 4, hold for 4. Repeat this cycle 4-6 times."
        },
        {
          title: "Hydration Check",
          message: "Stay hydrated - your body needs water to function properly",
          icon: Droplets,
          type: 'reminder' as const,
          details: "Dehydration can cause fatigue, headaches, and decreased concentration. Keep a water bottle nearby and sip regularly throughout the day. Monitor your urine color as a hydration indicator."
        },
        {
          title: "Energy Boost",
          message: "A short walk can boost your energy and mood",
          icon: Zap,
          type: 'tip' as const,
          details: "Even a 5-10 minute walk can increase energy levels and improve mood. Walking increases blood flow, delivers oxygen to muscles, and releases endorphins - natural mood boosters."
        }
      ];
      
      const randomTip = healthTips[Math.floor(Math.random() * healthTips.length)];
      const newNotification: Notification = {
        id: Date.now().toString(),
        title: randomTip.title,
        message: randomTip.message,
        time: "Just now",
        read: false,
        icon: randomTip.icon,
        type: randomTip.type,
        details: randomTip.details
      };
      
      setNotifications(prev => [newNotification, ...prev.slice(0, 19)]); // Keep max 20 notifications
    }, 300000); // Every 5 minutes

    return () => clearInterval(interval);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, read: true }))
    );
  };

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    setSelectedNotification(notification);
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'health': return 'bg-blue-900 border-blue-500';
      case 'reminder': return 'bg-yellow-900 border-yellow-500';
      case 'tip': return 'bg-green-900 border-green-500';
      case 'achievement': return 'bg-purple-900 border-purple-500';
      case 'alert': return 'bg-red-900 border-red-500';
      default: return 'bg-gray-900 border-gray-500';
    }
  };

  // Fullscreen notification view
  if (selectedNotification) {
    const IconComponent = selectedNotification.icon;
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-violet-200 via-purple-200 to-violet-300 z-50 flex flex-col overflow-hidden">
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
        <div className="relative z-10 flex flex-col h-full">
          <header className="flex items-center justify-between p-6 bg-gradient-to-r from-violet-500 to-purple-600">
            <button
              onClick={() => setSelectedNotification(null)}
              className="bg-gradient-to-r from-violet-600 to-purple-700 text-white p-3 rounded-full hover:from-violet-700 hover:to-purple-800 transition-all duration-300 transform hover:scale-110"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl text-white font-medium">Notification Details</h1>
            <div className="w-12"></div>
          </header>

          <div className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-2xl mx-auto">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 border border-violet-300 shadow-lg">
              <div className="flex items-center mb-6">
                <div className={`p-4 rounded-full mr-4 ${
                  selectedNotification.type === 'health' ? 'bg-blue-100' :
                  selectedNotification.type === 'reminder' ? 'bg-yellow-100' :
                  selectedNotification.type === 'tip' ? 'bg-green-100' :
                  selectedNotification.type === 'achievement' ? 'bg-purple-100' :
                  'bg-red-100'
                }`}>
                  <IconComponent size={32} className={`${
                    selectedNotification.type === 'health' ? 'text-blue-600' :
                    selectedNotification.type === 'reminder' ? 'text-yellow-600' :
                    selectedNotification.type === 'tip' ? 'text-green-600' :
                    selectedNotification.type === 'achievement' ? 'text-purple-600' :
                    'text-red-600'
                  }`} />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-medium text-black mb-2">{selectedNotification.title}</h2>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                      selectedNotification.type === 'health' ? 'bg-blue-100 text-blue-800' :
                      selectedNotification.type === 'reminder' ? 'bg-yellow-100 text-yellow-800' :
                      selectedNotification.type === 'tip' ? 'bg-green-100 text-green-800' :
                      selectedNotification.type === 'achievement' ? 'bg-purple-100 text-purple-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {selectedNotification.type.charAt(0).toUpperCase() + selectedNotification.type.slice(1)}
                    </span>
                    <span className="text-sm text-gray-600">{selectedNotification.time}</span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-medium text-black mb-3">Message</h3>
                <p className="text-black text-lg leading-relaxed bg-violet-50 p-4 rounded-lg border border-violet-200">
                  {selectedNotification.message}
                </p>
              </div>

              {selectedNotification.details && (
                <div>
                  <h3 className="text-lg font-medium text-black mb-3">Details</h3>
                  <p className="text-black leading-relaxed">
                    {selectedNotification.details}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Notification Button */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 shadow-lg relative"
          aria-label="Open notifications"
        >
          <Bell size={24} />
          {unreadCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full min-w-6 h-6 flex items-center justify-center text-xs font-bold animate-pulse">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>
      </div>

      {/* Notification Panel */}
      {isOpen && (
        <div className="fixed inset-0 bg-violet-900 bg-opacity-50 flex items-start justify-start z-50 p-4 backdrop-blur-sm">
          <div className="bg-gradient-to-br from-violet-50 to-purple-100 rounded-xl p-6 w-full max-w-md border-2 border-violet-300 mt-20 ml-16 max-h-[80vh] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl text-black font-medium">Health Notifications</h2>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-sm text-violet-600 hover:text-violet-800 font-medium"
                  >
                    Mark all read
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-600 hover:text-black"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            
            <div className="space-y-3 overflow-y-auto max-h-96">
              {notifications.map((notification) => {
                const IconComponent = notification.icon;
                return (
                  <div
                    key={notification.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-lg transform hover:scale-105 ${
                      notification.read 
                        ? 'border-violet-200 bg-white/60 opacity-75' 
                        : 'border-violet-300 bg-white/80 shadow-md'
                    }`}
                    onClick={() => handleNotificationClick(notification)}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-full ${
                        notification.type === 'health' ? 'bg-blue-100' :
                        notification.type === 'reminder' ? 'bg-yellow-100' :
                        notification.type === 'tip' ? 'bg-green-100' :
                        notification.type === 'achievement' ? 'bg-purple-100' :
                        'bg-red-100'
                      }`}>
                        <IconComponent size={16} className={`${
                          notification.type === 'health' ? 'text-blue-600' :
                          notification.type === 'reminder' ? 'text-yellow-600' :
                          notification.type === 'tip' ? 'text-green-600' :
                          notification.type === 'achievement' ? 'text-purple-600' :
                          'text-red-600'
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <h3 className="text-black font-medium text-sm truncate">{notification.title}</h3>
                          {!notification.read && (
                            <div className="w-2 h-2 bg-violet-500 rounded-full mt-1 ml-2 flex-shrink-0"></div>
                          )}
                        </div>
                        <p className="text-gray-700 text-sm mt-1 line-clamp-2">{notification.message}</p>
                        <div className="flex items-center justify-between mt-2">
                          <p className="text-gray-500 text-xs">{notification.time}</p>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            notification.type === 'health' ? 'bg-blue-100 text-blue-800' :
                            notification.type === 'reminder' ? 'bg-yellow-100 text-yellow-800' :
                            notification.type === 'tip' ? 'bg-green-100 text-green-800' :
                            notification.type === 'achievement' ? 'bg-purple-100 text-purple-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NotificationBar;