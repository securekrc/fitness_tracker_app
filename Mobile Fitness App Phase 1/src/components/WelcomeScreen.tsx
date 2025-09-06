import React from 'react';
import { Button } from './ui/button';

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

export function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen gradient-mint-sky flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/20 rounded-full blur-xl"></div>
      <div className="absolute bottom-32 right-16 w-24 h-24 bg-white/30 rounded-full blur-lg"></div>
      <div className="absolute top-1/3 right-8 w-16 h-16 bg-white/25 rounded-full blur-md"></div>
      
      <div className="glass-card rounded-3xl p-8 mx-4 max-w-md w-full text-center fade-in">
        {/* App Icon Placeholder */}
        <div className="w-20 h-20 mx-auto mb-6 gradient-lilac-coral rounded-2xl flex items-center justify-center glow-coral">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-teal-600">
              {/* Brain/Intelligence element */}
              <circle cx="14" cy="12" r="8" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="2"/>
              <path d="M10 10c0-2 1-3 2-3s2 1 2 3" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              <path d="M16 10c0-2 1-3 2-3s2 1 2 3" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              {/* Dumbbell/Fitness element */}
              <rect x="8" y="22" width="12" height="2" rx="1" fill="currentColor"/>
              <rect x="7" y="21" width="2" height="4" rx="1" fill="currentColor"/>
              <rect x="19" y="21" width="2" height="4" rx="1" fill="currentColor"/>
              {/* Connection spark */}
              <circle cx="14" cy="12" r="2" fill="currentColor"/>
            </svg>
          </div>
        </div>
        
        <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-slate-700 to-slate-900 bg-clip-text text-transparent">
          Welcome to FitGenius
        </h1>
        
        <p className="text-slate-600 mb-8 leading-relaxed">
          Your gentle companion for building healthy habits. Start small, stay consistent, celebrate every step.
        </p>
        
        <Button 
          onClick={onGetStarted}
          className="w-full py-4 bg-gradient-to-r from-teal-400 to-teal-600 hover:from-teal-500 hover:to-teal-700 text-white border-0 rounded-2xl glow-teal transition-all duration-300 hover:scale-[1.02] shadow-lg"
        >
          Begin Your Journey
        </Button>
        
        <p className="text-xs text-slate-500 mt-6">
          Join thousands finding their flow
        </p>
      </div>
    </div>
  );
}