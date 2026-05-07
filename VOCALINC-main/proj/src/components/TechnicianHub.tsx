import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, Plus, Trash2, ShieldCheck } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";

interface Technician {
  id: string;
  name: string;
  status: string;
  created_at: string;
}

interface TechnicianHubProps {
  refreshTrigger?: number;
}

export const TechnicianHub = ({ refreshTrigger }: TechnicianHubProps) => {
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const { profile } = useAuth();
  const [isAdding, setIsAdding] = useState(false);
  const [newTechName, setNewTechName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswordDialog, setShowPasswordDialog] = useState<string | null>(null);

  useEffect(() => {
    fetchTechnicians();
  }, [refreshTrigger]);

  const fetchTechnicians = async () => {
    const { data, error } = await supabase
      .from('technicians')
      .select('*')
      .order('name');

    if (error) {
      console.error('Error fetching technicians:', error);
    } else {
      setTechnicians(data || []);
    }
  };

  const handleAddTechnician = async () => {
    if (!newTechName.trim()) return;
    
    const { error } = await supabase
      .from('technicians')
      .insert([{ name: newTechName, status: 'available' }]);

    if (error) {
      toast.error("Failed to add technician");
    } else {
      toast.success("Technician added");
      setNewTechName('');
      setIsAdding(false);
      fetchTechnicians();
    }
  };

  const handleDeleteTechnician = async (id: string) => {
    if (confirmPassword !== 'AdminPass123') {
      toast.error("Invalid Manager Password");
      return;
    }

    const { error } = await supabase
      .from('technicians')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error("Failed to remove technician");
    } else {
      toast.success("Technician removed");
      setShowPasswordDialog(null);
      setConfirmPassword('');
      fetchTechnicians();
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <Card className="w-full bg-slate-800/40 border-slate-700">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5 text-indigo-400" />
          Technician Hub
        </CardTitle>
        {profile?.role === 'manager' && (
          <Button 
            size="sm" 
            variant="outline" 
            onClick={() => setIsAdding(!isAdding)}
            className="border-slate-600 hover:bg-slate-700"
          >
            <Plus className="w-4 h-4 mr-1" /> Add Tech
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {isAdding && (
          <div className="flex gap-2 mb-6 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
            <Input 
              placeholder="Full Name" 
              value={newTechName} 
              onChange={(e) => setNewTechName(e.target.value)}
              className="bg-slate-800 border-slate-700"
            />
            <Button onClick={handleAddTechnician}>Save</Button>
            <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {technicians.map((technician) => (
            <div
              key={technician.id}
              className="p-4 border border-slate-700 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 bg-indigo-600/20 text-indigo-400 rounded-full flex items-center justify-center font-bold">
                      {getInitials(technician.name)}
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-slate-800 ${getStatusColor(technician.status)}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-white">{technician.name}</h3>
                    <Badge variant="outline" className="text-[10px] uppercase py-0 px-1.5 border-slate-600 text-slate-400">
                      {technician.status}
                    </Badge>
                  </div>
                </div>
                
                {profile?.role === 'manager' && (
                  <button 
                    onClick={() => setShowPasswordDialog(technician.id)}
                    className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-500 hover:text-red-400 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              {showPasswordDialog === technician.id && (
                <div className="mt-3 space-y-2 p-2 bg-slate-900/80 rounded border border-red-500/30">
                  <div className="flex items-center gap-1.5 text-[10px] text-red-400 font-medium uppercase">
                    <ShieldCheck className="w-3 h-3" /> Confirm Admin Password
                  </div>
                  <Input 
                    type="password" 
                    placeholder="Password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-8 text-xs bg-slate-800 border-slate-700"
                  />
                  <div className="flex gap-1.5">
                    <Button 
                      size="sm" 
                      className="h-7 text-[10px] w-full bg-red-600 hover:bg-red-700"
                      onClick={() => handleDeleteTechnician(technician.id)}
                    >
                      Delete
                    </Button>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="h-7 text-[10px] w-full"
                      onClick={() => {
                        setShowPasswordDialog(null);
                        setConfirmPassword('');
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        
        {technicians.length === 0 && (
          <div className="text-center py-8 text-slate-500">
            No technicians found. Add them to get started.
          </div>
        )}
      </CardContent>
    </Card>
  );
};
