'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import API from '@/services/api'; // Live API custom interceptor link
import { Layers, Play, ArrowRight, Loader2, LogOut, User } from 'lucide-react';

interface AssignedTask {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'submitted' | 'accepted' | 'revision_requested';
  renders_count: number;
  original_image_url: string;
}

export default function UserDashboard() {
  const router = useRouter();
  const [tasks, setTasks] = useState<AssignedTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Calling live Flask engine: GET http://localhost:5000/api/my-tasks
    API.get('/my-tasks')
      .then((response) => {
        setTasks(response.data.tasks);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Pipeline connectivity error:", err);
        setError("Could not connect to Flask Backend API Server on Port 5000.");
        setLoading(false);
      });
  }, []);

  const getStatusBadge = (status: AssignedTask['status']) => {
    const configurations = {
      pending: { styles: 'bg-amber-500/10 border-amber-500/20 text-amber-400', label: 'Assigned' },
      in_progress: { styles: 'bg-blue-500/10 border-blue-500/20 text-blue-400', label: 'Processing' },
      submitted: { styles: 'bg-purple-500/10 border-purple-500/20 text-purple-400', label: 'Review Pending' },
      accepted: { styles: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400', label: 'Completed' },
      revision_requested: { styles: 'bg-rose-500/10 border-rose-500/20 text-rose-400', label: 'Revision' },
    };
    return <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border uppercase tracking-wider ${configurations[status].styles}`}>{configurations[status].label}</span>;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-100">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="animate-spin text-blue-500" size={32} />
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Polling Flask Engine Matrix...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      <header className="border-b border-slate-900 bg-slate-950 px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-blue-500 flex items-center justify-center"><Layers size={14} className="text-white" /></div>
          <span className="font-bold text-md tracking-tight">Operator Workspace</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-850">
            <User size={13} className="text-blue-400" />
            <span className="text-xs font-semibold text-slate-300">Kamla Kumar (Live)</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto p-6 space-y-6">
        {error ? (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-400 font-medium">
            ⚠️ {error} Ensure your terminal command `python app.py` is actively running.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {tasks.map((task) => (
              <div key={task.id} className="bg-slate-900 border border-slate-850 p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg bg-slate-950 border border-slate-850 overflow-hidden p-1 flex items-center justify-center shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={task.original_image_url} alt="asset thumbnail" className="max-h-full object-contain" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-sm font-bold text-slate-100">{task.title}</h3>
                      {getStatusBadge(task.status)}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => router.push(`/dashboard/task/${task.id}`)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg flex items-center gap-1.5"
                >
                  Enter Studio Pipeline <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}