import { useState } from "react";
import { ArrowLeft, Apple, Beef, Fish, Wheat, Milk, TreePine, Carrot, Bean, Grape, Coffee, Droplets, Pill, Leaf, Salad, Cookie } from "lucide-react";

interface NutritionInfo {
  id: string;
  title: string;
  icon: any;
  color: string;
  description: string;
  benefits: string[];
  sources: string[];
  dailyAmount: string;
  deficiencySymptoms?: string[];
  tips?: string[];
}

interface NutritionGuideScreenProps {
  onBack: () => void;
}

const NutritionGuideScreen = ({ onBack }: NutritionGuideScreenProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const nutritionCategories: NutritionInfo[] = [
    {
      id: 'vitamins',
      title: 'Vitamins',
      icon: Pill,
      color: 'purple',
      description: 'Essential micronutrients that support various body functions and metabolic processes',
      benefits: [
        'Boost immune system function',
        'Support energy metabolism and cellular processes',
        'Maintain healthy skin, hair, and nails',
        'Support bone health and calcium absorption',
        'Aid in wound healing and tissue repair',
        'Act as antioxidants protecting against free radicals',
        'Support nervous system function',
        'Help in blood clotting and circulation'
      ],
      sources: [
        'Vitamin A: Carrots, sweet potatoes, spinach, liver, eggs',
        'Vitamin C: Citrus fruits, berries, bell peppers, broccoli, tomatoes',
        'Vitamin D: Sunlight exposure, fatty fish, fortified milk, eggs',
        'Vitamin E: Nuts, seeds, vegetable oils, avocados, spinach',
        'B Vitamins: Whole grains, meat, dairy, leafy greens, legumes',
        'Vitamin K: Leafy greens, broccoli, brussels sprouts, cabbage',
        'Folate: Leafy greens, citrus fruits, fortified grains, legumes',
        'Biotin: Eggs, nuts, seeds, sweet potatoes, spinach'
      ],
      dailyAmount: 'Varies by vitamin - follow RDA guidelines. Most adults need a variety from different food sources daily.',
      deficiencySymptoms: [
        'Fatigue and weakness',
        'Poor immune function',
        'Slow wound healing',
        'Night blindness (Vitamin A)',
        'Scurvy symptoms (Vitamin C)',
        'Rickets or osteomalacia (Vitamin D)'
      ],
      tips: [
        'Eat a colorful variety of fruits and vegetables',
        'Don\'t overcook vegetables to preserve vitamins',
        'Store produce properly to maintain nutrient content',
        'Consider supplements only if dietary intake is insufficient'
      ]
    },
    {
      id: 'proteins',
      title: 'Proteins',
      icon: Beef,
      color: 'red',
      description: 'Essential macronutrients that serve as building blocks for muscles, organs, enzymes, and immune system components',
      benefits: [
        'Build and repair muscle tissue',
        'Support immune system function',
        'Maintain healthy hair, skin, and nails',
        'Produce essential enzymes and hormones',
        'Provide energy when carbohydrates are insufficient',
        'Support wound healing and recovery',
        'Maintain proper pH balance in blood',
        'Transport nutrients throughout the body'
      ],
      sources: [
        'Complete proteins: Eggs, fish, poultry, dairy, quinoa, soy',
        'Lean meats: Chicken breast, turkey, lean beef, pork tenderloin',
        'Fish and seafood: Salmon, tuna, sardines, shrimp, cod',
        'Plant proteins: Beans, lentils, chickpeas, tofu, tempeh',
        'Nuts and seeds: Almonds, walnuts, chia seeds, hemp seeds',
        'Dairy products: Greek yogurt, cottage cheese, milk, cheese',
        'Protein powders: Whey, casein, plant-based options'
      ],
      dailyAmount: '0.8g per kg of body weight for sedentary adults, 1.2-2.0g per kg for active individuals',
      deficiencySymptoms: [
        'Muscle weakness and loss',
        'Slow wound healing',
        'Frequent infections',
        'Hair loss or changes',
        'Swelling (edema)',
        'Fatigue and weakness'
      ],
      tips: [
        'Include protein at every meal',
        'Combine plant proteins for complete amino acid profiles',
        'Post-workout protein consumption aids muscle recovery',
        'Spread protein intake throughout the day for optimal absorption'
      ]
    },
    {
      id: 'carbohydrates',
      title: 'Carbohydrates',
      icon: Wheat,
      color: 'yellow',
      description: 'Primary energy source for the body and brain, available as simple sugars, starches, and fiber',
      benefits: [
        'Provide quick and sustained energy',
        'Fuel brain and nervous system function',
        'Support muscle function during exercise',
        'Aid in digestion through fiber content',
        'Help preserve protein for tissue building',
        'Support mood and cognitive function',
        'Provide essential nutrients when from whole sources',
        'Help regulate blood sugar when consumed properly'
      ],
      sources: [
        'Whole grains: Brown rice, oats, quinoa, barley, whole wheat',
        'Starchy vegetables: Sweet potatoes, potatoes, corn, squash',
        'Fruits: Bananas, apples, berries, oranges, grapes',
        'Legumes: Beans, lentils, peas, chickpeas',
        'Dairy: Milk, yogurt (contains lactose)',
        'Vegetables: All vegetables contain some carbohydrates',
        'Avoid: Refined sugars, white bread, sugary drinks'
      ],
      dailyAmount: '45-65% of total daily calories, emphasis on complex carbohydrates and fiber',
      deficiencySymptoms: [
        'Fatigue and weakness',
        'Difficulty concentrating',
        'Mood changes and irritability',
        'Muscle weakness',
        'Constipation (low fiber)',
        'Ketosis (very low carb intake)'
      ],
      tips: [
        'Choose complex carbs over simple sugars',
        'Include high-fiber foods for digestive health',
        'Time carb intake around physical activity',
        'Read labels to avoid hidden sugars'
      ]
    },
    {
      id: 'healthy-fats',
      title: 'Healthy Fats',
      icon: Fish,
      color: 'blue',
      description: 'Essential fatty acids that support heart health, brain function, and hormone production',
      benefits: [
        'Support cardiovascular health',
        'Improve brain function and memory',
        'Reduce inflammation throughout the body',
        'Help absorb fat-soluble vitamins (A, D, E, K)',
        'Maintain healthy cell membranes',
        'Support hormone production',
        'Provide sustained energy',
        'Improve skin and hair health'
      ],
      sources: [
        'Omega-3 rich: Fatty fish, walnuts, flaxseeds, chia seeds',
        'Monounsaturated: Olive oil, avocados, almonds, olives',
        'Polyunsaturated: Sunflower seeds, safflower oil, corn oil',
        'Medium-chain triglycerides: Coconut oil, palm kernel oil',
        'Nuts and seeds: Almonds, walnuts, pecans, pumpkin seeds',
        'Fatty fish: Salmon, mackerel, sardines, anchovies',
        'Plant oils: Extra virgin olive oil, avocado oil, flaxseed oil'
      ],
      dailyAmount: '20-35% of total daily calories, emphasizing omega-3 and monounsaturated fats',
      deficiencySymptoms: [
        'Dry, scaly skin',
        'Hair loss or dull hair',
        'Poor wound healing',
        'Frequent infections',
        'Depression or mood changes',
        'Poor concentration'
      ],
      tips: [
        'Limit saturated and trans fats',
        'Include omega-3 rich foods 2-3 times per week',
        'Use olive oil for cooking and salads',
        'Choose nuts and seeds as healthy snacks'
      ]
    },
    {
      id: 'hydration',
      title: 'Hydration',
      icon: Droplets,
      color: 'cyan',
      description: 'Essential for all bodily functions, temperature regulation, and maintaining optimal health',
      benefits: [
        'Regulates body temperature through sweating',
        'Transports nutrients and oxygen to cells',
        'Removes waste products through kidneys',
        'Lubricates joints and tissues',
        'Maintains healthy blood pressure',
        'Supports digestive function',
        'Keeps skin healthy and hydrated',
        'Improves cognitive function and mood'
      ],
      sources: [
        'Pure water (best choice for hydration)',
        'Herbal teas (caffeine-free options)',
        'Fresh fruit juices (in moderation, diluted)',
        'Water-rich foods: Watermelon, cucumber, lettuce, soup',
        'Coconut water (natural electrolytes)',
        'Sparkling water (unsweetened)',
        'Milk and plant-based milk alternatives'
      ],
      dailyAmount: '8-10 glasses (2-2.5 liters) per day, more during exercise or hot weather',
      deficiencySymptoms: [
        'Thirst and dry mouth',
        'Dark yellow urine',
        'Fatigue and dizziness',
        'Headaches',
        'Constipation',
        'Dry skin and lips'
      ],
      tips: [
        'Start your day with a glass of water',
        'Carry a water bottle throughout the day',
        'Eat water-rich fruits and vegetables',
        'Monitor urine color as a hydration indicator'
      ]
    },
    {
      id: 'fruits-vegetables',
      title: 'Fruits & Vegetables',
      icon: Apple,
      color: 'green',
      description: 'Nutrient-dense foods packed with vitamins, minerals, antioxidants, and fiber',
      benefits: [
        'Provide essential vitamins and minerals',
        'Rich in antioxidants that fight free radicals',
        'Support digestive health with fiber',
        'Reduce risk of chronic diseases',
        'Boost immune system function',
        'Support healthy weight management',
        'Improve skin health and appearance',
        'Enhance energy levels naturally'
      ],
      sources: [
        'Colorful vegetables: Bell peppers, carrots, broccoli, beets',
        'Leafy greens: Spinach, kale, arugula, swiss chard',
        'Citrus fruits: Oranges, lemons, grapefruits, limes',
        'Berries: Blueberries, strawberries, raspberries, blackberries',
        'Tropical fruits: Mango, papaya, pineapple, kiwi',
        'Cruciferous vegetables: Broccoli, cauliflower, cabbage',
        'Root vegetables: Sweet potatoes, beets, turnips, radishes'
      ],
      dailyAmount: '5-9 servings per day (2-4 fruits, 3-5 vegetables), variety of colors recommended',
      deficiencySymptoms: [
        'Poor immune function',
        'Slow wound healing',
        'Fatigue and low energy',
        'Digestive issues',
        'Higher disease risk',
        'Poor skin health'
      ],
      tips: [
        'Eat a rainbow of colors daily',
        'Include fruits and vegetables at every meal',
        'Choose seasonal and local produce when possible',
        'Try new varieties to increase nutrient diversity'
      ]
    },
    {
      id: 'dairy-alternatives',
      title: 'Dairy & Alternatives',
      icon: Milk,
      color: 'indigo',
      description: 'Important sources of calcium, protein, and other essential nutrients for bone health',
      benefits: [
        'Strengthen bones and teeth with calcium',
        'Provide high-quality complete protein',
        'Support muscle function and recovery',
        'Rich in vitamin B12 and riboflavin',
        'May support healthy weight management',
        'Provide probiotics (fermented dairy)',
        'Support cardiovascular health (low-fat options)',
        'Contribute to daily protein needs'
      ],
      sources: [
        'Low-fat dairy: Skim milk, low-fat yogurt, part-skim cheese',
        'Plant-based alternatives: Almond, soy, oat, rice, coconut milk',
        'Fortified alternatives: Calcium and vitamin D enriched',
        'Fermented dairy: Kefir, Greek yogurt, probiotic yogurt',
        'Non-dairy calcium sources: Leafy greens, tahini, sardines',
        'Protein-rich options: Greek yogurt, cottage cheese, ricotta'
      ],
      dailyAmount: '2-3 servings per day (1 cup milk, 1 oz cheese, 1 cup yogurt)',
      deficiencySymptoms: [
        'Weak or brittle bones',
        'Dental problems',
        'Muscle cramps',
        'Osteoporosis risk',
        'Poor wound healing',
        'Fatigue (B12 deficiency)'
      ],
      tips: [
        'Choose low-fat or fat-free dairy options',
        'If lactose intolerant, try lactose-free or plant alternatives',
        'Include fermented dairy for probiotic benefits',
        'Ensure plant alternatives are fortified with calcium and B12'
      ]
    },
    {
      id: 'fiber',
      title: 'Dietary Fiber',
      icon: Leaf,
      color: 'emerald',
      description: 'Indigestible plant compounds that support digestive health and overall wellness',
      benefits: [
        'Promotes healthy digestion and regular bowel movements',
        'Helps control blood sugar levels',
        'Lowers cholesterol levels',
        'Supports healthy weight management',
        'Feeds beneficial gut bacteria',
        'Reduces risk of heart disease',
        'May reduce cancer risk',
        'Increases satiety and fullness'
      ],
      sources: [
        'Whole grains: Oats, brown rice, quinoa, whole wheat bread',
        'Legumes: Beans, lentils, chickpeas, split peas',
        'Fruits: Apples with skin, pears, raspberries, figs',
        'Vegetables: Artichokes, broccoli, brussels sprouts',
        'Nuts and seeds: Almonds, chia seeds, flaxseeds',
        'Root vegetables: Sweet potatoes, carrots, beets'
      ],
      dailyAmount: '25-35 grams per day for adults, gradually increase intake',
      deficiencySymptoms: [
        'Constipation',
        'Irregular bowel movements',
        'High cholesterol',
        'Blood sugar spikes',
        'Increased hunger',
        'Poor gut health'
      ],
      tips: [
        'Increase fiber intake gradually to avoid digestive discomfort',
        'Drink plenty of water with high-fiber foods',
        'Choose whole fruits over juices',
        'Read labels to find high-fiber options'
      ]
    },
    {
      id: 'antioxidants',
      title: 'Antioxidants',
      icon: Salad,
      color: 'teal',
      description: 'Compounds that protect cells from damage caused by free radicals and oxidative stress',
      benefits: [
        'Protect against cellular damage',
        'Reduce inflammation throughout the body',
        'Support immune system function',
        'May slow aging process',
        'Reduce risk of chronic diseases',
        'Support brain health and cognitive function',
        'Protect skin from UV damage',
        'Support eye health'
      ],
      sources: [
        'Berries: Blueberries, goji berries, cranberries, acai',
        'Dark leafy greens: Spinach, kale, swiss chard',
        'Colorful fruits: Pomegranates, cherries, grapes',
        'Spices: Turmeric, cinnamon, oregano, cloves',
        'Nuts: Walnuts, pecans, hazelnuts',
        'Dark chocolate: 70% cacao or higher',
        'Green tea and herbal teas'
      ],
      dailyAmount: 'No specific RDA, aim for variety of colorful plant foods daily',
      deficiencySymptoms: [
        'Increased inflammation',
        'Poor immune function',
        'Premature aging signs',
        'Higher disease risk',
        'Poor recovery from exercise',
        'Skin problems'
      ],
      tips: [
        'Eat a variety of colorful foods',
        'Include berries in your daily diet',
        'Don\'t overcook vegetables to preserve antioxidants',
        'Green tea is an excellent antioxidant source'
      ]
    },
    {
      id: 'healthy-snacks',
      title: 'Healthy Snacks',
      icon: Cookie,
      color: 'orange',
      description: 'Nutritious between-meal options that provide energy and essential nutrients',
      benefits: [
        'Maintain steady blood sugar levels',
        'Prevent overeating at main meals',
        'Provide sustained energy',
        'Support metabolism',
        'Contribute to daily nutrient needs',
        'Improve concentration and mood',
        'Support weight management goals',
        'Satisfy cravings healthily'
      ],
      sources: [
        'Protein-rich: Greek yogurt, nuts, hard-boiled eggs',
        'Fiber-rich: Apples with almond butter, vegetables with hummus',
        'Whole grains: Oatmeal, whole grain crackers, popcorn',
        'Healthy fats: Avocado toast, trail mix, olives',
        'Fruits: Fresh berries, banana, orange slices',
        'Vegetables: Carrot sticks, cucumber, bell pepper strips'
      ],
      dailyAmount: '1-2 healthy snacks per day, 150-200 calories each',
      deficiencySymptoms: [
        'Energy crashes between meals',
        'Overeating at main meals',
        'Poor concentration',
        'Irritability and mood swings',
        'Cravings for unhealthy foods',
        'Blood sugar fluctuations'
      ],
      tips: [
        'Plan snacks ahead of time',
        'Combine protein with fiber for satiety',
        'Keep healthy snacks readily available',
        'Listen to hunger cues, not boredom'
      ]
    }
  ];

  const selectedNutrition = nutritionCategories.find(cat => cat.id === selectedCategory);

  if (selectedCategory && selectedNutrition) {
    const IconComponent = selectedNutrition.icon;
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
              onClick={() => setSelectedCategory(null)}
              className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl text-black">{selectedNutrition.title}</h1>
            <div className="w-12"></div>
          </header>

          <div className="flex-1 px-6 py-4 overflow-y-auto">
            <div className="max-w-2xl mx-auto">
              <div className="bg-white/80 rounded-lg p-6 shadow-lg mb-6 backdrop-blur-sm border border-violet-200">
                <div className="bg-violet-100 p-4 rounded-full w-fit mx-auto mb-4">
                  <IconComponent className="text-violet-600" size={32} />
                </div>
                <p className="text-black text-center leading-relaxed">
                  {selectedNutrition.description}
                </p>
              </div>

              <div className="bg-white/80 rounded-lg p-6 shadow-lg mb-6 backdrop-blur-sm border border-violet-200">
                <h3 className="text-lg text-black mb-4">Health Benefits</h3>
                <ul className="space-y-2">
                  {selectedNutrition.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-violet-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-black">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/80 rounded-lg p-6 shadow-lg mb-6 backdrop-blur-sm border border-violet-200">
                <h3 className="text-lg text-black mb-4">Best Sources</h3>
                <ul className="space-y-2">
                  {selectedNutrition.sources.map((source, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-violet-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-black">{source}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/80 rounded-lg p-6 shadow-lg mb-6 backdrop-blur-sm border border-violet-200">
                <h3 className="text-lg text-black mb-4">Daily Recommendation</h3>
                <p className="text-black bg-violet-50 p-4 rounded-lg border border-violet-200">
                  {selectedNutrition.dailyAmount}
                </p>
              </div>

              {selectedNutrition.deficiencySymptoms && (
                <div className="bg-white/80 rounded-lg p-6 shadow-lg mb-6 backdrop-blur-sm border border-violet-200">
                  <h3 className="text-lg text-black mb-4">Signs of Deficiency</h3>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <ul className="space-y-2">
                      {selectedNutrition.deficiencySymptoms.map((symptom, index) => (
                        <li key={index} className="flex items-start">
                          <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-red-800">{symptom}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {selectedNutrition.tips && (
                <div className="bg-white/80 rounded-lg p-6 shadow-lg backdrop-blur-sm border border-violet-200">
                  <h3 className="text-lg text-black mb-4">Helpful Tips</h3>
                  <div className="bg-violet-50 border border-violet-200 rounded-lg p-4">
                    <ul className="space-y-2">
                      {selectedNutrition.tips.map((tip, index) => (
                        <li key={index} className="flex items-start">
                          <div className="w-2 h-2 bg-violet-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-violet-800">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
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
            className="bg-gradient-to-r from-violet-500 to-purple-600 text-white p-3 rounded-full hover:from-violet-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl text-black">Nutrition Guide</h1>
          <div className="w-12"></div>
        </header>

        <div className="flex-1 px-6 py-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl text-black mb-2">Complete Nutrition Guide</h2>
              <p className="text-black">Learn about essential nutrients for optimal health</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {nutritionCategories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <div
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className="bg-white/80 rounded-lg p-6 shadow-lg cursor-pointer hover:shadow-xl transition-all transform hover:scale-105 backdrop-blur-sm border border-violet-200 hover:border-violet-300"
                  >
                    <div className="bg-violet-100 p-4 rounded-full w-fit mx-auto mb-4">
                      <IconComponent className="text-violet-600" size={28} />
                    </div>
                    <h3 className="text-black text-center mb-3">
                      {category.title}
                    </h3>
                    <p className="text-sm text-black text-center leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NutritionGuideScreen;