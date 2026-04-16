import { useState, useRef, useEffect } from "react";
import { Bot, Send, X, Mic, MicOff } from "lucide-react";
import { translations } from "./translations";
import { GoogleGenerativeAI } from "@google/generative-ai";
import ReactMarkdown from "react-markdown";

interface AIAssistantProps {
  language: string;
  isOpen: boolean;
  onToggle: () => void;
}

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

// Initialize Gemini model
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const AIAssistant = ({ language, isOpen, onToggle }: AIAssistantProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const t = translations[language] || translations.english;

  // Initial greeting
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greetings: Record<string, string> = {
        english: `Welcome to WELLORA Health Assistant! I'm here to help you with health-related questions, symptoms, nutrition advice, exercise tips, and general wellness guidance. You can type your questions or use voice input. How can I assist you today?`,
        tamil: `வெல்லோரா உடல்நலம் உதவியாளரிடம் வரவேற்கிறோம்!...`,
        malayalam: `വെല്ലോറ ഹെൽത്ത് അസിസ്റ്റന്റിലേക്ക് സ്വാഗതം!...`,
        kannada: `ವೆಲ್ಲೋರ ಆರೋಗ್ಯ ಸಹಾಯಕನಿಗೆ ಸ್ವಾಗತ!...`,
        hindi: `वेल्लोरा स्वास्थ्य सहायक में आपका स्वागत है!...`,
      };
      const greeting: Message = {
        id: "1",
        text: greetings[language as keyof typeof greetings] || greetings.english,
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages([greeting]);
    }
  }, [isOpen, language]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Gemini API call
  const getHealthResponse = async (query: string): Promise<string> => {
    try {
      const prompt = `You are WELLORA Health Assistant. Provide clear, friendly, accurate health guidance. The user asked: "${query}". Answer in ${language} language if possible.`;
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (err) {
      console.error("Gemini API error:", err);
      return "⚠️ Sorry, I'm having trouble accessing health information right now. Please try again later.";
    }
  };

  // Text-to-speech
  const speakResponse = (text: string) => {
    if (!speechEnabled || !("speechSynthesis" in window)) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = getLanguageCode(language);
    utterance.rate = 0.95;
    utterance.pitch = 1.1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  // Voice input setup
  useEffect(() => {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition =
        (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = getLanguageCode(language);

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputMessage(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, [language]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  // Send message
  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    stopSpeaking(); // Stop previous speech

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");

    const responseText = await getHealthResponse(userMessage.text);

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      text: responseText,
      sender: "ai",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, aiResponse]);

    if (speechEnabled) {
      setTimeout(() => speakResponse(responseText), 500);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getLanguageCode = (language: string) => {
    const languageCodes: Record<string, string> = {
      english: "en-US",
      tamil: "ta-IN",
      malayalam: "ml-IN",
      kannada: "kn-IN",
      hindi: "hi-IN",
    };
    return languageCodes[language] || "en-US";
  };

  if (!isOpen) return null;

  return (
    <div className="flex flex-col bg-white shadow-xl overflow-hidden border border-gray-200 fixed inset-0 h-full w-full z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-3 bg-blue-600 text-white">
        <div className="flex items-center space-x-2">
          <Bot className="w-5 h-5" />
          <span className="font-semibold">{t.title}</span>
        </div>
        <button onClick={onToggle}>
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`px-4 py-2 rounded-2xl text-sm max-w-[80%] break-words shadow-sm prose prose-sm ${
              msg.sender === "user"
                ? "ml-auto bg-blue-500 text-white prose-invert"
                : "mr-auto bg-gray-200 text-gray-900"
            }`}
          >
            <ReactMarkdown>{msg.text}</ReactMarkdown>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t flex items-center space-x-3 bg-white">
        {/* Mic button */}
        <button
          onClick={toggleListening}
          className={`flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-200 ${
            isListening
              ? "bg-red-500 text-white shadow-lg"
              : "bg-blue-100 text-blue-600 hover:bg-blue-200"
          }`}
          title={isListening ? "Stop Listening" : "Start Voice Input"}
        >
          {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>

        {/* Stop TTS button */}
        <button
          onClick={stopSpeaking}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 shadow-md transition-colors duration-200"
          title="Stop Voice Output"
        >
          ⏹️
        </button>

        {/* Text input */}
        <input
          type="text"
          className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder={t.placeholder}
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyDown={handleKeyPress}
        />

        {/* Send button */}
        <button
          onClick={handleSendMessage}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-colors duration-200"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AIAssistant;
