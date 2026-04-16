import { useState } from "react";
import { ArrowLeft, CheckCircle, XCircle, Trophy, Brain, Heart, Leaf, Dumbbell, Baby, Utensils, Moon, Stethoscope, Pill, Zap } from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface QuizType {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  questions: Question[];
}

interface HealthyQuizScreenProps {
  onBack: () => void;
}

const HealthyQuizScreen = ({ onBack }: HealthyQuizScreenProps) => {
  const [selectedQuizType, setSelectedQuizType] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const quizTypes: QuizType[] = [
    {
      id: 'general-health',
      title: 'General Health',
      description: 'Basic health knowledge and wellness tips',
      icon: Stethoscope,
      color: 'blue',
      questions: [
        {
          id: 1,
          question: "How many glasses of water should an average adult drink per day?",
          options: ["4-5 glasses", "6-7 glasses", "8-10 glasses", "12+ glasses"],
          correctAnswer: 2,
          explanation: "The recommended amount is 8-10 glasses (about 2-2.5 liters) per day to maintain proper hydration."
        },
        {
          id: 2,
          question: "Which vitamin is primarily obtained from sunlight?",
          options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
          correctAnswer: 3,
          explanation: "Vitamin D is synthesized by the skin when exposed to UVB rays from sunlight."
        },
        {
          id: 3,
          question: "How many hours of sleep do adults typically need per night?",
          options: ["5-6 hours", "7-9 hours", "10-11 hours", "4-5 hours"],
          correctAnswer: 1,
          explanation: "Most adults need 7-9 hours of quality sleep per night for optimal health and well-being."
        },
        {
          id: 4,
          question: "Which of these is the best source of omega-3 fatty acids?",
          options: ["Red meat", "Fatty fish", "White bread", "Sugary drinks"],
          correctAnswer: 1,
          explanation: "Fatty fish like salmon, mackerel, and sardines are excellent sources of omega-3 fatty acids."
        },
        {
          id: 5,
          question: "How often should adults engage in moderate physical activity?",
          options: ["Once a week", "Twice a week", "Every other day", "At least 150 minutes per week"],
          correctAnswer: 3,
          explanation: "Adults should get at least 150 minutes of moderate-intensity aerobic activity per week."
        }
      ]
    },
    {
      id: 'nutrition',
      title: 'Nutrition & Diet',
      description: 'Food, vitamins, and healthy eating habits',
      icon: Utensils,
      color: 'green',
      questions: [
        {
          id: 1,
          question: "Which nutrient provides the most calories per gram?",
          options: ["Carbohydrates", "Proteins", "Fats", "Vitamins"],
          correctAnswer: 2,
          explanation: "Fats provide 9 calories per gram, while carbohydrates and proteins provide 4 calories per gram."
        },
        {
          id: 2,
          question: "What is the recommended daily intake of fruits and vegetables?",
          options: ["2-3 servings", "5-9 servings", "10+ servings", "1 serving"],
          correctAnswer: 1,
          explanation: "The recommended intake is 5-9 servings of fruits and vegetables per day for optimal health."
        },
        {
          id: 3,
          question: "Which vitamin helps with iron absorption?",
          options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"],
          correctAnswer: 1,
          explanation: "Vitamin C significantly enhances iron absorption when consumed together."
        },
        {
          id: 4,
          question: "What is the primary function of fiber in the diet?",
          options: ["Energy production", "Muscle building", "Digestive health", "Bone strength"],
          correctAnswer: 2,
          explanation: "Fiber is essential for digestive health, helping with bowel movements and gut bacteria."
        },
        {
          id: 5,
          question: "Which food group should make up the largest portion of your plate?",
          options: ["Proteins", "Vegetables", "Grains", "Dairy"],
          correctAnswer: 1,
          explanation: "Vegetables should make up about half of your plate according to dietary guidelines."
        }
      ]
    },
    {
      id: 'fitness',
      title: 'Fitness & Exercise',
      description: 'Physical activity and workout knowledge',
      icon: Dumbbell,
      color: 'red',
      questions: [
        {
          id: 1,
          question: "How long should you warm up before intense exercise?",
          options: ["1-2 minutes", "5-10 minutes", "15-20 minutes", "30 minutes"],
          correctAnswer: 1,
          explanation: "A proper warm-up should last 5-10 minutes to prepare your muscles and joints."
        },
        {
          id: 2,
          question: "Which type of exercise is best for cardiovascular health?",
          options: ["Weight lifting", "Aerobic exercise", "Stretching", "Balance training"],
          correctAnswer: 1,
          explanation: "Aerobic exercise strengthens the heart and improves cardiovascular endurance."
        },
        {
          id: 3,
          question: "How many days per week should you do strength training?",
          options: ["Every day", "2-3 days", "Once a week", "5-6 days"],
          correctAnswer: 1,
          explanation: "2-3 days per week allows for proper muscle recovery between sessions."
        },
        {
          id: 4,
          question: "What is the target heart rate zone for moderate exercise?",
          options: ["40-50%", "50-70%", "70-85%", "85-95%"],
          correctAnswer: 1,
          explanation: "Moderate exercise should be at 50-70% of your maximum heart rate."
        },
        {
          id: 5,
          question: "Which exercise works the most muscle groups simultaneously?",
          options: ["Bicep curls", "Leg extensions", "Burpees", "Calf raises"],
          correctAnswer: 2,
          explanation: "Burpees are a full-body exercise that work multiple muscle groups at once."
        }
      ]
    },
    {
      id: 'mental-health',
      title: 'Mental Health',
      description: 'Stress, anxiety, and mental wellness',
      icon: Brain,
      color: 'purple',
      questions: [
        {
          id: 1,
          question: "Which technique is most effective for immediate stress relief?",
          options: ["Deep breathing", "Caffeine", "Social media", "Loud music"],
          correctAnswer: 0,
          explanation: "Deep breathing activates the parasympathetic nervous system, reducing stress."
        },
        {
          id: 2,
          question: "How much time should you spend on mindfulness daily?",
          options: ["1 hour", "10-20 minutes", "3-5 minutes", "2 hours"],
          correctAnswer: 1,
          explanation: "Even 10-20 minutes of daily mindfulness can significantly improve mental health."
        },
        {
          id: 3,
          question: "What is a common symptom of chronic stress?",
          options: ["Better sleep", "Improved focus", "Frequent headaches", "Increased energy"],
          correctAnswer: 2,
          explanation: "Chronic stress often manifests as frequent headaches and muscle tension."
        },
        {
          id: 4,
          question: "Which activity is proven to boost mood naturally?",
          options: ["Watching TV", "Regular exercise", "Eating sweets", "Staying indoors"],
          correctAnswer: 1,
          explanation: "Regular exercise releases endorphins, which are natural mood boosters."
        },
        {
          id: 5,
          question: "What percentage of mental health issues start before age 25?",
          options: ["25%", "50%", "75%", "90%"],
          correctAnswer: 2,
          explanation: "About 75% of mental health disorders begin before age 25, emphasizing early intervention."
        }
      ]
    },
    {
      id: 'heart-health',
      title: 'Heart Health',
      description: 'Cardiovascular health and heart disease prevention',
      icon: Heart,
      color: 'pink',
      questions: [
        {
          id: 1,
          question: "What is considered a healthy resting heart rate?",
          options: ["40-60 bpm", "60-100 bpm", "100-120 bpm", "120+ bpm"],
          correctAnswer: 1,
          explanation: "A healthy resting heart rate for adults is typically 60-100 beats per minute."
        },
        {
          id: 2,
          question: "Which food is best for heart health?",
          options: ["Fried chicken", "Fatty fish", "Processed meat", "Sugary snacks"],
          correctAnswer: 1,
          explanation: "Fatty fish rich in omega-3 fatty acids are excellent for heart health."
        },
        {
          id: 3,
          question: "What blood pressure reading is considered normal?",
          options: ["140/90", "120/80", "160/100", "100/60"],
          correctAnswer: 1,
          explanation: "Normal blood pressure is around 120/80 mmHg or lower."
        },
        {
          id: 4,
          question: "Which activity strengthens the heart muscle most?",
          options: ["Sitting", "Aerobic exercise", "Heavy lifting only", "Sleeping"],
          correctAnswer: 1,
          explanation: "Aerobic exercise strengthens the heart muscle and improves circulation."
        },
        {
          id: 5,
          question: "What is the leading risk factor for heart disease?",
          options: ["Age", "High cholesterol", "Smoking", "All of the above"],
          correctAnswer: 3,
          explanation: "Age, high cholesterol, and smoking are all major risk factors for heart disease."
        }
      ]
    }
  ];

  const currentQuizType = quizTypes.find(quiz => quiz.id === selectedQuizType);
  const questions = currentQuizType?.questions || [];

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
    
    setShowResult(true);
    
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setQuizCompleted(true);
      }
    }, 2000);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizCompleted(false);
  };

  const backToQuizSelection = () => {
    setSelectedQuizType(null);
    resetQuiz();
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return "Excellent! You have great health knowledge!";
    if (percentage >= 60) return "Good job! Keep learning about health!";
    if (percentage >= 40) return "Not bad! There's room for improvement!";
    return "Keep studying! Health knowledge is important!";
  };

  if (quizCompleted) {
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
              onClick={backToQuizSelection}
              className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl text-black">Quiz Completed!</h1>
            <div className="w-12"></div>
          </header>

          <div className="flex-1 flex items-center justify-center px-6">
            <div className="bg-white/80 rounded-lg p-8 max-w-md w-full shadow-lg text-center backdrop-blur-sm border border-violet-200">
              <Trophy className="mx-auto mb-4 text-yellow-500" size={64} />
              <h2 className="text-2xl text-black mb-4">Quiz Complete!</h2>
              <div className="text-4xl text-violet-600 mb-2">{score}/{questions.length}</div>
              <p className="text-black mb-6">{getScoreMessage()}</p>
              
              <div className="space-y-3">
                <button
                  onClick={resetQuiz}
                  className="w-full bg-gradient-to-r from-violet-500 to-purple-600 text-white py-3 rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Try Again
                </button>
                <button
                  onClick={backToQuizSelection}
                  className="w-full border border-violet-300 text-black py-3 rounded-lg hover:bg-violet-100 transition-colors"
                >
                  Choose Another Quiz
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show quiz selection screen if no quiz type is selected
  if (!selectedQuizType) {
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
            <h1 className="text-xl text-black">Choose Your Quiz</h1>
            <div className="w-12"></div>
          </header>

          <div className="flex-1 px-6 py-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl text-black mb-2">Health Knowledge Quizzes</h2>
                <p className="text-black">Test your knowledge on various health topics</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {quizTypes.map((quiz) => {
                  const IconComponent = quiz.icon;
                  return (
                    <div
                      key={quiz.id}
                      onClick={() => setSelectedQuizType(quiz.id)}
                      className="bg-white/80 rounded-lg p-4 shadow-lg cursor-pointer hover:shadow-xl transition-all transform hover:scale-105 border-2 border-violet-200 hover:border-violet-300 backdrop-blur-sm"
                    >
                      <div className="bg-violet-100 p-3 rounded-full mb-3 mx-auto w-fit">
                        <IconComponent className="text-violet-600" size={24} />
                      </div>
                      <h3 className="text-black text-center mb-2 text-sm">
                        {quiz.title}
                      </h3>
                      <p className="text-xs text-black text-center leading-tight">
                        {quiz.description}
                      </p>
                      <div className="mt-3 text-center">
                        <span className="text-xs bg-violet-100 px-2 py-1 rounded-full text-violet-600">
                          {quiz.questions.length} Questions
                        </span>
                      </div>
                    </div>
                  );
                })}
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
        {/* Header */}
        <header className="flex items-center justify-between p-6">
          <button
            onClick={backToQuizSelection}
            className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl text-black">{currentQuizType?.title}</h1>
          <div className="bg-gradient-to-r from-violet-500 to-purple-600 text-white px-3 py-1 rounded-full">
            {currentQuestion + 1}/{questions.length}
          </div>
        </header>

        <div className="flex-1 px-6 py-4">
          {/* Progress Bar */}
          <div className="bg-white/80 rounded-full h-2 mb-6 overflow-hidden backdrop-blur-sm">
            <div 
              className="bg-gradient-to-r from-violet-500 to-purple-600 h-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>

          {/* Question Card */}
          <div className="bg-white/80 rounded-lg p-6 shadow-lg mb-6 backdrop-blur-sm border border-violet-200">
            <h2 className="text-lg text-black mb-6">
              {questions[currentQuestion].question}
            </h2>

            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showResult}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    selectedAnswer === index
                      ? showResult
                        ? index === questions[currentQuestion].correctAnswer
                          ? 'border-green-500 bg-green-50 text-green-700'
                          : 'border-red-500 bg-red-50 text-red-700'
                        : 'border-violet-500 bg-violet-50 text-violet-700'
                      : showResult && index === questions[currentQuestion].correctAnswer
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-violet-200 hover:border-violet-300 hover:bg-violet-50 text-black'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showResult && (
                      <>
                        {index === questions[currentQuestion].correctAnswer && (
                          <CheckCircle className="text-green-500" size={20} />
                        )}
                        {selectedAnswer === index && index !== questions[currentQuestion].correctAnswer && (
                          <XCircle className="text-red-500" size={20} />
                        )}
                      </>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {showResult && (
              <div className="mt-6 p-4 bg-violet-50 border border-violet-200 rounded-lg">
                <p className="text-black">
                  <strong>Explanation:</strong> {questions[currentQuestion].explanation}
                </p>
              </div>
            )}

            {!showResult && selectedAnswer !== null && (
              <button
                onClick={handleNextQuestion}
                className="mt-6 w-full bg-gradient-to-r from-violet-500 to-purple-600 text-white py-3 rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthyQuizScreen;