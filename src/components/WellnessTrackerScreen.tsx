import { useState } from "react";
import { ArrowLeft, Heart, Activity, Brain, Droplets, Pill, Scale, User, TrendingUp, Timer, Moon, Target, Utensils, Shield, AlertTriangle, Calendar, Plus, Edit3, Save, X } from "lucide-react";

interface WellnessData {
  // Basic Profile
  profile: {
    name: string;
    age: number;
    gender: string;
    height: number; // in cm
    weight: number; // in kg
    bmi: number;
    medicalHistory: string[];
  };
  
  // Vitals
  vitals: {
    heartRate: number;
    bloodPressure: { systolic: number; diastolic: number };
    bodyTemperature: number;
    oxygenSaturation: number;
    bloodSugar: number;
    lastUpdated: string;
  };
  
  // Fitness Metrics
  fitness: {
    dailySteps: number;
    stepsGoal: number;
    caloriesBurned: number;
    workoutLogs: Array<{
      date: string;
      type: string;
      duration: number;
      intensity: string;
    }>;
    sleepTracking: {
      hours: number;
      quality: string;
      bedtime: string;
      wakeTime: string;
    };
  };
  
  // Lifestyle & Habits
  lifestyle: {
    waterIntake: number;
    waterGoal: number;
    moodTracking: string;
    stressLevel: number;
    screenTime: number;
    habits: Array<{
      name: string;
      completed: boolean;
      streak: number;
    }>;
  };
}

interface WellnessTrackerScreenProps {
  onBack: () => void;
}

