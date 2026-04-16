import { useState } from "react";
import { ArrowLeft, MapPin, Search, Star, Navigation, Dumbbell, Heart, TreePine, Users, Pill } from "lucide-react";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  distance: string;
  address: string;
  phone: string;
}

interface HealthCenter {
  id: string;
  name: string;
  type: 'gym' | 'yoga' | 'wellness' | 'spa';
  rating: number;
  distance: string;
  address: string;
  phone: string;
  services: string[];
}

interface LocationScreenProps {
  onBack: () => void;
}

const LocationScreen = ({ onBack }: LocationScreenProps) => {
  const [userLocation, setUserLocation] = useState("");
  const [showMap, setShowMap] = useState(false);
  const [activeTab, setActiveTab] = useState<'doctors' | 'wellness'>('doctors');
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [appointmentData, setAppointmentData] = useState({
    patientName: "",
    doctorName: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: ""
  });

  const [nearbyDoctors] = useState<Doctor[]>([
    {
      id: "1",
      name: "Dr. Priya Sharma",
      specialty: "Cardiologist",
      rating: 4.8,
      distance: "0.5 km",
      address: "Apollo Hospital, Greams Road, Chennai",
      phone: "+91 9876543210"
    },
    {
      id: "2",
      name: "Dr. Rajesh Kumar",
      specialty: "General Physician",
      rating: 4.7,
      distance: "0.8 km", 
      address: "Fortis Malar Hospital, Adyar, Chennai",
      phone: "+91 9876543211"
    },
    {
      id: "3",
      name: "Dr. Anita Patel",
      specialty: "Dermatologist",
      rating: 4.9,
      distance: "1.2 km",
      address: "MIOT International, Manapakkam, Chennai",
      phone: "+91 9876543212"
    },
    {
      id: "4",
      name: "Dr. Suresh Menon",
      specialty: "Orthopedic Surgeon",
      rating: 4.6,
      distance: "1.5 km",
      address: "Global Health City, Perumbakkam, Chennai",
      phone: "+91 9876543213"
    },
    {
      id: "5",
      name: "Dr. Kavitha Reddy",
      specialty: "Pediatrician",
      rating: 4.8,
      distance: "1.8 km",
      address: "Rainbow Children's Hospital, Chromepet, Chennai",
      phone: "+91 9876543214"
    },
    {
      id: "6",
      name: "Dr. Arun Krishnan",
      specialty: "Neurologist",
      rating: 4.7,
      distance: "2.1 km",
      address: "Vijaya Health Centre, Vadapalani, Chennai",
      phone: "+91 9876543215"
    },
    {
      id: "7",
      name: "Dr. Meera Joshi",
      specialty: "Gynecologist",
      rating: 4.9,
      distance: "2.3 km",
      address: "Cloudnine Hospital, Alwarpet, Chennai",
      phone: "+91 9876543216"
    },
    {
      id: "8",
      name: "Dr. Vikram Singh",
      specialty: "Gastroenterologist",
      rating: 4.5,
      distance: "2.6 km",
      address: "Dr. Kamakshi Memorial Hospital, Pallikaranai, Chennai",
      phone: "+91 9876543217"
    },
    {
      id: "9",
      name: "Dr. Lakshmi Nair",
      specialty: "Ophthalmologist",
      rating: 4.8,
      distance: "2.9 km",
      address: "Sankara Nethralaya, Nungambakkam, Chennai",
      phone: "+91 9876543218"
    },
    {
      id: "10",
      name: "Dr. Ravi Chandran",
      specialty: "ENT Specialist",
      rating: 4.6,
      distance: "3.2 km",
      address: "Stanley Medical College, Royapuram, Chennai",
      phone: "+91 9876543219"
    }
  ]);

  const [healthCenters] = useState<HealthCenter[]>([
    {
      id: "1",
      name: "Gold's Gym Anna Nagar",
      type: "gym",
      rating: 4.7,
      distance: "0.3 km",
      address: "Second Avenue, Anna Nagar East, Chennai",
      phone: "+91 44 1234 5678",
      services: ["Weight Training", "Cardio", "Personal Training", "Group Classes", "Spinning", "CrossFit"]
    },
    {
      id: "2", 
      name: "Isha Yoga Center",
      type: "yoga",
      rating: 4.9,
      distance: "0.6 km",
      address: "Pondy Bazaar, T.Nagar, Chennai",
      phone: "+91 44 2345 6789",
      services: ["Hatha Yoga", "Vinyasa Flow", "Meditation", "Pranayama", "Yoga Therapy", "Inner Engineering"]
    },
    {
      id: "3",
      name: "Apollo Wellness Hub",
      type: "wellness",
      rating: 4.8,
      distance: "1.1 km",
      address: "Lattice Bridge Road, Adyar, Chennai",
      phone: "+91 44 3456 7890",
      services: ["Physiotherapy", "Nutrition Counseling", "Health Checkups", "Massage Therapy", "Rehabilitation", "Dietician Consultation"]
    },
    {
      id: "4",
      name: "Ayush Wellness Spa",
      type: "spa",
      rating: 4.6,
      distance: "1.4 km",
      address: "Velachery Main Road, Chennai",
      phone: "+91 44 4567 8901",
      services: ["Ayurvedic Treatment", "Spa Therapy", "Detox Programs", "Aromatherapy", "Panchakarma", "Stress Relief"]
    },
    {
      id: "5",
      name: "Fitness First Premium",
      type: "gym",
      rating: 4.5,
      distance: "1.8 km",
      address: "Arcot Road, Porur, Chennai",
      phone: "+91 44 5678 9012",
      services: ["Powerlifting", "CrossFit", "Zumba", "Functional Training", "Swimming Pool", "Steam & Sauna"]
    },
    {
      id: "6",
      name: "Art of Living Center",
      type: "yoga",
      rating: 4.8,
      distance: "2.2 km",
      address: "Besant Nagar Beach Road, Chennai",
      phone: "+91 44 6789 0123",
      services: ["Ashtanga Yoga", "Yin Yoga", "Meditation Retreats", "Yoga Therapy", "Sudarshan Kriya", "Breathing Techniques"]
    },
    {
      id: "7",
      name: "Matrix Fitness Studio",
      type: "gym",
      rating: 4.4,
      distance: "2.5 km",
      address: "OMR Road, Thoraipakkam, Chennai",
      phone: "+91 44 7890 1234",
      services: ["HIIT Training", "Pilates", "TRX", "Boxing", "Yoga Classes", "Nutrition Guidance"]
    },
    {
      id: "8",
      name: "Tranquil Wellness Center",
      type: "wellness",
      rating: 4.7,
      distance: "2.8 km",
      address: "ECR Main Road, Thiruvanmiyur, Chennai",
      phone: "+91 44 8901 2345",
      services: ["Mental Health Counseling", "Stress Management", "Life Coaching", "Meditation Classes", "Wellness Workshops", "Mindfulness Training"]
    },
    {
      id: "9",
      name: "Pure Yoga Studio",
      type: "yoga",
      rating: 4.6,
      distance: "3.1 km",
      address: "Cathedral Road, Gopalapuram, Chennai",
      phone: "+91 44 9012 3456",
      services: ["Hot Yoga", "Power Yoga", "Restorative Yoga", "Prenatal Yoga", "Senior Yoga", "Yoga Teacher Training"]
    },
    {
      id: "10",
      name: "Vedic Healing Spa",
      type: "spa",
      rating: 4.5,
      distance: "3.4 km",
      address: "GST Road, Chrompet, Chennai",
      phone: "+91 44 0123 4567",
      services: ["Traditional Massage", "Herbal Treatments", "Reflexology", "Acupuncture", "Cupping Therapy", "Energy Healing"]
    },
    {
      id: "11",
      name: "Elite Fitness Club",
      type: "gym",
      rating: 4.3,
      distance: "3.7 km",
      address: "Mount Road, Nandanam, Chennai",
      phone: "+91 44 1357 2468",
      services: ["Olympic Weightlifting", "Bodybuilding", "Cardio Theatre", "Group Fitness", "Personal Training", "Nutrition Counseling"]
    },
    {
      id: "12",
      name: "Holistic Wellness Institute",
      type: "wellness",
      rating: 4.9,
      distance: "4.0 km",
      address: "Neelankarai Main Road, Chennai",
      phone: "+91 44 2468 1357",
      services: ["Naturopathy", "Homeopathy", "Acupuncture", "Chiropractic Care", "Nutritional Therapy", "Preventive Healthcare"]
    }
  ]);

  const handleLocationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userLocation.trim()) {
      setShowMap(true);
    }
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation("Current Location");
          setShowMap(true);
        },
        (error) => {
          console.error("Error getting location:", error);
          setUserLocation("Unable to get current location");
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const getHealthCenterIcon = (type: string) => {
    switch (type) {
      case 'gym': return Dumbbell;
      case 'yoga': return TreePine;
      case 'wellness': return Heart;
      case 'spa': return Users;
      default: return MapPin;
    }
  };

  const getHealthCenterColor = (type: string) => {
    switch (type) {
      case 'gym': return 'red';
      case 'yoga': return 'green';
      case 'wellness': return 'violet';
      case 'spa': return 'purple';
      default: return 'gray';
    }
  };

  const handleAppointmentInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAppointmentData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAppointmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Appointment booked:", appointmentData);
    alert(`Appointment booked successfully!\n\nPatient: ${appointmentData.patientName}\nDoctor: ${appointmentData.doctorName}\nDate: ${appointmentData.appointmentDate}\nTime: ${appointmentData.appointmentTime}\nReason: ${appointmentData.reason}`);
    setShowAppointmentForm(false);
    setAppointmentData({
      patientName: "",
      doctorName: "",
      appointmentDate: "",
      appointmentTime: "",
      reason: ""
    });
  };

  return (
    <div className="min-h-screen flex flex-col relative bg-gradient-to-br from-violet-200 via-purple-200 to-violet-300 overflow-hidden">
      {/* Light violet overlay for better readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-100/30 via-purple-100/20 to-violet-200/30"></div>
      
      {/* Medical Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-6 left-6" style={{ animation: 'medical-float 12s ease-in-out infinite' }}>
          <div className="w-5 h-5 text-violet-400 opacity-50">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M14 2h-4v5H5v4h5v9h4v-9h5V7h-5V2z"/>
            </svg>
          </div>
        </div>
        <div className="absolute bottom-16 left-12" style={{ animation: 'pill-dance 8s ease-in-out infinite' }}>
          <Pill className="text-violet-400 opacity-60" size={18} />
        </div>
        <div className="absolute bottom-8 right-8" style={{ animation: 'heartbeat-line 6s ease-in-out infinite' }}>
          <div className="w-8 h-4 text-violet-500 opacity-50">
            <svg viewBox="0 0 32 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M0 8h4l2-6 4 12 4-12 2 6h4"/>
            </svg>
          </div>
        </div>
        <div className="absolute top-1/4 right-1/4 animate-pulse">
          <div className="w-3 h-3 bg-violet-400 rounded-full opacity-50"></div>
        </div>
      </div>
      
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
          <h1 className="text-xl text-black font-bold">Health & Wellness Locator</h1>
          <div className="w-12"></div>
        </header>

        <div className="flex-1 px-6 py-4">
          {/* Location Input */}
          <div className="bg-white/90 rounded-lg p-6 mb-6 shadow-lg border border-violet-300">
            <h2 className="text-lg font-medium text-black mb-4">Enter Your Location</h2>
            
            <form onSubmit={handleLocationSubmit} className="space-y-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-violet-400" size={20} />
                <input
                  type="text"
                  value={userLocation}
                  onChange={(e) => setUserLocation(e.target.value)}
                  placeholder="Enter your address or area"
                  className="w-full pl-10 pr-4 py-3 border border-violet-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 text-black bg-white"
                />
              </div>
              
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-violet-500 to-purple-600 text-white py-3 rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Search Location
                </button>
                <button
                  type="button"
                  onClick={getCurrentLocation}
                  className="bg-gradient-to-r from-violet-400 to-purple-500 text-white p-3 rounded-lg hover:from-violet-500 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <Navigation size={20} />
                </button>
              </div>
            </form>
          </div>

          {/* Tamil Nadu Map */}
          {showMap && (
            <div className="bg-white/90 rounded-lg p-6 mb-6 shadow-lg border border-violet-300">
              <h3 className="text-lg font-medium text-black mb-4">Tamil Nadu Health Centers Map</h3>
              <div className="bg-gradient-to-br from-violet-100 to-purple-100 h-64 rounded-lg flex items-center justify-center border-2 border-violet-300 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <svg viewBox="0 0 400 300" className="w-full h-full">
                    <path d="M50 150 Q100 120 150 130 Q200 140 250 120 Q300 100 350 130 Q380 150 350 180 Q300 200 250 190 Q200 200 150 180 Q100 190 50 170 Z" 
                          fill="currentColor" className="text-violet-500" />
                    <circle cx="150" cy="160" r="8" fill="red" />
                    <circle cx="200" cy="140" r="6" fill="blue" />
                    <circle cx="250" cy="170" r="7" fill="purple" />
                    <circle cx="180" cy="180" r="5" fill="orange" />
                  </svg>
                </div>
                <div className="text-center z-10">
                  <MapPin className="mx-auto mb-2 text-violet-600" size={32} />
                  <p className="text-black font-medium">Tamil Nadu</p>
                  <p className="text-sm text-black mt-1">{userLocation || "Chennai, Tamil Nadu"}</p>
                  <div className="mt-3 flex justify-center space-x-4 text-xs">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-1"></div>
                      <span className="text-black">Hospitals</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mr-1"></div>
                      <span className="text-black">Clinics</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-purple-500 rounded-full mr-1"></div>
                      <span className="text-black">Wellness Centers</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab Navigation */}
          {showMap && (
            <div className="bg-white/90 rounded-lg p-6 mb-6 shadow-lg border border-violet-300">
              <div className="flex border-b border-violet-200 mb-6">
                <button
                  onClick={() => setActiveTab('doctors')}
                  className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === 'doctors'
                      ? 'border-violet-500 text-violet-600'
                      : 'border-transparent text-black hover:text-violet-700'
                  }`}
                >
                  Medical Centers
                </button>
                <button
                  onClick={() => setActiveTab('wellness')}
                  className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === 'wellness'
                      ? 'border-violet-500 text-violet-600'
                      : 'border-transparent text-black hover:text-violet-700'
                  }`}
                >
                  Wellness Tracker
                </button>
              </div>

              {/* Medical Centers Tab */}
              {activeTab === 'doctors' && (
                <div>
                  <h3 className="text-lg font-medium text-black mb-4">Disease Specialist Doctors Nearby</h3>
                  <div className="space-y-4">
                    {nearbyDoctors.map((doctor) => (
                      <div key={doctor.id} className="border border-violet-200 rounded-lg p-4 hover:bg-violet-50 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-black">{doctor.name}</h4>
                            <p className="text-violet-600 font-medium">{doctor.specialty}</p>
                            <p className="text-black mt-1">{doctor.address}</p>
                            <p className="text-black">{doctor.phone}</p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1 mb-1">
                              <Star className="text-yellow-400 fill-current" size={16} />
                              <span className="font-medium text-black">{doctor.rating}</span>
                            </div>
                            <p className="text-sm text-black">{doctor.distance}</p>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <button
                            className="flex-1 bg-gradient-to-r from-violet-500 to-purple-600 text-white py-2 rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                            onClick={() => {
                              setShowAppointmentForm(true);
                              setSelectedDoctor(doctor);
                              setAppointmentData(prev => ({
                                ...prev,
                                doctorName: doctor.name
                              }));
                            }}
                          >
                            Book Appointment
                          </button>
                          <button className="flex-1 border border-violet-500 text-violet-600 py-2 rounded-lg hover:bg-violet-50 transition-all duration-300 transform hover:scale-105">
                            View Profile
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Wellness Tracker Tab */}
              {activeTab === 'wellness' && (
                <div>
                  <h3 className="text-lg font-medium text-black mb-4">Gym, Yoga & Wellness Centers</h3>
                  <div className="space-y-4">
                    {healthCenters.map((center) => {
                      const IconComponent = getHealthCenterIcon(center.type);
                      const colorClass = getHealthCenterColor(center.type);
                      return (
                        <div key={center.id} className="border border-violet-200 rounded-lg p-4 hover:bg-violet-50 transition-colors">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-start">
                              <div className="bg-violet-100 p-2 rounded-lg mr-3">
                                <IconComponent className="text-violet-600" size={20} />
                              </div>
                              <div className="flex-1">
                                <h4 className="font-medium text-black">{center.name}</h4>
                                <p className="text-violet-600 font-medium capitalize">{center.type} Center</p>
                                <p className="text-black mt-1">{center.address}</p>
                                <p className="text-black">{center.phone}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center gap-1 mb-1">
                                <Star className="text-yellow-400 fill-current" size={16} />
                                <span className="font-medium text-black">{center.rating}</span>
                              </div>
                              <p className="text-sm text-black">{center.distance}</p>
                            </div>
                          </div>
                          
                          <div className="mb-3">
                            <p className="text-sm text-black mb-2">Services:</p>
                            <div className="flex flex-wrap gap-1">
                              {center.services.map((service, index) => (
                                <span key={index} className="text-xs bg-violet-100 text-violet-700 px-2 py-1 rounded-full">
                                  {service}
                                </span>
                              ))}
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <button className="flex-1 bg-gradient-to-r from-violet-500 to-purple-600 text-white py-2 rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                              Book Session
                            </button>
                            <button className="flex-1 border border-violet-500 text-violet-600 py-2 rounded-lg hover:bg-violet-50 transition-all duration-300 transform hover:scale-105">
                              View Details
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Appointment Booking Modal */}
        {showAppointmentForm && selectedDoctor && (
          <div className="fixed inset-0 bg-violet-900 bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-gradient-to-br from-violet-50 to-purple-100 rounded-xl p-6 w-full max-w-md border-2 border-violet-300 shadow-2xl">
              <h2 className="text-xl font-medium text-black mb-6 text-center font-bold">
                Book Appointment
              </h2>
              
              <form onSubmit={handleAppointmentSubmit} className="space-y-4">
                <div>
                  <label htmlFor="patientName" className="block text-black mb-1 font-medium">
                    Patient Name
                  </label>
                  <input
                    type="text"
                    id="patientName"
                    name="patientName"
                    value={appointmentData.patientName}
                    onChange={handleAppointmentInputChange}
                    required
                    className="w-full px-3 py-2 border border-violet-300 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 shadow-sm"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="doctorName" className="block text-black mb-1 font-medium">
                    Doctor
                  </label>
                  <select
                    id="doctorName"
                    name="doctorName"
                    value={appointmentData.doctorName}
                    onChange={handleAppointmentInputChange}
                    required
                    className="w-full px-3 py-2 border border-violet-300 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 shadow-sm"
                  >
                    <option value="">Select a doctor</option>
                    {nearbyDoctors.map((doctor) => (
                      <option key={doctor.id} value={doctor.name}>
                        {doctor.name} - {doctor.specialty}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="appointmentDate" className="block text-black mb-1 font-medium">
                    Appointment Date
                  </label>
                  <input
                    type="date"
                    id="appointmentDate"
                    name="appointmentDate"
                    value={appointmentData.appointmentDate}
                    onChange={handleAppointmentInputChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-3 py-2 border border-violet-300 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 shadow-sm"
                  />
                </div>

                <div>
                  <label htmlFor="appointmentTime" className="block text-black mb-1 font-medium">
                    Appointment Time
                  </label>
                  <select
                    id="appointmentTime"
                    name="appointmentTime"
                    value={appointmentData.appointmentTime}
                    onChange={handleAppointmentInputChange}
                    required
                    className="w-full px-3 py-2 border border-violet-300 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 shadow-sm"
                  >
                    <option value="">Select time</option>
                    <option value="09:00">09:00 AM</option>
                    <option value="09:30">09:30 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="10:30">10:30 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="11:30">11:30 AM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="14:30">02:30 PM</option>
                    <option value="15:00">03:00 PM</option>
                    <option value="15:30">03:30 PM</option>
                    <option value="16:00">04:00 PM</option>
                    <option value="16:30">04:30 PM</option>
                    <option value="17:00">05:00 PM</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="reason" className="block text-black mb-1 font-medium">
                    Reason for Visit
                  </label>
                  <textarea
                    id="reason"
                    name="reason"
                    value={appointmentData.reason}
                    onChange={handleAppointmentInputChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-violet-300 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 shadow-sm"
                    placeholder="Brief description of your health concern..."
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAppointmentForm(false)}
                    className="flex-1 px-4 py-2 text-black border border-violet-300 rounded-md hover:bg-violet-100 transition-all duration-300 transform hover:scale-105"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-md hover:from-violet-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Book Appointment
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationScreen;