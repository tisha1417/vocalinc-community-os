import React from 'react';
import { LogOut, User } from 'lucide-react';
import { useAuth } from '../hooks/use-auth';
import { Button } from './ui/button';

const Header: React.FC = () => {
  const { profile, signOut } = useAuth();

  return (
    <header className="bg-slate-800/50 backdrop-blur-md border-b border-slate-700/50 px-6 py-4 sticky top-0 z-10">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-white font-semibold text-lg">
            {profile?.role === 'manager' ? 'Management Console' : 'Community Portal'}
          </h1>
          <p className="text-slate-500 text-xs">VocaLinc OS v1.0.0</p>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex flex-col items-end">
            <span className="text-white text-sm font-medium">{profile?.first_name} {profile?.last_name}</span>
            <span className="text-slate-500 text-[10px] uppercase tracking-wider font-bold">{profile?.role}</span>
          </div>
          
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={signOut}
            className="text-slate-400 hover:text-white hover:bg-slate-700/50"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;