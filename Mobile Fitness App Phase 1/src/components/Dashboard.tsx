import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ProgressRing } from './ProgressRing';
import { Plus, Home, Dumbbell, Users, User, Zap, Award, MapPin, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DashboardProps {
  onLogActivity: () => void;
}

export function Dashboard({ onLogActivity }: DashboardProps) {
  const [currentTab, setCurrentTab] = useState('dashboard');
  
  // Mock data for dashboard
  const todayProgress = 75;
  const weeklyStreak = 5;
  const totalWorkouts = 23;
  
  const affirmations = [
    "Every small step counts toward your goals 💫",
    "Your body is capable of amazing things ✨",
    "Progress, not perfection, is the goal 🌱",
    "You're building strength with every breath 💪",
    "Your journey is uniquely yours 🦋"
  ];

  const [currentAffirmation] = useState(affirmations[Math.floor(Math.random() * affirmations.length)]);

  const quickActions = [
    { id: 'walk', title: '10-min Walk', emoji: '🚶‍♀️', color: 'bg-mint-light' },
    { id: 'stretch', title: 'Stretch', emoji: '🧘‍♀️', color: 'bg-lilac-light' },
    { id: 'water', title: 'Drink Water', emoji: '💧', color: 'bg-sky-blue-light' },
    { id: 'breathe', title: 'Deep Breaths', emoji: '🌬️', color: 'bg-mint-light' }
  ];

  const rewards = [
    { id: 1, title: 'First Week', earned: true, emoji: '🏆' },
    { id: 2, title: 'Early Bird', earned: true, emoji: '🌅' },
    { id: 3, title: 'Consistency', earned: false, emoji: '📅' },
    { id: 4, title: 'Milestone', earned: false, emoji: '🎯' }
  ];

  const renderDashboard = () => (
    <div className="space-y-6 pb-20">
      {/* Hero Progress Ring */}
      <Card className="glass-card border-0 rounded-3xl overflow-hidden">
        <div className="gradient-mint-sky p-6 text-center">
          <ProgressRing 
            progress={todayProgress} 
            size={140}
            className="mx-auto mb-4"
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-800">{todayProgress}%</div>
              <div className="text-sm text-slate-600">Today's Goal</div>
            </div>
          </ProgressRing>
          <h2 className="text-xl font-semibold text-slate-800 mb-2">Great progress today!</h2>
          <p className="text-slate-600 text-sm">You've completed 3 of 4 activities</p>
        </div>
      </Card>

      {/* Quick Actions */}
      <Card className="glass-card border-0 rounded-3xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-slate-800">
            <Zap className="w-5 h-5 text-teal-500" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => (
              <Button
                key={action.id}
                variant="ghost"
                onClick={onLogActivity}
                className={`${action.color} hover:scale-[1.02] transition-all duration-300 h-auto p-4 rounded-2xl border-0`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-1">{action.emoji}</div>
                  <div className="text-sm font-medium text-slate-700">{action.title}</div>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Affirmation Card */}
      <Card className="glass-card border-0 rounded-3xl gradient-lilac-coral glow-coral">
        <CardContent className="p-6 text-center">
          <div className="shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent">
            <p className="text-white font-medium mb-2 text-lg leading-relaxed italic">
              "{currentAffirmation}"
            </p>
          </div>
          <Button 
            variant="ghost" 
            className="text-white/80 hover:text-white hover:bg-white/20 rounded-xl"
          >
            Share this moment ✨
          </Button>
        </CardContent>
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="glass-card border-0 rounded-2xl text-center p-4">
          <div className="text-2xl font-bold text-teal-600">{weeklyStreak}</div>
          <div className="text-xs text-slate-600">Day Streak</div>
        </Card>
        <Card className="glass-card border-0 rounded-2xl text-center p-4">
          <div className="text-2xl font-bold text-coral">{totalWorkouts}</div>
          <div className="text-xs text-slate-600">Workouts</div>
        </Card>
        <Card className="glass-card border-0 rounded-2xl text-center p-4">
          <div className="text-2xl font-bold text-lilac">12</div>
          <div className="text-xs text-slate-600">Minutes</div>
        </Card>
      </div>

      {/* Journey Snippet */}
      <Card className="glass-card border-0 rounded-3xl overflow-hidden">
        <div className="relative h-32">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1667061481921-b31e615ae740?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIweW9nYSUyMG1lZGl0YXRpb24lMjBwZWFjZWZ1bHxlbnwxfHx8fDE3NTcxMzY5ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Peaceful fitness journey"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <div className="absolute bottom-4 left-4 text-white">
            <h3 className="font-semibold">Mindful Movement</h3>
            <p className="text-sm opacity-90">Week 2 of your journey</p>
          </div>
        </div>
      </Card>

      {/* Rewards Strip */}
      <Card className="glass-card border-0 rounded-3xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-slate-800">
            <Award className="w-5 h-5 text-coral" />
            Your Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4 overflow-x-auto pb-2">
            {rewards.map((reward) => (
              <div
                key={reward.id}
                className={`flex-shrink-0 text-center p-4 rounded-2xl min-w-[80px] transition-all duration-300 ${
                  reward.earned 
                    ? 'bg-gradient-to-br from-yellow-100 to-orange-100 glow-coral bounce-gentle' 
                    : 'bg-slate-100 opacity-50'
                }`}
              >
                <div className="text-2xl mb-1">{reward.emoji}</div>
                <div className="text-xs font-medium text-slate-700">{reward.title}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPlaceholder = (title: string, icon: React.ReactNode) => (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center glass-card rounded-3xl p-12 max-w-sm">
        <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 rounded-2xl flex items-center justify-center">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-slate-800 mb-2">{title}</h3>
        <p className="text-slate-600">Coming in Phase 2</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-mint-light via-white to-lilac-light">
      {/* Header */}
      <div className="px-4 pt-12 pb-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Good morning, Alex</h1>
            <p className="text-slate-600">Ready to move mindfully today?</p>
          </div>
          <div className="w-12 h-12 gradient-mint-sky rounded-2xl flex items-center justify-center glow-mint">
            <Heart className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4">
        {currentTab === 'dashboard' && renderDashboard()}
        {currentTab === 'workouts' && renderPlaceholder('Workouts', <Dumbbell className="w-8 h-8 text-slate-500" />)}
        {currentTab === 'community' && renderPlaceholder('Community', <Users className="w-8 h-8 text-slate-500" />)}
        {currentTab === 'profile' && renderPlaceholder('Profile', <User className="w-8 h-8 text-slate-500" />)}
      </div>

      {/* Floating Action Button */}
      <Button
        onClick={onLogActivity}
        className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-teal-400 to-teal-600 hover:from-teal-500 hover:to-teal-700 text-white border-0 glow-teal transition-all duration-300 hover:scale-110 shadow-xl"
      >
        <Plus className="w-6 h-6" />
      </Button>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 glass-card border-t-0 rounded-t-3xl">
        <div className="flex justify-around py-3">
          {[
            { id: 'dashboard', icon: Home, label: 'Home' },
            { id: 'workouts', icon: Dumbbell, label: 'Workouts' },
            { id: 'community', icon: Users, label: 'Community' },
            { id: 'profile', icon: User, label: 'Profile' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`flex flex-col items-center space-y-1 px-4 py-2 rounded-2xl transition-all duration-300 ${
                currentTab === tab.id
                  ? 'bg-teal-100 text-teal-600'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}