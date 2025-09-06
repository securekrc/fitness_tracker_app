import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface OnboardingFlowProps {
  onComplete: () => void;
}

type OnboardingStep = 'goals' | 'preferences' | 'integrations' | 'summary';

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('goals');
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);
  const [selectedIntegrations, setSelectedIntegrations] = useState<string[]>([]);

  const goals = [
    { id: 'lose-weight', title: 'Lose Weight', emoji: '🏃‍♀️', description: 'Gentle cardio and movement' },
    { id: 'build-strength', title: 'Build Strength', emoji: '💪', description: 'Progressive resistance training' },
    { id: 'improve-flexibility', title: 'Improve Flexibility', emoji: '🧘‍♀️', description: 'Yoga and stretching' },
    { id: 'reduce-stress', title: 'Reduce Stress', emoji: '🌱', description: 'Mindful movement and breathing' },
    { id: 'boost-energy', title: 'Boost Energy', emoji: '⚡', description: 'Morning routines and walks' },
    { id: 'sleep-better', title: 'Sleep Better', emoji: '😴', description: 'Evening wind-down routines' }
  ];

  const preferences = [
    { id: 'morning', title: 'Morning Workouts', emoji: '🌅' },
    { id: 'evening', title: 'Evening Sessions', emoji: '🌙' },
    { id: 'short', title: '10-15 minutes', emoji: '⏱️' },
    { id: 'medium', title: '20-30 minutes', emoji: '⏰' },
    { id: 'home', title: 'Home Workouts', emoji: '🏠' },
    { id: 'outdoor', title: 'Outdoor Activities', emoji: '🌳' }
  ];

  const integrations = [
    { id: 'strava', title: 'Strava', description: 'Track runs and rides', color: 'bg-orange-500' },
    { id: 'google-fit', title: 'Google Fit', description: 'Sync health data', color: 'bg-blue-500' },
    { id: 'apple-health', title: 'Apple Health', description: 'Connect iOS data', color: 'bg-gray-800' }
  ];

  const toggleSelection = (item: string, list: string[], setList: (items: string[]) => void) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const nextStep = () => {
    const steps: OnboardingStep[] = ['goals', 'preferences', 'integrations', 'summary'];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    } else {
      onComplete();
    }
  };

  const prevStep = () => {
    const steps: OnboardingStep[] = ['goals', 'preferences', 'integrations', 'summary'];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  return (
    <div className="min-h-screen gradient-sky-teal flex items-center justify-center p-4 relative">
      {/* Progress Indicator */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
        <div className="flex space-x-2">
          {['goals', 'preferences', 'integrations', 'summary'].map((step, index) => (
            <div
              key={step}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                step === currentStep ? 'bg-white glow-mint' :
                ['goals', 'preferences', 'integrations', 'summary'].indexOf(currentStep) > index ? 'bg-white/80' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="w-full max-w-2xl fade-in">
        <Card className="glass-card border-0 rounded-3xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl bg-gradient-to-r from-slate-700 to-slate-900 bg-clip-text text-transparent">
              {currentStep === 'goals' && 'What are your goals?'}
              {currentStep === 'preferences' && 'Your preferences'}
              {currentStep === 'integrations' && 'Connect your apps'}
              {currentStep === 'summary' && 'Your plan is ready!'}
            </CardTitle>
            <p className="text-slate-600 text-sm mt-2">
              {currentStep === 'goals' && 'Choose what you\'d like to work on (select all that apply)'}
              {currentStep === 'preferences' && 'Tell us when and how you like to move'}
              {currentStep === 'integrations' && 'Optional: Connect your favorite fitness apps'}
              {currentStep === 'summary' && 'We\'ve created a personalized plan just for you'}
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {currentStep === 'goals' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {goals.map((goal) => (
                  <Card
                    key={goal.id}
                    className={`cursor-pointer transition-all duration-300 border-2 hover:scale-[1.02] ${
                      selectedGoals.includes(goal.id)
                        ? 'border-teal-400 bg-teal-50 glow-teal'
                        : 'border-slate-200 hover:border-teal-200 bg-white/50'
                    }`}
                    onClick={() => toggleSelection(goal.id, selectedGoals, setSelectedGoals)}
                  >
                    <CardContent className="p-4 text-center">
                      <div className="text-3xl mb-2">{goal.emoji}</div>
                      <h3 className="font-medium text-slate-800 mb-1">{goal.title}</h3>
                      <p className="text-sm text-slate-600">{goal.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {currentStep === 'preferences' && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {preferences.map((pref) => (
                  <Badge
                    key={pref.id}
                    variant={selectedPreferences.includes(pref.id) ? "default" : "outline"}
                    className={`cursor-pointer p-3 text-center flex flex-col items-center space-y-1 h-auto transition-all duration-300 hover:scale-[1.05] ${
                      selectedPreferences.includes(pref.id)
                        ? 'bg-gradient-to-r from-teal-400 to-teal-600 text-white border-0 glow-teal'
                        : 'border-slate-300 hover:border-teal-300 bg-white/50'
                    }`}
                    onClick={() => toggleSelection(pref.id, selectedPreferences, setSelectedPreferences)}
                  >
                    <span className="text-lg">{pref.emoji}</span>
                    <span className="text-xs">{pref.title}</span>
                  </Badge>
                ))}
              </div>
            )}

            {currentStep === 'integrations' && (
              <div className="space-y-4">
                {integrations.map((integration) => (
                  <Card
                    key={integration.id}
                    className={`cursor-pointer transition-all duration-300 border-2 hover:scale-[1.02] ${
                      selectedIntegrations.includes(integration.id)
                        ? 'border-teal-400 bg-teal-50 glow-teal'
                        : 'border-slate-200 hover:border-teal-200 bg-white/50'
                    }`}
                    onClick={() => toggleSelection(integration.id, selectedIntegrations, setSelectedIntegrations)}
                  >
                    <CardContent className="p-4 flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-xl ${integration.color} flex items-center justify-center text-white font-bold`}>
                        {integration.title.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-slate-800">{integration.title}</h3>
                        <p className="text-sm text-slate-600">{integration.description}</p>
                      </div>
                      {selectedIntegrations.includes(integration.id) && (
                        <div className="text-teal-500">✓</div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {currentStep === 'summary' && (
              <div className="text-center space-y-6">
                <div className="w-24 h-24 mx-auto gradient-lilac-coral rounded-3xl flex items-center justify-center glow-coral bounce-gentle">
                  <span className="text-4xl">🎉</span>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-mint-light/50 rounded-2xl p-4">
                    <h4 className="font-medium text-slate-800 mb-2">Your Goals</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedGoals.map(goalId => {
                        const goal = goals.find(g => g.id === goalId);
                        return goal ? (
                          <Badge key={goalId} variant="secondary" className="bg-white/80">
                            {goal.emoji} {goal.title}
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  </div>

                  {selectedPreferences.length > 0 && (
                    <div className="bg-lilac-light/50 rounded-2xl p-4">
                      <h4 className="font-medium text-slate-800 mb-2">Your Preferences</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedPreferences.map(prefId => {
                          const pref = preferences.find(p => p.id === prefId);
                          return pref ? (
                            <Badge key={prefId} variant="secondary" className="bg-white/80">
                              {pref.emoji} {pref.title}
                            </Badge>
                          ) : null;
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              {currentStep !== 'goals' && (
                <Button
                  variant="outline"
                  onClick={prevStep}
                  className="px-6 py-3 rounded-xl border-slate-300 bg-white/50 hover:bg-white/80"
                >
                  Back
                </Button>
              )}
              
              <div className="flex-1"></div>
              
              <Button
                onClick={nextStep}
                disabled={currentStep === 'goals' && selectedGoals.length === 0}
                className="px-6 py-3 bg-gradient-to-r from-teal-400 to-teal-600 hover:from-teal-500 hover:to-teal-700 text-white border-0 rounded-xl glow-teal transition-all duration-300 hover:scale-[1.02]"
              >
                {currentStep === 'summary' ? 'Start My Journey' : 'Continue'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}