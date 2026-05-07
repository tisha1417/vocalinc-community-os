import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle2, MessageSquare, Clock, Wrench } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/use-auth';
import { toast } from "sonner";

interface MyRequest {
  id: string;
  description: string;
  status: string;
  priority: string;
  created_at: string;
  technicians: { name: string } | null;
}

export const Complaints = () => {
  const { user } = useAuth();
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [myRequests, setMyRequests] = useState<MyRequest[]>([]);

  useEffect(() => {
    if (user) fetchMyRequests();
  }, [user]);

  const fetchMyRequests = async () => {
    const { data } = await supabase
      .from('maintenance_requests')
      .select('*, technicians(name)')
      .eq('resident_id', user?.id)
      .order('created_at', { ascending: false });
    setMyRequests(data || []);
  };

  const determinePriority = (text: string) => {
    const lowKeywords = ['light', 'bulb', 'flicker', 'cleaning', 'trash'];
    const highKeywords = ['fire', 'flood', 'electric', 'short', 'danger', 'emergency', 'leak', 'broken', 'safety'];
    const lowerText = text.toLowerCase();
    if (highKeywords.some(k => lowerText.includes(k))) return 'high';
    if (lowKeywords.some(k => lowerText.includes(k))) return 'low';
    return 'medium';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsSubmitting(true);
    try {
      const priority = determinePriority(description);
      const { data: techs } = await supabase.from('technicians').select('id').eq('status', 'available').limit(1);
      const assignedTechId = techs && techs.length > 0 ? techs[0].id : null;

      const { data, error } = await supabase
        .from('maintenance_requests')
        .insert([{
          resident_id: user?.id,
          description,
          priority,
          status: assignedTechId ? 'in-progress' : 'pending',
          assigned_tech_id: assignedTechId
        }])
        .select().single();

      if (error) throw error;
      if (assignedTechId) await supabase.from('technicians').update({ status: 'busy' }).eq('id', assignedTechId);

      toast.success("Issue reported! We've assigned a technician.");
      setDescription('');
      fetchMyRequests();
    } catch (error) {
      toast.error("Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
      {/* Report Form */}
      <div className="space-y-6">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <MessageSquare className="w-5 h-5 text-indigo-400" />
              Report New Issue
            </CardTitle>
            <CardDescription>
              Describe the problem and our agent will assign a technician.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Textarea
                placeholder="E.g., Major water leak in the lobby..."
                className="min-h-[120px] bg-slate-900 border-slate-700 text-white"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <Button className="w-full bg-indigo-600" disabled={isSubmitting}>
                {isSubmitting ? 'Processing...' : 'Submit Report'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Tracking List */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-teal-400" />
          My Active Requests
        </h3>
        <div className="space-y-4">
          {myRequests.map((req) => (
            <Card key={req.id} className="bg-slate-800/30 border-slate-700">
              <CardContent className="p-4 flex justify-between items-start">
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Badge variant="outline" className={req.priority === 'high' ? 'text-red-400' : 'text-slate-400'}>
                      {req.priority.toUpperCase()}
                    </Badge>
                    <Badge className={req.status === 'in-progress' ? 'bg-indigo-600' : 'bg-slate-600'}>
                      {req.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-white font-medium">{req.description}</p>
                  <p className="text-[10px] text-slate-500">{new Date(req.created_at).toLocaleDateString()}</p>
                </div>
                {req.technicians && (
                  <div className="text-right">
                    <p className="text-[10px] text-teal-400 flex items-center gap-1">
                      <Wrench className="w-3 h-3" />
                      Assigned: {req.technicians.name}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
          {myRequests.length === 0 && (
            <p className="text-slate-500 text-center py-12 border-2 border-dashed border-slate-800 rounded-xl">
              No reported issues found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Complaints;
