'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Plus, Users, LayoutList, FilePlus2, CheckCircle, XCircle, LogOut, Loader2 } from 'lucide-react';

interface GlobalTask {
  id: string;
  title: string;
  assignedTo: string;
  progress: number;
  status: 'pending' | 'in_progress' | 'submitted' | 'accepted';
}

export default function AdminDashboard() {
  const router = useRouter();
  
  // Task Creation Form States
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('Kamla Kumar');
  const [description, setDescription] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  // Simulated Global Data List State
  const [globalTasks, setGlobalTasks] = useState<GlobalTask[]>( [
    { id: "102", title: "Sapphire Engagement Ring", assignedTo: "Kamla Kumar", progress: 8, status: 'submitted' },
    { id: "101", title: "Premium Matte Black Flask", assignedTo: "Rahul S.", progress: 5, status: 'in_progress' }
  ]);

  const handleCreateTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    setIsCreating(true);
    setTimeout(() => {
      const newTask: GlobalTask = {
        id: Math.floor(Math.random() * 900 + 100).toString(),
        title: title,
        assignedTo: assignee,
        progress: 0,
        status: 'pending'
      };
      setGlobalTasks(prev => [newTask, ...prev]);
      setTitle('');
      setDescription('');
      setIsCreating(false);
    }, 1200);
  };

  const updateTaskWorkflow = (id: string, action: 'accepted' | 'in_progress') => {
    setGlobalTasks(prev => prev.map(task => 
      task.id === id ? { ...task, status: action, progress: action === 'accepted' ? 8 : task.progress } : task
    ));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      {/* Top Bar Header Area */}
      <header className="border-b border-slate-900 bg-slate-950 px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-purple-600 flex items-center justify-center">
            <Sparkles size={14} className="text-white" />
          </div>
          <span className="font-bold text-sm uppercase tracking-wider text-slate-200">TaskHub Executive Center</span>
        </div>
        <button 
          onClick={() => router.push('/')}
          className="p-2 bg-slate-900 border border-slate-850 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg transition-colors"
        >
          <LogOut size={14} />
        </button>
      </header>

      {/* Main Container Setup */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Hand Column: Control Panels Analytics & Tasks Creation */}
        <div className="lg:col-span-1 space-y-6">
          {/* Platform Performance Insights Card */}
          <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl grid grid-cols-2 gap-3">
            <div className="p-3 bg-slate-950 border border-slate-850/60 rounded-lg text-center">
              <Users size={16} className="text-blue-400 mx-auto mb-1.5" />
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Operators</div>
              <div className="text-lg font-black mt-0.5">24 Active</div>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-850/60 rounded-lg text-center">
              <LayoutList size={16} className="text-purple-400 mx-auto mb-1.5" />
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Queue Capacity</div>
              <div className="text-lg font-black mt-0.5">14 Batch</div>
            </div>
          </div>

          {/* Form Create Task Box */}
          <div className="bg-slate-900 border border-slate-850 p-5 rounded-2xl space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <FilePlus2 size={14} className="text-purple-400" /> Spawn Production Target Task
            </h3>
            
            <form onSubmit={handleCreateTaskSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Product Title</label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Diamond Studded Pearl Ring" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-purple-500 text-slate-200"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Assign Operator</label>
                <select 
                  value={assignee} 
                  onChange={(e) => setAssignee(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-purple-500 text-slate-200"
                >
                  <option value="Kamla Kumar">Kamla Kumar (Frontend Lead)</option>
                  <option value="Rahul S.">Rahul S. (Backend Exec)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Target Prompt Constraints</label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Inject raw metadata rules here..." 
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-purple-500 text-slate-200 h-20 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isCreating}
                className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 active:bg-purple-700 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 text-white disabled:opacity-40"
              >
                {isCreating ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />} Dispatch Task Pipeline
              </button>
            </form>
          </div>
        </div>

        {/* Right Hand Column: Live Global Queue Pipelines Monitoring */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-850 p-5 rounded-2xl flex flex-col">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Global Network Task Pipelines</h3>
          
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-850 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-2.5">Pipeline ID</th>
                  <th>Target Product</th>
                  <th>Operator</th>
                  <th>Status Monitor</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850/60">
                {globalTasks.map((task) => (
                  <tr key={task.id} className="text-slate-300 group hover:bg-slate-950/20">
                    <td className="py-3.5 font-mono text-slate-500">#TS-{task.id}</td>
                    <td className="font-semibold text-slate-200">{task.title}</td>
                    <td>{task.assignedTo}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${task.status === 'accepted' ? 'bg-emerald-400' : task.status === 'submitted' ? 'bg-purple-400 animate-pulse' : 'bg-blue-400'}`} />
                        <span className="text-[11px] font-medium text-slate-400">
                          {task.status === 'accepted' ? 'Passed' : task.status === 'submitted' ? 'Review Required' : 'In Engine'} ({task.progress}/8)
                        </span>
                      </div>
                    </td>
                    <td className="text-right">
                      {task.status === 'submitted' ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button 
                            onClick={() => updateTaskWorkflow(task.id, 'accepted')}
                            className="p-1 hover:bg-slate-800 text-emerald-400 rounded transition-colors" 
                            title="Approve Package"
                          >
                            <CheckCircle size={15} />
                          </button>
                          <button 
                            onClick={() => updateTaskWorkflow(task.id, 'in_progress')}
                            className="p-1 hover:bg-slate-800 text-rose-400 rounded transition-colors" 
                            title="Reject & Command Revision"
                          >
                            <XCircle size={15} />
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] font-mono text-slate-600 uppercase">Settled</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
}