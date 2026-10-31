'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, ShieldCheck, BarChart3, Layers, ArrowRight } from 'lucide-react';

export default function PublicLandingPage() {
  const router = useRouter();

  // Simulated OAuth Trigger Functions
  const handleOAuthLogin = (provider: 'google' | 'github') => {
    console.log(`Initiating OAuth pipeline via backend callback for: ${provider}`);
    // In production, this routes to: window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/oauth/callback?provider=${provider}`;
    
    // For local visual demo, we simulate redirect to user dashboard
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col justify-between selection:bg-cyan-500/30">
      
      {/* Top Navigation */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-md shadow-blue-500/20">
              <Sparkles size={16} className="text-white animate-pulse" />
            </div>
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              TaskHub <span className="text-xs font-semibold text-blue-400 px-1.5 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/20 ml-1">v1.0</span>
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => handleOAuthLogin('github')}
              className="text-xs font-semibold text-slate-400 hover:text-white transition-colors"
            >
              Documentation
            </button>
            <button 
              onClick={() => router.push('/admin')}
              className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 hover:border-slate-700 transition-all"
            >
              Admin Console Demo
            </button>
          </div>
        </div>
      </header>

      {/* Main Hero Showcase */}
      <main className="flex-1 max-w-5xl mx-auto px-6 flex flex-col items-center justify-center text-center py-20">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[11px] font-bold tracking-wider uppercase mb-6 animate-fade-in">
          <Sparkles size={12} /> Next-Gen AI Product Photography Pipelines
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight sm:leading-none">
          Scale E-Commerce Visuals with <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">Rigid Product Consistency</span>
        </h1>
        
        <p className="mt-6 text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
          Assign production tasks seamlessly, extract raw frames cleanly, and inject products photorealistically into diverse lifestyle setups via our unified Enterprise ControlNet engine.
        </p>

        {/* OAuth Buttons Controls */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
          <button
            onClick={() => handleOAuthLogin('google')}
            className="w-full sm:w-auto px-6 py-3 bg-white text-slate-950 font-bold text-sm rounded-xl transition-all hover:bg-slate-100 flex items-center justify-center gap-2 shadow-lg shadow-white/5 active:scale-[0.98]"
          >
            Get Started with Google <ArrowRight size={16} />
          </button>
          
          <button
            onClick={() => handleOAuthLogin('github')}
            className="w-full sm:w-auto px-6 py-3 bg-slate-900 border border-slate-800 text-slate-200 font-bold text-sm rounded-xl transition-all hover:bg-slate-850 flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            Sign up with GitHub
          </button>
        </div>

        {/* Core Value Pillars Metrics */}
        <div className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left w-full border-t border-slate-900 pt-16">
          <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-2xl">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4 border border-blue-500/10">
              <Layers size={16} />
            </div>
            <h3 className="text-sm font-bold text-slate-200">Silhouette Preservation</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">Strict geometry preservation controls prevent distortion across all 8 target DSLR validation requirements.</p>
          </div>

          <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-2xl">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center mb-4 border border-purple-500/10">
              <ShieldCheck size={16} />
            </div>
            <h3 className="text-sm font-bold text-slate-200">Row-Level Security</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">Enforced Supabase dynamic multi-role policies isolate sensitive task packages across multi-tenant teams.</p>
          </div>

          <div className="p-5 bg-slate-900/30 border border-slate-900 rounded-2xl">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4 border border-emerald-500/10">
              <BarChart3 size={16} />
            </div>
            <h3 className="text-sm font-bold text-slate-200">Asynchronous Queues</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">Offload critical API rates to Python-Celery daemons with resilient status long-polling protocols.</p>
          </div>
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-600 font-medium">
        &copy; 2026 TaskHub Enterprise Inc. Ambiguity intentional. Verified Strict Typescript compilation architecture.
      </footer>
    </div>
  );
}