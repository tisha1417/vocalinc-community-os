import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wrench, AlertCircle, Clock, CheckCircle2, User } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { toast } from "sonner";

interface ServiceRequest {
  id: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in-progress' | 'completed';
  created_at: string;
  assigned_tech_id: string | null;
  resident_id: string;
  user_profiles: {
    first_name: string;
    last_name: string;
  };
  technicians: {
    name: string;
  } | null;
}

export const ServiceRequests = () => {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const { data, error } = await supabase
        .from('maintenance_requests')
        .select(`
          *,
          user_profiles (first_name, last_name),
          technicians (name)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRequests(data || []);
    } catch (error) {
      console.error('Error fetching requests:', error);
      toast.error("Failed to load service requests");
    } finally {
      setIsLoading(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'medium': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'low': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      default: return 'bg-slate-500/10 text-slate-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'in-progress': return <AlertCircle className="w-4 h-4" />;
      case 'completed': return <CheckCircle2 className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Service Requests</h1>
          <p className="text-slate-400">Manage community maintenance and technician assignments.</p>
        </div>
      </div>

      <div className="grid gap-4">
        {isLoading ? (
          <div className="text-center py-12 text-slate-500">Loading requests...</div>
        ) : requests.length === 0 ? (
          <div className="text-center py-12 text-slate-500">No active service requests.</div>
        ) : (
          requests.map((request) => (
            <Card key={request.id} className="bg-slate-800/40 border-slate-700 hover:bg-slate-800/60 transition-all">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <Badge className={getPriorityColor(request.priority)}>
                        {request.priority.toUpperCase()} PRIORITY
                      </Badge>
                      <span className="text-xs text-slate-500">
                        {new Date(request.created_at).toLocaleString()}
                      </span>
                    </div>
                    
                    <p className="text-white font-medium text-lg">{request.description}</p>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <User className="w-4 h-4" />
                        {request.user_profiles?.first_name} {request.user_profiles?.last_name}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Wrench className="w-4 h-4" />
                        {request.technicians ? `Assigned: ${request.technicians.name}` : 'Awaiting Assignment'}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold capitalize ${
                      request.status === 'completed' ? 'bg-green-500/10 text-green-500' :
                      request.status === 'in-progress' ? 'bg-indigo-500/10 text-indigo-500' :
                      'bg-slate-500/10 text-slate-400'
                    }`}>
                      {getStatusIcon(request.status)}
                      {request.status}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default ServiceRequests;
