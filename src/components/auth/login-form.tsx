'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Phone, User, Pill } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';

type Role = 'patient' | 'pharmacist';

export function LoginForm({ className }: { className?: string }) {
  const [step, setStep] = useState<'role' | 'phone' | 'code'>('role');
  const [role, setRole] = useState<Role>('patient');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  
  const handleRoleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStep('phone');
  }

  const handleSendCode = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock sending code
    setTimeout(() => {
      setIsLoading(false);
      setStep('code');
      toast({
        title: 'Verification Code',
        description: 'This is a demo. Please enter any 6 digits to continue.',
      });
    }, 1000);
  };

  const handleSignIn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock sign-in
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: 'Login Successful',
        description: `Welcome! Redirecting to your ${role} dashboard.`,
      });
      if (role === 'pharmacist') {
        router.push('/pharmacist');
      } else {
        router.push('/dashboard');
      }
    }, 1000);
  };

  const renderContent = () => {
    switch (step) {
      case 'role':
        return (
          <form onSubmit={handleRoleSubmit} className="space-y-6">
            <RadioGroup
              value={role}
              onValueChange={(value: Role) => setRole(value)}
              className="grid grid-cols-2 gap-4"
            >
              <div>
                <RadioGroupItem value="patient" id="patient" className="peer sr-only" />
                <Label
                  htmlFor="patient"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <User className="mb-3 h-6 w-6" />
                  Patient
                </Label>
              </div>
              <div>
                <RadioGroupItem
                  value="pharmacist"
                  id="pharmacist"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="pharmacist"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <Pill className="mb-3 h-6 w-6" />
                  Pharmacist
                </Label>
              </div>
            </RadioGroup>
            <Button type="submit" className="w-full">
              Continue
            </Button>
          </form>
        );
      case 'phone':
        return (
           <form onSubmit={handleSendCode} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required
                  className="pl-10"
                />
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading || !phoneNumber}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Send Code
            </Button>
            <Button
                variant="link"
                className="w-full text-muted-foreground"
                onClick={() => { setStep('role'); setPhoneNumber('')}}
                type="button"
              >
                Back to role selection
              </Button>
          </form>
        );
      case 'code':
        return (
          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="code">Verification Code</Label>
              <Input
                id="code"
                type="text"
                inputMode="numeric"
                placeholder="123456"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <Button type="submit" className="w-full" variant="accent" disabled={isLoading || code.length < 6}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Sign In
            </Button>
             <Button
                variant="link"
                className="w-full text-muted-foreground"
                onClick={() => { setStep('phone'); setCode(''); }}
                type="button"
              >
                Use a different phone number
              </Button>
          </form>
        );
    }
  };

  const getTitle = () => {
    switch(step) {
      case 'role': return 'Choose Your Role';
      case 'phone': return `Sign in as ${role}`;
      case 'code': return 'Enter Verification Code';
      default: return 'Welcome Back';
    }
  }

  const getDescription = () => {
     switch(step) {
      case 'role': return "Are you a patient or a pharmacist?";
      case 'phone': return "Enter your phone number to sign in.";
      case 'code': return `This is a demo. Enter any 6 digits to sign in.`;
      default: return "";
    }
  }

  return (
    <Card className={cn('w-full', className)}>
      <CardHeader>
        <CardTitle>{getTitle()}</CardTitle>
        <CardDescription>
          {getDescription()}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  );
}
