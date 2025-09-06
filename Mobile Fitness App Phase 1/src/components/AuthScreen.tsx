import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface AuthScreenProps {
  onAuthSuccess: () => void;
  onBack: () => void;
}

export function AuthScreen({ onAuthSuccess, onBack }: AuthScreenProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would handle authentication
    onAuthSuccess();
  };

  return (
    <div className="min-h-screen gradient-mint-lilac flex items-center justify-center p-4 relative">
      {/* Background Elements */}
      <div className="absolute top-16 right-20 w-28 h-28 bg-white/20 rounded-full blur-xl"></div>
      <div className="absolute bottom-24 left-12 w-20 h-20 bg-white/30 rounded-full blur-lg"></div>
      
      <div className="w-full max-w-md">
        {/* Back Button */}
        <Button 
          variant="ghost"
          onClick={onBack}
          className="mb-6 text-slate-600 hover:text-slate-800 hover:bg-white/20 rounded-xl"
        >
          ← Back
        </Button>
        
        <Card className="glass-card border-0 rounded-3xl fade-in">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl bg-gradient-to-r from-slate-700 to-slate-900 bg-clip-text text-transparent">
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </CardTitle>
            <p className="text-slate-600 text-sm mt-2">
              {isSignUp ? 'Join the FitFlow community' : 'Continue your fitness journey'}
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {isSignUp && (
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-slate-700">Name</Label>
                  <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="rounded-xl border-slate-200 bg-white/70 backdrop-blur-sm focus:bg-white focus:ring-2 focus:ring-teal-200"
                    placeholder="Your name"
                    required
                  />
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-700">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-xl border-slate-200 bg-white/70 backdrop-blur-sm focus:bg-white focus:ring-2 focus:ring-teal-200"
                  placeholder="your@email.com"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-700">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="rounded-xl border-slate-200 bg-white/70 backdrop-blur-sm focus:bg-white focus:ring-2 focus:ring-teal-200"
                  placeholder="••••••••"
                  required
                />
              </div>
              
              <Button 
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-teal-400 to-teal-600 hover:from-teal-500 hover:to-teal-700 text-white border-0 rounded-xl glow-teal transition-all duration-300 hover:scale-[1.02]"
              >
                {isSignUp ? 'Create Account' : 'Sign In'}
              </Button>
            </form>
            
            <div className="text-center">
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-teal-600 hover:text-teal-700 text-sm font-medium"
              >
                {isSignUp ? 'Already have an account? Sign in' : 'Need an account? Sign up'}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}