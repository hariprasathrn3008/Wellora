import { ArrowLeft, CheckCircle, Clock, Target } from "lucide-react";

interface HabitDetailScreenProps {
  habitId: string;
  onBack: () => void;
}

const HabitDetailScreen = ({ habitId, onBack }: HabitDetailScreenProps) => {
  const habitDetails: Record<string, any> = {
    "healthy-food": {
      title: "Healthy Food Guide",
      subtitle: "Build better eating habits",
      tips: [
        "Start your day with a protein-rich breakfast",
        "Fill half your plate with vegetables at lunch and dinner",
        "Choose whole grains like quinoa, brown rice, and oats",
        "Include healthy fats like avocados, nuts, and olive oil",
        "Limit processed foods and added sugars",
        "Eat mindfully without distractions",
        "Plan and prep meals in advance",
        "Keep healthy snacks readily available"
      ],
      recipes: [
        {
          name: "Quinoa Buddha Bowl",
          ingredients: "Quinoa, roasted vegetables, chickpeas, tahini dressing",
          time: "25 minutes"
        },
        {
          name: "Green Smoothie",
          ingredients: "Spinach, banana, mango, chia seeds, almond milk",
          time: "5 minutes"
        },
        {
          name: "Baked Salmon with Veggies",
          ingredients: "Salmon fillet, broccoli, sweet potato, olive oil",
          time: "30 minutes"
        }
      ]
    },
    "mental-health": {
      title: "Mental Health Support",
      subtitle: "Nurture your mind and well-being",
      tips: [
        "Practice deep breathing exercises daily",
        "Start a gratitude journal",
        "Set boundaries with work and social media",
        "Engage in activities you enjoy",
        "Connect with supportive friends and family",
        "Consider professional help when needed",
        "Practice self-compassion",
        "Get regular physical exercise"
      ],
      exercises: [
        {
          name: "5-Minute Meditation",
          description: "Focus on your breath and let thoughts pass by",
          time: "5 minutes"
        },
        {
          name: "Gratitude Practice",
          description: "Write down 3 things you're grateful for",
          time: "10 minutes"
        },
        {
          name: "Progressive Muscle Relaxation",
          description: "Tense and release muscle groups systematically",
          time: "15 minutes"
        }
      ]
    }
  };

  const habit = habitDetails[habitId];

  if (!habit) {
    return (
      <div className="min-h-screen bg-blue-500 flex items-center justify-center">
        <div className="text-white text-center">
          <h2 className="text-xl mb-4">Habit not found</h2>
          <button
            onClick={onBack}
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-900 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-6">
        <button
          onClick={onBack}
          className="bg-black text-white p-3 rounded-full hover:bg-gray-800 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl text-gray-800">{habit.title}</h1>
        <div className="w-12"></div>
      </header>

      <div className="flex-1 px-6 py-4 space-y-6">
        {/* Introduction */}
        <div className="bg-white rounded-lg p-6 shadow-lg">
          <h2 className="text-xl font-medium text-gray-800 mb-2">{habit.title}</h2>
          <p className="text-gray-600">{habit.subtitle}</p>
        </div>

        {/* Tips Section */}
        <div className="bg-white rounded-lg p-6 shadow-lg">
          <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
            <Target className="mr-2 text-blue-600" size={20} />
            Essential Tips
          </h3>
          <div className="space-y-3">
            {habit.tips.map((tip: string, index: number) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="text-green-500 mr-3 mt-0.5 flex-shrink-0" size={16} />
                <p className="text-gray-700">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recipes Section (for healthy-food) */}
        {habit.recipes && (
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <Clock className="mr-2 text-blue-600" size={20} />
              Quick Healthy Recipes
            </h3>
            <div className="space-y-4">
              {habit.recipes.map((recipe: any, index: number) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-800">{recipe.name}</h4>
                    <span className="text-sm text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      {recipe.time}
                    </span>
                  </div>
                  <p className="text-gray-600">{recipe.ingredients}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Exercises Section (for mental-health) */}
        {habit.exercises && (
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <Clock className="mr-2 text-blue-600" size={20} />
              Mental Health Exercises
            </h3>
            <div className="space-y-4">
              {habit.exercises.map((exercise: any, index: number) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-800">{exercise.name}</h4>
                    <span className="text-sm text-purple-600 bg-purple-50 px-2 py-1 rounded">
                      {exercise.time}
                    </span>
                  </div>
                  <p className="text-gray-600">{exercise.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="bg-white rounded-lg p-6 shadow-lg">
          <button className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Start Your Journey Today
          </button>
        </div>
      </div>
    </div>
  );
};

export default HabitDetailScreen;