const WellnessTrackerScreen = ({ onBack }: WellnessTrackerScreenProps) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'profile' | 'vitals' | 'fitness' | 'lifestyle' | 'emergency'>('overview');
  const [editingProfile, setEditingProfile] = useState(false);
  const [editingVitals, setEditingVitals] = useState(false);

  const [wellnessData, setWellnessData] = useState<WellnessData>({
    profile: {
      name: "User",
      age: 30,
      gender: "Not specified",
      height: 170,
      weight: 70,
      bmi: 24.2,
      medicalHistory: ["No known allergies", "No chronic conditions"]
    },
    vitals: {
      heartRate: 72,
      bloodPressure: { systolic: 120, diastolic: 80 },
      bodyTemperature: 36.6,
      oxygenSaturation: 98,
      bloodSugar: 95,
      lastUpdated: "2 hours ago"
    },
    fitness: {
      dailySteps: 8500,
      stepsGoal: 10000,
      caloriesBurned: 2100,
      workoutLogs: [
        { date: "Today", type: "Walking", duration: 45, intensity: "Moderate" },
        { date: "Yesterday", type: "Yoga", duration: 30, intensity: "Light" },
        { date: "2 days ago", type: "Cycling", duration: 60, intensity: "High" }
      ],
      sleepTracking: {
        hours: 7.5,
        quality: "Good",
        bedtime: "10:30 PM",
        wakeTime: "6:00 AM"
      }
    },
    lifestyle: {
      waterIntake: 6,
      waterGoal: 8,
      moodTracking: "Happy",
      stressLevel: 3,
      screenTime: 5.2,
      habits: [
        { name: "Drink 8 glasses of water", completed: true, streak: 5 },
        { name: "Take vitamins", completed: true, streak: 12 },
        { name: "30 min exercise", completed: false, streak: 3 },
        { name: "Meditation", completed: true, streak: 8 }
      ]
    }
  });

  const handleProfileSave = () => {
    // Calculate BMI
    const bmi = (wellnessData.profile.weight / Math.pow(wellnessData.profile.height / 100, 2));
    setWellnessData(prev => ({
      ...prev,
      profile: {
        ...prev.profile,
        bmi: Math.round(bmi * 10) / 10
      }
    }));
    setEditingProfile(false);
  };

  const handleVitalsSave = () => {
    setWellnessData(prev => ({
      ...prev,
      vitals: {
        ...prev.vitals,
        lastUpdated: "Just now"
      }
    }));
    setEditingVitals(false);
  };

  const toggleHabit = (index: number) => {
    setWellnessData(prev => ({
      ...prev,
      lifestyle: {
        ...prev.lifestyle,
        habits: prev.lifestyle.habits.map((habit, i) => 
          i === index 
            ? { ...habit, completed: !habit.completed, streak: habit.completed ? habit.streak : habit.streak + 1 }
            : habit
        )
      }
    }));
  };

  const getHealthScore = () => {
    let score = 0;
    const maxScore = 100;
    
    // Vitals scoring (30 points)
    if (wellnessData.vitals.heartRate >= 60 && wellnessData.vitals.heartRate <= 100) score += 8;
    if (wellnessData.vitals.bloodPressure.systolic <= 120 && wellnessData.vitals.bloodPressure.diastolic <= 80) score += 8;
    if (wellnessData.vitals.oxygenSaturation >= 95) score += 7;
    if (wellnessData.vitals.bloodSugar >= 70 && wellnessData.vitals.bloodSugar <= 140) score += 7;
    
    // Fitness scoring (25 points)
    if (wellnessData.fitness.dailySteps >= wellnessData.fitness.stepsGoal) score += 10;
    if (wellnessData.fitness.sleepTracking.hours >= 7 && wellnessData.fitness.sleepTracking.hours <= 9) score += 10;
    if (wellnessData.fitness.workoutLogs.length >= 3) score += 5;
    
    // Lifestyle scoring (25 points)
    if (wellnessData.lifestyle.waterIntake >= wellnessData.lifestyle.waterGoal) score += 8;
    if (wellnessData.lifestyle.stressLevel <= 3) score += 7;
    const completedHabits = wellnessData.lifestyle.habits.filter(h => h.completed).length;
    score += Math.min(10, completedHabits * 2.5);
    
    // BMI scoring (20 points)
    if (wellnessData.profile.bmi >= 18.5 && wellnessData.profile.bmi <= 24.9) score += 20;
    else if (wellnessData.profile.bmi >= 25 && wellnessData.profile.bmi <= 29.9) score += 15;
    else score += 10;
    
    return Math.round(score);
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
            className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 shadow-lg"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl text-black font-medium">Wellness Tracker</h1>
          <div className="w-12"></div>
        </header>

        {/* Health Score Card */}
        <div className="px-6 mb-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl text-black font-medium mb-2">Health Score</h2>
                <div className="flex items-center gap-3">
                  <div className="text-3xl text-violet-600 font-bold">{getHealthScore()}</div>
                  <div className="text-black">/100</div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                    getHealthScore() >= 80 ? 'bg-green-100 text-green-800' :
                    getHealthScore() >= 60 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {getHealthScore() >= 80 ? 'Excellent' : getHealthScore() >= 60 ? 'Good' : 'Needs Improvement'}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600 mb-1">Last Updated</div>
                <div className="text-black">{wellnessData.vitals.lastUpdated}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 mb-6">
          <div className="flex flex-wrap gap-2 bg-white/60 backdrop-blur-sm rounded-xl p-2 border border-violet-300">
            {[
              { id: 'overview', label: 'Overview', icon: TrendingUp },
              { id: 'profile', label: 'Profile', icon: User },
              { id: 'vitals', label: 'Vitals', icon: Heart },
              { id: 'fitness', label: 'Fitness', icon: Activity },
              { id: 'lifestyle', label: 'Lifestyle', icon: Brain },
              { id: 'emergency', label: 'Emergency', icon: AlertTriangle }
            ].map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg'
                      : 'text-black hover:bg-violet-100'
                  }`}
                >
                  <IconComponent size={16} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 px-6 pb-6 overflow-y-auto">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Quick Stats */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-red-100 rounded-full">
                    <Heart className="text-red-600" size={24} />
                  </div>
                  <h3 className="text-lg text-black font-medium">Heart Rate</h3>
                </div>
                <div className="text-2xl text-black font-bold">{wellnessData.vitals.heartRate} <span className="text-sm text-gray-600">BPM</span></div>
                <div className="text-sm text-gray-600 mt-1">Normal range: 60-100</div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <Activity className="text-blue-600" size={24} />
                  </div>
                  <h3 className="text-lg text-black font-medium">Daily Steps</h3>
                </div>
                <div className="text-2xl text-black font-bold">{wellnessData.fitness.dailySteps.toLocaleString()}</div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (wellnessData.fitness.dailySteps / wellnessData.fitness.stepsGoal) * 100)}%` }}
                  ></div>
                </div>
                <div className="text-sm text-gray-600 mt-1">Goal: {wellnessData.fitness.stepsGoal.toLocaleString()}</div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <Droplets className="text-blue-600" size={24} />
                  </div>
                  <h3 className="text-lg text-black font-medium">Water Intake</h3>
                </div>
                <div className="text-2xl text-black font-bold">{wellnessData.lifestyle.waterIntake}/{wellnessData.lifestyle.waterGoal}</div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (wellnessData.lifestyle.waterIntake / wellnessData.lifestyle.waterGoal) * 100)}%` }}
                  ></div>
                </div>
                <div className="text-sm text-gray-600 mt-1">Glasses today</div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-green-100 rounded-full">
                    <Moon className="text-green-600" size={24} />
                  </div>
                  <h3 className="text-lg text-black font-medium">Sleep</h3>
                </div>
                <div className="text-2xl text-black font-bold">{wellnessData.fitness.sleepTracking.hours}h</div>
                <div className="text-sm text-gray-600 mt-1">Quality: {wellnessData.fitness.sleepTracking.quality}</div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-purple-100 rounded-full">
                    <Brain className="text-purple-600" size={24} />
                  </div>
                  <h3 className="text-lg text-black font-medium">Mood</h3>
                </div>
                <div className="text-2xl text-black font-bold">{wellnessData.lifestyle.moodTracking}</div>
                <div className="text-sm text-gray-600 mt-1">Stress Level: {wellnessData.lifestyle.stressLevel}/10</div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-orange-100 rounded-full">
                    <Scale className="text-orange-600" size={24} />
                  </div>
                  <h3 className="text-lg text-black font-medium">BMI</h3>
                </div>
                <div className="text-2xl text-black font-bold">{wellnessData.profile.bmi}</div>
                <div className="text-sm text-gray-600 mt-1">
                  {wellnessData.profile.bmi < 18.5 ? 'Underweight' :
                   wellnessData.profile.bmi < 25 ? 'Normal' :
                   wellnessData.profile.bmi < 30 ? 'Overweight' : 'Obese'}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl text-black font-medium">Basic Profile</h3>
                  <button
                    onClick={() => editingProfile ? handleProfileSave() : setEditingProfile(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all duration-300"
                  >
                    {editingProfile ? <Save size={16} /> : <Edit3 size={16} />}
                    {editingProfile ? 'Save' : 'Edit'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-black mb-2">Name</label>
                    {editingProfile ? (
                      <input
                        type="text"
                        value={wellnessData.profile.name}
                        onChange={(e) => setWellnessData(prev => ({
                          ...prev,
                          profile: { ...prev.profile, name: e.target.value }
                        }))}
                        className="w-full px-3 py-2 border border-violet-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
                      />
                    ) : (
                      <div className="text-black font-medium">{wellnessData.profile.name}</div>
                    )}
                  </div>

                  <div>
                    <label className="block text-black mb-2">Age</label>
                    {editingProfile ? (
                      <input
                        type="number"
                        value={wellnessData.profile.age}
                        onChange={(e) => setWellnessData(prev => ({
                          ...prev,
                          profile: { ...prev.profile, age: parseInt(e.target.value) }
                        }))}
                        className="w-full px-3 py-2 border border-violet-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
                      />
                    ) : (
                      <div className="text-black font-medium">{wellnessData.profile.age} years</div>
                    )}
                  </div>

                  <div>
                    <label className="block text-black mb-2">Gender</label>
                    {editingProfile ? (
                      <select
                        value={wellnessData.profile.gender}
                        onChange={(e) => setWellnessData(prev => ({
                          ...prev,
                          profile: { ...prev.profile, gender: e.target.value }
                        }))}
                        className="w-full px-3 py-2 border border-violet-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                        <option value="Not specified">Prefer not to say</option>
                      </select>
                    ) : (
                      <div className="text-black font-medium">{wellnessData.profile.gender}</div>
                    )}
                  </div>

                  <div>
                    <label className="block text-black mb-2">Height (cm)</label>
                    {editingProfile ? (
                      <input
                        type="number"
                        value={wellnessData.profile.height}
                        onChange={(e) => setWellnessData(prev => ({
                          ...prev,
                          profile: { ...prev.profile, height: parseInt(e.target.value) }
                        }))}
                        className="w-full px-3 py-2 border border-violet-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
                      />
                    ) : (
                      <div className="text-black font-medium">{wellnessData.profile.height} cm</div>
                    )}
                  </div>

                  <div>
                    <label className="block text-black mb-2">Weight (kg)</label>
                    {editingProfile ? (
                      <input
                        type="number"
                        value={wellnessData.profile.weight}
                        onChange={(e) => setWellnessData(prev => ({
                          ...prev,
                          profile: { ...prev.profile, weight: parseInt(e.target.value) }
                        }))}
                        className="w-full px-3 py-2 border border-violet-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
                      />
                    ) : (
                      <div className="text-black font-medium">{wellnessData.profile.weight} kg</div>
                    )}
                  </div>

                  <div>
                    <label className="block text-black mb-2">BMI</label>
                    <div className="text-black font-medium">{wellnessData.profile.bmi}</div>
                    <div className="text-sm text-gray-600">
                      {wellnessData.profile.bmi < 18.5 ? 'Underweight' :
                       wellnessData.profile.bmi < 25 ? 'Normal weight' :
                       wellnessData.profile.bmi < 30 ? 'Overweight' : 'Obese'}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-black mb-2">Medical History</label>
                  <div className="space-y-2">
                    {wellnessData.profile.medicalHistory.map((item, index) => (
                      <div key={index} className="text-black">{item}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'vitals' && (
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl text-black font-medium">Vital Signs</h3>
                  <button
                    onClick={() => editingVitals ? handleVitalsSave() : setEditingVitals(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all duration-300"
                  >
                    {editingVitals ? <Save size={16} /> : <Edit3 size={16} />}
                    {editingVitals ? 'Save' : 'Update'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-xl border border-red-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Heart className="text-red-600" size={24} />
                      <h4 className="text-black font-medium">Heart Rate</h4>
                    </div>
                    {editingVitals ? (
                      <input
                        type="number"
                        value={wellnessData.vitals.heartRate}
                        onChange={(e) => setWellnessData(prev => ({
                          ...prev,
                          vitals: { ...prev.vitals, heartRate: parseInt(e.target.value) }
                        }))}
                        className="w-full px-3 py-2 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    ) : (
                      <div className="text-2xl text-black font-bold">{wellnessData.vitals.heartRate} <span className="text-sm text-gray-600">BPM</span></div>
                    )}
                    <div className="text-sm text-gray-600 mt-1">Normal: 60-100 BPM</div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Activity className="text-blue-600" size={24} />
                      <h4 className="text-black font-medium">Blood Pressure</h4>
                    </div>
                    {editingVitals ? (
                      <div className="flex gap-2">
                        <input
                          type="number"
                          value={wellnessData.vitals.bloodPressure.systolic}
                          onChange={(e) => setWellnessData(prev => ({
                            ...prev,
                            vitals: { 
                              ...prev.vitals, 
                              bloodPressure: { 
                                ...prev.vitals.bloodPressure, 
                                systolic: parseInt(e.target.value) 
                              }
                            }
                          }))}
                          className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Systolic"
                        />
                        <input
                          type="number"
                          value={wellnessData.vitals.bloodPressure.diastolic}
                          onChange={(e) => setWellnessData(prev => ({
                            ...prev,
                            vitals: { 
                              ...prev.vitals, 
                              bloodPressure: { 
                                ...prev.vitals.bloodPressure, 
                                diastolic: parseInt(e.target.value) 
                              }
                            }
                          }))}
                          className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Diastolic"
                        />
                      </div>
                    ) : (
                      <div className="text-2xl text-black font-bold">{wellnessData.vitals.bloodPressure.systolic}/{wellnessData.vitals.bloodPressure.diastolic} <span className="text-sm text-gray-600">mmHg</span></div>
                    )}
                    <div className="text-sm text-gray-600 mt-1">Normal: ≤120/≤80</div>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                      </div>
                      <h4 className="text-black font-medium">Temperature</h4>
                    </div>
                    {editingVitals ? (
                      <input
                        type="number"
                        step="0.1"
                        value={wellnessData.vitals.bodyTemperature}
                        onChange={(e) => setWellnessData(prev => ({
                          ...prev,
                          vitals: { ...prev.vitals, bodyTemperature: parseFloat(e.target.value) }
                        }))}
                        className="w-full px-3 py-2 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    ) : (
                      <div className="text-2xl text-black font-bold">{wellnessData.vitals.bodyTemperature}°C</div>
                    )}
                    <div className="text-sm text-gray-600 mt-1">Normal: 36.1-37.2°C</div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl border border-purple-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Activity className="text-purple-600" size={24} />
                      <h4 className="text-black font-medium">O₂ Saturation</h4>
                    </div>
                    {editingVitals ? (
                      <input
                        type="number"
                        value={wellnessData.vitals.oxygenSaturation}
                        onChange={(e) => setWellnessData(prev => ({
                          ...prev,
                          vitals: { ...prev.vitals, oxygenSaturation: parseInt(e.target.value) }
                        }))}
                        className="w-full px-3 py-2 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    ) : (
                      <div className="text-2xl text-black font-bold">{wellnessData.vitals.oxygenSaturation}%</div>
                    )}
                    <div className="text-sm text-gray-600 mt-1">Normal: 95-100%</div>
                  </div>

                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl border border-orange-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Droplets className="text-orange-600" size={24} />
                      <h4 className="text-black font-medium">Blood Sugar</h4>
                    </div>
                    {editingVitals ? (
                      <input
                        type="number"
                        value={wellnessData.vitals.bloodSugar}
                        onChange={(e) => setWellnessData(prev => ({
                          ...prev,
                          vitals: { ...prev.vitals, bloodSugar: parseInt(e.target.value) }
                        }))}
                        className="w-full px-3 py-2 border border-orange-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    ) : (
                      <div className="text-2xl text-black font-bold">{wellnessData.vitals.bloodSugar} <span className="text-sm text-gray-600">mg/dL</span></div>
                    )}
                    <div className="text-sm text-gray-600 mt-1">Normal: 70-140 mg/dL</div>
                  </div>
                </div>

                <div className="mt-6 text-center">
                  <div className="text-sm text-gray-600">Last updated: {wellnessData.vitals.lastUpdated}</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'fitness' && (
            <div className="space-y-6">
              {/* Daily Activity */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <h3 className="text-xl text-black font-medium mb-6">Daily Activity</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl text-violet-600 font-bold">{wellnessData.fitness.dailySteps.toLocaleString()}</div>
                    <div className="text-black">Steps Today</div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className="bg-violet-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (wellnessData.fitness.dailySteps / wellnessData.fitness.stepsGoal) * 100)}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-orange-600 font-bold">{wellnessData.fitness.caloriesBurned}</div>
                    <div className="text-black">Calories Burned</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-green-600 font-bold">{wellnessData.fitness.sleepTracking.hours}h</div>
                    <div className="text-black">Sleep Last Night</div>
                    <div className="text-sm text-gray-600">{wellnessData.fitness.sleepTracking.quality} Quality</div>
                  </div>
                </div>
              </div>

              {/* Workout Logs */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <h3 className="text-xl text-black font-medium mb-6">Recent Workouts</h3>
                <div className="space-y-4">
                  {wellnessData.fitness.workoutLogs.map((workout, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="text-black font-medium">{workout.type}</div>
                        <div className="text-sm text-gray-600">{workout.date}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-black font-medium">{workout.duration} min</div>
                        <div className={`text-sm px-2 py-1 rounded-full ${
                          workout.intensity === 'High' ? 'bg-red-100 text-red-800' :
                          workout.intensity === 'Moderate' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {workout.intensity}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sleep Tracking */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <h3 className="text-xl text-black font-medium mb-6">Sleep Tracking</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl text-blue-600 font-bold">{wellnessData.fitness.sleepTracking.hours}h</div>
                    <div className="text-black">Duration</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl text-green-600 font-bold">{wellnessData.fitness.sleepTracking.quality}</div>
                    <div className="text-black">Quality</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl text-purple-600 font-bold">{wellnessData.fitness.sleepTracking.bedtime}</div>
                    <div className="text-black">Bedtime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl text-orange-600 font-bold">{wellnessData.fitness.sleepTracking.wakeTime}</div>
                    <div className="text-black">Wake Time</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'lifestyle' && (
            <div className="space-y-6">
              {/* Hydration & Nutrition */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <h3 className="text-xl text-black font-medium mb-6">Hydration & Nutrition</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <Droplets className="text-blue-600" size={24} />
                      <h4 className="text-black font-medium">Water Intake</h4>
                    </div>
                    <div className="text-2xl text-black font-bold mb-2">{wellnessData.lifestyle.waterIntake}/{wellnessData.lifestyle.waterGoal} glasses</div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (wellnessData.lifestyle.waterIntake / wellnessData.lifestyle.waterGoal) * 100)}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <Utensils className="text-green-600" size={24} />
                      <h4 className="text-black font-medium">Nutrition Score</h4>
                    </div>
                    <div className="text-2xl text-black font-bold mb-2">Good</div>
                    <div className="text-sm text-gray-600">Based on meal tracking</div>
                  </div>
                </div>
              </div>

              {/* Mental Wellness */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <h3 className="text-xl text-black font-medium mb-6">Mental Wellness</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl text-purple-600 font-bold">{wellnessData.lifestyle.moodTracking}</div>
                    <div className="text-black">Current Mood</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-orange-600 font-bold">{wellnessData.lifestyle.stressLevel}/10</div>
                    <div className="text-black">Stress Level</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-blue-600 font-bold">{wellnessData.lifestyle.screenTime}h</div>
                    <div className="text-black">Screen Time</div>
                  </div>
                </div>
              </div>

              {/* Daily Habits */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <h3 className="text-xl text-black font-medium mb-6">Daily Habits</h3>
                <div className="space-y-4">
                  {wellnessData.lifestyle.habits.map((habit, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleHabit(index)}
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                            habit.completed 
                              ? 'bg-green-500 border-green-500 text-white' 
                              : 'border-gray-300 hover:border-green-500'
                          }`}
                        >
                          {habit.completed && <div className="w-2 h-2 bg-white rounded-full"></div>}
                        </button>
                        <div>
                          <div className={`text-black font-medium ${habit.completed ? 'line-through' : ''}`}>
                            {habit.name}
                          </div>
                          <div className="text-sm text-gray-600">{habit.streak} day streak</div>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm ${
                        habit.completed ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {habit.completed ? 'Completed' : 'Pending'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'emergency' && (
            <div className="space-y-6">
              {/* SOS Button */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-red-300 shadow-lg">
                <h3 className="text-xl text-black font-medium mb-6 text-center">Emergency Services</h3>
                <div className="text-center">
                  <button className="bg-red-500 text-white p-8 rounded-full hover:bg-red-600 transition-all duration-300 transform hover:scale-110 shadow-xl animate-pulse">
                    <AlertTriangle size={48} />
                  </button>
                  <div className="mt-4">
                    <div className="text-xl text-black font-bold">Emergency SOS</div>
                    <div className="text-sm text-gray-600 mt-2">Press and hold for 3 seconds to call emergency services</div>
                  </div>
                </div>
              </div>

              {/* Emergency Contacts */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <h3 className="text-xl text-black font-medium mb-6">Emergency Contacts</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                    <div>
                      <div className="text-black font-medium">Emergency Services</div>
                      <div className="text-sm text-gray-600">Police, Fire, Ambulance</div>
                    </div>
                    <div className="text-red-600 font-bold">112</div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div>
                      <div className="text-black font-medium">Poison Control</div>
                      <div className="text-sm text-gray-600">24/7 Poison Emergency</div>
                    </div>
                    <div className="text-blue-600 font-bold">1800-103-7568</div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                    <div>
                      <div className="text-black font-medium">Primary Doctor</div>
                      <div className="text-sm text-gray-600">Dr. Smith - Family Medicine</div>
                    </div>
                    <div className="text-green-600 font-bold">+91-9876543210</div>
                  </div>
                </div>
              </div>

              {/* Safety Features */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-violet-300 shadow-lg">
                <h3 className="text-xl text-black font-medium mb-6">Safety Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center gap-3 mb-2">
                      <Shield className="text-yellow-600" size={20} />
                      <h4 className="text-black font-medium">Fall Detection</h4>
                    </div>
                    <div className="text-sm text-gray-600">Automatically detects falls and alerts emergency contacts</div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-3 mb-2">
                      <Heart className="text-purple-600" size={20} />
                      <h4 className="text-black font-medium">Heart Rate Alert</h4>
                    </div>
                    <div className="text-sm text-gray-600">Monitors for irregular heart rhythms and abnormal rates</div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3 mb-2">
                      <Target className="text-green-600" size={20} />
                      <h4 className="text-black font-medium">Location Sharing</h4>
                    </div>
                    <div className="text-sm text-gray-600">Share your location with trusted contacts during emergencies</div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3 mb-2">
                      <Pill className="text-blue-600" size={20} />
                      <h4 className="text-black font-medium">Medication Alerts</h4>
                    </div>
                    <div className="text-sm text-gray-600">Reminds you to take medications and alerts if missed</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WellnessTrackerScreen;