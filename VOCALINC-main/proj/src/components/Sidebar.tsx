import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Settings, Shield, Calendar, BarChart3, Mic, MessageSquare, Wrench } from 'lucide-react';
import { useAuth } from '../hooks/use-auth';

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { profile } = useAuth();

  const residentItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: MessageSquare, label: 'Report Issue', path: '/complaints' },
    { icon: Shield, label: 'Aura Safety', path: '/aura-safety-engine' },
    { icon: Calendar, label: 'Event Hub', path: '/event-hub' },
  ];

  const managerItems = [
    { icon: Home, label: 'Admin Dashboard', path: '/dashboard' },
    { icon: Wrench, label: 'Service Requests', path: '/service-requests' },
    { icon: Settings, label: 'Operations Hub', path: '/operations' },
    { icon: Shield, label: 'Safety Monitor', path: '/aura-safety-engine' },
    { icon: Calendar, label: 'Manage Events', path: '/event-hub' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  ];

  const menuItems = profile?.role === 'manager' ? managerItems : residentItems;

  return (
    <div className="w-80 bg-slate-800 border-r border-slate-700 flex flex-col">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Mic className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-white text-lg font-semibold">VocaLinc</h2>
            <p className="text-slate-400 text-sm">
              {profile?.role === 'manager' ? 'Admin Portal' : 'Resident Portal'}
            </p>
          </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  isActive 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-slate-700">
        <div className="flex items-center space-x-3 text-slate-300">
          <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-xs font-bold">
            {profile?.first_name?.[0]}{profile?.last_name?.[0]}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">{profile?.first_name} {profile?.last_name}</p>
            <p className="text-xs text-slate-500 capitalize">{profile?.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;