import React, { useState } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { AuthScreen } from './components/AuthScreen';
import { OnboardingFlow } from './components/OnboardingFlow';
import { Dashboard } from './components/Dashboard';
import { QuickLogModal } from './components/QuickLogModal';
import { toast } from "sonner@2.0.3";
import { Toaster } from './components/ui/sonner';

type AppState = 'welcome' | 'auth' | 'onboarding' | 'dashboard';

export default function App() {
  const [currentState, setCurrentState] = useState<AppState>('welcome');
  const [isQuickLogOpen, setIsQuickLogOpen] = useState(false);

  const handleGetStarted = () => {
    setCurrentState('auth');
  };

  const handleAuthSuccess = () => {
    setCurrentState('onboarding');
  };

  const handleOnboardingComplete = () => {
    setCurrentState('dashboard');
    toast.success("Welcome to FitFlow! Your journey begins now ✨");
  };

  const handleLogActivity = () => {
    setIsQuickLogOpen(true);
  };

  const handleActivityLogged = (activity: string) => {
    toast.success(`Great job! You logged: ${activity} 🎉`, {
      description: "Every step counts toward your goals"
    });
  };

  const handleBackToWelcome = () => {
    setCurrentState('welcome');
  };

  return (
    <div className="min-h-screen">
      {currentState === 'welcome' && (
        <WelcomeScreen onGetStarted={handleGetStarted} />
      )}
      
      {currentState === 'auth' && (
        <AuthScreen 
          onAuthSuccess={handleAuthSuccess} 
          onBack={handleBackToWelcome}
        />
      )}
      
      {currentState === 'onboarding' && (
        <OnboardingFlow onComplete={handleOnboardingComplete} />
      )}
      
      {currentState === 'dashboard' && (
        <Dashboard onLogActivity={handleLogActivity} />
      )}

      <QuickLogModal
        isOpen={isQuickLogOpen}
        onClose={() => setIsQuickLogOpen(false)}
        onLog={handleActivityLogged}
      />

      <Toaster 
        position="top-center"
        toastOptions={{
          className: 'glass-card border-0 text-slate-800',
          style: {
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.1)'
          }
        }}
      />
    </div>
  );
}