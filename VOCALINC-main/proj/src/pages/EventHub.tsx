import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { ManagerDashboard } from "@/components/ManagerDashboard";
import { ResidentDashboard } from "@/components/ResidentDashboard";

const Index = () => {
  const { profile, loading, user } = useAuth();
  
  // Show loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-slate-400">Loading your profile...</p>
      </div>
    );
  }

  // Handle unauthenticated or missing profile
  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl text-white font-bold">Session Expired</h2>
        <p className="text-slate-400 mt-2">Please sign in again to access the Event Hub.</p>
      </div>
    );
  }

  const userRole = profile?.role || 'resident'; // Default to resident if profile loading fails

  return (
    <div className="flex-1">
      {/* Event Hub Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
            <div className="w-6 h-6 bg-white rounded-lg"></div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Event Hub</h1>
            <p className="text-gray-400">Community events and engagement platform</p>
          </div>
        </div>
      </div>

      {/* Role-based Content automatically from Profile */}
      {userRole === "manager" ? <ManagerDashboard /> : <ResidentDashboard />}
    </div>
  );
};

export default Index;
