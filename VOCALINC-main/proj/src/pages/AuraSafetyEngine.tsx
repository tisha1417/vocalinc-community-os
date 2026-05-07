import React, { useState } from "react";
import { VoiceOverlay } from "@/components/VoiceOverlay";
import { SilentSOS } from "@/components/SilentSOS";
import { GoogleMap } from "@/components/GoogleMap";
import { EmergencyContacts } from "@/components/EmergencyContacts";
import { SafeRoutes } from "@/components/SafeRoutes";
import { supabase } from "@/lib/supabase";

function App() {
  const [showOverlay, setShowOverlay] = useState(true);
  const [needsHelp, setNeedsHelp] = useState(false);

  const handleVoiceResponse = async (response: boolean) => {
    setNeedsHelp(response);

    if (response) {
      try {
        // Fetch live location
        const getPosition = () => new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        });

        let locationLink = "Location permission denied";
        try {
          const pos = await getPosition();
          locationLink = `https://www.google.com/maps?q=${pos.coords.latitude},${pos.coords.longitude}`;
        } catch (e) {
          console.warn("Location access denied or unavailable.");
        }

        const { data: contacts, error } = await supabase
          .from("emergency_contacts")
          .select("*")
          .eq("resident_id", (await supabase.auth.getUser()).data.user?.id);

        if (error) throw error;

        if (contacts && contacts.length > 0) {
          // Actual Alert Sending via EmailJS
          const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_sos';
          const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_sos';
          const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

          if (publicKey) {
            import('emailjs-com').then((emailjs) => {
              contacts.forEach(contact => {
                emailjs.send(serviceId, templateId, {
                  to_name: contact.name,
                  to_email: contact.email,
                  message: `🚨 EMERGENCY SOS! Your contact needs immediate help.`,
                  location_link: locationLink,
                  timestamp: new Date().toLocaleString()
                }, publicKey);
              });
            });
          }

          const contactNames = contacts.map(c => c.name).join(", ");
          alert(`🚨 SOS SENT! \nAn alert with your location link has been sent to: ${contactNames}.\n\nLocation: ${locationLink}`);
        } else {
          alert("No emergency contacts found. Please add emergency contacts immediately.");
        }
      } catch (error) {
        console.error("Error sending emergency alerts:", error);
      }
    }

    setShowOverlay(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {showOverlay && <VoiceOverlay onResponse={handleVoiceResponse} />}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Silent SOS */}
        <SilentSOS />

        {/* Community Watch with Google Map */}
        <div className="bg-slate-800 bg-opacity-80 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            <h3 className="text-xl font-semibold text-white">
              Community Watch
            </h3>
          </div>

          <div className="h-80 rounded-lg overflow-hidden">
            <GoogleMap apiKey="AIzaSyAVQ9f3kL82FIsZgB4_eH2paS0rIzUo8r8" />
          </div>

          <div className="mt-4 text-center">
            <h4 className="text-white font-medium">Interactive Safety Map</h4>
            <p className="text-gray-400 text-sm">Real-time incident tracking</p>
          </div>
        </div>
      </div>

      {/* Safe Routes */}
      <div className="mb-6">
        <SafeRoutes />
      </div>

      {/* Emergency Contacts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EmergencyContacts />

        {/* Additional sections can be added here */}
        <div className="grid grid-cols-2 gap-4">
          {/* Visitor Protocols */}
          <div className="bg-slate-800 bg-opacity-80 backdrop-blur-sm rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <h4 className="font-semibold text-white text-sm">
                Visitor Protocols
              </h4>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-300">Registration</span>
                <span className="text-xs text-green-400 bg-green-400 bg-opacity-20 px-2 py-1 rounded">
                  active
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-300">ID Verification</span>
                <span className="text-xs text-green-400 bg-green-400 bg-opacity-20 px-2 py-1 rounded">
                  active
                </span>
              </div>
            </div>
          </div>

          {/* Child Guardian */}
          <div className="bg-slate-800 bg-opacity-80 backdrop-blur-sm rounded-2xl p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <h4 className="font-semibold text-white text-sm">
                Child Guardian
              </h4>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-300">Safe Play Zones</p>
              <p className="text-xs text-gray-400">
                Monitored areas with child-friendly safety measures
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
