import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { X, Check } from 'lucide-react';

interface QuickLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLog: (activity: string) => void;
}

export function QuickLogModal({ isOpen, onClose, onLog }: QuickLogModalProps) {
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);

  const activities = [
    { id: 'walk', title: '10-min Walk', emoji: '🚶‍♀️', duration: '10 min' },
    { id: 'stretch', title: 'Stretching', emoji: '🧘‍♀️', duration: '5 min' },
    { id: 'yoga', title: 'Yoga Flow', emoji: '🕉️', duration: '15 min' },
    { id: 'water', title: 'Drink Water', emoji: '💧', duration: '1 min' },
    { id: 'breathe', title: 'Deep Breathing', emoji: '🌬️', duration: '3 min' },
    { id: 'meditation', title: 'Meditation', emoji: '🧘', duration: '10 min' },
    { id: 'stairs', title: 'Climb Stairs', emoji: '🪜', duration: '2 min' },
    { id: 'dance', title: 'Dance Break', emoji: '💃', duration: '5 min' }
  ];

  const handleLog = () => {
    if (selectedActivity) {
      const activity = activities.find(a => a.id === selectedActivity);
      if (activity) {
        onLog(activity.title);
        setSelectedActivity(null);
        onClose();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end justify-center z-50 p-4">
      <Card className="glass-card border-0 rounded-t-3xl w-full max-w-md slide-up">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-xl text-slate-800">Quick Log</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-slate-500 hover:text-slate-700 rounded-xl"
          >
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <p className="text-slate-600 text-sm">What did you just accomplish?</p>
          
          <div className="grid grid-cols-2 gap-3">
            {activities.map((activity) => (
              <Button
                key={activity.id}
                variant="ghost"
                onClick={() => setSelectedActivity(activity.id)}
                className={`h-auto p-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] ${
                  selectedActivity === activity.id
                    ? 'bg-gradient-to-r from-teal-100 to-teal-200 border-2 border-teal-400 glow-teal'
                    : 'bg-white/50 hover:bg-white/80 border border-slate-200'
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-1">{activity.emoji}</div>
                  <div className="text-sm font-medium text-slate-700 mb-1">{activity.title}</div>
                  <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-600">
                    {activity.duration}
                  </Badge>
                </div>
              </Button>
            ))}
          </div>
          
          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={onClose}
              className="px-6 py-3 rounded-xl border-slate-300 bg-white/50 hover:bg-white/80"
            >
              Cancel
            </Button>
            
            <Button
              onClick={handleLog}
              disabled={!selectedActivity}
              className="px-6 py-3 bg-gradient-to-r from-teal-400 to-teal-600 hover:from-teal-500 hover:to-teal-700 text-white border-0 rounded-xl glow-teal transition-all duration-300 hover:scale-[1.02] disabled:opacity-50"
            >
              <Check className="w-4 h-4 mr-2" />
              Log Activity
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}