import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Mic, MicOff } from "lucide-react";
import { motion } from "framer-motion";

const VoiceAssistant: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const supported = "webkitSpeechRecognition" in window || "SpeechRecognition" in window;
    setIsSupported(supported);
    
    if (supported) {
      const startWakeWordListener = () => {
        const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
        const wakeWordRecognition = new SpeechRecognition();
        wakeWordRecognition.continuous = true;
        wakeWordRecognition.interimResults = true;
        wakeWordRecognition.lang = "en-US";

        wakeWordRecognition.onresult = (event: any) => {
          const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase();
          if (transcript.includes("hey vocalinc") || transcript.includes("vocalinc")) {
            startListening();
          }
        };

        wakeWordRecognition.onend = () => {
          // Restart unless we are manually listening
          if (!isListening) {
            try { wakeWordRecognition.start(); } catch (e) {}
          }
        };

        try { wakeWordRecognition.start(); } catch (e) {}
        return wakeWordRecognition;
      };

      const recognitionInstance = startWakeWordListener();
      
      return () => {
        recognitionInstance.stop();
      };
    }
  }, []);

  const startListening = () => {
    if (!isSupported) return;

    const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => setIsListening(true);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      console.log("Voice command:", transcript);

      // Enhanced Navigation commands
      if (transcript.includes("dashboard") || transcript.includes("home")) {
        navigate("/dashboard");
      } else if (transcript.includes("event") || transcript.includes("hub")) {
        navigate("/event-hub");
      } else if (transcript.includes("safety") || transcript.includes("aura") || transcript.includes("angel")) {
        navigate("/aura-safety-engine");
      } else if (transcript.includes("operation") || transcript.includes("manage") || transcript.includes("center")) {
        navigate("/operations");
      } else if (transcript.includes("complaint") || transcript.includes("report") || transcript.includes("issue") || transcript.includes("broken")) {
        navigate("/complaints");
      } else if (transcript.includes("service") || transcript.includes("request")) {
        navigate("/service-requests");
      } else if (transcript.includes("analytic") || transcript.includes("stat")) {
        navigate("/analytics");
      }
    };

    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  return (
    <div className="bg-slate-700 rounded-lg p-4">
      <div className="flex items-center space-x-3 mb-3">
        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        <span className="text-white font-medium">Voice Assistant</span>
      </div>

      <p className="text-slate-400 text-sm mb-4">
        Ready to assist
        <br />
        Say "Hey VocaLinc"
      </p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={startListening}
        disabled={!isSupported}
        className={`w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
          isListening
            ? "bg-red-600 hover:bg-red-700 text-white"
            : "bg-indigo-600 hover:bg-indigo-700 text-white"
        } ${!isSupported ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        {isListening ? (
          <MicOff className="w-4 h-4" />
        ) : (
          <Mic className="w-4 h-4" />
        )}
        <span>{isListening ? "Listening..." : "Start Voice Command"}</span>
      </motion.button>
    </div>
  );
};

export default VoiceAssistant;
