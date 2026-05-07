import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Calendar, AlertTriangle, Users, Shield, MessageSquare, Wrench } from 'lucide-react';
import { useAuth } from '../hooks/use-auth';
import VoiceAssistantMain from '../components/VoiceAssistantMain';
import RecentCommands from '../components/RecentCommands';
import SystemStatus from '../components/SystemStatus';
import AnalyticsSection from '../components/AnalyticsSection';
import FeedbackForm from '../components/FeedbackForm';

const Dashboard: React.FC = () => {
  const { profile } = useAuth();
  const isManager = profile?.role === 'manager';

  const managerStats = [
    { icon: Calendar, label: 'Upcoming Events', value: '8', change: '+12%', changeType: 'positive' as const, color: 'bg-teal-600' },
    { icon: AlertTriangle, label: 'SOS Calls', value: '3', change: '-2', changeType: 'negative' as const, color: 'bg-red-600' },
    { icon: Mic, label: 'Voice Commands', value: '156', change: '+23%', changeType: 'positive' as const, color: 'bg-indigo-600' },
    { icon: Users, label: 'Staff Online', value: '12', change: '+2', changeType: 'positive' as const, color: 'bg-green-600' },
    { icon: Shield, label: 'Security Score', value: '98%', change: '+1%', changeType: 'positive' as const, color: 'bg-purple-600' }
  ];

  const residentStats = [
    { icon: Calendar, label: 'Events Today', value: '2', change: 'View', changeType: 'positive' as const, color: 'bg-teal-600' },
    { icon: MessageSquare, label: 'My Requests', value: '1', change: 'Active', changeType: 'positive' as const, color: 'bg-indigo-600' },
    { icon: Wrench, label: 'Repair Status', value: 'In-Progress', change: 'Track', changeType: 'positive' as const, color: 'bg-green-600' }
  ];

  const stats = isManager ? managerStats : residentStats;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
            <Mic className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">
              {isManager ? 'Admin Overview' : 'Welcome to VocaLinc'}
            </h1>
            <p className="text-slate-400">
              {isManager ? 'Voice-powered facility management' : `Hello, ${profile?.first_name}! Your community is safe and active.`}
            </p>
          </div>
        </div>
      </div>

      {/* Voice Assistant Section */}
      {!isManager && <VoiceAssistantMain />}

      {/* Stats Grid */}
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${stats.length} gap-4`}>
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800 rounded-xl p-6 border border-slate-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {stat.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Conditional Sections */}
      {isManager ? (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RecentCommands />
            <SystemStatus />
          </div>
          <AnalyticsSection />
        </>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FeedbackForm />
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h3 className="text-white font-semibold mb-4">Community Alerts</h3>
            <div className="space-y-4">
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                <p className="text-amber-500 text-sm font-medium">Elevator Maintenance</p>
                <p className="text-slate-400 text-xs">Block A elevator will be offline from 2 PM - 4 PM.</p>
              </div>
              <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
                <p className="text-indigo-500 text-sm font-medium">Community Yoga</p>
                <p className="text-slate-400 text-xs">Join us at the terrace gardens at 6 PM!</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;