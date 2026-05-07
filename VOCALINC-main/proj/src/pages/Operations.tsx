import { useState, useEffect } from "react";
import { Settings, Lock } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { SilentVoiceListener } from "@/components/SilentVoiceListener";
import { TechnicianHub } from "@/components/TechnicianHub";
import { MaintenanceSchedule } from "@/components/MaintenanceSchedule";

const Operations = () => {
  const { profile } = useAuth();
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const isManager = profile?.role === 'manager';

  const handleTicketCreated = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  if (profile && !isManager) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4">
          <Lock className="w-8 h-8 text-red-500" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Access Restricted</h2>
        <p className="text-slate-400 max-w-md">
          The Operations Center is only available to facility managers. Please contact your administrator if you believe this is an error.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Settings className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Operations Center</h1>
            <p className="text-slate-400">Voice-powered facility management</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-8">
        <SilentVoiceListener onTicketCreated={handleTicketCreated} />
        <TechnicianHub refreshTrigger={refreshTrigger} />
        <MaintenanceSchedule refreshTrigger={refreshTrigger} />
      </div>
    </div>
  );
};

export default Operations;
