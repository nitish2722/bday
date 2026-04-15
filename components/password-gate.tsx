'use client';

import { useState } from 'react';
import { Lock } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface PasswordGateProps {
  onUnlock: () => void;
  correctPassword: string;
}

export function PasswordGate({ onUnlock, correctPassword }: PasswordGateProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      if (password === correctPassword) {
        localStorage.setItem('birthday-unlocked', 'true');
        onUnlock();
      } else {
        setError('Incorrect password. Try again!');
        setPassword('');
      }
      setIsLoading(false);
    }, 300);
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-background via-background to-accent/10 flex items-center justify-center p-4">
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <div className="bg-primary/10 p-4 rounded-full">
                <Lock className="w-8 h-8 text-primary" />
              </div>
            </div>
            <h1 className="text-3xl font-light tracking-tight text-foreground">
              Special Access
            </h1>
            <p className="text-sm text-muted-foreground">
              Enter the password to view this celebration
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              className="bg-secondary/50 border-primary/20 text-foreground placeholder:text-muted-foreground"
              disabled={isLoading}
              autoFocus
            />

            {error && (
              <div className="text-sm text-destructive animate-in fade-in duration-200">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading || !password}
              className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-2 rounded-lg transition-all duration-200"
            >
              {isLoading ? 'Unlocking...' : 'Unlock'}
            </Button>
          </form>

          {/* Hint */}
          <p className="text-xs text-muted-foreground text-center">
            💡 Hint: Think of a special year
          </p>
        </div>
      </div>
    </div>
  );
}
